// Interactive Particle Network Background
class ParticleNetwork {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 90 };
    
    this.init();
    this.bindEvents();
    this.animate();
  }

  init() {
    this.resizeCanvas();
    this.createParticles();
  }

  resizeCanvas() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    // Adjust density based on screen size
    const area = this.width * this.height;
    const density = 12000; // pixels per particle
    const particleCount = Math.min(120, Math.max(30, Math.floor(area / density)));

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 2 + 1; // 1px to 3px
      const x = Math.random() * (this.width - radius * 2) + radius;
      const y = Math.random() * (this.height - radius * 2) + radius;
      const vx = (Math.random() - 0.5) * 0.6; // slow, elegant drift
      const vy = (Math.random() - 0.5) * 0.6;
      
      this.particles.push({
        x,
        y,
        vx,
        vy,
        radius,
        originalVx: vx,
        originalVy: vy
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resizeCanvas();
      this.createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    // Touch support for mobile interaction
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouse.x = e.touches[0].clientX;
        this.mouse.y = e.touches[0].clientY;
      }
    });

    window.addEventListener('touchend', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  drawNode(p) {
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    // Subtle glow on particles
    this.ctx.fillStyle = 'rgba(78, 161, 255, 0.6)';
    this.ctx.shadowBlur = 4;
    this.ctx.shadowColor = 'rgba(78, 161, 255, 0.4)';
    this.ctx.fill();
    this.ctx.shadowBlur = 0; // reset shadow
  }

  drawConnections() {
    const connectionDist = 110;
    
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      
      // Connection with other particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(78, 161, 255, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }

      // Connection and interaction with Mouse
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = p1.x - this.mouse.x;
        const dy = p1.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < this.mouse.radius) {
          // Draw connection lines to mouse pointer
          const alpha = (1 - dist / this.mouse.radius) * 0.25;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          // Slightly warmer brand accent for hover connection
          this.ctx.strokeStyle = `rgba(78, 161, 255, ${alpha})`;
          this.ctx.lineWidth = 1.0;
          this.ctx.stroke();

          // Subtle pull/gravity towards cursor
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p1.vx -= (dx / dist) * force * 0.08;
          p1.vy -= (dy / dist) * force * 0.08;
        } else {
          // Gradually return to original speed if outside mouse radius
          p1.vx += (p1.originalVx - p1.vx) * 0.05;
          p1.vy += (p1.originalVy - p1.vy) * 0.05;
        }
      } else {
        // Return to original speed when mouse is absent
        p1.vx += (p1.originalVx - p1.vx) * 0.05;
        p1.vy += (p1.originalVy - p1.vy) * 0.05;
      }
    }
  }

  updateParticles() {
    const drag = 0.98; // prevent extreme speeds from mouse attraction
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      
      p.x += p.vx;
      p.y += p.vy;
      
      // Apply friction/drag to velocities
      p.vx *= drag;
      p.vy *= drag;

      // Wrap around edges gracefully (offscreen wrapping rather than bouncing)
      const pad = 10;
      if (p.x < -pad) p.x = this.width + pad;
      if (p.x > this.width + pad) p.x = -pad;
      if (p.y < -pad) p.y = this.height + pad;
      if (p.y > this.height + pad) p.y = -pad;
    }
  }

  drawMouseGlow() {
    if (this.mouse.x === null || this.mouse.y === null) return;
    
    this.ctx.beginPath();
    const glowRadius = this.mouse.radius;
    const gradient = this.ctx.createRadialGradient(
      this.mouse.x, this.mouse.y, 0,
      this.mouse.x, this.mouse.y, glowRadius
    );
    gradient.addColorStop(0, 'rgba(78, 161, 255, 0.24)');
    gradient.addColorStop(0.5, 'rgba(78, 161, 255, 0.08)');
    gradient.addColorStop(1, 'rgba(78, 161, 255, 0)');
    
    this.ctx.fillStyle = gradient;
    this.ctx.arc(this.mouse.x, this.mouse.y, glowRadius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    this.drawMouseGlow();
    this.updateParticles();
    this.drawConnections();
    
    for (let i = 0; i < this.particles.length; i++) {
      this.drawNode(this.particles[i]);
    }

    requestAnimationFrame(() => this.animate());
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new ParticleNetwork('bg-canvas');
});

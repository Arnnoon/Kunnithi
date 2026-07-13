// Public GitHub repositories for Arnnoon
const projects = [
  {
    title: "stock_analyst",
    description: "Automated stock data ingestion (Yahoo Finance), indicator engineering (MACD, RSI), and ML-based trading strategy backtesting.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/stock_analyst"}],
    tags: ["Python", "pandas", "Scikit-Learn", "Backtesting"]
  },
  {
    title: "Modhiw-Mobile-App",
    description: "React Native and Node.js mobile app developed for food ordering at KMUTT, featuring OTP authentication and database integration.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Modhiw-Mobile-App"}],
    tags: ["React Native", "Node.js", "SQL", "Mobile"]
  },
  {
    title: "Fake-news-detection",
    description: "NLP-based classifier using TF-IDF text vectorization and Decision Tree algorithms to categorize fake and true news articles.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Fake-news-detection"}],
    tags: ["Python", "NLP", "Machine Learning", "Scikit-Learn"]
  },
  {
    title: "Auction_system_with_data_structure",
    description: "A console-based auction system built to demonstrate fundamental C data structures (linked lists, trees) and search/sort algorithms.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Auction_system_with_data_structure"}],
    tags: ["C", "Data Structures", "Algorithms", "CLI"]
  },
  {
    title: "TSP-with-Simulated-annealing",
    description: "Implementation of the Traveling Salesperson Problem (TSP) solver using the Simulated Annealing heuristic optimization algorithm.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/TSP-with-Simulated-annealing"}],
    tags: ["Python", "Algorithms", "Optimization", "Heuristics"]
  },
  {
    title: "Coding-agent",
    description: "An agentic coding workflow built in Python to autonomously analyze codebases, run scripts, and execute file refactoring operations.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Coding-agent"}],
    tags: ["Python", "LLMs", "Agentic AI", "Automation"]
  },
  {
    title: "ML-and-Deep-learning",
    description: "A sandbox repository covering standard neural networks, CNNs, RNNs, and deep learning model implementations.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/ML-and-Deep-learning"}],
    tags: ["Python", "PyTorch", "TensorFlow", "Deep Learning"]
  },
  {
    title: "Machine-Learning",
    description: "Jupyter notebooks and scripts implementing classical supervised and unsupervised ML models from scratch and via Scikit-Learn.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Machine-Learning"}],
    tags: ["Python", "Scikit-Learn", "Jupyter", "Data Science"]
  },
  {
    title: "MQTT-Data-Processing-and-Database-Integration",
    description: "Data pipeline designed to ingest real-time MQTT message streams, process telemetry packets, and index them into databases.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/MQTT-Data-Processing-and-Database-Integration"}],
    tags: ["Python", "MQTT", "Databases", "IoT", "Data Engineering"]
  },
  {
    title: "binlist_to_s3",
    description: "Light ETL script that requests card BIN list data from public APIs, formats payloads, and streams them into AWS S3 storage.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/binlist_to_s3"}],
    tags: ["Python", "AWS S3", "ETL", "APIs"]
  },
  {
    title: "my_LM",
    description: "Experimental repository containing clean tokenization, word embedding layouts, and custom transformer block architectures.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/my_LM"}],
    tags: ["Python", "NLP", "Transformers", "LLMs"]
  },
  {
    title: "novelblitz",
    description: "Interactive reader platform/scraper designed to index, search, and aggregate chapter contents for web novel reading.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/novelblitz"}],
    tags: ["JavaScript", "HTML", "CSS", "Web Scraping"]
  },
  {
    title: "Data-visualization",
    description: "Interactive Jupyter notebooks showcasing advanced matplotlib, seaborn, and custom data visualization dashboards.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Data-visualization"}],
    tags: ["Python", "Matplotlib", "Seaborn", "Jupyter"]
  },
  {
    title: "Auto_game",
    description: "Computer-vision and automation scripts implementing screen capture and action inputs to play games autonomously.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Auto_game"}],
    tags: ["Python", "Jupyter", "OpenCV", "Automation"]
  },
  {
    title: "Student_Registeration",
    description: "Database-backed system developed to record, update, and manage student registration records and course enrollments.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Student_Registeration"}],
    tags: ["SQL", "PHP", "HTML", "Database Design"]
  },
  {
    title: "GITLAB",
    description: "Sandbox repository showcasing custom CI/CD pipelines, GitLab runner configurations, and pipeline orchestrations.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/GITLAB"}],
    tags: ["CI/CD", "GitLab CI", "DevOps"]
  },
  {
    title: "Arnnoon.github.io",
    description: "Personal portfolio website (this site) showcasing responsive layout, dynamic particle background, and GitHub integrations.",
    links: [{label: "View Project", url: "https://github.com/Arnnoon/Arnnoon.github.io"}],
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"]
  }
];

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = projects.map(p => `
    <article class="card">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <p style="margin-top:16px;">
        ${p.links.map(l => `<a class="btn ghost" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join(" ")}
      </p>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderProjects);

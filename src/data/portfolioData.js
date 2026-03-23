export const personalInfo = {
  name: "Bashir Mohamed Ali",
  title: "Java Backend Developer",
  tagline: "Driven Computer Science student specializing in building robust, high-performance backend systems with Java and Spring Boot.",
  location: "Istanbul, Türkiye",
  email: "besirmohamedali@gmail.com",
  linkedin: "https://www.linkedin.com/in/bashirmohamedali/",
  github: "https://github.com/Bash77/Bash77",
  about: "I'm a highly motivated Computer Science student with a strong foundation in object-oriented programming, data structures, and modern Java (streams, lambdas). I enjoy solving complex problems and have experience building REST APIs, optimizing application performance, and writing clean, maintainable code. My goal is to craft scalable backend architectures that drive real-world impact."
};

export const skills = [
  {
    category: "Backend",
    items: ["Java (Core, Streams, Lambdas)", "Spring Boot", "REST APIs", "Microservices"]
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "SQL Optimization"]
  },
  {
    category: "Tools & Infrastructure",
    items: ["Git", "GitHub", "Docker (Basic)", "Linux"]
  },
  {
    category: "Frontend (Full-stack Awareness)",
    items: ["HTML/CSS/JavaScript", "React", "Tailwind CSS"]
  }
];

export const experience = [
  {
    role: "Information Technology Intern",
    company: "TNC Group",
    period: "Dec 2025 – Jan 2026",
    responsibilities: [
      "Completed comprehensive training in Applied Python, Excel, AutoCAD, and Adobe Photoshop.",
      "Developed and successfully delivered an IT project, showcasing strong design and technical problem-solving skills.",
      "Collaborated effectively with team members and management, demonstrating strong communication and proactive idea generation."
    ]
  },
  {
    role: "Frontend Developer",
    company: "Upwork (Remote)",
    period: "Apr 2022 – Jun 2025",
    responsibilities: [
      "Built 20+ responsive websites using HTML, CSS, and JavaScript, maintaining a high standard of code quality.",
      "Improved web application performance by up to 40% through advanced optimization techniques and lazy loading.",
      "Ensured WCAG accessibility standards and comprehensive cross-browser compatibility.",
      "Managed direct client communication, gathered requirements, and consistently delivered projects on schedule."
    ]
  }
];

export const education = [
  {
    degree: "Computer Engineering",
    school: "Bartın University",
    details: [
      "Core Coursework: Data Structures & Algorithms, Databases, Operating Systems, Software Engineering."
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "E-commerce REST API",
    description: "A robust backend service for an e-commerce platform. Handles user management, product catalogs, shopping carts, and order processing with strict validation and error handling.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Hibernate", "JUnit"],
    features: [
      "Complete CRUD operations for products and orders",
      "Optimized SQL queries for fast product search",
      "Paginated responses and sorting",
    ],
    github: "https://github.com/bash77/ecommerce-api"
  },
  {
    id: 2,
    title: "Authentication System",
    description: "A secure, stateless authentication and authorization service using JSON Web Tokens (JWT). Includes role-based access control (RBAC) and password encryption.",
    tech: ["Spring Security", "Java", "JWT", "MySQL", "BCrypt"],
    features: [
      "User registration and login endpoints",
      "JWT generation and validation filters",
      "Role-based endpoint protection (Admin/User)",
    ],
    github: "https://github.com/bash77/auth-jwt-system"
  },
  {
    id: 3,
    title: "Personal Finance API",
    description: "A comprehensive API allowing users to track incomes, expenses, set budgets, and generate monthly financial reports.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
    features: [
      "Complex aggregation queries for reporting",
      "Automated categorization of expenses",
      "Containerized with Docker for easy deployment",
    ],
    github: "https://github.com/bash77/personal-finance-api"
  },
  {
    id: 4,
    title: "Microservices Demo",
    description: "A distributed system demonstrating microservices architecture. Includes an API Gateway, Eureka Service Registry, and multiple independent domain services communicating via REST.",
    tech: ["Spring Cloud", "API Gateway", "Eureka", "Resilience4j", "Java"],
    features: [
      "Service discovery and dynamic routing",
      "Circuit breaker implementation for fault tolerance",
      "Centralized configuration management",
    ],
    github: "https://github.com/bash77/microservices-demo"
  }
];

export const certifications = [
  {
    title: "Front-End Development",
    issuer: "Meta",
    date: "Dec 2022"
  },
  {
    title: "Technical Support Fundamentals",
    issuer: "Google",
    date: "Jan 2021"
  },
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan",
    date: "Oct 2020"
  }
];

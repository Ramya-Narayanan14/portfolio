"use client";

import { useState, useEffect } from 'react';

// // Project details data
// const projectDetails = {
//   "Symbol Master": {
//     title: "Symbol Master - Backend Developer / API ",
//     description: "Symbol Master is a high-performance API service designed to process and serve large-scale market symbol data efficiently. The system is built with strong security, optimized data handling, and scalable architecture to support millions of records across multiple file offerings.",
//     features: [
//       {
//         title: "Enterprise-level JWT Security",
//         description: "Implemented strong JWT authentication and authorization with per-user micro-access rules. Each user receives fine-grained permissions to access only specific modules and actions."
//       },
//       {
//         title: "API Rate Limiting",
//         description: "Added global and per-user rate limiting to prevent abuse, ensure fair usage, and protect the backend against heavy traffic spikes."
//       },
//       {
//         title: "Parquet Database Integration",
//         description: "Integrated a Parquet storage system to handle extremely large datasets (1+ crore / 10M+ records). Designed optimized read operations to ensure high-speed querying and minimal memory usage."
//       },
//       {
//         title: "Generic Data Pipeline for 28 File Offerings",
//         description: "Created a generic, reusable pipeline capable of loading, transforming, and serving data for 28 different file offerings using a single hub architecture. This avoided code duplication and made the system highly maintainable."
//       },
//       {
//         title: "High-Performance Data Fetching Logic",
//         description: "Implemented optimized algorithms to fetch heavy Parquet data quickly, supporting real-time API responses even under large workloads."
//       }
//     ],
//     technologies: [".NET 8", "MySQL", "Redis", "JWT", "Parquet", "Entity Framework"],
//     metrics: [
//       { label: "Data Records", value: "10M+" },
//       { label: "File Offerings", value: "28" },
//       { label: "Response Time", value: "<200ms" }
//     ]
//   },
//   "FII": {
//     title: "Financial Information Incorpration ",
//     description: "FII is a legacy financial data-entry system that I modernized and migrated to the .NET ecosystem. The application contains 44 data-entry screens and supports multiple financial sections while ensuring high performance, strong security, and centralized logic management.",
//     features: [
//       {
//         title: "Modernization of Legacy Application",
//         description: "Migrated an old legacy system to .NET MVC architecture, while keeping the UI responsive and interactive using jQuery."
//       },
//       {
//         title: "Unified Hub for 44 Screens",
//         description: "Built a single hub architecture that handles data flow and logic for all 44 screens, significantly reducing code duplication and improving maintainability."
//       },
//       {
//         title: "Supports 5 Financial Sections",
//         description: "Implemented structured workflows for: IPO (Initial Public Offerings) | PB (Put Bonds) | DC (Daily Card) | CB (Call Bonds) | WR (Weekly Reports)"
//       },
//       {
//         title: "Active Directory Authentication",
//         description: "Integrated AD-based authentication for secure corporate-level access control."
//       },
//       {
//         title: "Micro-Level User Access Control",
//         description: "Developed a granular permission system that restricts features, screens, and actions based on user roles and access levels."
//       },{
//         title: "User Management Module",
//         description: "Added a robust user management system to manage roles, permissions, and operational activities."
//       },{
//         title: "Generic DataTable Loading",
//         description: "Created reusable DataTable logic with dynamic column binding and server-side processing."
//       },{
//         title: "Database-Driven Validations",
//         description: "Built generic input validation rules that are fully configurable from the database and applied automatically across the UI."
//       }
//     ],
//     technologies: [".NET MVC Pattern (API + UI)", "jQuery", "SQL Server", "Entity Framework","Azure Authentication"],
//     metrics: [
//       { label: "Finalcial Data Entry", value: "100% -Accuracy" },
//       { label: "Data Entry Screens", value: "44 +" },
//       { label: "Response Time", value: "<200ms" }
//     ]
//   },
//   "IB Automation System": {
//     title: "IB Automation System",
//     description: "Automated bonds processing system that streamlines business operations and reduces manual intervention.",
//     features: [
//       {
//         title: "Automated Bond Processing",
//         description: "Fully automated workflow for processing bond transactions, reducing manual effort by 80% and eliminating human errors."
//       },
//       {
//         title: "Business Rules Engine",
//         description: "Configurable business rules engine that adapts to changing requirements without code modifications."
//       },
//       {
//         title: "Real-time Notifications",
//         description: "Instant alerts and notifications for critical events and exceptions in the bond processing workflow."
//       }
//     ],
//     technologies: ["C#", ".NET", "API Integration", "NPOI", "SQL Server"],
//     metrics: [
//       { label: "Time Saved", value: "80%" },
//       { label: "Error Reduction", value: "95%" },
//       { label: "Daily Transactions", value: "5000+" }
//     ]
//   },
//   "Healthcare Dashboard": {
//     title: "Healthcare Dashboard",
//     description: "Real-time analytics dashboard for hospital management with comprehensive data visualization and reporting capabilities.",
//     features: [
//       {
//         title: "Real-time Analytics",
//         description: "Live data visualization showing patient admissions, bed occupancy, staff allocation, and resource utilization."
//       },
//       {
//         title: "Custom Reports",
//         description: "Generate custom reports with flexible filters and export options in multiple formats."
//       },
//       {
//         title: "Interactive Visualizations",
//         description: "Dynamic charts and graphs with drill-down capabilities for detailed analysis."
//       }
//     ],
//     technologies: [".NET", "MySQL", "Chart.js", "SignalR", "Bootstrap"],
//     metrics: [
//       { label: "Real-time Updates", value: "< 1s" },
//       { label: "Active Users", value: "500+" },
//       { label: "Reports Generated", value: "10K+/mo" }
//     ]
//   }
// };

// // Content data
// const content = {
//   "theme": {
//     "primaryColor": "#4F46E5",
//     "secondaryColor": "#818CF8",
//     "backgroundColor": "#0f0f15",
//     "textColor": "#ffffff"
//   },
//   "sections": [
//     {
//       "type": "hero",
//       "title": "Hi, I'm Anushiya",
//       "subtitle": "Software Developer (.NET)",
//       "description": "Passionate about building scalable applications and solving complex problems with elegant code.",
//       "buttons": ["Download Resume", "Contact Me"]
//     },
//     {
//       "type": "about",
//       "title": "About Me",
//       "content": "I'm a dedicated software developer specializing in .NET technologies and database solutions. With a strong foundation in backend development and API design, I create efficient, maintainable systems that drive business value."
//     },
//     {
//       "type": "skills",
//       "title": "Technical Skills",
//       "items": ["C#", ".NET 8", "MySQL", "Redis", "NPOI", "API Integration", "JWT Authentication", "Entity Framework", "SQL Server", "RESTful APIs"]
//     },
//     {
//       "type": "experience",
//       "title": "Experience",
//       "items": [
//         {
//           "role": "Backend Developer",
//           "company": "Tech Solutions",
//           "period": "2022 - Present",
//           "description": "Developing enterprise-level APIs and database solutions"
//         },
//         {
//           "role": "Junior Developer",
//           "company": "Software Corp",
//           "period": "2020 - 2022",
//           "description": "Built scalable backend systems and implemented automation workflows"
//         }
//       ]
//     },
//     {
//       "type": "projects",
//       "title": "Featured Projects",
//       "items": [
//         { 
//           "name": "Symbol Master", 
//           "desc": "Dynamic SP filters with JWT authentication and Redis caching for optimal performance",
//           "tech": [".NET 8", "MySQL", "Redis"]
//         },
//         { 
//           "name": "FII", 
//           "desc": "FII is a legacy financial data-entry system that I modernized and migrated to the .NET ecosystem.",
//           "tech": [".NET", "SQL Server", "Azure Authentication"]
//         },
//         { 
//           "name": "IB Automation System", 
//           "desc": "Automated bonds processing system streamlining business operations",
//           "tech": ["C#", "API Integration", "NPOI"]
//         },
//         { 
//           "name": "Healthcare Dashboard", 
//           "desc": "Real-time analytics dashboard for hospital management with data visualization",
//           "tech": [".NET", "MySQL", "Charts.js"]
//         }
//       ]
//     },
//     {
//       "type": "contact",
//       "title": "Get In Touch",
//       "subtitle": "I'm always open to discussing new projects and opportunities.",
//        "social": [
//     { "name": "GitHub", "icon": "github", "url": "https://github.com/YOUR_GITHUB" },
//     { "name": "LinkedIn", "icon": "linkedin", "url": "https://www.linkedin.com/in/YOUR_LINKEDIN/" },
//     { "name": "Email", "icon": "mail", "url": "mailto:8525dharma@gmail.com" }
//   ]
//     }
//   ]
// };

// Project details data
const projectDetails = {
  "Market Insights Platform": {
    title: "Market Insights Platform - Research Analyst",
    description: "Platform to aggregate, analyze, and visualize market data, enabling actionable investment insights.",
    features: [
      {
        title: "Data Aggregation",
        description: "Collected financial data from multiple sources including APIs, CSVs, and web scraping to ensure comprehensive market coverage."
      },
      {
        title: "Quantitative Analysis",
        description: "Implemented statistical models and trend analysis to provide actionable insights for decision-making."
      },
      {
        title: "Interactive Dashboards",
        description: "Built dynamic dashboards with real-time charts, filtering, and drill-down analysis for market trends and portfolio tracking."
      }
    ],
    technologies: ["Excel", "Python", "SQL", "Power BI", "Tableau", "R"],
    metrics: [
      { label: "Market Datasets", value: "50+" },
      { label: "Analysis Reports", value: "100+ / mo" },
      { label: "Decision Accuracy", value: "90%" }
    ]
  },
  "Equity Research Portal": {
    title: "Equity Research Portal",
    description: "Centralized platform for managing research reports, company analysis, and investment recommendations.",
    features: [
      {
        title: "Company Profiling",
        description: "Maintained detailed company profiles with financial ratios, valuation metrics, and key highlights."
      },
      {
        title: "Report Automation",
        description: "Automated generation of research reports using predefined templates and dynamic data feeds."
      },
      {
        title: "Collaboration Tools",
        description: "Enabled analysts to share insights, comment on reports, and track research tasks efficiently."
      }
    ],
    technologies: ["Python", "SQL Server", "Power BI", "Excel"],
    metrics: [
      { label: "Companies Covered", value: "500+" },
      { label: "Reports Published", value: "200+ / mo" },
      { label: "Analyst Productivity", value: "85%" }
    ]
  },"Equity Research & Market Data Operations": {
  "title": "Equity Research & Market Data Operations",
  "description": "Comprehensive role involving equity research, global derivatives data management, real-time market monitoring, and analytical reporting.",
  
  "features": [
    {
      "title": "Global Exchange Coverage",
      "description": "Managed derivatives data for exchanges across the US, Europe, Asia-Pacific, Middle East, and Africa ensuring complete coverage of futures, options, and exchange-listed contracts."
    },
    {
      "title": "Market Data Research & Collection",
      "description": "Collected and maintained contract specifications, trading hours, session details, market holidays, auction windows, and settlement procedures aligned with exchange updates."
    },
    {
      "title": "Real-Time Market Monitoring",
      "description": "Tracked exchange circulars and notices to capture new listings, expiry changes, trading schedule adjustments, and regulatory updates, ensuring timely internal system updates."
    },
    {
      "title": "New Contract Onboarding",
      "description": "Researched newly introduced derivatives, gathered required data, validated information, and published into internal databases with zero coverage gaps."
    },
    {
      "title": "Daily Data Quality Checks",
      "description": "Performed daily validation of global market datasets, identified inconsistencies, coordinated fixes, and ensured delivery of high-quality, error-free data."
    },
    {
      "title": "Market & Financial Analysis",
      "description": "Conducted equity, commodity, and derivative research; monitored earnings, filings, and news; applied quantitative and qualitative techniques to deliver insights."
    },
    {
      "title": "Research Deliverables",
      "description": "Prepared market commentary, trend analyses, and investment outlook reports for internal teams and clients."
    }
  ],

  "technologies": [
    "Python",
    "SQL Server",
    "Power BI",
    "Excel",
    "Market Data Platforms",
    "Database Management"
  ],

  "metrics": [
    // { "label": "Global Exchanges Covered", "value": "50+ Regions" },
    // { "label": "Daily Data Processes", "value": "1000+ Contracts Validated" },
    // { "label": "New Contracts Onboarded", "value": "Hundreds Annually" },
    // { "label": "Research Outputs", "value": "Market Reports & Insights Delivered Regularly" }
  ]
}

};

// Content data
const content = {
  "theme": {
    "primaryColor": "#4F46E5",
    "secondaryColor": "#818CF8",
    "backgroundColor": "#0f0f15",
    "textColor": "#ffffff"
  },
  "sections": [
    {
      "type": "hero",
      "title": "Hi, I'm Ramya",
      "subtitle": "Research Analyst",
      "description": "Passionate about analyzing market data and providing actionable insights to drive informed investment decisions.",
      "buttons": ["Download Resume", "Contact Me"]
    },
    {
      "type": "about",
      "title": "About Me",
      "content": "I am a Research Analyst specializing in financial data analysis, market research, and data-driven decision-making. I combine quantitative skills and industry knowledge to produce meaningful insights for investment strategies."
    },{
      "type": "education",
      "title": "Education",
      "items": [
        {
          "degree": "M.Sc Information Technology",
          "institution": "Srimathi Indira Gandhi College",
          "year": "2015 - 2017",
          "location": "Trichy, Tamil Nadu"
        },
        {
          "degree": "B.Sc Information Technology",
          "institution": "Srimathi Indira Gandhi College",
          "year": "2012 - 2015",
          "location": "Trichy, Tamil Nadu"
}]},
    {
      "type": "skills",
      "title": "Technical Skills",
      "items": ["Excel", "Python", "MySQL", "Power BI","Data Analysis", "Report Writing", "Market Research",
        "Power Pivot",
"VLOOKUP","Xlookup","Hlookups","Match Index","VBA Excel"]
    },{
      "type": "certificates",
      "title": "Certifications",
      "items": [
        {
          "name": "SQL Beginner to Advanced For Data Professionals",
          "issuer": "Codebasics",
          "date": "Jul 2025",
          "credentialId": "CB-50-270358",
          "url": "https://codebasics.io/certificate/CB-50-270358"
        },
        {
          "name": "Get Job Ready: Power BI Data Analytics for All Levels 2.0",
          "issuer": "Codebasics",
          "date": "Sep 2024",
          "credentialId": "CB-49-270358",
          "url": "https://codebasics.io/certificate/CB-49-270358"
        },
        {
          "name": "Excel: Mother of Business Intelligence",
          "issuer": "Codebasics",
          "date": "Apr 2024",
          "credentialId": "CB-51-270358",
          "url": "https://codebasics.io/certificate/CB-51-270358"
        }
      ]
    },
    {
      "type": "experience",
      "title": "Experience",
      "items": [
        {
          "role": "Research Analyst",
          "company": "Exchange Data International",
          "period": "2022 - 2025",
          "description": "Conducting market research, analyzing trends, and producing actionable reports for investment decisions."
        },
        {
          "role": "Associate",
          "company": "Capgemini",
          "period": "Aug 2019 - Oct 2019",
          "description": "Conducting market research, analyzing trends, and producing actionable reports for investment decisions."
        },
        {
          "role": "Software Developer",
          "company": "Yokogawa India Limited",
          "period": "Jul 2018 - Jan 2019",
          "description": "Conducting market research, analyzing trends, and producing actionable reports for investment decisions."
        }
      ]
    },
    {
      "type": "projects",
      "title": "Featured Projects",
      "items": [
        // { 
        //   "name": "Market Insights Platform", 
        //   "desc": "Aggregated financial datasets and created dashboards for investment decisions",
        //   "tech": ["Python", "SQL", "Power BI"]
        // },
        {
"name": "Equity Research & Market Data Operations",
  "desc": "Managed global exchange data, performed equity/derivative research, and built automated research workflows.",
  "tech": ["Python", "SQL Server", "Power BI", "Excel"],
        }
        //,
        // { 
        //   "name": "Equity Research Portal", 
        //   "desc": "Automated research reports and managed company profiles for portfolio analysis",
        //   "tech": ["Python", "SQL Server", "Excel"]
        // }
      ]
    },
    {
      "type": "contact",
      "title": "Get In Touch",
      "subtitle": "I'm always open to discussing research projects or collaboration opportunities.",
      "social": [
        { "name": "GitHub", "icon": "github", "url": "https://github.com/Ramya-Narayanan14" },
        { "name": "LinkedIn", "icon": "linkedin", "url": "https://www.linkedin.com/in/ramya-n-14r/" },
        { "name": "ramya.analyst14@gmail.com", "icon": "mail", "url": "mailto:ramya.analyst14@gmail.com" },
        { "name": "8110903430", "icon": "phone", "url": "" },
      ]
    }
  ]
};

const downloadResume = () => {
  // Replace with the actual URL of your resume file (can be local in /public folder)
  const resumeUrl = '/N_Ramya_Analyst.pdf';
  const link = document.createElement('a');
  link.href = resumeUrl;
  link.download = 'N_Ramya_Analyst.pdf'; // filename for download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
// Hero Component
// Hero Component
function Hero({ data }) {
  const scrollToContact = () => {
    const contactSection = document.querySelector('.contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">👋 Welcome to my portfolio</div>
          <h1 className="hero-title gradient-text">{data.title}</h1>
          <p className="hero-subtitle">{data.subtitle}</p>
          <p className="hero-description">{data.description}</p>
          <div className="hero-buttons">
            {data.buttons.map((btn, i) => (
              <button 
  key={i} 
  className={i === 0 ? 'btn-primary' : 'btn-secondary'}
  onClick={i === 0 ? downloadResume : i === 1 ? scrollToContact : undefined}
>
  {btn}
</button>
            ))}
          </div>
        </div>
        <div className="hero-decoration">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
        </div>
      </div>
    </section>
  );
}
// function Hero({ data }) {
//   return (
//     <section className="hero-section">
//       <div className="container">
//         <div className="hero-content">
//           <div className="hero-badge">👋 Welcome to my portfolio</div>
//           <h1 className="hero-title gradient-text">{data.title}</h1>
//           <p className="hero-subtitle">{data.subtitle}</p>
//           <p className="hero-description">{data.description}</p>
//           <div className="hero-buttons">
//             {data.buttons.map((btn, i) => (
//               <button key={i} className={i === 0 ? 'btn-primary' : 'btn-secondary'}>
//                 {btn}
//               </button>
//             ))}
//           </div>
//         </div>
//         <div className="hero-decoration">
//           <div className="floating-shape shape-1"></div>
//           <div className="floating-shape shape-2"></div>
//           <div className="floating-shape shape-3"></div>
//         </div>
//       </div>
//     </section>
//   );
// }

function Education({ data }) {
  return (
    <section className="education-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="education-timeline">
          {data.items.map((edu, i) => (
            <div key={i} className="education-item glass-card">
              <div className="education-icon">🎓</div>
              <div className="education-content">
                <h3 className="education-degree">{edu.degree}</h3>
                <h4 className="education-institution">{edu.institution}</h4>
                <div className="education-meta">
                  <span className="education-year">📅 {edu.year}</span>
                  <span className="education-location">📍 {edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Component
function About({ data }) {
  return (
    <section className="about-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="about-content glass-card">
          <p>{data.content}</p>
        </div>
      </div>
    </section>
  );
}

// Skills Component
function Skills({ data }) {
  return (
    <section className="skills-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="skills-grid">
          {data.items.map((skill, i) => (
            <div key={i} className="skill-card glass-card">
              <span className="skill-icon">⚡</span>
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Certificates({ data }) {
  const handleRedirect = (url) => {
    if (!url) return;
    window.open(url, "_blank");  // open in new tab
  };
  return (
    <section className="certificates-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="certificates-grid">
          {data.items.map((cert, i) => (
            <div key={i} className="certificate-card glass-card">
              <div className="certificate-badge">
                <span className="badge-icon">🏆</span>
              </div>
              <div className="certificate-content">
                <h3 className="certificate-name">{cert.name}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <div className="certificate-meta">
                  <span className="certificate-date">📅 {cert.date}</span>
                  <span className="certificate-id">🔖 {cert.credentialId}</span>
                </div>
              </div>
              <button className="certificate-verify" key={i} 
              onClick={() => handleRedirect(cert.url)}>Verify →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Experience Component
function Experience({ data }) {
  return (
    <section className="experience-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="experience-timeline">
          {data.items.map((exp, i) => (
            <div key={i} className="experience-item glass-card">
              <div className="experience-header">
                <h3>{exp.role}</h3>
                <span className="experience-period">{exp.period}</span>
              </div>
              <h4 className="experience-company">{exp.company}</h4>
              <p className="experience-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects Component
function Projects({ data }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleViewDetails = (projectName) => {
    setSelectedProject(projectName);
  };

  const handleBack = () => {
    setSelectedProject(null);
  };

  if (selectedProject) {
    return <ProjectDetail projectName={selectedProject} onBack={handleBack} />;
  }

  return (
    <section className="projects-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <div className="projects-grid">
          {data.items.map((project, i) => (
            <div key={i} className="project-card glass-card">
              <div className="project-header">
                <h3>{project.name}</h3>
              </div>
              <p className="project-description">{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((tech, j) => (
                  <span key={j} className="tech-tag">{tech}</span>
                ))}
              </div>
              <button 
                className="project-link"
                onClick={() => handleViewDetails(project.name)}
              >
                View Details →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Project Detail Component
function ProjectDetail({ projectName, onBack }) {
  const project = projectDetails[projectName];

  if (!project) {
    return (
      <section className="project-detail-section">
        <div className="container">
          <button className="back-button" onClick={onBack}>
            ← Back to Projects
          </button>
          <p>Project details not found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail-section">
      <div className="container">
        <button className="back-button glass-card" onClick={onBack}>
          ← Back to Projects
        </button>
        
        <div className="project-detail-content">
          <h1 className="project-detail-title gradient-text">{project.title}</h1>
          <p className="project-detail-description">{project.description}</p>

          {/* Technologies */}
          <div className="project-detail-tech">
            <h3>Technologies Used</h3>
            <div className="tech-list">
              {project.technologies.map((tech, i) => (
                <span key={i} className="tech-badge glass-card">{tech}</span>
              ))}
            </div>
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="project-metrics">
              {project.metrics.map((metric, i) => (
                <div key={i} className="metric-card glass-card">
                  <div className="metric-value gradient-text">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Features */}
          <div className="project-features">
            <h2 className="features-title">Key Features</h2>
            <div className="features-list">
              {project.features.map((feature, i) => (
                <div key={i} className="feature-card glass-card">
                  <div className="feature-number">{String(i + 1).padStart(2, '0')}</div>
                  <div className="feature-content">
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// // Contact Component

function Contact({ data }) {
  const handleRedirect = (url) => {
    if (!url) return;
    window.open(url, "_blank");  // open in new tab
  };

  return (
    <section className="contact-section">
      <div className="container">
        <h2 className="section-title gradient-text">{data.title}</h2>
        <p className="contact-subtitle">{data.subtitle}</p>

        <div className="social-links">
          {data.social.map((social, i) => (
            <button 
              key={i} 
              className="social-button glass-card"
              onClick={() => handleRedirect(social.url)}
            >
              <span className="social-icon">
                {social.icon === "github" && "📱"}
                {social.icon === "linkedin" && "💼"}
                {social.icon === "mail" && "✉️"}
                {social.icon === "phone" && "📞"}
              </span>
              <span>{social.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}


// function Contact({ data }) {
//   return (
//     <section className="contact-section">
//       <div className="container">
//         <h2 className="section-title gradient-text">{data.title}</h2>
//         <p className="contact-subtitle">{data.subtitle}</p>
//         <div className="social-links">
//           {data.social.map((social, i) => (
//             <button key={i} className="social-button glass-card">
//               <span className="social-icon">
//                 {social.icon === 'github' && '📱'}
//                 {social.icon === 'linkedin' && '💼'}
//                 {social.icon === 'mail' && '✉️'}
//               </span>
//               <span>{social.name}</span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Ramya. Built with React & passion.</p>
      </div>
    </footer>
  );
}

// Section Renderer
function SectionRenderer({ section }) {
  const components = {
    hero: Hero,
    about: About,
    education: Education,
    skills: Skills,
    certificates: Certificates,
    experience: Experience,
    projects: Projects,
    contact: Contact
  };

  const Component = components[section.type];
  if (!Component) return null;

  return <Component data={section} />;
}

// Main App
export default function App() {
  const { theme, sections } = content;

  useEffect(() => {
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }, []);

  return (
    <div className="app">
      <style>{`
        /* ============================= */
        /* PROJECT DETAIL PAGE */
        /* ============================= */
        .project-detail-section {
          padding: 3rem 0 5rem;
          animation: fadeUp 0.8s ease;
          min-height: 100vh;
        }

        .back-button {
          padding: 12px 24px;
          margin-bottom: 3rem;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          color: var(--textColor);
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .back-button:hover {
          transform: translateX(-5px);
          color: var(--primaryColor);
        }

        .project-detail-content {
          max-width: 900px;
          margin: 0 auto;
        }

        .project-detail-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900;
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }

        .project-detail-description {
          font-size: 1.3rem;
          line-height: 1.8;
          opacity: 0.9;
          margin-bottom: 3rem;
        }

        .project-detail-tech {
          margin-bottom: 3rem;
        }

        .project-detail-tech h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }

        .tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .tech-badge {
          padding: 12px 24px;
          font-size: 1rem;
          font-weight: 600;
        }

        .project-metrics {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .metric-card {
          padding: 2rem;
          text-align: center;
        }

        .metric-value {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
        }

        .metric-label {
          font-size: 1rem;
          opacity: 0.8;
          font-weight: 500;
        }

        .features-title {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 2rem;
          text-align: center;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .feature-card {
          padding: 2.5rem;
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }

        .feature-number {
          font-size: 3rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primaryColor), var(--secondaryColor));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
          flex-shrink: 0;
        }

        .feature-content {
          flex: 1;
        }

        .feature-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--textColor);
        }

        .feature-description {
          font-size: 1.1rem;
          line-height: 1.7;
          opacity: 0.85;
        }

        /* ============================= */
        /* VARIABLES & RESET */
        /* ============================= */
        :root {
          --primaryColor: #4F46E5;
          --secondaryColor: #818CF8;
          --backgroundColor: #0f0f15;
          --textColor: #0b0202ff;
          --glass: rgba(255,255,255,0.06);
          --border: rgba(255,255,255,0.1);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: var(--backgroundColor);
          color: var(--textColor);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        .app {
          min-height: 100vh;
        }

        .container {
          width: min(90%, 1200px);
          margin: 0 auto;
          padding: 0 20px;
        }

        /* ============================= */
        /* ANIMATIONS */
        /* ============================= */
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ============================= */
        /* UTILITIES */
        /* ============================= */
        .gradient-text {
          background: linear-gradient(135deg, var(--primaryColor), var(--secondaryColor));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-card {
          background: var(--glass);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .glass-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255,255,255,0.2);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          text-align: center;
          margin-bottom: 3rem;
          letter-spacing: -1px;
        }

        /* ============================= */
        /* HERO SECTION */
        /* ============================= */
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 2rem 0;
        }

        .hero-content {
          text-align: center;
          animation: fadeUp 1s ease;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 20px;
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 50px;
          font-size: 0.9rem;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
        }

        .hero-title {
          font-size: clamp(2.5rem, 8vw, 5rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -2px;
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          opacity: 0.9;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .hero-description {
          font-size: clamp(1rem, 2vw, 1.2rem);
          opacity: 0.7;
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary, .btn-secondary {
          padding: 15px 35px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--primaryColor), var(--secondaryColor));
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(79, 70, 229, 0.4);
        }

        .btn-secondary {
          background: transparent;
          border: 2px solid var(--primaryColor);
          color: var(--textColor);
        }

        .btn-secondary:hover {
          background: var(--glass);
          transform: translateY(-3px);
        }

        .hero-decoration {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 1;
        }

        .floating-shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          background: var(--primaryColor);
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 200px;
          height: 200px;
          background: var(--secondaryColor);
          bottom: 20%;
          right: 15%;
          animation-delay: 1s;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          background: var(--primaryColor);
          top: 50%;
          right: 20%;
          animation-delay: 2s;
        }

        /* ============================= */
        /* ABOUT SECTION */
        /* ============================= */
        .about-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .about-content {
          padding: 3rem;
          font-size: 1.2rem;
          line-height: 1.8;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }
          /* ============================= */
        /* EDUCATION SECTION */
        /* ============================= */
        .education-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .education-timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .education-item {
          padding: 2rem;
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }

        .education-icon {
          font-size: 3rem;
          flex-shrink: 0;
        }

        .education-content {
          flex: 1;
        }

        .education-degree {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--textColor);
        }

        .education-institution {
          font-size: 1.2rem;
          color: var(--secondaryColor);
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .education-meta {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          font-size: 1rem;
          opacity: 0.8;
        }

        .education-year,
        .education-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }


        /* ============================= */
        /* SKILLS SECTION */
        /* ============================= */
        .skills-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1.5rem;
        }

        .skill-card {
          padding: 2rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.8rem;
        }

        .skill-icon {
          font-size: 2rem;
        }

        .skill-name {
          font-weight: 600;
          font-size: 1.1rem;
        }

        /* ============================= */
        /* CERTIFICATES SECTION */
        /* ============================= */
        .certificates-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .certificates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .certificate-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .certificate-card::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, var(--primaryColor), var(--secondaryColor));
          opacity: 0.1;
          border-radius: 0 20px 0 100%;
        }

        .certificate-badge {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--primaryColor), var(--secondaryColor));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
        }

        .certificate-content {
          flex: 1;
        }

        .certificate-name {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          line-height: 1.4;
        }

        .certificate-issuer {
          color: var(--secondaryColor);
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .certificate-meta {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.95rem;
          opacity: 0.8;
        }

        .certificate-date,
        .certificate-id {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .certificate-verify {
          align-self: flex-start;
          padding: 8px 20px;
          background: transparent;
          border: 1px solid var(--primaryColor);
          color: var(--primaryColor);
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .certificate-verify:hover {
          background: var(--primaryColor);
          color: white;
          transform: translateX(5px);
        }

        /* ============================= */
        /* EXPERIENCE SECTION */
        /* ============================= */
        .experience-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .experience-timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .experience-item {
          padding: 2rem;
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .experience-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .experience-period {
          background: var(--glass);
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.9rem;
          white-space: nowrap;
        }

        .experience-company {
          color: var(--secondaryColor);
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }

        .experience-description {
          opacity: 0.8;
          line-height: 1.6;
        }

        /* ============================= */
        /* PROJECTS SECTION */
        /* ============================= */
        .projects-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .project-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .project-description {
          opacity: 0.8;
          line-height: 1.6;
          flex-grow: 1;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-tag {
          background: var(--glass);
          padding: 5px 12px;
          border-radius: 15px;
          font-size: 0.85rem;
          border: 1px solid var(--border);
        }

        .project-link {
          align-self: flex-start;
          padding: 10px 20px;
          background: transparent;
          border: 1px solid var(--primaryColor);
          color: var(--primaryColor);
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .project-link:hover {
          background: var(--primaryColor);
          color: white;
          transform: translateX(5px);
        }

        /* ============================= */
        /* CONTACT SECTION */
        /* ============================= */
        .contact-section {
          padding: 5rem 0;
          animation: fadeUp 1s ease;
        }

        .contact-subtitle {
          text-align: center;
          font-size: 1.2rem;
          opacity: 0.8;
          margin-bottom: 3rem;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .social-button {
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          border: none;
          cursor: pointer;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--textColor);
        }

        .social-icon {
          font-size: 1.8rem;
        }

        /* ============================= */
        /* FOOTER */
        /* ============================= */
        .footer {
          padding: 2rem 0;
          text-align: center;
          border-top: 1px solid var(--border);
          opacity: 0.6;
        }

        /* ============================= */
        /* RESPONSIVE */
        /* ============================= */
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .experience-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .about-content {
            padding: 2rem;
            font-size: 1.1rem;
          }

          .floating-shape {
            display: none;
          }

          .feature-card {
            flex-direction: column;
            padding: 2rem;
          }

          .feature-number {
            font-size: 2rem;
          }

          .project-metrics {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 0 15px;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn-primary, .btn-secondary {
            width: 100%;
          }

          .skill-card {
            padding: 1.5rem 1rem;
          }

          .project-card, .experience-item {
            padding: 1.5rem;
          }
        }
      `}</style>

      {sections.map((section, index) => (
        <SectionRenderer key={index} section={section} />
      ))}
      
      <Footer />
    </div>
  );
}


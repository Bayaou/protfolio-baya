import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Crop Yield Prediction",
    description: "Machine learning project for predicting crop yield using environmental and agricultural data.",
    image: "/projects/crop.png",
    tags: ["Python", "Random-Forset", "Lasso Regression", "Scikit-learn", "Pandas", "TensorFlow"],
    link: "https://crop-yield-prediction-bu.streamlit.app",
    github: "https://github.com/Bayaou/Crop-Yield-Prediction-",
    pinned: true,
  },
  {
    title: "Instagram Fake Profile Detector",
    description: "Machine learning system for detecting fake Instagram accounts using classification algorithms.",
    image: "/projects/fake acc.png",
    tags: ["Python", "XGBoost", "Random-Forset", "Scikit-learn", "Pandas", "NumPy"],
    link: "https://instagram-fake-profile-detector-bu.streamlit.app",
    github: "https://github.com/Bayaou/Instagram-Fake-Profile-Detector",
    pinned: true,
  },
  {
    title: "House Price Prediction",
    description: "End-to-end Machine Learning project for house price prediction, featuring data preprocessing, feature engineering, model comparison, and an interactive Streamlit dashboard.",
    image: "/projects/home.png",
    tags: ["Python", "Linerregresion", "Random-Forset", "Scikit-learn", "Pandas", "NumPy"],
    link: "https://house-price-prediction-bu.streamlit.app",
    github: "https://github.com/Bayaou/House-Price-Prediction",
    pinned: true,
  },
  {
    title: "ING Service NAFTAL Public",
    description: "Internal web app for NAFTAL spa to manage IT equipment across multiple locations and handle technical reclamations. Built with Laravel, Tailwind CSS, JavaScript, and MySQL, it provides role-based dashboards, CRUD operations, and complaint tracking to support daily IT operations.",
    image: "/projects/naftal.png",
    tags: ["Laravel", "Tailwind", "JavaScript", "MySQL"],
    link: "#",
    github: "https://github.com/Bayaou/-ING-Service-NAFTAL-",
    pinned: true,
  },
  {
    title: "Stroke Risk Analyzer Dashboard",
    description: "A visualization dashboard for the Stroke Risk Analyzer dataset.",
    image: "/projects/strok.png",
    tags: ["React", "D3.js", "Python", "Flask"],
    link: "#",
    github: "https://github.com/Bayaou/-Stroke-Risk-Analyzer-Dashbord",
    pinned: true,
  },
];

// Static tag colors - diverse colors for different technologies
const tagColors = {
  // Frontend
  React: "#61DAFB",
  "Next.js": "#000000",
  Tailwind: "#06B6D4",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  "D3.js": "#F9A03C",
  
  // Backend
  "Node.js": "#339933",
  Python: "#3776AB",
  Laravel: "#FF2D20",
  Flask: "#000000",
  FastAPI: "#009688",
  
  // Databases
  PostgreSQL: "#336791",
  MySQL: "#4479A1",
  MongoDB: "#47A248",
  Redis: "#DC382D",
  
  // ML/AI
  TensorFlow: "#FF6F00",
  "Scikit-learn": "#F7931E",
  Pandas: "#150458",
  NumPy: "#013243",
  "Random-Forset": "#ff008c",
  "Lasso Regression": "#24abd8",
  XGBoost: "#24d82d",
  "Linerregresion": "#111b4b",
  
  // Others
  Docker: "#2496ED",
  AWS: "#FF9900",
  Stripe: "#635BFF",
  "Socket.io": "#010101",
  Prisma: "#2D3748",
  Jest: "#C21325",
  Cypress: "#17202C",
  Figma: "#F24E1E",
  Git: "#F05032",
  "GitHub Actions": "#2088FF",
};

const getTagColor = (tagName) => {
  return tagColors[tagName] || "#a78bfa"; // Fallback to purple
};

export const Projects = () => {
  // Show all projects (removed the filter that limited to 4)
  const displayProjects = projects;

  return (
    <section 
      id="projects" 
      className="py-32 relative overflow-hidden"
      style={{ backgroundColor: '#0a0a0a', color: 'white' }}
    >
      {/* Bg glows - Pastel pink */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span 
            className="text-sm font-medium tracking-wider uppercase animate-fade-in"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            Featured Work
          </span>
          <h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100"
            style={{ color: 'rgba(255,255,255,0.9)' }}
          >
            Projects that
            <span className="font-serif italic font-normal text-primary glow-text">
              {" "}make an impact.
            </span>
          </h2>
          <p 
            className="text-muted-foreground animate-fade-in animation-delay-200"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid - Shows ALL projects */}
        <div className="grid md:grid-cols-2 gap-8">
          {displayProjects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{
                animationDelay: `${(idx + 1) * 100}ms`,
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                  }}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<span style="font-size:60px">🚀</span>';
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: '60px' }}>🚀</span>
                  )}
                </div>
                
                <div 
                  className="absolute inset-0 
                  bg-gradient-to-t from-card via-card/50
                  to-transparent opacity-60"
                />
                
                {/* Overlay Links - Pastel pink hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.pinned && (
                    <svg 
                      className="w-4 h-4 text-primary fill-primary" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M16 12.75V19.5L12 21.75L8 19.5V12.75L2 9.75V7.5L12 3.75L22 7.5V9.75L16 12.75Z" />
                    </svg>
                  )}
                </div>
                <p 
                  className="text-muted-foreground text-sm"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 rounded-full text-xs font-medium text-white transition-all duration-300 hover:scale-105"
                      style={{ 
                        backgroundColor: getTagColor(tag),
                        opacity: 0.9 
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
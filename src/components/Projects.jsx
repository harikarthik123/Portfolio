import { useState } from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);

  const projects = [
    {
      title: "Real-Time Bus Tracking Application",
      description: "A comprehensive real-time bus tracking system that provides live location updates, route optimization, and ETA predictions. Built with modern web technologies to ensure seamless user experience and accurate tracking capabilities.",
      features: [
        "Real-time GPS tracking and location updates",
        "Interactive map visualization with route display",
        "ETA predictions based on traffic conditions",
        "Multi-bus tracking with color-coded routes",
        "User-friendly dashboard with bus status indicators",
        "Mobile-responsive design for on-the-go access"
      ],
      tech: ["React", "Node.js", "WebSocket", "Google Maps API", "MongoDB", "Express"],
      github: "https://github.com/your-repo/bus-tracking",
      demo: "https://your-demo.com/bus-tracking"
    },
    {
      title: "Student Portal - Pass Management System",
      description: "A comprehensive student portal system for managing various types of passes including outpass and gatepass. Streamlines the approval process with role-based access control, real-time notifications, and digital pass generation.",
      features: [
        "Outpass management for student leave requests",
        "Gatepass system for campus entry/exit tracking",
        "Role-based access control (Student, Warden, Admin)",
        "Real-time approval workflow with notifications",
        "Digital pass generation with QR codes",
        "Pass history and analytics dashboard",
        "Email and SMS notifications for status updates",
        "Mobile-responsive interface for easy access"
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT Authentication", "QR Code Generator", "Nodemailer"],
      github: "https://github.com/your-repo/student-portal",
      demo: "https://your-demo.com/student-portal"
    },
    {
      title: "Netflix Clone - Streaming Platform",
      description: "A full-featured Netflix clone with video streaming capabilities, user authentication, personalized recommendations, and a modern UI/UX. Includes movie browsing, search functionality, and watchlist features.",
      features: [
        "Video streaming with multiple quality options",
        "User authentication and profile management",
        "Personalized content recommendations",
        "Advanced search and filtering system",
        "Watchlist and favorites functionality",
        "Movie/TV show details with trailers",
        "Responsive design for all devices",
        "Smooth video playback with buffering optimization"
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "Video.js", "TMDB API", "Firebase Auth", "Stripe"],
      github: "https://github.com/your-repo/netflix-clone",
      demo: "https://your-demo.com/netflix-clone"
    },
    {
      title: "Resume Analyzer with Ollama Llama2",
      description: "An intelligent resume analysis tool powered by Ollama's Llama2 model. Provides detailed resume insights, ATS compatibility scoring, skill extraction, and personalized improvement suggestions using local AI processing.",
      features: [
        "AI-powered resume parsing and analysis using Llama2",
        "ATS compatibility scoring and optimization tips",
        "Skill extraction and keyword analysis",
        "Resume strength and weakness identification",
        "Personalized improvement recommendations",
        "Multiple resume format support (PDF, DOCX)",
        "Local AI processing with Ollama integration",
        "Detailed analytics and insights dashboard"
      ],
      tech: ["React", "Python", "Ollama", "Llama2", "FastAPI", "PDF Parser", "NLP", "Flask"],
      github: "https://github.com/your-repo/resume-analyzer",
      demo: "https://your-demo.com/resume-analyzer"
    },
    {
      title: "Audio Transcription & Translation Platform",
      description: "An advanced AI-powered platform that converts audio to text and provides real-time translation in multiple languages. Features high accuracy speech recognition and seamless translation capabilities for global communication.",
      features: [
        "Real-time audio transcription with high accuracy",
        "Multi-language translation support (50+ languages)",
        "Speaker identification and diarization",
        "Export transcripts in multiple formats (PDF, DOCX, TXT)",
        "Audio playback with synchronized text highlighting",
        "Cloud storage for transcript history",
        "Batch processing for multiple audio files"
      ],
      tech: ["React", "Python", "OpenAI Whisper API", "Google Translate API", "FFmpeg", "AWS S3"],
      github: "https://github.com/your-repo/audio-transcription",
      demo: "https://your-demo.com/transcription"
    },
    {
      title: "AI Mock Interview Platform with Resume Analyzer",
      description: "An intelligent interview preparation platform that combines AI-powered mock interviews with comprehensive resume analysis. Helps candidates prepare effectively by providing personalized feedback and interview practice sessions.",
      features: [
        "AI-powered mock interviews with real-time feedback",
        "Resume parsing and analysis with ATS compatibility check",
        "Personalized interview questions based on job description",
        "Performance analytics and improvement suggestions",
        "Video recording and playback for self-review",
        "Industry-specific interview scenarios",
        "Resume optimization recommendations",
        "Skill gap analysis and learning path suggestions"
      ],
      tech: ["React", "Node.js", "OpenAI GPT-4", "TensorFlow", "WebRTC", "MongoDB", "Express"],
      github: "https://github.com/your-repo/ai-interview",
      demo: "https://your-demo.com/interview-platform"
    }
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="projects" className="fade-in projects-section">
      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Featured Projects
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          Explore my latest work showcasing innovative solutions and cutting-edge technologies
        </motion.p>

        <div className="projects-grid">
      {projects.map((proj, idx) => (
            <motion.div
          key={idx}
              className={`project-card ${openIndex === idx ? "active" : ""}`}
          onClick={() => toggle(idx)}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
        >
              <div className="project-header">
          <h3>{proj.title}</h3>
                <span className="project-toggle">{openIndex === idx ? "−" : "+"}</span>
              </div>

          <div
            className={
              openIndex === idx
                ? "project-dropdown open"
                : "project-dropdown"
            }
          >
                <p className="project-description">{proj.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {proj.features.map((feature, fIdx) => (
                      <li key={fIdx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  <h4>Technologies Used:</h4>
                  <div className="tech-tags">
                    {proj.tech.map((tech, tIdx) => (
                      <span key={tIdx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

            <div className="project-links">
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="project-link github">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View Code
                  </a>
                  <a href={proj.demo} target="_blank" rel="noopener noreferrer" className="project-link demo">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
            </div>
          </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

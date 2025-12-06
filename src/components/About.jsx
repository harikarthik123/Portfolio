import { motion } from "framer-motion";

export default function About() {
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="slide-left about-section">
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          About Me
        </motion.h2>
        
        <motion.div className="about-content" variants={itemVariants}>
          <div className="about-text">
            <p className="about-intro">
              I'm <span className="highlight">Hari</span>, a passionate and innovative full-stack developer 
              with a strong focus on creating exceptional user experiences through modern web technologies 
              and cutting-edge solutions.
            </p>
            
            <p>
              With expertise in React, Node.js, and various AI/ML technologies, I specialize in building 
              scalable applications that solve real-world problems. My journey in software development 
              has been driven by a curiosity to explore new technologies and a commitment to writing 
              clean, maintainable code.
            </p>
            
            <p>
              I have hands-on experience developing complex applications including real-time tracking systems, 
              AI-powered platforms, and intelligent interview preparation tools. Each project has taught me 
              valuable lessons about architecture, performance optimization, and user-centric design.
            </p>
          </div>

          <div className="about-stats">
            <motion.div 
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects Completed</div>
            </motion.div>
            
            <motion.div 
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-number">5+</div>
              <div className="stat-label">Technologies Mastered</div>
            </motion.div>
            
            <motion.div 
              className="stat-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-number">100%</div>
              <div className="stat-label">Dedication</div>
            </motion.div>
          </div>

          <div className="about-passion">
            <h3>What Drives Me</h3>
            <p>
              I'm passionate about leveraging technology to create solutions that make a difference. 
              Whether it's building real-time applications that improve daily commutes, developing AI 
              tools that break language barriers, or creating platforms that help people advance their 
              careers, I believe in the power of code to transform lives.
            </p>
            <p>
              When I'm not coding, I enjoy staying updated with the latest tech trends, contributing to 
              open-source projects, and continuously learning new frameworks and tools to expand my 
              skill set.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

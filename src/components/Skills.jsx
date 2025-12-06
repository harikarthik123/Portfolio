import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        "React",
        "JavaScript",
        "TypeScript",
        "HTML5/CSS3",
        "Tailwind CSS",
        "Framer Motion",
       
      ]
    },
    {
      category: "Backend Development",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "WebSocket",
        "MongoDB",
        
      ]
    },
    {
      category: "AI & Machine Learning",
      skills: [
        
        "Python",
        "NLP",
        "Speech Recognition",
        "Ollama",
        "Llama2",
        
      ]
    },
    {
      category: "Tools & Technologies",
      skills: [
        "Git/GitHub",
        
        "Firebase",
        
      ]
    },
    {
      category: "UI/UX Design",
      skills: [
        "Figma",
        
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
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
    <section id="skills" className="slide-right skills-section">
      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Skills & Expertise
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          A comprehensive toolkit for building modern, scalable applications
        </motion.p>

        <div className="skills-grid">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              className="skill-category"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIdx * 0.05, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

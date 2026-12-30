
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Lightbulb, Users } from 'lucide-react';

const About: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 },
    transition: { duration: 0.6 },
  };

  return (
    <section className="about" ref={ref}>
      <div className="container">
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="section-header"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Engineering depth, systems thinking, and a builder's curiosity
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.4 }}
            className="about-text"
          >
            <p>
              I'm a passionate engineer currently working at IBM, where I contribute to cutting-edge
              enterprise solutions. My journey in technology spans full-stack development, cloud
              technologies and production infrastructure — and I'm at my best on problems that cross
              teams, layers and systems.
            </p>
            <p>
              Before enterprise software I ran multi-site networks and data centres, then joined an
              early-stage AI SaaS as a founding engineer. That path is why I debug the whole system
              rather than one layer of it, and why I'm at home owning work end to end — from the first
              vague question to a reliable outcome. I'm also continuously developing a technology and
              innovation practice — hands-on learning and prototyping that serves as an extension of
              how best I can drive work.
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.6 }}
            className="about-highlights"
          >
            <div className="highlight-item">
              <Code className="highlight-icon" />
              <div>
                <h4>Software Engineering</h4>
                <p>Full-stack development across modern frameworks and cloud technologies</p>
              </div>
            </div>
            
            <div className="highlight-item">
              <Lightbulb className="highlight-icon" />
              <div>
                <h4>Systems Thinking</h4>
                <p>From networks and data centres to cloud software, debugging the whole stack</p>
              </div>
            </div>
            
            <div className="highlight-item">
              <Users className="highlight-icon" />
              <div>
                <h4>Cross-functional Delivery</h4>
                <p>Working across teams to take ambiguous problems to shipped outcomes</p>
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

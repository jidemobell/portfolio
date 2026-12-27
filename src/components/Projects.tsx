import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    name: 'Locket',
    url: 'https://atensaiadmin.github.io/locket/',
    icon: '/project-icons/locket.svg',
    description: 'A self-hosted control plane for monitoring and operating PocketBase instances.',
  },
  {
    name: 'Bauta',
    url: 'https://bautaui.pages.dev/',
    icon: '/project-icons/bauta.svg',
    description: 'Embeddable blog discussions with masked identities and creator moderation.',
  },
  // {
  //   name: 'Packet Cruise',
  //   url: 'https://packetcruise.pages.dev/',
  //   icon: '/project-icons/packet-cruise.svg',
  //   description: 'An interactive learning journey through networking, from switching to future fabrics.',
  // },
  {
    name: 'Packet Cruise Studio',
    url: 'https://packetcruise.com',
    icon: '/project-icons/packet-cruise-studio.svg',
    description: 'A browser bench for network engineering ideas — cable a topology, ping across it, and read the decision each device made.',
  },
  {
    name: 'Lemma',
    url: 'https://lemma.atensai.com',
    icon: '/project-icons/lemma.svg',
    description: 'A local-first research workspace — follow a question from idea to evidence to a checked claim.',
  },
];

const Projects: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section className="projects-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-subtitle">
            Products and tools built across software, research and networking.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
            >
              <div className="project-card-top">
                <span className="project-icon">
                  <img src={project.icon} alt="" loading="lazy" />
                </span>
                <ExternalLink className="project-external-icon" size={18} aria-hidden="true" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import styles from './Projects.module.css'

const projects = [
    {
        title: 'Smart Face Attendance System',
        description: 'A smart face attendance system using ResNet50 for face embeddings, YOLOv8 for real-time face detection, and CNN for advanced facial recognition. Features include live video streaming and automatic attendance marking.',
        tech: ['Python', 'ResNet50', 'YOLOv8'],
        image: 'https://placehold.co/600x400/1e1e1e/FFF?text=Face+AI', // Placeholder
        github: 'https://github.com/Madhankumar11-afk/smart-face-attendance-system',
        demo: 'https://github.com/Madhankumar11-afk/smart-face-attendance-system'
    },
    {
        title: 'Weather Dataset Reader',
        description: 'Java application capable of reading weather data stored in CSV format, processing user input, retrieving accurate weather information using OOP, Collections, and Serialization techniques.',
        tech: ['Java', 'OOP', 'CSV', 'Collections'],
        image: 'https://placehold.co/600x400/1e1e1e/FFF?text=Weather+App', // Placeholder
        github: '/api/github',
        demo: '#'
    }
]

const Projects = () => {
    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={project.image} alt={project.title} />
                                <div className={styles.overlay}>
                                    <a href={project.github} className={styles.link}><Github /> Code</a>
                                    <a href={project.demo} className={styles.link}><ExternalLink /> Demo</a>
                                </div>
                            </div>
                            <div className={styles.content}>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className={styles.tags}>
                                    {project.tech.map(tech => (
                                        <span key={tech} className={styles.tag}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects

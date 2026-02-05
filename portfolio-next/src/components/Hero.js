'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import styles from './Hero.module.css'

const Hero = () => {
    return (
        <section id="hero" className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        className={styles.greeting}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Hello there, I'm
                    </motion.span>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <span className="gradient-text">MADHANKUMAR S</span>
                    </motion.h1>

                    <motion.h2
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        B.E CSE (AIML) Student & Developer
                    </motion.h2>

                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        Building the intersection of Artificial Intelligence and Modern Web Technologies.
                        Passionate about solving real-world challenges through code.
                    </motion.p>

                    <motion.div
                        className={styles.buttons}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                    >
                        <a href="#projects" className="btn-primary">View My Work</a>
                        <a href="#contact" className="btn-secondary">Contact Me</a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className={styles.socials}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        <a href="/api/github" className={styles.socialLink}><Github size={24} /></a>
                        <a href="/api/linkedin" className={styles.socialLink}><Linkedin size={24} /></a>
                        <a href="mailto:kit28.24bamo036@gmail.com" className={styles.socialLink}><Mail size={24} /></a>
                    </motion.div>
                </motion.div>

                {/* Floating Animation - Right Side */}
                <motion.div
                    className={styles.visual}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className={styles.glow} />
                    <motion.div
                        className={styles.card}
                        animate={{ y: [-15, 15, -15] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    >
                        <div className={styles.profileCardContent}>
                            <div className={styles.imageWrapper}>
                                <img
                                    src="/Kumar.jpg"
                                    alt="Madhankumar S"
                                    className={styles.profileImage}
                                />
                            </div>
                            <div className={styles.profileInfo}>
                                <h3>Madhankumar S</h3>
                                <p>AIML Engineer & Developer</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className={styles.scrollIndicator}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <span>Scroll Down</span>
                <ArrowDown size={20} />
            </motion.div>
        </section>
    )
}

export default Hero

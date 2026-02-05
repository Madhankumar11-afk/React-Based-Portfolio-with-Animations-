'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Code2, Award, Terminal, Briefcase } from 'lucide-react'
import styles from './About.module.css'

const About = () => {
    const [activeTab, setActiveTab] = useState('summary')

    const tabData = {
        summary: {
            title: "Summary",
            icon: <Briefcase size={20} />,
            content: (
                <div className={styles.textBlock}>
                    <p>
                        I am an AIML second-year student with a strong interest in problem-solving and applying machine learning to real-world challenges.
                        I have hands-on experience in application development using modern web technologies and foundational programming languages.
                    </p>
                    <p>
                        I'm consistently working on extending my knowledge about AI concepts, data handling, and model development.
                    </p>
                </div>
            )
        },
        education: {
            title: "Education",
            icon: <GraduationCap size={20} />,
            content: (
                <div className={styles.timeline}>
                    <div className={styles.timelineItem}>
                        <div className={styles.timelineDate}>2024 - 2028</div>
                        <div className={styles.timelineContent}>
                            <h3>KIT-Kalaignarkarunanudhi Institute Of Technology</h3>
                            <h4>B.E CSE (Artificial Intelligence And Machine Learning)</h4>
                            <p>Coimbatore, India</p>
                            <div className={styles.tag}>Current CGPA: 7.21/10.0</div>
                        </div>
                    </div>
                </div>
            )
        },
        skills: {
            title: "Skills",
            icon: <Code2 size={20} />,
            content: (
                <div className={styles.skillsGrid}>
                    {['C', 'C++', 'Python', 'Java', 'DSA'].map((skill) => (
                        <div key={skill} className={styles.skillCard}>
                            <span>{skill}</span>
                        </div>
                    ))}
                </div>
            )
        },
        certification: {
            title: "Certifications",
            icon: <Award size={20} />,
            content: (
                <ul className={styles.list}>
                    <li>CISCO - Cyber security</li>
                    <li>CISCO - Python Essentials 1,2</li>
                </ul>
            )
        },
        cp: {
            title: "Competitive Programming",
            icon: <Terminal size={20} />,
            content: (
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <h3>Leetcode</h3>
                        <p className={styles.bigStat}>1356</p>
                        <p>Max Rating</p>
                        <span className={styles.subStat}>Top 92.89%</span>
                    </div>
                    <div className={styles.statCard}>
                        <h3>Codeforces</h3>
                        <p className={styles.bigStat}>830</p>
                        <p>Max Rating</p>
                    </div>
                    <div className={styles.statCard}>
                        <h3>Codechef</h3>
                        <p className={styles.bigStat}>895</p>
                        <p>1 Star</p>
                    </div>
                </div>
            )
        }
    }

    return (
        <section id="about" className={styles.about}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    About Me
                </motion.h2>

                <div className={styles.tabsContainer}>
                    <div className={styles.tabsList}>
                        {Object.keys(tabData).map((key) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`${styles.tabBtn} ${activeTab === key ? styles.active : ''}`}
                            >
                                {tabData[key].icon}
                                <span>{tabData[key].title}</span>
                            </button>
                        ))}
                    </div>

                    <div className={styles.tabContent}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {tabData[activeTab].content}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About

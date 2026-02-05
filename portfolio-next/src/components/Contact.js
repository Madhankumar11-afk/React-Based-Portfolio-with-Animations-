'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react'
import styles from './Contact.module.css'

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState(null) // null, 'submitting', 'success', 'error'

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('submitting')

        try {
            // API Integration
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                setStatus('success')
                setFormData({ name: '', email: '', message: '' })
            } else {
                setStatus('error')
            }
        } catch (error) {
            setStatus('error')
        }
    }

    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Get In Touch
                </motion.h2>

                <div className={styles.wrapper}>
                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>Let's Talk</h3>
                        <p>
                            I'm always open to discussing new projects, creative ideas or
                            opportunities to be part of your visions.
                        </p>

                        <div className={styles.infoItems}>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Mail /></div>
                                <div>
                                    <h4>Email</h4>
                                    <p>kit28.24bamo036@gmail.com</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Phone /></div>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+91 9894263617</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><MapPin /></div>
                                <div>
                                    <h4>Location</h4>
                                    <p>Coimbatore, India</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Linkedin /></div>
                                <div>
                                    <h4>Linkedin</h4>
                                    <p><a href="/api/linkedin" target="_blank" rel="noopener noreferrer">madhankumar-s</a></p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><Github /></div>
                                <div>
                                    <h4>GitHub</h4>
                                    <p><a href="/api/github" target="_blank" rel="noopener noreferrer">Madhankumar11-afk</a></p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        className={styles.form}
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.formGroup}>
                            <label>Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Message</label>
                            <textarea
                                rows="5"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
                            {status === 'submitting' ? 'Sending...' : (
                                <>Send Message <Send size={16} style={{ marginLeft: '8px' }} /></>
                            )}
                        </button>

                        {status === 'success' && <p className={styles.success}>Message sent successfully!</p>}
                        {status === 'error' && <p className={styles.error}>Something went wrong. Please try again.</p>}
                    </motion.form>
                </div>
            </div>

            <footer className={styles.footer}>
                <p>© {new Date().getFullYear()} Madhankumar S. All rights reserved.</p>
            </footer>
        </section>
    )
}

export default Contact

"use client"
import styles from "./about.module.css"
import type React from "react"
import { useState } from "react";

interface AboutProps {
  onSectionChange: (section: string) => void
}

export default function About({ onSectionChange }: AboutProps) {
  const [showResume, setShowResume] = useState(false);
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onSectionChange("contact")
  }

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <div className={styles.image}></div>
            <div className={styles.shape1}></div>
            <div className={styles.shape2}></div>
          </div>
          <div className={styles.text}>
            <h3>Who I Am</h3>
            <p>
              Hello! I'm Florenz Elarcosa. I’m a dedicated, self-driven professional who loves 
              tackling complex challenges. I work exceptionally well under pressure, 
              balance independent initiative with great teamwork, and consistently hit 
              strict deadlines without compromising quality.
            </p>
            <div className={styles.info}>
              <div className={styles.infoItem}>
                <span>Name:</span> Florenz M. Elarcosa
              </div>
              <div className={styles.infoItem}>
                <span>Email:</span> f.elarcosa02@gmail.com
              </div>
              <div className={styles.infoItem}>
                <span>Location:</span> Mutual Homes, Catitipan, Davao City, Philippines
              </div>
            </div>
            
            <div className={styles.buttonGroup}>
            <a href="#contact" className="btn" onClick={handleContactClick}>
              Contact Me
            </a>
           {/* NEW: View Resume Button */}
            <button 
             onClick={() => setShowResume(true)} 
             className={styles.resumeBtn}
             type="button"
            >
              View Resume
            </button>

            {showResume && (
              <div className={styles.resumeOverlay} onClick={() => setShowResume(false)}>
              <div className={styles.resumeContent} onClick={(e) => e.stopPropagation()}>
      
              {/* Close Button */}
              <button className={styles.closeBtn} onClick={() => setShowResume(false)}>
              &times;
              </button>

              {/* Embedded PDF Viewer */}
              <iframe
               src="/Elarcosa, F. RESUME.pdf#toolbar=0&navpanes=0&scrollbar=0"
               className={styles.pdfViewer}
               title="Florenz Elarcosa Resume"
              />
              </div>
              </div>
             )}
            
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

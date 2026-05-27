"use client"

import styles from "./section-navigation.module.css"

interface SectionNavigationProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export default function SectionNavigation({ activeSection, onSectionChange }: SectionNavigationProps) {
  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className={styles.navigation}>
      {sections.map((section) => (
        <button
          key={section.id}
          className={`${styles.navButton} ${activeSection === section.id ? styles.active : ""}`}
          onClick={() => onSectionChange(section.id)}
          aria-label={`Navigate to ${section.label} section`}
        >
          <span className={styles.dot}></span>
          <span className={styles.label}>{section.label}</span>
        </button>
      ))}
    </div>
  )
}

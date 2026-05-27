"use client"
import { useState } from "react"
import styles from "./navbar.module.css"
import ThemeToggle from "./theme-toggle"
import KarylleBrand from "./renz-brand"

interface NavbarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export default function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (section: string) => {
    onSectionChange(section)
    setMobileMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <a
          href="#home"
          className={styles.logo}
          onClick={(e) => {
            e.preventDefault()
            handleNavClick("home")
          }}
        >
          <KarylleBrand />
        </a>

        <div className={styles.navActions}>
          <ThemeToggle />
          <div className={styles.hamburger} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.active : ""}`}>
          <ul>
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("home")
                }}
                className={activeSection === "home" ? styles.active : ""}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("about")
                }}
                className={activeSection === "about" ? styles.active : ""}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("skills")
                }}
                className={activeSection === "skills" ? styles.active : ""}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("projects")
                }}
                className={activeSection === "projects" ? styles.active : ""}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick("contact")
                }}
                className={activeSection === "contact" ? styles.active : ""}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

"use client"
import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import styles from "./page.module.css"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleSectionChange = (section: string) => {
    if (activeSection !== section) {
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveSection(section)
        setIsTransitioning(false)
      }, 500) // Match this with the CSS transition time
    }
  }

  useEffect(() => {
    // Update URL hash when active section changes
    if (activeSection) {
      window.history.pushState(null, "", `#${activeSection}`)
    }
  }, [activeSection])

  useEffect(() => {
    // Check URL hash on initial load
    const hash = window.location.hash.replace("#", "")
    if (hash) {
      setActiveSection(hash)
    }

    // Handle browser back/forward buttons
    const handleHashChange = () => {
      const newHash = window.location.hash.replace("#", "")
      if (newHash) {
        handleSectionChange(newHash)
      }
    }

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  return (
    <main className={styles.main}>
      <Navbar activeSection={activeSection} onSectionChange={handleSectionChange} />

      <div className={`${styles.sectionContainer} ${isTransitioning ? styles.transitioning : ""}`}>
        {activeSection === "home" && (
          <div className={styles.section} id="home">
            <Hero />
          </div>
        )}

        {activeSection === "about" && (
          <div className={styles.section} id="about">
            <About onSectionChange={handleSectionChange} />
          </div>
        )}

        {activeSection === "skills" && (
          <div className={styles.section} id="skills">
            <Skills />
          </div>
        )}

        {activeSection === "projects" && (
          <div className={styles.section} id="projects">
            <Projects />
          </div>
        )}

        {activeSection === "contact" && (
          <div className={styles.section} id="contact">
            <Contact />
            <Footer />
          </div>
        )}
      </div>
    </main>
  )
}

import styles from "./projects.module.css"
import { useState } from 'react';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<any>(null);
  const projects = [
    {
      title: "Esports Pubmats",
      category: "Esports",
      images: [
      "/esports/CET WIN 1.jpg?height=300&width=400",
      "/esports/CHAMPION SBME CODM.jpg?height=300&width=400",
      "/esports/CHATME VICTORY BRONZE.jpg?height=300&width=400",
      "/esports/COME CHAMPION.jpg?height=300&width=400",
      "/esports/SBME GRAND BO5.jpg?height=300&width=400",
      "/esports/STE WIN 2.jpg?height=300&width=400",
      "/esports/TEAM BLUE ROSTER.jpg?height=300&width=400"
      ],
      description:
        "School publication materials I designed during my student years.",
    },
    {
      title: "Yearbook Covers",
      category: "Yearbooks",
      images: [
        "/yearbook/ADZU GS 2024 PJO18978.jpg?height=300&width=400",
        "/yearbook/Brokenshire College Toril 2026.jpg?height=300&width=400",
        "/yearbook/COVER ICAS.jpg?height=300&width=400",
        "/yearbook/Cover_NDU-ETD.jpg?height=300&width=400",
        "/yearbook/MSU - GENSAN 2022.jpg?height=300&width=400",
        "/yearbook/Pilgrim Christian College YB 2020.jpg?height=300&width=400",
        "/yearbook/Pilgrim Christian College YB2024.jpg?height=300&width=400",
        "/yearbook/SPAMAST Malita.jpg?height=300&width=400",
        "/yearbook/TUP Cavite.jpg?height=300&width=400",


      ],
      description:
        "Yearbook cover designs I created when I started working as a Prepress Designer at Midtown Printing Co., Inc.",
    },
    {
      title: "T-Shirt Designs",
      category: "Apparels",
      images: [
        "/tshirt/Raven Banner.jpg?height=300&width=400",
        "/tshirt/Human Existence Banner.jpg?height=300&width=400",
        "/tshirt/888 banner.png?height=300&width=400",
        "/tshirt/Reckless Banner.jpg?height=300&width=400",
        "/tshirt/Streets Banner.jpg?height=300&width=400"
      ],

      description:
       "Custom t-shirt designs created for personal projects and friends.",
    },
    {
      title: "School Pubmats",
      category: "Pubmats",
      images: [
        "/pubmats/ALUMNI CUP.jpg?height=300&width=400",
        "/pubmats/Career Week Seminar 2026.jpg?height=300&width=400",
        "/pubmats/Eid_l Fitr Mubarak 2026 op2.jpg?height=300&width=400",
        "/pubmats/Holy Monday opt2.jpg?height=300&width=400",
        "/pubmats/dmma alumni cup.jpg?height=300&width=400",
        "/pubmats/NaMMAT.jpg?height=300&width=400"

      ],
      description:
        "Visual assets I created when I began working as an Assistant Graphic Designer under the MIS Department.",
    },
  ]

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              
              <div className={styles.projectImage}>
                {/* Display just the first image as the main cover thumbnail */}
                
                <img 
                  src={project?.images?.[0] || "/tshirt/888 Banner"} 
                  alt={project.title} 
                />
                

                <div className={styles.overlay}>
                  {/* 2. CLICK HANDLER: Set this project as active when clicked */}
                  <button 
                    onClick={() => setActiveProject(project)} 
                    className={styles.viewBtn}
                    type="button">
                    View Project
                  </button>
                </div>
              </div>

              <div className={styles.projectInfo}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 3. POPOUT LIGHTBOX MODAL */}
      {activeProject && (
        <div className={styles.modalOverlay} onClick={() => setActiveProject(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            
            {/* Close Button */}
            <button className={styles.closeBtn} onClick={() => setActiveProject(null)}>
              &times;
            </button>

            <h3 className={styles.modalTitle}>{activeProject.title}</h3>
            <p className={styles.modalDescription}>{activeProject.description}</p>

            {/* SCROLLABLE IMAGES CONTAINER */}
            <div className={styles.modalImageSlider}>
              {activeProject && Array.isArray(activeProject.images) && activeProject.images.map((imgSrc:any, imgIndex: number) => (
              <img 
                key={imgIndex}
                src={imgSrc} 
                alt={`${activeProject.title} ${imgIndex + 1}`}
                className={styles.modalImg}
              />
              ))}
            </div>
            
            <p className={styles.scrollHint}>← Swipe or Scroll Horizontally to view more →</p>
          </div>
        </div>
      )}
    </section>
  )
}

import styles from "./skills.module.css"

export default function Skills() {
  const skills = [
    {
      name: "Adobe Photoshop",
      icon: (
        <img src="photoshop.png" alt="Photoshop Icon" width="100">
        </img>
      ),
    },
    {
      name: "Adobe Illustrator",
      icon: (
        <img src="illustrator.png" alt="Illustrator Icon" width="100">
        </img>
      ),
    },
    {
      name: "Adobe Indesign",
      icon: (
        <img src="indesign.png" alt="Indesign Icon" width="100">
        </img>
      ),
    },
    {
      name: "Adobe Premiere",
      icon: (
        <img src="premiere-pro.png" alt="Premiere Pro Icon" width="100">
        </img>
      ),
    },
  
    {
      name: "Adobe After Effects",
      icon: (
        <img src="after-effects.png" alt="After Effects Icon" width="100">
        </img>
      ),
    },
  ]


  return (
    <section id="skills" className={styles.skills}>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
      `}</style>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className={styles.content}>
          <div className={styles.text}>
            <h3>Technical Skills & Expertise</h3>
            <p>
              Transforming creative concepts into high-impact visual stories. 
              Armed with a diverse background in graphic illustration and core design principles, 
              I continuously refine my craft to deliver modern, trend-setting assets that elevate 
              brands and engage audiences.
            </p>
          </div>
          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} className={styles.skillItem}>
                <div className={styles.skillIcon}>{skill.icon}</div>
                <span className={styles.skillName}>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

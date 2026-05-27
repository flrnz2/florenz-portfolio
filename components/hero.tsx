import styles from "./hero.module.css"
import TypingAnimation from "./typing-animation"

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <h1>
              <span className={styles.greeting}>Hi, I am </span>
              <br/>
              <span className={styles.nameText}>
                <TypingAnimation
                  text="Florenz Elarcosa"
                  typingSpeed={100}
                  deletingSpeed={50}
                  delayAfterTyping={4000}
                  delayAfterDeleting={500}
                />
              </span>
            </h1>
            <h2>Graphics Designer</h2>
            <p>
              Creative graphic designer passionate about turning ideas into bold,<br/>
              eye-catching visuals. I specialize in branding, digital art,<br/>
              social media designs, and creative content that helps <br/>
              businesses and individuals stand out. Explore my projects <br/>
              and discover designs crafted with creativity, detail, and purpose.
            </p>
          </div>
          <div className={styles.imageContent}>
            <div className={styles.heroImage}></div>
            <div className={styles.shape1}></div>
            <div className={styles.shape2}></div>
            <div className={styles.shape3}></div>
          </div>
        </div>
      </div>
    </section>
  )
}



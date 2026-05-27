import styles from "./footer.module.css"
import KarylleBrand from "./renz-brand"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.logo}>
            <KarylleBrand />
          </div>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Kristina Karylle Nemenzo. All Rights Reserved.
          </div>
          <div className={styles.social}>
            <a href="#" className={styles.socialIcon}>
              📘
            </a>
            <a href="#" className={styles.socialIcon}>
              📸
            </a>
            <a href="#" className={styles.socialIcon}>
              📱
            </a>
            <a href="#" className={styles.socialIcon}>
              📝
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

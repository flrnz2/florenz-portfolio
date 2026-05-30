import styles from "./footer.module.css"
import KarylleBrand from "./renz-brand"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Florenz Elarcosa. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

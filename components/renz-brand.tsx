"use client"

import styles from "./renz.module.css"


export default function KarylleBrand() {
  return (
    <div className={styles.brand}>
      <div className={styles.icon}>
           <img 
            src="/logo_black.png" 
            alt="Logo" 
            className={styles.img} 
  />
      </div>
      <span className={styles.text}>Design.Hub</span>
    </div>
  );
};


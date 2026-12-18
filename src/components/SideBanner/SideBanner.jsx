import styles from './SideBanner.module.css'

export default function SideBanner({ side, src }) {
  return (
    <aside className={styles.banner} data-side={side}>
      {src ? (
        <img src={src} alt="banner" className={styles.image} />
      ) : (
        <div className={styles.inner}>
          <span className={styles.label}>РЕКЛАМА</span>
          <p className={styles.text}>Місце для банера</p>
        </div>
      )}
    </aside>
  )
}

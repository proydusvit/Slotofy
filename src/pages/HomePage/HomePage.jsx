import { useNavigate } from 'react-router-dom'
import { useTracks } from '../../hooks/useTracks'
import Header from '../../components/Header/Header'
import SongList from '../../components/SongList/SongList'
import Snow from '../../components/Snow/Snow'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { tracks, loading, error } = useTracks()
  const navigate = useNavigate()
  const introTrack = tracks.find(t => t.isIntro)
  const albumTracks = tracks.filter(t => !t.isIntro)

  return (
    <div className={styles.page}>
      <Snow />
      <Header />
      <main className={styles.main}>
        <div className={styles.albumHeader}>
          <h1 className={styles.artistTitle}>"Friendship"</h1>
          {introTrack && (
            <button
              className={styles.introBtn}
              onClick={() => navigate(`/song/${introTrack.slug}`)}
              title={`${introTrack.artist} — ${introTrack.title}`}
            >
              ▶
            </button>
          )}
        </div>
        {loading && <p>Завантаження...</p>}
        {error && <p>Помилка: {error}</p>}
        {!loading && !error && <SongList songs={albumTracks} />}
      </main>
    </div>
  )
}

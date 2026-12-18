import { useState, useEffect } from 'react'

export function useTracks() {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/tracks.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch tracks')
        return res.json()
      })
      .then(data => {
        setTracks(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { tracks, loading, error }
}

export function useTrack(slug) {
  const { tracks, loading, error } = useTracks()
  const track = loading ? null : (tracks.find(t => t.slug === slug) ?? null)
  return { track, loading, error }
}

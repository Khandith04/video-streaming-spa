import {useContext} from 'react'

import Layout from '../../components/Layout'

import AppContext from '../../context/AppContext'

import styles from './index.module.css'

function SavedVideos() {
  const {
    savedVideos,
    removeVideo,
  } = useContext(AppContext)

  return (
    <Layout>
      <h1 className={styles.heading}>
        Saved Videos
      </h1>

      {savedVideos.length === 0 ? (
        <p>No Saved Videos</p>
      ) : (
        <div className={styles.videoList}>
          {savedVideos.map(video => (
            <div
              key={video.id}
              className={styles.card}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className={styles.thumbnail}
              />

              <h3>{video.title}</h3>

              <p>{video.views}</p>

              <button
                type="button"
                className={styles.removeBtn}
                onClick={() =>
                  removeVideo(video.id)
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}

export default SavedVideos
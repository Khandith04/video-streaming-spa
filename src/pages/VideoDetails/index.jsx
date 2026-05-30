import {useState, useContext} from 'react'
import {useParams} from 'react-router-dom'
import ReactPlayer from 'react-player'

import Layout from '../../components/Layout'
import AppContext from '../../context/AppContext'
import videos from '../../utils/videosData'

import styles from './index.module.css'

function VideoDetails() {
  const {id} = useParams()

  const [isLiked, setIsLiked] =
    useState(false)

  const [isDisliked, setIsDisliked] =
    useState(false)

  const {savedVideos, saveVideo} =
    useContext(AppContext)

  const video = videos.find(
    eachVideo => eachVideo.id === Number(id),
  )

  if (!video) {
    return (
      <Layout>
        <h1>Video Not Found</h1>
      </Layout>
    )
  }

  const isSaved = savedVideos.some(
    eachVideo => eachVideo.id === video.id,
  )

  const onLike = () => {
    setIsLiked(prev => !prev)

    if (isDisliked) {
      setIsDisliked(false)
    }
  }

  const onDislike = () => {
    setIsDisliked(prev => !prev)

    if (isLiked) {
      setIsLiked(false)
    }
  }

  const onSave = () => {
    saveVideo(video)
  }

  return (
    <Layout>
      <div
        className={
          styles.videoDetailsContainer
        }
      >
        <div
          className={
            styles.playerWrapper
          }
        >
          <ReactPlayer
            url={video.videoUrl}
            controls
            width="100%"
            height="500px"
          />
        </div>

        <h1 className={styles.title}>
          {video.title}
        </h1>

        <p className={styles.channelName}>
          {video.channelName}
        </p>

        <p className={styles.views}>
          {video.views} •{' '}
          {video.publishedAt}
        </p>

        <p className={styles.duration}>
          Duration: {video.duration}
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onLike}
            className={`${styles.actionButton} ${
              isLiked
                ? styles.activeLike
                : ''
            }`}
          >
            👍 Like
          </button>

          <button
            type="button"
            onClick={onDislike}
            className={`${styles.actionButton} ${
              isDisliked
                ? styles.activeDislike
                : ''
            }`}
          >
            👎 Dislike
          </button>

          <button
            type="button"
            onClick={onSave}
            className={`${styles.actionButton} ${
              isSaved
                ? styles.activeSave
                : ''
            }`}
          >
            {isSaved
              ? '✅ Saved'
              : '💾 Save'}
          </button>
        </div>

        <p
          className={styles.description}
        >
          {video.description}
        </p>
      </div>
    </Layout>
  )
}

export default VideoDetails
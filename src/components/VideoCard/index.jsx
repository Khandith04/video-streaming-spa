import {Link} from 'react-router-dom'

import styles from './index.module.css'

function VideoCard({video}) {
  return (
    <Link
      to={`/videos/${video.id}`}
      className={styles.link}
    >
      <div className={styles.card}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className={styles.thumbnail}
        />

        <div className={styles.info}>
          <img
            src={video.channelLogo}
            alt={video.channelName}
            className={styles.channelLogo}
          />

          <div>
            <h3 className={styles.title}>
              {video.title}
            </h3>

            <p
              className={styles.channelName}
            >
              {video.channelName}
            </p>

            <p className={styles.meta}>
              {video.views} •{' '}
              {video.publishedAt}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default VideoCard
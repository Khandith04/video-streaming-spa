import Layout from '../../components/Layout'
import VideoCard from '../../components/VideoCard'
import videos from '../../utils/videosData'

import styles from './index.module.css'

function Gaming() {
  const gamingVideos = videos.filter(
    video => video.category === 'gaming',
  )

  return (
    <Layout>
      <h1>Gaming</h1>

      <div className={styles.videoContainer}>
        {gamingVideos.map(video => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}
      </div>
    </Layout>
  )
}

export default Gaming
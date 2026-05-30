import Layout from '../../components/Layout'
import VideoCard from '../../components/VideoCard'
import videos from '../../utils/videosData'

import styles from './index.module.css'

function Trending() {
  const trendingVideos = videos.filter(
    video => video.category === 'trending',
  )

  return (
    <Layout>
      <h1>Trending</h1>

      <div className={styles.videoContainer}>
        {trendingVideos.map(video => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}
      </div>
    </Layout>
  )
}

export default Trending
import {
  useState,
  useEffect,
} from 'react'

import Layout from '../../components/Layout'
import VideoCard from '../../components/VideoCard'

import Loader from '../../components/Loader'
import FailureView from '../../components/FailureView'
import NoVideos from '../../components/NoVideos'

import {getVideos} from '../../services/api'

import styles from './index.module.css'

function Home() {
  const [videos, setVideos] =
    useState([])

  const [searchInput, setSearchInput] =
    useState('')

  const [isLoading, setIsLoading] =
    useState(true)

  const [hasError, setHasError] =
    useState(false)

  const fetchVideos = async () => {
    try {
      setIsLoading(true)

      const data =
        await getVideos()

      setVideos(data)

      setHasError(false)
    } catch (error) {
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchVideos()
  }, [])

  const filteredVideos =
    videos.filter(video =>
      video.title
        .toLowerCase()
        .includes(
          searchInput.toLowerCase(),
        ),
    )

  const renderContent = () => {
    if (isLoading) {
      return <Loader />
    }

    if (hasError) {
      return (
        <FailureView
          onRetry={fetchVideos}
        />
      )
    }

    if (
      filteredVideos.length === 0
    ) {
      return <NoVideos />
    }

    return (
      <div
        className={
          styles.videoContainer
        }
      >
        {filteredVideos.map(video => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}
      </div>
    )
  }

  return (
    <Layout>
      <h1>Home</h1>

      <input
        type="search"
        placeholder="Search Videos"
        value={searchInput}
        onChange={e =>
          setSearchInput(
            e.target.value,
          )
        }
        className={
          styles.searchInput
        }
      />

      {renderContent()}
    </Layout>
  )
}

export default Home
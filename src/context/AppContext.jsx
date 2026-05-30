import {
  createContext,
  useState,
  useEffect,
} from 'react'

const AppContext = createContext()

export const AppProvider = ({
  children,
}) => {
  const [savedVideos, setSavedVideos] =
    useState(() => {
      const storedVideos =
        localStorage.getItem(
          'savedVideos',
        )

      return storedVideos
        ? JSON.parse(storedVideos)
        : []
    })

  const [isDarkTheme, setIsDarkTheme] =
    useState(() => {
      const storedTheme =
        localStorage.getItem(
          'isDarkTheme',
        )

      return storedTheme
        ? JSON.parse(storedTheme)
        : false
    })

  useEffect(() => {
    localStorage.setItem(
      'savedVideos',
      JSON.stringify(savedVideos),
    )
  }, [savedVideos])

  useEffect(() => {
    localStorage.setItem(
      'isDarkTheme',
      JSON.stringify(isDarkTheme),
    )
  }, [isDarkTheme])

  const saveVideo = video => {
    setSavedVideos(prevVideos => {
      const alreadyExists =
        prevVideos.find(
          eachVideo =>
            eachVideo.id === video.id,
        )

      if (alreadyExists) {
        return prevVideos
      }

      return [...prevVideos, video]
    })
  }

  const removeVideo = id => {
    setSavedVideos(prevVideos =>
      prevVideos.filter(
        video => video.id !== id,
      ),
    )
  }

  const toggleTheme = () => {
    setIsDarkTheme(prev => !prev)
  }

  return (
    <AppContext.Provider
      value={{
        savedVideos,
        saveVideo,
        removeVideo,
        isDarkTheme,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export default AppContext
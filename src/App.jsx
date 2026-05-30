import {Routes, Route, Navigate} from 'react-router-dom'

import Login from './pages/Login'
import Home from './pages/Home'
import Trending from './pages/Trending'
import Gaming from './pages/Gaming'
import SavedVideos from './pages/SavedVideos'
import VideoDetails from './pages/VideoDetails'
import NotFound from './pages/NotFound'

import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      {/* Redirect root route */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Protected Routes */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/trending"
        element={
          <ProtectedRoute>
            <Trending />
          </ProtectedRoute>
        }
      />

      <Route
        path="/gaming"
        element={
          <ProtectedRoute>
            <Gaming />
          </ProtectedRoute>
        }
      />

      <Route
        path="/saved-videos"
        element={
          <ProtectedRoute>
            <SavedVideos />
          </ProtectedRoute>
        }
      />

      <Route
        path="/videos/:id"
        element={
          <ProtectedRoute>
            <VideoDetails />
          </ProtectedRoute>
        }
      />

      {/* Not Found */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  )
}

export default App
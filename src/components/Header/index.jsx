import {useContext} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import AppContext from '../../context/AppContext'

import styles from './index.module.css'

function Header() {
  const navigate = useNavigate()

  const {
    isDarkTheme,
    toggleTheme,
  } = useContext(AppContext)

  const onLogout = () => {
    Cookies.remove('jwt_token')

    navigate('/login')
  }

  return (
    <header
      className={`${styles.header}
      ${
        isDarkTheme
          ? styles.dark
          : styles.light
      }`}
    >
      <h1>Video Streaming SPA</h1>

      <div>
        <button
          type="button"
          onClick={toggleTheme}
          className={styles.btn}
        >
          {isDarkTheme
            ? '☀️'
            : '🌙'}
        </button>

        <button
          type="button"
          onClick={onLogout}
          className={styles.btn}
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Header
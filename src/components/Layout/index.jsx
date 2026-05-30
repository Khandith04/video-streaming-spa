import {useContext} from 'react'

import Header from '../Header'
import Sidebar from '../Sidebar'

import AppContext from '../../context/AppContext'

import styles from './index.module.css'

function Layout({children}) {
  const {isDarkTheme} =
    useContext(AppContext)

  return (
    <div
      className={`${styles.layout}
      ${
        isDarkTheme
          ? styles.dark
          : styles.light
      }`}
    >
      <Header />

      <div className={styles.content}>
        <Sidebar />

        <main className={styles.main}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
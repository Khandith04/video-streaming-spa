import {NavLink} from 'react-router-dom'

import styles from './index.module.css'

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <NavLink
        to="/home"
        className={styles.link}
      >
        Home
      </NavLink>

      <NavLink
        to="/trending"
        className={styles.link}
      >
        Trending
      </NavLink>

      <NavLink
        to="/gaming"
        className={styles.link}
      >
        Gaming
      </NavLink>

      <NavLink
        to="/saved-videos"
        className={styles.link}
      >
        Saved Videos
      </NavLink>
    </aside>
  )
}

export default Sidebar
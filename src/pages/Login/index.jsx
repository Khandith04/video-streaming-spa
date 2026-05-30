import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import styles from './index.module.css'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken) {
    return <Navigate to="/home" replace />
  }

  const submitForm = event => {
    event.preventDefault()

    if (
      username === 'admin' &&
      password === 'admin123'
    ) {
      Cookies.set('jwt_token', 'dummy_token', {
        expires: 30,
      })

      navigate('/home', {replace: true})
    } else {
      setShowError(true)
      setErrorMsg('Invalid Username or Password')
    }
  }

  return (
    <div className={styles.loginContainer}>
      <form
        className={styles.form}
        onSubmit={submitForm}
      >
        <h1 className={styles.heading}>
          Login
        </h1>

        <div className={styles.inputContainer}>
          <label
            htmlFor="username"
            className={styles.label}
          >
            Username
          </label>

          <input
            id="username"
            type="text"
            className={styles.input}
            placeholder="Enter Username"
            value={username}
            onChange={event =>
              setUsername(event.target.value)
            }
          />
        </div>

        <div className={styles.inputContainer}>
          <label
            htmlFor="password"
            className={styles.label}
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            className={styles.input}
            placeholder="Enter Password"
            value={password}
            onChange={event =>
              setPassword(event.target.value)
            }
          />
        </div>

        <button
          type="submit"
          className={styles.button}
        >
          Login
        </button>

        {showError && (
          <p className={styles.error}>
            {errorMsg}
          </p>
        )}
      </form>
    </div>
  )
}

export default Login
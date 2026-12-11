import { useState } from 'react'
import logo from './assets/images/logo.svg'
import eyeIcon from './assets/images/icon-eye.svg'
import eyeOffIcon from './assets/images/icon-eye-off.svg'
import hexIcon from './assets/images/icon-hex-check.svg'
import './App.css'

const statusItems = [
  ['Callsign', 'Pending'],
  ['Email', 'Pending'],
  ['Password', 'Pending'],
  ['Confirm', 'Pending'],
  ['Terms', 'Required'],
]

function App() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [operatorId, setOperatorId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const callsign = formData.get("callsign")

    setOperatorId(callsign)
  }

  return (
    <main className="page-shell">
      <div className={`page-grid${operatorId ? ' is-success' : ''}`}>

        <section className="intro" aria-labelledby="page-title">
          <nav className="topbar" aria-label="Site status">
            <a className="brand" href="#home" aria-label="Neoncore home">
              <img src={logo} alt="" />
            </a>
            <span className="mobile-ready">{operatorId ? 'Provisioned' : '0/5 Ready'}</span>
          </nav>

          <div className="intro-copy">
            <h1 id="page-title"><span className="slashes">//</span> Join the<br className="desktop-break" /> Nexus</h1>
            <p>Initialize your Neoncore identity</p>
          </div>

          <section className="operator-status" aria-label="Operator status">
            <div className="operator-heading">
              <span>Operator ID</span>
              <span className="desktop-ready">{operatorId ? 'Provisioned' : '0/5 Ready'}</span>
            </div>
            <h2>{operatorId}</h2>
            <ul className="status-list">
              {statusItems.map(([label, status]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span className="status-rule" aria-hidden="true" />
                  <span>{operatorId ? 'Locked' : status}</span>
                </li>
              ))}
            </ul>
          </section>
        </section>

        <section className="form-panel" aria-label="Create your Neoncore account">

        {operatorId ? (
          <>
            <img src={hexIcon} alt="" className="success-icon" />
            <h2><span className="slashes">//</span> HANDSHAKE COMPLETE</h2>
            <p className="success-message">Operator <span className="slashes">{operatorId}</span> provisioned. Your account is ready.</p>
            <button className="submit-button" type="submit">CONTINUE TO LOG IN</button>
          </>

        ) : (
          <>


            <div className="form-heading">
              <h2>New operator</h2>
              <span>All fields required</span>
            </div>

            <form className="signup-form" onSubmit={handleSubmit}>
              <div className="field-group">
                <label htmlFor="callsign"><span aria-hidden="true">&gt;</span> Callsign</label>
                <input id="callsign" name="callsign" type="text" placeholder="e.g. Vortex_07" minLength="3" maxLength="20" autoComplete="username" required />
                <p className="field-hint">3–20 characters: letters, numbers, _ or -</p>
              </div>

              <div className="field-group">
                <label htmlFor="email"><span aria-hidden="true">&gt;</span> Email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
              </div>

              <div className="field-group">
                <label htmlFor="password"><span aria-hidden="true">&gt;</span> Password</label>
                <div className="password-input">
                  <input id="password" name="password" type={showPassword ? 'text' : 'password'} minLength="8" autoComplete="new-password" required aria-describedby="password-hint" />
                  <button type="button" className="visibility-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
                    <img src={showPassword ? eyeOffIcon : eyeIcon} alt="" />
                  </button>
                </div>
                <div className="strength-meter" aria-hidden="true"><span /><span /><span /><span /></div>
                <p className="field-hint" id="password-hint">At least 8 characters</p>
              </div>

              <div className="field-group">
                <label htmlFor="confirm-password"><span aria-hidden="true">&gt;</span> Confirm password</label>
                <div className="password-input">
                  <input id="confirm-password" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" required />
                  <button type="button" className="visibility-toggle" aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    <img src={showConfirmPassword ? eyeOffIcon : eyeIcon} alt="" />
                  </button>
                </div>
              </div>

              <label className="terms-control" htmlFor="terms">
                <input id="terms" name="terms" type="checkbox" required />
                <span>I accept the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</span>
              </label>

              <button className="submit-button" type="submit" >Initialize account</button>
              <p className="login-prompt">Already an operator? <a href="#login">Log in</a></p>
            </form>

          </>
        )}
      </section>


    </div>
    </main >
  )
}

export default App

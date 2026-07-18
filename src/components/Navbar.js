import React from 'react'
import  PropTypes from 'prop-types'
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
<nav 
  className={`navbar navbar-expand-lg navbar-dark`} 
  style={{ 
    backgroundColor: props.mode === 'dark' ? '#1f2937' : '#5e2e1f',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    fontSize: '18px',
    fontWeight: '500',
    fontFamily: '"Poppins", "Segoe UI", sans-serif',
  }}
>
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">{props.title}</Link>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>

        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">{props.aboutText}</Link>
        </li>
      </ul>
      </div>
      <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
        <input className="form-check-input" onClick={props.toggleMode} type="checkbox" id="flexSwitchCheckDefault"/>
         <label className="form-check-label" htmlFor="flexSwitchCheckDefault"style={{ color: '#ffffff' }}>Enable DarkMode</label>
    </div>
  </div>
</nav>
  )
}
Navbar.propTypes=
    {title:PropTypes.string.isRequired,
    aboutText:PropTypes.string.isRequired}

Navbar.defaultProps={
    title:'Set title here',
    aboutText:'about text here',
}
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>
          Data provided by{' '}
          <a href="https://api.nasa.gov" target="_blank" rel="noreferrer">
            NASA Open APIs
          </a>
        </p>
        <p>&copy; {year} Space Explorer</p>
      </div>
    </footer>
  )
}

export default Footer
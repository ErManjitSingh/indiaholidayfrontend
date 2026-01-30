import './Header.css'
import Navbar from './Navbar'
import Logo from './Logo'
import SupportButton from './SupportButton'

function Header() {
  return (
    <header className="header" id="top">
      <div className="header-container">
        <Logo />
        <Navbar />
        <div className="header-actions">
          <SupportButton />
        </div>
      </div>
    </header>
  )
}

export default Header

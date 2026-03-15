import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import './Navbar.css';

import logo from '../assets/logo.jpg';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__left">
        <img src={logo} alt="MovieFlex" className="navbar__logo" />
        <span className="navbar__logoText">MovieFlex</span>
        <ul className="navbar__links">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
        </ul>
      </div>
      <div className="navbar__right">
        <span className="navbar__user">{auth.currentUser?.email}</span>
        <button className="navbar__signout" onClick={() => auth.signOut()}>
          Sign Out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

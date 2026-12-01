import React from 'react';
import './Header.css';
import Navigation from '../Navigation/Navigation';

function Header() {
  return (
    <header className="header navigation">
      <h1 className="header__title navigation__title">Site Name</h1>
      <Navigation />
    </header>
  );
}

export default Header;

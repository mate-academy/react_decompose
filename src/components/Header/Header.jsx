import React from 'react';
import './Header.css';
import TestedHeader from '../../components/Header/Header';

function Header() {
  return (
    <header className="header">
      <h1 className="header__title">Site Name</h1>
      <TestedHeader />
    </header>
  );
}

export default Header;

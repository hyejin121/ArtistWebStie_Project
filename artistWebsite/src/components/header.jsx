import React from 'react';
import '../css/header.css';

function Header() {
  return (
    <header className="header">
        <div className="logo">VLAST</div>
        <nav className="nav">
            <ul>
                <li>ABOUT</li>
                <li>MEMBER</li>
                <li>ALBUM</li>
                <li>SCHEDULE</li>
            </ul>
        </nav>
    </header>
    );
}

export default Header;
import React from 'react';

const Navbar = ({ setView }) => {
  return (
    <nav className="navbar">
      <div className="logo">STITCH & STYLE</div>
      <ul className="nav-links">
        <li onClick={() => setView('home')}>Home</li>
        <li onClick={() => setView('shop')}>Shop</li>
        <li onClick={() => setView('contact')}>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
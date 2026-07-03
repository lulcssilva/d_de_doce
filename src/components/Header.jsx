import React from 'react';
import { ShoppingCart, Menu, Candy } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <Candy size={32} color="var(--color-magenta)" />
          <span>D de Doce</span>
        </div>
        
        <nav className="nav-desktop">
          <ul>
            <li><a href="#home">Início</a></li>
            <li><a href="#produtos">Doces</a></li>
            <li><a href="#sobre">Sobre Nós</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <button className="cart-btn">
            <ShoppingCart size={24} />
            <span className="cart-badge">3</span>
          </button>
          <button className="menu-btn">
            <Menu size={28} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

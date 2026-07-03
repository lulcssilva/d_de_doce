import React from 'react';
import { Heart, Star, Smile, Candy } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo footer-logo">
              <Candy size={32} color="var(--color-magenta)" />
              <span>D de Doce</span>
            </div>
            <p>O lugar mais doce e divertido da internet! Entregamos alegria em forma de açúcar para toda a galáxia.</p>
          </div>
          
          <div className="footer-links">
            <h3>Links Rápidos</h3>
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#produtos">Doces</a></li>
              <li><a href="#sobre">Sobre Nós</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h3>Siga o Açúcar</h3>
            <div className="social-icons">
              <a href="#" className="social-icon"><Heart /></a>
              <a href="#" className="social-icon"><Star /></a>
              <a href="#" className="social-icon"><Smile /></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} D de Doce. Todos os direitos reservados. 🍭</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

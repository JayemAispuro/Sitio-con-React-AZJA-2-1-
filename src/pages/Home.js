import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-container">
      <section className="hero">
        <h1>Bienvenido a PAPU GAMES</h1>
        <p>Tu tienda de videojuegos favorita con los mejores títulos y precios increíbles</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/games" className="submit-btn">
            Ver Catálogo
          </Link>
        </div>
      </section>
      
      <div className="games-grid">
        <div className="game-card">
          <h3>Ofertas Especiales</h3>
          <p>Descubre nuestras promociones exclusivas y descuentos en juegos populares.</p>
        </div>
        <div className="game-card">
          <h3>Nuevos Lanzamientos</h3>
          <p>Mantente al día con los últimos lanzamientos y próximos estrenos.</p>
        </div>
        <div className="game-card">
          <h3>Comunidad</h3>
          <p>Únete a nuestra comunidad de gamers y comparte tus experiencias.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
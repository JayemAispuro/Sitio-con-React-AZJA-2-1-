import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <h1>Sobre PAPU GAMES</h1>
      
      <div className="about-content">
        <div className="about-text">
          <h2>Nuestra Historia</h2>
          <p>
            PAPU GAMES nació en 2024 con la misión de proporcionar a los gamers 
            la mejor experiencia de compra de videojuegos. Nos enorgullecemos de 
            ofrecer títulos de alta calidad a precios competitivos.
          </p>
        </div>
        
        <div className="about-text">
          <h2>Nuestra Misión</h2>
          <p>
            Conectar a los jugadores con sus juegos favoritos, proporcionando 
            un servicio excepcional y construyendo una comunidad vibrante de 
            amantes de los videojuegos.
          </p>
        </div>
        
        <div className="about-text">
          <h2>¿Por qué elegirnos?</h2>
          <p>• Amplio catálogo de juegos para todas las plataformas</p>
          <p>• Precios competitivos y ofertas exclusivas</p>
          <p>• Atención al cliente 24/7</p>
          <p>• Envíos rápidos y seguros</p>
          <p>• Comunidad activa de gamers</p>
        </div>
      </div>
    </div>
  );
};

export default About;
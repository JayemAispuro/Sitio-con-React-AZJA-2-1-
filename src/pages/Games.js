import React from 'react';

const Games = () => {
  const games = [
    {
      id: 1,
      title: "Cyberpunk 2077",
      description: "Un RPG de mundo abierto en el futuro distópico de Night City.",
      price: "$49.99"
    },
    {
      id: 2,
      title: "The Legend of Zelda: Tears of the Kingdom",
      description: "Aventura épica en el reino de Hyrule con nuevas habilidades.",
      price: "$59.99"
    },
    {
      id: 3,
      title: "Elden Ring",
      description: "RPG de acción en un mundo fantástico creado por FromSoftware.",
      price: "$54.99"
    },
    {
      id: 4,
      title: "God of War Ragnarök",
      description: "Continúa la épica journey de Kratos y Atreus en la mitología nórdica.",
      price: "$59.99"
    },
    {
      id: 5,
      title: "Hogwarts Legacy",
      description: "Vive tu propia aventura en el mundo mágico de Harry Potter.",
      price: "$52.99"
    },
    {
      id: 6,
      title: "Call of Duty: Modern Warfare III",
      description: "Regresa la franquicia con multijugador intenso y campaña emocionante.",
      price: "$69.99"
    }
  ];

  return (
    <div className="page-container">
      <h1>Catálogo de Juegos</h1>
      <p>Descubre nuestra amplia selección de videojuegos para todas las plataformas.</p>
      
      <div className="games-grid">
        {games.map(game => (
          <div key={game.id} className="game-card">
            <h3>{game.title}</h3>
            <p>{game.description}</p>
            <div className="price">{game.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Games;
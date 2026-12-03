function FeaturedGames() {
  return (
    <section className="featured-games">
      <h2>Featured Games</h2>
      <p className="section-description">
        Explore some of the most popular games.
      </p>

      <div className="games-container">

        <div className="game-card">
          <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e"
            alt="Gaming event" />
          <div className="game-info">
            <span>Action</span>
            <h3>Game Title One</h3>
            <p>Experience exciting adventures and challenges.</p>
          </div>
        </div>

        <div className="game-card">
          <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420"
            alt="Gaming setup" />
          <div className="game-info">
            <span>Adventure</span>
            <h3>Game Title Two</h3>
            <p>Discover new worlds and explore amazing places.</p>
          </div>
        </div>

        <div className="game-card">
          <img
  src="https://images.unsplash.com/photo-1593305841991-05c297ba4575"
  alt="Gaming setup"
/>
          <div className="game-info">
            <span>Racing</span>
            <h3>Game Title Three</h3>
            <p>Enjoy thrilling gameplay and exciting moments.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturedGames;
function Filmes({ filmes }) {
  return (
    <div className="filmes-container p-5">
      {filmes && filmes.results && filmes.results.length > 0 ? (
        filmes.results.map((filme, index) => (
          <div key={index}>
            <h3>{filme.title}</h3>
            <p>{filme.overview}</p>
            <img
              src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
              alt={filme.title}
            />
          </div>
        ))
      ) : (
        <p>Nenhum filme encontrado.</p>
      )}
    </div>
  );
}

export default Filmes;

function TopBar(props) {
  return (
    <div className="top-bar flex border-black bg-amber-50 p-5 justify-between items-center">
      <h1 className="decoration-black italic">Avalia Filmes</h1>
      <input
        type="text"
        name="movie"
        onBlur={(event) => {
          props.obtemFilmes(event.target.value);
        }}
        className="p-1 border"
      />
    </div>
  );
}

export default TopBar;

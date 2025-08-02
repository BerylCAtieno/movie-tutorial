
function MovieCard({movie}) {

    function handlefavoriteClick() {
        console.log("favorite button clicked")
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title} style={{width: 100, height: 100}}/>
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={handlefavoriteClick}>🤍</button>
                </div>
            </div>
            <div className="movie-info"></div>
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-release-date">{movie.release_date}</p>
        </div>
    )

};

export default MovieCard
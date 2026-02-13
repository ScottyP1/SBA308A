const MoviePoster = ({ movieData }) => {
    return (
        <div className="relative">
            <img
                src={movieData.Poster}
                alt={movieData.Title}
                className="w-full rounded-2xl shadow-2xl ring-1 ring-white/10"
            />
            <div className="absolute -bottom-4 left-4 right-4 rounded-xl bg-black/70 px-4 py-2 text-sm text-white/80 ring-1 ring-white/10 backdrop-blur">
                {movieData.Year} • {movieData.Runtime} • {movieData.Rated}
            </div>
        </div>
    )
}


export default MoviePoster;
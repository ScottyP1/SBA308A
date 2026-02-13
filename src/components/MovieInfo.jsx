const MovieInfo = ({ movieData }) => {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-sm uppercase tracking-[2px] text-white/50">Overview</p>
            <p className="text-lg leading-relaxed text-white/90">{movieData.Plot}</p>
            <div className="flex flex-wrap gap-3 text-sm text-white/70">
                <span className="rounded-full bg-white/10 px-3 py-1">Genre: {movieData.Genre}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">Released: {movieData.Released}</span>
            </div>
        </div>
    )
}

export default MovieInfo;
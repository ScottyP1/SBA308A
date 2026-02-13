import { useLoaderData, Link } from "react-router-dom"

import PillSection from "../components/PillSection";
import MovieInfo from "../components/MovieInfo";
import MoviePoster from "../components/MoviePoster";

export default function MoviePage() {
    const movieData = useLoaderData();

    return (
        <div className="min-h-screen text-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12">
                <div className="flex flex-wrap items-center gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-wide transition hover:bg-white/10"
                    >
                        Back
                    </Link>
                    <div className="ml-auto flex flex-wrap items-baseline gap-3">
                        <h1 className="text-3xl font-bold tracking-[1.5px] sm:text-4xl">
                            {movieData.Title}
                        </h1>
                        <span className="text-amber-300/90 text-lg font-semibold">
                            {movieData.BoxOffice}
                        </span>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
                    <MoviePoster movieData={movieData} />

                    <div className="flex flex-col gap-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                        <MovieInfo movieData={movieData} />

                        <div className="grid gap-6 md:grid-cols-2">
                            <PillSection label="Awards" data={movieData.Awards} />
                            <PillSection label="Directors" data={movieData.Director} />
                            <PillSection label="Writers" data={movieData.Writer} />
                            <PillSection label="Ratings" data={movieData.Ratings} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}



import { Link } from "react-router-dom";

import { FaRegHeart, FaHeart } from "react-icons/fa";

import defaultImg from '../assets/default-image.png';

const DataCard = ({ data, favoriteIds = [], addFavorite }) => {
    const isFavorite = favoriteIds.includes(data.imdbID);

    const onFavoriteClick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        addFavorite?.(data.imdbID);
    };

    return (
        <div className="relative bg-white/20 backdrop-blur-lg p-4 rounded-lg flex flex-col gap-4 max-w-70">
            <Link to={`/movie/${data.imdbID}`}>
                <img src={data.Poster || defaultImg} height={100} width={200} className="max-h-70 min-h-70 max-w-60 min-w-60" />
            </Link>

            <div className="flex justify-between">
                <h1 className="truncate w-1/2">{data.Title}</h1>
                <h2>{data.Year}</h2>
            </div>
            <div className="flex justify-between">
                <span className="bg-blue-300/50 px-2 py-1 font-semi w-1/4 text-center rounded-lg text-black">{data.Type}</span>
                <button type="button" onClick={onFavoriteClick} aria-label="Toggle favorite">
                    {isFavorite ? <FaHeart size={30} color="red" /> : <FaRegHeart size={30} />}
                </button>
            </div>
        </div>
    )
}

export default DataCard;

import { useState } from "react";

const SearchBar = ({ onSearch, handleReset }) => {
    const [search, setSearch] = useState('');

    return (
        <div className="relative w-full">
            <input
                onKeyUp={(e) => {
                    if (e.key === 'Enter') onSearch(e.target.value);
                }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white/20 text-white backdrop-blur-lg p-4 pr-12 placeholder:text-xl rounded-lg w-full"
                placeholder="Search here"
            />
            <button
                type="button"
                onClick={() => {
                    setSearch('');
                    handleReset();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-2.5 py-1 text-sm text-white/80 transition hover:bg-white/20"
                aria-label="Clear search"
            >
                x
            </button>
        </div>
    )
}


export default SearchBar;

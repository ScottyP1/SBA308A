import { useState } from "react";
import { useLoaderData } from "react-router-dom";

import SearchBar from "../components/SerchBar"
import DataGrid from "../components/DataGrid"

import axiosInstance from '../api/axiosInstance';
import axios from "axios";

export default function HomePage() {
    const { movieData, favorites } = useLoaderData();

    const [data, setData] = useState(movieData?.Search ?? []);
    const [favoriteIds, setFavoriteIds] = useState(favorites ?? []);

    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [loginForm, setLoginForm] = useState({
        email: "",
        password: "",
    });

    const handleSearch = async (search) => {
        const response = await axiosInstance.get('/', {
            params: { t: search, type: 'movie' },
        });
        console.log(response.data)
        setData(() => [response.data])
    };

    const handleFavorite = (imdbID) => {
        setFavoriteIds((prev) => {
            const next = prev.includes(imdbID)
                ? prev.filter((id) => id !== imdbID)
                : [...prev, imdbID];
            try {
                window.localStorage.setItem('favorites', JSON.stringify(next));
            } catch {

            }
            return next;
        });
    };
    const handleReset = () => {
        setData(movieData?.Search ?? []);
    }

    const handleLoginChange = (event) => {
        const { name, value } = event.target;
        setLoginForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLoginSubmit = async (event) => {
        event.preventDefault();
        setIsLoginOpen(false);
        const res = await axios.post('https://jsonplaceholder.typicode.com/posts', loginForm);
        alert("Post request sent");
    };

    return (
        <div className="relative min-h-screen p-12 flex flex-col gap-12 justify-center items-center text-white">
            <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="fixed right-6 top-6 z-20 rounded-md bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/30"
            >
                Login
            </button>

            <div className="w-full flex justify-center">
                <h1 className="text-6xl text-center tracking-[5px]">Movie Search</h1>
            </div>
            <SearchBar onSearch={handleSearch} handleReset={handleReset} />
            <div className="">
                <DataGrid data={data} favoriteIds={favoriteIds} addFavorite={handleFavorite} />
            </div>

            {isLoginOpen && (
                <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-xl bg-slate-900 p-6 shadow-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Login</h2>
                            <button
                                type="button"
                                onClick={() => setIsLoginOpen(false)}
                                className="rounded px-2 py-1 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
                            >
                                Close
                            </button>
                        </div>

                        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                            <label className="flex flex-col gap-1 text-sm">
                                Email
                                <input
                                    type="email"
                                    name="email"
                                    value={loginForm.email}
                                    onChange={handleLoginChange}
                                    required
                                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-blue-400"
                                />
                            </label>
                            <label className="flex flex-col gap-1 text-sm">
                                Password
                                <input
                                    type="password"
                                    name="password"
                                    value={loginForm.password}
                                    onChange={handleLoginChange}
                                    required
                                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-blue-400"
                                />
                            </label>
                            <button
                                type="submit"
                                className="mt-2 rounded-md bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600"
                            >
                                Sign In
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )

};

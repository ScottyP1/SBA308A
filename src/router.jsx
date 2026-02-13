import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import HomePage from './pages/Home';
import MoviePage from "./pages/Movie[id]";

import { homePageLoader } from "./loaders/homePageLoader";
import { moviePageLoader } from "./loaders/moviePageLoader";

let router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />,
                loader: homePageLoader
            },
            {
                path: '/movie/:id',
                element: <MoviePage />,
                loader: moviePageLoader
            }
        ]
    },
]);



export default router;

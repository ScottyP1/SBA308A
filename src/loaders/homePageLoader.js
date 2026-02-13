import axiosInstance from "../api/axiosInstance";

export async function homePageLoader({ request, params }) {
    const seedTerms = [
        'batman',
        'star wars',
        'harry potter',
        'marvel',
        'avengers',
        'lord of the rings',
        'matrix',
        'jurassic',
        'pixar',
        'disney',
        'mission impossible',
        'james bond',
    ];
    const term = seedTerms[Math.floor(Math.random() * seedTerms.length)];

    const response = await axiosInstance.get('/', {
        params: { s: term, type: 'movie' },
    });

    if (response.status < 200 || response.status >= 300) {
        throw new Response('Not Found', { status: 404 });
    }

    let favorites = [];
    try {
        if (typeof window !== 'undefined') {
            const raw = window.localStorage.getItem('favorites');
            const parsed = raw ? JSON.parse(raw) : [];
            if (Array.isArray(parsed)) favorites = parsed;
        }
    } catch {
        favorites = [];
    }

    return { movieData: response.data, favorites };
}

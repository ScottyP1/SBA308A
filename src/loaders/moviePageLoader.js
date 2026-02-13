import axiosInstance from "../api/axiosInstance";

export async function moviePageLoader({ request, params }) {

    const response = await axiosInstance.get('/', {
        params: { i: params.id, type: 'movie' },
    });

    if (response.status < 200 || response.status >= 300) {
        throw new Response('Not Found', { status: 404 });
    }

    return response.data;

}

import axios from "axios";


const axiosInstance = axios.create({
    baseURL: '/omdb',
    timeout: 5000,
    headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use(
    function (config) {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        config.params = { ...(config.params || {}), apikey: apiKey };
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);



export default axiosInstance;

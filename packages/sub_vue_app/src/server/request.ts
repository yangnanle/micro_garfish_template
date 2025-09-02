import axios from 'axios';

axios.defaults.headers['Content-Type'] = 'application/json';

console.log('Base URL:', import.meta.env.VITE_BASE_URL);

const request = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    timeout: 5000,
});

request.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

request.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        return Promise.reject(error);
    },
);

export default request;

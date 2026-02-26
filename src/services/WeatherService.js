import axios from 'axios';

const API_KEY = '78c6e852efe77143e31abe42ae8585e3'; // Updated with provided key
const BASE_URL = 'http://api.weatherstack.com';

const weatherApi = axios.create({
    baseURL: BASE_URL,
    params: {
        access_key: API_KEY,
    },
    validateStatus: (status) => status < 500, // Handle 4xx errors manually
});

export const weatherService = {
    getCurrent: async (query, units = 'm') => {
        const response = await weatherApi.get('/current', { params: { query, units } });
        return response.data;
    },

    getForecast: async (query, days = 7, units = 'm') => {
        const response = await weatherApi.get('/forecast', { params: { query, forecast_days: days, units } });
        return response.data;
    },

    getHistorical: async (query, date, units = 'm') => {
        // date format: YYYY-MM-DD
        const response = await weatherApi.get('/historical', { params: { query, historical_date: date, units } });
        return response.data;
    },

    getMarine: async (query, units = 'm') => {
        const response = await weatherApi.get('/marine', { params: { query, units } });
        return response.data;
    },

    lookupLocation: async (query) => {
        const response = await weatherApi.get('/autocomplete', { params: { query } });
        const data = response.data;

        // Fallback for plans that do not support the Autocomplete API.
        // When access is restricted, WeatherStack returns an `error` object.
        // In that case, provide a minimal local result so the rest of the
        // application can continue to function.
        if (data && data.error && typeof data.error.info === 'string' &&
            data.error.info.toLowerCase().includes('access restricted')) {
            return {
                location: { name: query },
                results: [
                    {
                        name: query,
                        country: 'Unknown',
                        region: '',
                        latitude: 0,
                        longitude: 0,
                    },
                ],
            };
        }

        return data;
    }
};

import axios from 'axios';

const API_KEY = '78c6e852efe77143e31abe42ae8585e3';
const query = 'Bangalore';

async function debug() {
    console.log('--- Debugging Forecast Endpoint ---');
    try {
        const url = `http://api.weatherstack.com/forecast?access_key=${API_KEY}&query=${query}&forecast_days=1`;
        console.log('Requesting URL:', url);
        const response = await axios.get(url);
        console.log('Response status:', response.status);
        console.log('Response data:', JSON.stringify(response.data, null, 2));
    } catch (err) {
        console.log('Error status:', err.response?.status);
        console.log('Error data:', JSON.stringify(err.response?.data, null, 2));
        console.log('Error message:', err.message);
    }
}

debug();

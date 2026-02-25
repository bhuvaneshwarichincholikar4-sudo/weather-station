import { weatherService } from '../src/services/WeatherService.js';

async function runTests() {
    console.log('🚀 Starting SkyCast Intelligence Validation Suite...');

    const testCases = [
        { name: 'Current Weather - New York', query: 'New York', method: 'getCurrent' },
        { name: 'Location Autocomplete - Lon', query: 'Lon', method: 'lookupLocation' }
    ];

    for (const tc of testCases) {
        try {
            console.log(`\n[TEST] ${tc.name}...`);
            await new Promise(resolve => setTimeout(resolve, 1500)); // Rate limit protection
            const data = await weatherService[tc.method](tc.query);

            if (data.error) {
                process.stdout.write(`❌ FAILED: ${data.error.info}\n`);
            } else {
                process.stdout.write(`✅ PASSED: Received data for ${data.location?.name || 'Search Results'}\n`);
                if (tc.method === 'getCurrent') {
                    console.log(`   Condition: ${data.current?.weather_descriptions?.[0]}, Temp: ${data.current?.temperature}°C`);
                }
            }
        } catch (err) {
            process.stdout.write(`❌ ERROR: ${err.message}\n`);
        }
    }

    console.log('\n✨ Validation Suite Complete.');
}

runTests();

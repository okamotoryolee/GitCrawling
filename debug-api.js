const https = require('https');

// ⚠️ SECURITY WARNING: Do not commit your actual API key here.
// Run this script locally by replacing 'YOUR_API_KEY' with your actual key, 
// or set it as an environment variable.
const API_KEY = process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE';

console.log('Checking available models for API Key...');

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

https.get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            if (res.statusCode !== 200) {
                console.error(`Error: Status Code ${res.statusCode}`);
                console.error('Response:', data);
                return;
            }

            const json = JSON.parse(data);
            console.log('--- Available Models ---');
            if (json.models) {
                json.models.forEach(m => {
                    // Filter for generateContent supported models
                    if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                        console.log(`- ${m.name.replace('models/', '')}`);
                    }
                });
            } else {
                console.log('No models found in response.');
                console.log(data);
            }

        } catch (e) {
            console.error('Error parsing response:', e);
        }
    });

}).on('error', (err) => {
    console.error('Network Error:', err.message);
});

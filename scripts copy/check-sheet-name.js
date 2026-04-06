
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

function loadEnv() {
    const envPath = path.join(__dirname, '../.env.local');
    if (!fs.existsSync(envPath)) {
        console.error(".env.local not found");
        return {};
    }
    const content = fs.readFileSync(envPath, 'utf8');
    const env = {};
    content.split('\n').forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
            let value = match[2] || '';
            // Remove quotes if present
            if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
            if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
            env[match[1]] = value;
        }
    });

    // Reconstruction for split private key
    const privateKeyParts = [];
    for (let i = 1; i <= 10; i++) {
        const part = env[`GOOGLE_PRIVATE_KEY_${i}`];
        if (part) privateKeyParts.push(part);
    }
    if (privateKeyParts.length > 0) {
        env['GOOGLE_PRIVATE_KEY'] = privateKeyParts.join('');
    }

    return env;
}

async function checkSheet() {
    const env = loadEnv();
    const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = env;

    if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
        console.error("Missing env vars in .env.local");
        console.log("Found keys:", Object.keys(env));
        return;
    }

    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: GOOGLE_CLIENT_EMAIL,
                private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: GOOGLE_SHEET_ID });

        console.log("Spreadsheet Title:", spreadsheet.data.properties.title);
        console.log("Sheets found:");
        spreadsheet.data.sheets.forEach(s => {
            console.log(`- ${s.properties.title} (ID: ${s.properties.sheetId})`);
        });

    } catch (error) {
        console.error("Error connecting to Google Sheets:", error.message);
        if (error.response) {
            console.error("Details:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

checkSheet();

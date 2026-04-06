
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

function loadEnv() {
    let envPath = path.join(__dirname, '../.env.local');
    if (!fs.existsSync(envPath)) {
        envPath = path.join(__dirname, '../.env');
    }
    if (!fs.existsSync(envPath)) {
        console.error(".env or .env.local not found");
        return {};
    }
    const content = fs.readFileSync(envPath, 'utf8');
    const env = {};
    content.split('\n').forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
            let value = match[11] || match[2] || '';
            // Handle multiline keys (like private key if not escaped)
            // But our .env.local has it as one long string with \n
            if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
            if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
            env[match[1]] = value;
        }
    });
    // Reconstruction for split private key (robust version)
    const privateKeyParts = [];
    for (let i = 1; i <= 10; i++) {
        let part = env[`GOOGLE_PRIVATE_KEY_${i}`];
        if (part) {
            let cleaned = part.trim();
            if (cleaned.startsWith('"') && cleaned.endsWith('"')) cleaned = cleaned.slice(1, -1);
            if (cleaned.startsWith("'") && cleaned.endsWith("'")) cleaned = cleaned.slice(1, -1);
            privateKeyParts.push(cleaned);
        }
    }
    if (privateKeyParts.length > 0) {
        env['GOOGLE_PRIVATE_KEY'] = privateKeyParts.join('');
    }

    return env;
}

async function testAppend() {
    const env = loadEnv();
    const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = env;

    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: GOOGLE_CLIENT_EMAIL,
                private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        console.log("Attempting to append test row...");
        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: GOOGLE_SHEET_ID,
            range: 'Sheet1!A:J',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[
                    new Date().toISOString(),
                    'TEST',
                    'Antigravity Test',
                    'test@antigravity.ai',
                    'AG',
                    '000',
                    'Debug',
                    'Testing from CLI',
                    'CLI',
                    'Desktop'
                ]],
            },
        });

        console.log("Append result status:", response.status);
        console.log("Data:", response.data);

    } catch (error) {
        console.error("Append Error:", error.message);
        if (error.response) {
            console.error("Details:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

testAppend();

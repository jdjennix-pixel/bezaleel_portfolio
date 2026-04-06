
import { google } from 'googleapis';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

async function checkSheet() {
    const { GOOGLE_CLIENT_EMAIL, GOOGLE_SHEET_ID } = process.env;

    // Reconstruct private key from parts
    const privateKeyParts = [
        process.env.GOOGLE_PRIVATE_KEY_1 || '',
        process.env.GOOGLE_PRIVATE_KEY_2 || '',
        process.env.GOOGLE_PRIVATE_KEY_3 || '',
        process.env.GOOGLE_PRIVATE_KEY_4 || '',
        process.env.GOOGLE_PRIVATE_KEY_5 || '',
        process.env.GOOGLE_PRIVATE_KEY_6 || '',
        process.env.GOOGLE_PRIVATE_KEY_7 || '',
        process.env.GOOGLE_PRIVATE_KEY_8 || '',
        process.env.GOOGLE_PRIVATE_KEY_9 || '',
        process.env.GOOGLE_PRIVATE_KEY_10 || '',
    ];
    const GOOGLE_PRIVATE_KEY = privateKeyParts.join('');

    if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
        console.error("Missing env vars");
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

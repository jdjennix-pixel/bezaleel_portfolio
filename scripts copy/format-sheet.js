
const { google } = require('googleapis');
require('dotenv').config({ path: '.env.local' });

async function formatGoogleSheet() {
    try {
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
            console.error("Missing environment variables.");
            return;
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: GOOGLE_CLIENT_EMAIL,
                private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        // Get the sheet ID (gid) for "Sheet1"
        const spreadsheet = await sheets.spreadsheets.get({
            spreadsheetId: GOOGLE_SHEET_ID,
        });
        const sheet = spreadsheet.data.sheets.find(s => s.properties.title === "Sheet1");

        if (!sheet) {
            console.error("Sheet1 not found.");
            return;
        }

        const sheetId = sheet.properties.sheetId;

        const requests = [
            {
                repeatCell: {
                    range: {
                        sheetId: sheetId,
                        startRowIndex: 0,
                        startColumnIndex: 0,
                        endColumnIndex: 10 // Columns A to J
                    },
                    cell: {
                        userEnteredFormat: {
                            horizontalAlignment: 'CENTER',
                            verticalAlignment: 'MIDDLE',
                            wrapStrategy: 'WRAP'
                        }
                    },
                    fields: 'userEnteredFormat(horizontalAlignment,verticalAlignment,wrapStrategy)'
                }
            }
        ];

        await sheets.spreadsheets.batchUpdate({
            spreadsheetId: GOOGLE_SHEET_ID,
            requestBody: {
                requests: requests
            }
        });

        console.log("Successfully applied formatting: Wrap Text and Center Alignment.");

    } catch (error) {
        console.error("Error formatting sheet:", error);
    }
}

formatGoogleSheet();

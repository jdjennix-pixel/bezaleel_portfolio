const fetch = require('node-fetch'); // Assuming node 18+ has fetch built-in, but just in case we use native fetch if available.

// In Node 18+, fetch is global. If running in older node, use:
// const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testLeadSubmission() {
    const url = 'http://localhost:3000/api/lead';
    const data = {
        name: "Test User " + Date.now(),
        email: "test@example.com",
        phone: "555-0123",
        company: "Test Corp",
        message: "This is a test lead from the verification script."
    };

    try {
        console.log("Sending test lead to:", url);
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        console.log("Status:", response.status);
        console.log("Response:", result);

        if (result.sheetUpdated) {
            console.log("\nSUCCESS: Google Sheet was updated!");
        } else {
            console.log("\nWARNING: API received lead, but Google Sheet update failed/skipped.");
        }
    } catch (error) {
        console.error("Error:", error.message);
        console.log("\nMake sure your Next.js server is running on port 3000!");
    }
}

testLeadSubmission();

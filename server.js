const express = require('express');
const axios = require('axios'); // ייבוא axios במקום @api/render-api

const app = express();
const port = process.env.PORT || 3000;

// המפתח הסודי
const RENDER_API_KEY = process.env.RENDER_API_KEY; 

// --- Endpoint של GET ---
app.get('/api/services', async (req, res) => {
    if (!RENDER_API_KEY) {
        return res.status(500).json({ error: "RENDER_API_KEY environment variable is not set." });
    }
    
    const url = 'https://api.render.com/v1/services';
    
    try {
        const response = await axios.get(url, {
            headers: {
                // העברת ה-API Key כ-Bearer Token בכותרת ה-Authorization
                'Authorization': `Bearer ${RENDER_API_KEY}`
            }
        });

        // החזרת הנתונים שהתקבלו
        res.json(response.data);

    } catch (error) {
        console.error("Error fetching services from Render API:", error.response ? error.response.data : error.message);
        res.status(500).json({ 
            error: 'Failed to fetch services from Render API', 
            details: error.response ? error.response.data : error.message
        });
    }
});

// הפעלת השרת
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
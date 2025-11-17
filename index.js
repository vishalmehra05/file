const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// === Middleware ===
// This tells Express to parse incoming form data (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
// This tells Express to serve static files (like our index.html) from the current directory
app.use(express.static(__dirname));

// === Routes ===

/**
 * 1. The "GET" route for the homepage.
 * This just serves the index.html file so the user can see the form.
 */
app.get('/', (req, res) => {
    // path.join is the proper way to build file paths
    res.sendFile(path.join(__dirname, 'index.html'));
});

/**
 * 2. The "POST" route that handles the form submission.
 * This is where the magic happens.
 */
app.post('/download-json', (req, res) => {
    
    // 1. The form data is in `req.body`
    //    Thanks to `express.urlencoded()`, it's already a clean JavaScript object.
    const data = req.body;

    // 2. Convert the object to a "pretty" JSON string
    const jsonString = JSON.stringify(data, null, 2);

    // 3. Set the HTTP headers for the file download
    //    This is the crucial part.
    
    // 'Content-Disposition' tells the browser to *download* the file with a specific name
    res.setHeader('Content-Disposition', 'attachment; filename="data.json"');
    
    // 'Content-Type' tells the browser what kind of file it is
    res.setHeader('Content-Type', 'application/json');

    // 4. Send the JSON string as the response
    res.send(jsonString);
});

// === Start the server ===
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
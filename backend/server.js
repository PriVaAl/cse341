require('dotenv').config();
const express = require('express');
const app = express();
const port = 8080;

//Call the API from browser
app.use((req, rest, next) => {
    rest.setHeader('Access-Control-Allow-Origin', '*');
    next();
});

app.use('/professional', require('./routes/professional'));



app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
})
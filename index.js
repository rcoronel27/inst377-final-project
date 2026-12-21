const express = require('express');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const app = express();
const port = 3000;
const {isValidStateAbbreviation} = require("usa-state-validator");
dotenv.config();

app.listen(port, () => {
    console.log(`Express app listening on port ${port}`)
})

app.use(express.static(__dirname + '/public'))

const supabaseURL = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseURL, supabaseKey);

app.get('/', (req, res) => { 
    res.sendFile('public/home.html', {root: __dirname})
    res.sendFile('public/about.html', {root: __dirname})
    res.sendFile('public/main.html', {root: __dirname})
})

app.get("/api/validate-state", (req, res) => {
  res.json({ valid: isValidStateAbbreviation(req.query.state) });
});
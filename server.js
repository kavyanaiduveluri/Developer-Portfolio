require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Welcome to Kavya Portfolio Backend!');
});


app.get('/api/projects', (req, res) => {

    const sql = 'SELECT * FROM projects';

    db.query(sql, (err, results) => {
        if (err) {
            console.log('Error fetching projects:', err.message);

            return res.status(500).json({
                message: 'Failed to fetch projects'
            });
        }

        res.status(200).json(results);
    });

});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

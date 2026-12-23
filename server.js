const express = require('express');
const db = require('./db');

const app = express();

const PORT = 5000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Kavya Portfolio Backend!');
});

// Get projects from MySQL database
app.get('/api/projects', (req, res) => {

    const sql = 'SELECT * FROM projects';

    db.query(sql, (err, results) => {
        if (err) {
            console.log('Error fetching projects:', err);
            return res.status(500).json({
                message: 'Failed to fetch projects'
            });
        }

        res.json(results);
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${5000}`);
});

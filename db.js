const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'kavya@0719',
    database: 'portfolio_db'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('MySQL Database Connected Successfully!');
    }
});

module.exports = db;
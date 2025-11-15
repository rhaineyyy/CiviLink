const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
  host:'localhost',
  user:'root',
  password: '',
  database:'civilink_db',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
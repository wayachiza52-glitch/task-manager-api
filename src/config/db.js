const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

//ทดสอบการเชื่อมต่อกับฐานข้อมูล
pool.connect((err) => {
    if (err) {
        console.error('ไม่สามารถเชื่อมต่อกับฐานข้อมูลได้', err);
    } else {
        console.log('เชื่อมต่อกับฐานข้อมูลสำเร็จ');
    }
});

module.exports = pool;
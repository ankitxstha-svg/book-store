import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
    user: 'postgres',      
    host: 'localhost',         
    database: 'bookstore',  
    password: '2054',
    port: 5432,    
    max: 10,
    idleTimeoutMillis: 30000
});

pool.on('connect', ()=>{
    console.log("connected to postgreSQL");
});

pool.on('remove', ()=>{
    console.log('client removed');
});

export default pool;
import mysql from 'mysql2';
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345@',  
  database: 'recipeverse' 
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack); 
    return;
  }
  console.log('Connected to MySQL');
});

export default connection;

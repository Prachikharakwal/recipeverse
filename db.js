const db=require('mysql2'); 
const connection=db.createConnection({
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

module.exports = connection;
const db = require('mysql2'); 

const connection = db.createConnection({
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

module.exports = connection;
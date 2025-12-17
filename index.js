const { faker } = require('@faker-js/faker');
const mysql = require ('mysql2');
const express = require('express');
const app = express();
const Path = require ('path');


app.set ('view engine', 'ejs');
app.set ("views", Path.join (__dirname, "/views"));


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta',
  password: '1234'
});

let getRandomUser = () => {
  return [
   faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}



// let q = "INSERT INTO `user` (id, username, email, password) VALUES ?";
// let data=[];
// for (let i = 0; i < 100; i++) {
//  data.push(getRandomUser());
// }


// try {
//     connection.query(q, [data], (err, result) => {
//         if (err) { throw err; }
//         console.log(result); // results contains rows returned by server
//         connection.end(); // close the connection after query completes
//     });
//     console.log("Connected to the database.");
// } catch (error) {
//     console.error("Error connecting to the database:", error);
// }








app.get('/', (req, res) => {
  const q = "SELECT COUNT(*) AS count FROM `user`";
  connection.query(q, (err, rows) => {
    if (err) {
      console.error('DB query error:', err);
      return res.status(500).send('Database query error');
    }
    const count = rows[0]?.count ?? 0;
    res.render('home', { count });
  });
});

// show route
app.get('/user', (req, res) => {
  const q = "SELECT * FROM `user`";
  connection.query(q, (err, rows) => {
    if (err) {
      console.error('DB query error:', err);
      return res.status(500).send('Database query error');
    }
    console.log(rows);
    res.render('showusers', { users: rows });
  });
});



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

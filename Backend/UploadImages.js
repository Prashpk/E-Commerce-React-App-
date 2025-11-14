const fs = require('fs');
const path = require('path');
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());


app.use(express.json({ limit: '10mb' })); // ✅ Increase limit to 10MB
app.use(express.urlencoded({ limit: '10mb', extended: true }));



let items = [
  { id: 1, name: "Sneaker", price: 4000, image: "/images/sneaker1.jpg" }
];
let cart = [];


// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root123',
  database: 'emart'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ Connected to MySQL');
});

// Folder containing images
const folderPath = path.join(__dirname, 'images');

// ✅ Insert images only if not already present
fs.readdir(folderPath, (err, files) => {
  if (err) throw err;

  files.forEach(file => {
    const filePath = path.join(folderPath, file);
    const imageBuffer = fs.readFileSync(filePath);
    const name = path.parse(file).name;

    // Check if item already exists
    db.query('SELECT id FROM items WHERE name = ?', [name], (err, results) => {
      if (err) console.error(err);
      if (results.length === 0) {
        db.query('INSERT INTO items (name, image_blob) VALUES (?, ?)', [name, imageBuffer], (err) => {
          if (err) console.error(err);
          else console.log(`✅ Inserted ${file} as ${name}`);
        });
      } else {
        console.log(`⚠ Skipped ${file}, already exists`);
      }
    });
  });
});

// ✅ Fetch items with Base64 conversion
app.get('/items', (req, res) => {
  db.query('SELECT id, name, image_blob FROM items', (err, results) => {
    if (err) return res.status(500).json({ error: err });

    const items = results.map(item => {
      let imageBase64 = null;
      if (item.image_blob) {
        // Convert BLOB to Base64
        const buffer = Buffer.from(item.image_blob);
        imageBase64 = `data:image/png;base64,${buffer.toString('base64')}`;
      }
      return { id: item.id, name: item.name, image: imageBase64 };
    });

    res.json(items);
  });
});


app.get("/cart", (req, res) => {
  db.query("SELECT * FROM cart", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});



// Example Express.js backend
app.post("/cart", (req, res) => {
  const { id, name, price, quantity, image } = req.body;
  // Save to DB or in-memory array
  const sql = "INSERT INTO cart (item_id, name, price, quantity, image) VALUES (?, ?, ?, ?, ?)";
  
db.query(sql, [id, name, price, quantity, image], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Item added to cart", insertedId: result.insertId });
  });

});


app.listen(5000, () => console.log('✅ Server running on http://localhost:5000'));
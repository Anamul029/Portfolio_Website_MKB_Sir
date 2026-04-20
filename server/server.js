const express = require('express');
const nodemailer = require("nodemailer");
// const mysql = require('mysql');
const mysql = require('mysql2');
require('dotenv').config();

const cors = require('cors');
const bodyParser = require("body-parser");

const app = express();
app.use(cors()); 
app.use(bodyParser.json());


const db=mysql.createConnection({
   host:'localhost',
   user:'root',
   password:'aaaaa1@',
   database:'demo'
});

// Admin password middleware
const adminAuthMiddleware = (req, res, next) => {
  const adminPass = req.headers['x-admin-pass'];
  const requiredPass = process.env.ADMIN_PASS || 'admin123';
  
  if (!adminPass || adminPass !== requiredPass) {
    return res.status(401).json({ error: 'Unauthorized: Invalid admin password' });
  }
  next();
};


app.get('/', (req, res) => {
   return res.send('Hello from the server!');
});

app.get('/about', (req, res) => { 
   const sql = 'SELECT * FROM about';
   db.query(sql, (err, results) => {
      if (err) {
         return res.status(500).json({ error: err.message });
      }
      return res.json(results);
   });
});
app.get('/education', (req, res) => { 
   const sql = 'SELECT * FROM education';
   db.query(sql, (err, results) => {
      if (err) {
         return res.status(500).json({ error: err.message });
      }
      return res.json(results);
   });
});

// get projects
app.get('/projects', (req, res) => { 
   const sql = 'SELECT * FROM projects';
   db.query(sql, (err, results) => {
      if (err) {
         return res.status(500).json({ error: err.message });
      }
      return res.json(results);
   });
});

// get skills
app.get('/skills', (req, res) => { 
   const sql = 'SELECT * FROM skills';
   db.query(sql, (err, results) => {
      if (err) {
         return res.status(500).json({ error: err.message });
      }
      return res.json(results);
   });
});
// get contact me details
app.get('/connectMe', (req, res) => { 
   const sql = 'SELECT * FROM connectMe';
   db.query(sql, (err, results) => {
      if (err) {
         return res.status(500).json({ error: err.message });
      }
      return res.json(results);
   });
});


// mail   sending process
app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // or use custom SMTP
      auth: {
        user: "anamhaque.5101@gmail.com",
        pass: "hqti rfih zwxd xwhs", // use an App Password, not your real Gmail password
      },
    });

    await transporter.sendMail({
      from: email,
      to: "anamhaque.5101@gmail.com",
      subject: `Message from ${name}`,
      text: message,
    });

    res.status(200).send("Email sent successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error sending email");
  }
});

// ==================== ADMIN DASHBOARD API ENDPOINTS ====================

// Get all tables
app.get('/api/tables', adminAuthMiddleware, (req, res) => {
  const sql = 'SHOW TABLES';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // MySQL returns tables in format: { 'Tables_in_demo': 'table_name' }
    const tables = results.map(row => Object.values(row)[0]);
    return res.json(tables);
  });
});

// Get all rows from a table
app.get('/api/:table', adminAuthMiddleware, (req, res) => {
  const tableName = req.params.table;
  // Prevent SQL injection by validating table name
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  
  const sql = `SELECT * FROM ??`;
  db.query(sql, [tableName], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    return res.json(results);
  });
});

// Get table structure (columns info)
app.get('/api/:table/structure', adminAuthMiddleware, (req, res) => {
  const tableName = req.params.table;
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  
  const sql = `DESCRIBE ??`;
  db.query(sql, [tableName], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    return res.json(results);
  });
});

// Add new row to a table
app.post('/api/:table', adminAuthMiddleware, (req, res) => {
  const tableName = req.params.table;
  const data = req.body;
  
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  
  const sql = `INSERT INTO ?? SET ?`;
  db.query(sql, [tableName, data], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    return res.json({ 
      message: 'Row added successfully',
      id: results.insertId 
    });
  });
});

// Update a row in a table
app.put('/api/:table/:id', adminAuthMiddleware, (req, res) => {
  const tableName = req.params.table;
  const id = req.params.id;
  const data = req.body;
  
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  
  // Get primary key column name
  const getPrimaryKeySql = `SHOW KEYS FROM ?? WHERE Key_name = 'PRIMARY'`;
  db.query(getPrimaryKeySql, [tableName], (err, keyResults) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (keyResults.length === 0) {
      return res.status(400).json({ error: 'Table has no primary key' });
    }
    
    const primaryKey = keyResults[0].Column_name;
    const sql = `UPDATE ?? SET ? WHERE ?? = ?`;
    
    db.query(sql, [tableName, data, primaryKey, id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Row not found' });
      }
      return res.json({ message: 'Row updated successfully' });
    });
  });
});

// Delete a row from a table
app.delete('/api/:table/:id', adminAuthMiddleware, (req, res) => {
  const tableName = req.params.table;
  const id = req.params.id;
  
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  
  // Get primary key column name
  const getPrimaryKeySql = `SHOW KEYS FROM ?? WHERE Key_name = 'PRIMARY'`;
  db.query(getPrimaryKeySql, [tableName], (err, keyResults) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (keyResults.length === 0) {
      return res.status(400).json({ error: 'Table has no primary key' });
    }
    
    const primaryKey = keyResults[0].Column_name;
    const sql = `DELETE FROM ?? WHERE ?? = ?`;
    
    db.query(sql, [tableName, primaryKey, id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Row not found' });
      }
      return res.json({ message: 'Row deleted successfully' });
    });
  });
});

// ==================== END ADMIN API ENDPOINTS ====================

app.listen(8081, () => {
   console.log('Server is running on port 8081');
});
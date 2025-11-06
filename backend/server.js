const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const app = express()
const PORT = 3000
app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
	host: 'localhost',
	user: 'root',      
	password: '',  
	database: 'agence'
})

db.connect(err => {
	if (err) {
		console.error('Database connection failed:', err)
	} else {
		console.log('Connected to MySQL database')
	}
})

// CRUD ICI /////////////////////////////////////////////

app.get('/forfaits', (req, res) => {
	db.query('SELECT * FROM forfaits', (err, results) => {
		if (err) return res.status(500).json(err)
		res.json(results)
	})
})

app.post('/forfaits', (req, res) => {
	const { nom, description, prix, image, categorie } = req.body
	db.query(
		'INSERT INTO forfaits (nom, description, prix, image, categorie) VALUES (?, ?, ?, ?, ?)',
		[nom, description, prix, image, categorie],
		(err, results) => {
			if (err) return res.status(500).json(err)
			res.json({ id: results.insertId, nom, description, prix, image, categorie })
		}
	)
})

app.put('/forfaits/:id', (req, res) => {
	const { id } = req.params
	const { nom, description, prix, image, categorie } = req.body
	db.query(
		'UPDATE forfaits SET nom=?, description=?, prix=?, image=?, categorie=? WHERE id=?',
		[nom, description, prix, image, categorie, id],
		(err, results) => {
			if (err) return res.status(500).json(err)
			res.json({ message: 'Forfait updated' })
		}
	)
})

app.delete('/forfaits/:id', (req, res) => {
	const { id } = req.params
	db.query('DELETE FROM forfaits WHERE id=?', [id], (err, results) => {
		if (err) return res.status(500).json(err)
		res.json({ message: 'Forfait deleted' })
	})
})

// serveur
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`)
})


const { Sequelize, DataTypes } = require('sequelize')

const sequelize = new Sequelize('agence', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
})

const Checkout = sequelize.define('checkout', {
  name: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  date: { type: DataTypes.DATE }
})


//examen
sequelize.sync()
  .then(() => {
    console.log("Table creee!")
  })
  .catch(err => {
    console.error("Erreur de création:", err)
  })

const { DataTypes } = require('sequelize')

const sequelize = require('../config/database')
const Checkout = sequelize.define('checkout', {
  name: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  date: { type: DataTypes.DATE }
})

module.exports = Checkout

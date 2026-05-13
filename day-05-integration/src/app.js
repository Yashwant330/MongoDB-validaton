const express = require('express')
const cors = require('cors')
const app = express()

const ProductModel = require('./models/product.models')
app.use(
  cors({
    origin: 'http://localhost:5173'
  })
)

app.use(express.json())

app.post('/create-product', async (req, res) => {

console.log(req.body)
  

  try {

    const {
      name,
      description,
      amount,
      currency,
      category,
      stock
    } = req.body

    if (!name || amount == null || stock == null) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const newProduct = await ProductModel.create({
      ProductName: name,
      description,
      price: {
        amount,
        currency,
      },
      category,
      stock,
    })

    return res.status(201).json({
      message: 'Product created successfully',
      Product: newProduct
    })

  } catch (error) {

    console.log('Error in POST:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }

})

module.exports = app
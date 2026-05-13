let mongoose = require('mongoose')

let productSchema = new mongoose.Schema({

    productName: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        default: 'MEN',
    },

    category: {
        type: String,
        enum: ['MEN', 'WOMEN', 'KIDS']
    },

    price: {

        amount: {
            type: Number,
            required: true,
        },

        currency: {
            type: String,
            enum: ['INR', 'USD'],
            default: 'INR'
        }

    },

    stock: {
        type: Number,
        required: true
    },

},
{
    timestamps: true,
})

module.exports = mongoose.model('Product', productSchema)
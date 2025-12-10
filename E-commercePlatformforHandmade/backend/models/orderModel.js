const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    userId: String,
    products: Array,
    totalPrice: Number,
    address: String,
    status: {
        type: String,
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);

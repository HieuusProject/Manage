const mongoose = require("mongoose");
const cartSchema = new mongoose.Schema(
    {
        user_id: String,
        products: [
            {
                product_id: String,
                quantity: Number            
            }
        ]
    },
    {
        timestamp: true
    }
)
const Cart = mongoose.model("Cart",cartSchema,"Carts");
module.exports = Cart;
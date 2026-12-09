// const Products = require("../../model/productsmodel");
const Cart = require("../../model/cartModel");
module.exports.addPost = async (req,res) => {
    const productId = req.params.id;
    const quantity = parseInt(req.body.quantity);
    const cartId = req.cookies.cartId;
    const cart = await Cart.findOne({
        _id: cartId
    });
    console.log(cart)
    const existProductInCart = cart.products.find(item => item.product_id == productId);
    if(existProductInCart){
        console.log("Upgrade");
        const quantityNew = quantity + existProductInCart.quantity
        console.log(quantityNew)
        await Cart.updateOne({
            _id: cartId,
            "products.product_id": productId
        },{
            $set: {
                "products.$.quantity": quantityNew
            }
        })
    } else{
        const objectCart = {
            product_id: productId,
            quantity: quantity
        };
        await Cart.updateOne(
            {
                _id: cartId
            },
            {
                $push: {products: objectCart}
            }
        )        
    }

    req.flash("success","You're Success")
    res.redirect(req.get("Referrer") || "/products")
}
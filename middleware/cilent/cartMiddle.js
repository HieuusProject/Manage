const Cart = require("../../model/cartModel");
module.exports.cartId = async (req,res,next) => {
    // console.log(req.cookie.cartId);
    if(!req.cookies.cartId){
        const cart = new Cart();
        await cart.save();
        const expiresCookie = 900000
        res.cookie("cartId",cart.id,{
            expires: new Date(Date.now() + expiresCookie)
        });
    } else{
        
    }
    next();
}
const homerouter = require("./homerouter.js");//lay cai vua export
const productsrouter = require("./productsrouter.js");//lay cai vua export
const searchRoute = require("./searchRoute.js");//lay cai vua export
const cartRoute = require("./cartRouter.js");//lay cai vua export
const middleCate = require("../../middleware/cilent/categoryMiddle.js");
const middleCart = require("../../middleware/cilent/cartMiddle.js")
module.exports = (app) => {
    app.use(middleCate.category);
    app.use(middleCart.cartId)
    app.use('/',homerouter);
    app.use('/products',productsrouter);
    app.use('/search',searchRoute);
    app.use('/cart',cartRoute)

}

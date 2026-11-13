const homerouter = require("./homerouter.js");//lay cai vua export
const productsrouter = require("./productsrouter.js");//lay cai vua export
const middle = require("../../middleware/cilent/categoryMiddle.js");
module.exports = (app) => {
    app.use(middle.category);
    app.use('/',homerouter);
    app.use('/products',productsrouter);
}

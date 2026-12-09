const Products = require("../../model/productsmodel");
const helperNewPrice = require("../../helpers/toFixed")
module.exports.index = async (req,res) => {
    const keyword = req.query.keyword
    let newProduct = [];
    if(keyword){
        const regex = new RegExp(keyword,"i");
        const products = await Products.find({
            title: regex,
            deleted: false,
            status: "active"
        })
        //console.log(products)
        newProduct = helperNewPrice.toFixed(products);
    }
    console.log(newProduct)
    res.render("client/pages/search/index", {
        pageTitle: "FindOund",
        keyword: keyword,
        products: newProduct
    });
}
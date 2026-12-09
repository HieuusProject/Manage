const Products = require("../../model/productsmodel.js");
const Category = require("../../model/categoryModel.js");
const toFixHelper = require("../../helpers/toFixed.js");
const getSubHelper = require("../../helpers/getSub.js");
module.exports.index = async (req, res) => {
    const find = {
        status: "active"
    }
    const products = await Products.find(find).sort({position: "desc"})
    products.forEach(item => {
        item.priceNew = (item.price*(100 - item.discountPercentage)/100).toFixed(0);
        return item;
    })
    res.render("client/pages/products/index", {
        pageTitle: "Products",
        products: products
    });
} 
module.exports.detail = async (req, res) => {
    try{
        const find = {
            deleted: false,
            slug: req.params.slugProduct,
            status: "active"
        };

        const productIO = await Products.findOne(find)
        if(productIO.Pcate_id){
            const category = await Category.findOne({
                _id: productIO.Pcate_id,
                status: "active",
                deleted: false
            })
            productIO.category = category;
        }
        productIO.priceNew = toFixHelper.toFixed2(productIO)
        res.render("client/pages/products/detail",{
            pageTitle: productIO.title,
            product: productIO
        }); 
    } catch{
        res.redirect('/products');
    }
    // res.render("client/pages/products/detail",{
    //     pageTitle: "hi"
    // }); 
}

module.exports.category = async (req,res) => {
    //console.log(req.params.slugCategory);
    const category = await Category.findOne({
        slug: req.params.slugCategory,
        status: "active",
        deleted: false
    });
    //console.log(category.id)
    const listCategory = await getSubHelper.getSubCategory(category.id)
    const listId = listCategory.map(item => item.id)
    const products_idCategory = await Products.find({
        Pcate_id: {
            $in: [category.id, ...listId]
        },
        deleted: false
    }).sort({position:"desc"});
    const toFixCategory = toFixHelper.toFixed(products_idCategory)
    res.render("client/pages/products/index",{
        pageTitle: "Category",  
        products: toFixCategory
    });
}

const ProductsCategory = require("../../model/categoryModel.js");
const createTreeHelper = require("../../helpers/createTree.js");
module.exports.category = async (req,res,next) => {
    const records = await ProductsCategory.find({
        deleted: false
    });
    const newRecords = createTreeHelper.tree(records);
    res.locals.layout = newRecords;
    next();
}
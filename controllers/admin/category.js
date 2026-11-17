const ProductsCategory = require("../../model/categoryModel.js");
const createHelperTree = require("../../helpers/createTree.js");
// logic chung
module.exports.category = async (req,res) => {
    let find = {
        deleted: false,
    };
    const recording =  await ProductsCategory.find(find);
    const newRecording = createHelperTree.tree(recording)
    //const records = await ProductsCategory.find(find);
    res.render("admin/pages/products-category/index", {
        pageTitle: "CATEGORY",
        records: newRecording
    });
}

//logic trang create
module.exports.createCategory = async (req,res) => {
    let find = {
        deleted: false
    };
    //tree function
    function createTree(arr, parentId = ""){
        const tree = [];
        arr.forEach((item) => {
            if (item.parent_id === parentId) {
                const newItem = item;
                const children = createTree(arr, item.id)
                if (children.length > 0) {
                    newItem.children = children;
                }
                tree.push(newItem);
            }
        });
        return tree;
    }
    const recording =  await ProductsCategory.find(find);
    const newRecording = createTree(recording)
    // console.log(newRecording)
    // console.log(recording)
    res.render("admin/pages/products-category/create", {
        pageTitle: "CATEGORY",
        records: newRecording
    });
}

//logic nhan tu trang create
module.exports.createCatePost = async (req,res) => {
    const permis = res.locals.role.premission
    if(permis.includes("products-category_create")){
        if(req.body.position == ""){
            const countproducts = await ProductsCategory.countDocuments({})
            req.body.position = countproducts + 1;
        } else{
            req.body.position = parseInt(req.body.position);
        }
        const record = new ProductsCategory(req.body);
        await record.save();
        res.redirect('/admin/products-category');
    } else{
        res.redirect('/admin/products-category');
        return;
    }

}
module.exports.fixxing = async (req,res) => {
    try{
        const id = req.params.id;
        const findOne = await ProductsCategory.findOne(
            {_id: id}
        );
        const records = await ProductsCategory.find({
            deleted: false
        });
        const recording = createHelperTree.tree(records);

        res.render("admin/pages/products-category/edit",{
            pageTitle: "Fixxing",
            product: findOne,
            records: recording
        })
    } catch{
        res.redirect('/admin/products-category')
        //console.log("failed")
    }

}
//mixins
// mixin select-tree(items, level = 1, parent_id = "")
//     each item in items
//     - const prefix = Array(level + 1).join(" -- ")
//     option(
//         value=item.id
//         selected=(item.id == parent_id ? true : false)
//     ) #{/admin}#{item.title}
//         if item.children && item.children.length > @
//             +select-tree(item.children, level + 1, parent_id)
module.exports.editPatch = async (req,res) => {
    const id = req.params.id;
    req.body.position = parseInt(req.body.position);
    try{
        await ProductsCategory.updateOne({ _id:id} , req.body)
        //console.log("successFull Updating")
    } catch{
        //console.log("Failel Updating")
    }
    res.redirect('/admin/products-category');
};  
module.exports.deleted = async (req,res) => {
    const id = req.params.id;
    // const deleted = ({
    //     _id:id
    // })
    await ProductsCategory.updateOne({ _id: id}, {
        deleted: true ,
        datedelete: new Date()
    });   
    res.redirect('/admin/products-category');

}

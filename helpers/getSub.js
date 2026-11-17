const Category = require("../model/categoryModel");
module.exports.getSubCategory = async (parentId) => {
    const getSub = async (parentId) => {
        const subs = await Category.find({
            parent_id: parentId,
            status: "active",
            deleted: false,
        });
        let allSub = [...subs];
        for (const sub of subs){
            const childs = await getSub(sub.id);
            allSub = allSub.concat(childs);
        }
        return allSub;
    }
    const result = await getSub(parentId);
    return result;
}

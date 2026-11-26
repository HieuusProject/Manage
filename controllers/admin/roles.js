const Role = require('../../model/roleModel.js');
const Account = require('../../model/account.js');
module.exports.index =async (req,res) => {
    let perm = {
        deleted: false
    };
    const records = await Role.find(perm).sort({rank: 1})
    res.render("admin/pages/roles/index",{
        pageTitle: "Permission",
        records: records
    });
}
module.exports.create =async (req,res) => {
    res.render("admin/pages/roles/create",{
        pageTitle: "Permission Creating",
    });
}
module.exports.createPost = async (req,res) => {
    const checkRole = await Role.distinct('rank',{
        deleted: false
    });
    // console.log(req.body)
    if(req.body.rank == ""){
        req.body.rank = Math.max(...checkRole) + 1;
    } 
    else{
        if(checkRole.some(value => String(req.body.rank).includes(String(value)))){
            console.log("Fail")
            res.redirect("/admin/dashboard");
        } else if(req.body.rank<1){
            res.redirect("/admin/dashboard");
        }
    }
    const records = new Role(req.body);
    await records.save();
    res.redirect("/admin/roles");
}
module.exports.Fix = async (req,res) => {
    const id = req.params.id;
    try{
        let find = {
            _id: id,
            deleted: false
        };
        console.log(res.locals.role.rank)
        const record = await Role.findOne(find)
        if(res.locals.role.rank == 1){
            res.render("admin/pages/roles/edit",{
                pageTitle: "Mending",
                record: record
            }); 
        } else if(record.rank<=res.locals.role.rank){
            res.redirect("/admin/dashboard")
        } else {
            res.render("admin/pages/roles/edit",{
                pageTitle: "Mending",
                record: record
            });                
        }

    }
    catch{
        res.redirect("/admin/roles")
    }
}
module.exports.fixPatch = async (req,res) => {
    const id = req.params.id;
    var middleware = true;
    const record = await Role.findOne({
        _id: id,
        deleted: false
    });
    if(record.rank<=res.locals.role.rank){
        middleware = false;
        res.redirect("/admin/dashboard")
    }
    if(req.body.rank<=res.locals.role.rank){
        middleware = false;
        res.redirect("/admin/dashboard")
    }
    if(middleware){
        await Role.updateOne({ _id:id},req.body);
        res.redirect("/admin/roles")        
    }

}
module.exports.permissionChoose = async (req,res) => {
    if(res.locals.role.rank == 1){
        let find = {
            deleted: false,
        }
        moduler(find)  
    } else {
        let find = {
            deleted: false,
            rank:{$gt: res.locals.role.rank}
        }      
        moduler(find)
    }
    async function moduler (find) {
        const records = await Role.find(find).sort({rank: 1});
        res.render("admin/pages/roles/permis",{
            pageTitle: "Permission Choosing",
            records: records
        });     
    }

}

module.exports.patchChossiePermission = async (req,res) => {
    // console.log(req.body);
    const permis = JSON.parse(req.body.permissions);
    var middleware = true;
    const adminPermissions = ["permissions_view","permissions_create","permissions_edit","permissions_delete"];
    const superAdmin = await Role.findOne({
        title: "Super Admin",
        deleted: false
    })
    permis.forEach((item) => {
        if(Number(item.rank)<res.locals.role.rank){
            middleware = false;
        } else if(Number(item.rank)==res.locals.role.rank){
            if(res.locals.role.rank != 1){
                middleware = false;
            }
        }
        if(item.id == superAdmin.id){
            const checkPermissions = adminPermissions.every(value => item.permissions.includes(value));
            // console.log(checkPermissions);
            if(checkPermissions == false){
                middleware = false;
            }
        }        
    })
    console.log(middleware)
    if(middleware){
        for(const item of permis){
            await Role.updateOne({ _id: item.id}, { permission: item.permissions})
        }
        res.redirect("/admin/roles/permissions");
    } else{
        res.redirect("/admin/dashboard");
    }
    // res.send("quandong")
}
module.exports.delete = async (req,res) => {
    const id = req.params.id;
    await Role.updateOne({_id: id},{
        deleted: true,
        deleteBy: {
            accountId: res.locals.user.id,
            deleteAt: new Date(),
        }
    });
    res.redirect('/admin/roles');
}

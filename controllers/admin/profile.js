const Account = require('../../model/account');
const mdf = require('md5');
module.exports.index= (req, res) => {
    res.render("admin/pages/profile/index",{
        pageTitle: "Your Profile"
    });
}
module.exports.edit= (req, res) => {
    res.render("admin/pages/profile/edit",{
        pageTitle: "Edit Your Profile"
    });
}
module.exports.patchEdit = async (req,res) => {
    //console.log(req.body)
    const id = res.locals.user.id
    const email_ex = await Account.findOne({
        _id: { $ne: id},
        email: req.body.email,
        deleted: false
    })
    if(email_ex){
        req.redirect('/admin/profile')
    } else {
        if(req.body.password){
            req.body.password = mdf(req.body.password);
        } else{
            delete req.body.password;
        }
        await Account.updateOne({ _id: id }, req.body);
        res.redirect('/admin/profile');
    }
}
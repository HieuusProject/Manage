const Account = require('../../model/account')
const Roles = require('../../model/roleModel')
const configSystem = require('../../config/system');
module.exports.requireAuth = async (req,res,next) => {
    //console.log(req.cookies.token);
    if(!req.cookies.token){
        res.redirect('/admin/auth/login');
    } else {
        const user = await Account.findOne({token: req.cookies.token}).select("-password");
        if(!user) {
            res.redirect('/admin/auth/login');
        } else {
            //console.log(user);
            const role = await Roles.findOne({
                _id: user.role_id
            }).select('title permission rank');
            res.locals.user = user;
            res.locals.role = role;
            next();
        }
    }
}
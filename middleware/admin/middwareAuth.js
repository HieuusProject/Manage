const Account = require('../../model/account')
const configSystem = require('../../config/system');
module.exports.requireAuth = async (req,res,next) => {
    console.log(req.cookies.token);
    if(!req.cookies.token){
        res.redirect('/admin/auth/login');
    } else {
        const user = await Account.findOne({token: req.cookies.token});
        if(!user) {
            res.redirect('/admin/auth/login');
        } else {
            console.log(user);
            next();
        }
    }
}
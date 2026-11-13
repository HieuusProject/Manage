const dashboardRouter = require("./dashboardrouter.js");//lay cai vua export
const productRouter = require("./productrouter.js");//lay cai vua export
const categoryRouter = require("./categoryrouter.js");
const accountRouter = require("./accountRouter.js");
const authMiddware = require('../../middleware/admin/middwareAuth.js');
const authRouter = require("./authRouter.js");
const system_config = require("../../config/system.js");
const adminRoles = require('./routerRoles.js');
const profile = require('./myAccount.js');
module.exports = (app) => {
    const path_admin = system_config.prefixadmin;
    app.use(path_admin + "/dashboard",authMiddware.requireAuth,dashboardRouter);
    app.use(path_admin + "/products",authMiddware.requireAuth,productRouter);
    app.use(path_admin + "/products-category",authMiddware.requireAuth,categoryRouter);
    app.use(path_admin + "/roles",authMiddware.requireAuth,adminRoles);
    app.use(path_admin + "/account",authMiddware.requireAuth,accountRouter);
    app.use(path_admin + "/profile",authMiddware.requireAuth,profile);
    app.use(path_admin + "/auth",authRouter);
};
const Product = require("../../model/productsmodel")
module.exports.index = async (req, res) => {
    const feature = await Product.find({
        featured: "1",
        deleted: false,
        status: "active"
    }).limit(3);
    const newFeature = feature.map((item) => {
        item.priceNew = (
            (item.price * (100- item.discountPercentage))/100
        ).toFixed(0);
        return item;
    })
    const lastest = await Product.find({        
        deleted: false,
        status: "active"
    }).sort({position: "desc"}).limit(3);
    //console.log(lastest);
    res.render("client/pages/homes/index",{
        pageTitle: "Homes",
        feature: newFeature,
        lastest: lastest
    });
    // res.render("client/pages/homes/index",{
    //     pageTitle: "Homes"
    // });
} 
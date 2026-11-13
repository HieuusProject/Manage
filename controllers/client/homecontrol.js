module.exports.index = (req, res) => {
    //console.log(newRecords)
    res.render("client/pages/homes/index",{
        pageTitle: "Homes"
    });
} 
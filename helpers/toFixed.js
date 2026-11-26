module.exports.toFixed = (feature) => {
   const newFeature = feature.map((item) => {
        item.priceNew = (
            (item.price * (100- item.discountPercentage))/100
        ).toFixed(0);
        return item;
    })    
    return newFeature
}
module.exports.toFixed2 = (product) => {
    product.priceNew = (
        (product.price * (100- product.discountPercentage))/100
    ).toFixed(0);
}


const mongoose = require("mongoose");
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);
const productssche = new mongoose.Schema(
    {
        title: String,
        Pcate_id: {
            type: String,
            default: ""
        },
        description: String,
        featured: Number,
        price: Number,
        discountPercentage: Number,
        stock: Number,
        thumbnail: String,
        status: String,
        position: Number,
        slug: {
            type: String,
            slug: "title",
        },
        createBy: {
            accountId: String,
            createdAt: Date
        },
        deleted: {
            type: Boolean,
            default: false
        },
        deleteBy: {
            accountId: String,
            deleteAt: Date
        },
        updateBy: [
            {
                accountId: String,
                updatedAt: Date
            }          
        ],

    },
    {
        timestamps: true
    }
)
const Products = mongoose.model("products",productssche,"ProductsManagement");
module.exports = Products;
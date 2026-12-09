const express = require("express");
const router = express.Router();//ham cua express, tao ra cac router 
const controller = require("../../controllers/client/cart.js");
router.post('/add/:id',controller.addPost);
module.exports = router;//xuat ham router ra
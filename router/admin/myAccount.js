const express = require('express');
const router = express.Router();
const multer  = require('multer')
const controller = require("../../controllers/admin/profile.js");
const uploadCloudinary = require('../../middleware/admin/uploadcloudi.js')
const upload = multer()
router.get("/",controller.index);
router.get('/edit',controller.edit);
router.patch('/edit',
    upload.single("avatar"),
    uploadCloudinary.upload,
    controller.patchEdit
);
module.exports = router;
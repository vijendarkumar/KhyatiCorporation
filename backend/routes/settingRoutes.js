const express = require("express");
const multer = require("multer");
const path = require("path");

const Setting = require("../models/Setting");

const router = express.Router();

/* ========= MULTER CONFIG ========= */

const storage = multer.diskStorage({

destination:(req,file,cb)=>{
cb(null,"uploads/");
},

filename:(req,file,cb)=>{
cb(null,Date.now() + path.extname(file.originalname));
}

});

const upload = multer({storage});

/* ========= GET SETTINGS ========= */

router.get("/setting", async (req,res)=>{

try{

const setting = await Setting.findOne();

res.json(setting);

}catch(err){

res.status(500).json({message:err.message});

}

});


/* ========= CREATE / UPDATE SETTINGS ========= */

router.post("/setting", upload.single("Logo"), async (req,res)=>{

try{

let setting = await Setting.findOne();

const logoPath = req.file
? `/uploads/${req.file.filename}`
: setting?.Logo;

if(setting){

setting.mobile1 = req.body.mobile1;
setting.mobile2 = req.body.mobile2;
setting.email = req.body.email;
setting.location = req.body.location;
setting.instagram = req.body.instagram;
setting.facebook = req.body.facebook;
setting.whatsapp = req.body.whatsapp;
setting.Logo = logoPath;

await setting.save();

return res.json(setting);

}

const newSetting = await Setting.create({

mobile1:req.body.mobile1,
mobile2:req.body.mobile2,
email:req.body.email,
location:req.body.location,
instagram:req.body.instagram,
facebook:req.body.facebook,
whatsapp:req.body.whatsapp,
Logo:logoPath

});

res.status(201).json(newSetting);

}catch(err){

res.status(500).json({message:err.message});

}

});

module.exports = router;
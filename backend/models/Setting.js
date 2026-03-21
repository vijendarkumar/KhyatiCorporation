const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
{
Logo:{
type:String
},

mobile1:{
type:String
},

mobile2:{
type:String
},

email:{
type:String
},

location:{
type:String
},

instagram:{
type:String
},

facebook:{
type:String
},

whatsapp:{
type:String
}

},
{timestamps:true}
);

module.exports = mongoose.model("Setting",settingSchema);
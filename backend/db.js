const mongoose = require("mongoose");
const Module = require("node:module");

mongoose.connect("mongodb+srv://231220006_db_user:0wwdedIYobR3LHeq@cluster0.t0f6t7g.mongodb.net/paytm")
const signupSchema = new mongoose.Schema({
    username : String,
    password : String,

})
const Putsign = mongoose.model("signupdata",signupSchema);
module.exports ={
    Putsign:Putsign
}
    
    

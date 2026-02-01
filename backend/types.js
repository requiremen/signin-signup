const zod = require("zod");
const signup = zod.object({
    username : zod.string(),
    password : zod.string()
})
module.exports = {
    signup:signup
}



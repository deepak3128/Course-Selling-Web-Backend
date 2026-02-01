const jwt = require('jsonwebtoken');
const {JWT_ADMIN_PASSWORD} = require("../config")

function adminMiddleware(req,res,next){
    const token = req.header('token') ;
    const decoded = jwt.verify(token, JWT_ADMIN_PASSWORD);
    if(decoded){
        req.userId = decoded.id;
        next();
    }
    else{
        res.status(401).send({message:"Invalid token"})
    }
}

module.exports = {
    adminMiddleware: adminMiddleware
}


// const jwt = require('jsonwebtoken');
// const { JWT_ADMIN_PASSWORD } = require("../config");

// function adminMiddleware(req, res, next) {
//     const authHeader = req.headers.token;
//     // if (!authHeader) {
//     //     return res.status(401).json({ message: "Authorization header missing" });
//     // }
//     const token = authHeader.split(' ')[1]; // "Bearer <token>"
//     // if (!token) {
//     //     return res.status(401).json({ message: "JWT must be provided" });
//     // }
//     // try {
//         const decoded = jwt.verify(token, JWT_ADMIN_PASSWORD);
//         req.adminId = decoded.id;
//         next();
//     // } catch (err) {
//     //     res.status(401).json({ message: "Invalid token" });
//     // }
// }

// module.exports = {
//     adminMiddleware:adminMiddleware
// };
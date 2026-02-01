// const jwt = require('jsonwebtoken');
// const {JWT_USER_PASSWORD} = require("../config")

// function userMiddleware(req,res,next){
//     const token = req.header.token;
//     const decoded = jwt.verify(token, JWT_USER_PASSWORD);
//     if(decoded){
//         req.userId = decoded.id;
//         next();
//     }
//     else{
//         res.status(401).send({message:"Invalid token"})
//     }
// }

// module.exports = {
//     userMiddleware: userMiddleware
// }


// const jwt = require('jsonwebtoken');
// const { JWT_USER_PASSWORD } = require("../config");

// function userMiddleware(req, res, next) {
//     const authHeader = req.headers.authorization;
//     if (!authHeader) {
//         return res.status(401).json({ message: "Authorization header missing" });
//     }
//     const token = authHeader.split(' ')[1]; // "Bearer <token>"
//     if (!token) {
//         return res.status(401).json({ message: "JWT must be provided" });
//     }
//     try {
//         const decoded = jwt.verify(token, JWT_USER_PASSWORD);
//         req.userId = decoded.id;
//         next();
//     } catch (err) {
//         res.status(401).json({ message: "Invalid token" });
//     }
// }

// module.exports = { userMiddleware };


// Import the jwt module to handle json web tokens
const jwt = require("jsonwebtoken");

// Import the jwt userr password from the config file for verification
const {JWT_USER_PASSWORD} = require("../config");


// Define the userMiddleware function to verify the user token
function userMiddleware(req, res, next){
    // Get the token from the request headers, which is expected to be sent in the token header
    const token = req.headers.token;

    // Use a try-catch block to handle any errors that may occur during token verification
    try{
        // Verify the token using the jwt user password to check its validity
        const decoded = jwt.verify(token,JWT_USER_PASSWORD);

        // Set the userId in the request object from the decoded token for later use
        req.userId = decoded.id;

        // Call the next middleware in the stack to proceed with the request
        next();
    }catch(e){
        // If the token is invalid or an error occurs during verification, send an error message to the client
        return res.status(403).json({
            message: "You are not signed in!",
        });
    }
}


// Export the userMiddleware function so that it can be used in other files
module.exports = {
    userMiddleware: userMiddleware
}
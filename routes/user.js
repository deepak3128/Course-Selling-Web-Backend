const express = require('express');
const {Router}  = require('express');
const userRouter = Router();
const {userModel, purchaseModel, courseModel} = require('../db');
const jwt = require('jsonwebtoken');

const  { userMiddleware } = require('../middleware/user.js');

const{JWT_USER_PASSWORD} = require('../config');

userRouter.post("/signup", async function(req,res){
    const {email, password , firstName , lastName} = req.body;
    await userModel.create({
        email: email,
        password: password,
        firstName,
        lastName,
    })
    res.json({
        message: "User created successfully",
    })
})

userRouter.post("/signin", async function (req,res){
    const {email,password} = req.body;
    const user = await userModel.findOne({email,password});
    if(user) {
        const token = jwt.sign({
            id: user._id,
        }, JWT_USER_PASSWORD)
        res.json({token:token})
        
    }
    else {
        res.status(403).json({
            message: "Invalid email or password"
        })
    }
})

// function createUser(app){
//     app.post('/user', (req, res) => {
//         res.json({
//             message: "User Route "
//         })
//     })
//     app.post('/user/signup', (req, res) => {
//         res.json({
//             message: "Signup Requried "
//         })
//     })
//     app.post('/user/signin', (req, res) => {
//         res.json({
//             message: "signin route"
//         })
//     })
// }


userRouter.get("/purchase", userMiddleware, async (req,res)=>{
    const userId = req.userId;
    const purchases = await purchaseModel.find({
        userId
    })

    // let purchaseCourse = []
    // for(let i = 0; i<purchases.length();i++){
    //     purchaseCourse.push(purchases[i].courseId)
    // }

    //Both are doing same work but above 4 line and map function doing same work and map function is more efficient

    const courseData = await courseModel.find({
        _id:{$in:purchases.map(x=> x.CourseId)}
    })

    res.json({
        purchases,
        courseData
    })
})

// module.exports = {createUser: createUser,userRouter:userRouter};

module.exports = {userRouter:userRouter}
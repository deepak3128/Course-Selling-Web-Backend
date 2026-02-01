const { Router } = require('express');
// const adminRouter = Router();
const { adminModel, courseModel } = require('../db');
const jwt = require('jsonwebtoken');
const {adminMiddleware} = require('../middleware/admin')

// const JWT_ADMIN_PASSWORD = "12345678"
// If we are importing from another file
const { JWT_ADMIN_PASSWORD } = require("../config")




adminRouter = Router();

adminRouter.post('/signup', async (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    await adminModel.create({
        email: email,
        password: password,
        firstName,
        lastName,
    })
    res.json({
        message: "Admin created successfully",
    })
})



adminRouter.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    const admin = await adminModel.findOne({ email, password });
    if (admin) {
        const token = jwt.sign({
            id: admin._id,
        }, JWT_ADMIN_PASSWORD)
        res.json({ token: token })

    }
    else {
        res.status(403).json({
            message: "Invalid email or password"
        })
    }
})


// Showing error but creatig a course in database
// adminRouter.post('/course', adminMiddleware, async (req, res) => {
//     const adminId = req.userId;
//     const { courseId, title, description, imageUrl, price } = req.body;
//     const course = await courseModel.create({
//         _id: courseId,
//         creatorId: adminId
//     }, {
//         title: title,
//         description: description,
//         imageUrl: imageUrl,
//         price: price

//     })
//     res.json({
//         message: "Course Updated",
//         courseId: course._id
//     })
// })

// DOing same work but not showing any error
adminRouter.post('/course', adminMiddleware, async (req, res) => {
    const adminId = req.userId;
    const { title, description, imageUrl, price } = req.body;
    const course = await courseModel.create({
        title,
        description,
        imageUrl,
        price,
        creatorId: adminId
    });
    res.json({
        message: "Course created",
        courseId: course._id
    });
});





adminRouter.put('/course', adminMiddleware, async (req, res) => {
    const adminId = req.userId;
    const { courseId, title, description, imageUrl, price } = req.body;
    const course = await courseModel.updateOne({
        _id: courseId,
        creatorId: adminId
    }, {
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price

    })
    res.json({
        message: "Course Updated",
        courseId: course._id
    })
})

adminRouter.get('/course/bulk', adminMiddleware, async (req, res) => {
    const adminId = req.userId;

    const courses = await courseModel.find({
        creatorId: adminId
    });
    res.json({
        message: "Course Updated",
        courses:courses
    })
})
module.exports = { adminRouter: adminRouter }
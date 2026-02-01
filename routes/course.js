const { Router } = require('express');
const CourseRoute = Router();
const  {userMiddleware} = require('../middleware/user.js');


const { purchaseModel, courseModel } = require('../db');


CourseRoute.get('/preview', async (req, res) => {

    const course = await courseModel.find({});

    res.json({
        course
    })
})



CourseRoute.post('/purchase', userMiddleware, async function (req, res) {
    const userId = req.userId;
    const courseId = req.body.courseId;
    
    if (!courseId) {
        return res.status(400).json({ message: "courseId is required" });
    }

    await purchaseModel.create({
        userId,
        courseId
    })

    res.json({
        message: "You have purchased the course"
    })
})



module.exports = { CourseRoute: CourseRoute };
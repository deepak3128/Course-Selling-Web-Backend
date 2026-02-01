// import express from 'express'
const express = require('express')
const app = express();
const mongoose = require('mongoose');

require('dotenv').config();

app.use(express.json());

// import { createUser } from './routes/user.js';
const { userRouter } = require('./routes/user.js');
// createUser(app);
app.use("/user", userRouter)

// import { CourseRoute } from './routes/course.js';
const { CourseRoute } = require('./routes/course');
// Two ways to use the CourseRoute
// createCourse(app);
app.use('/course', CourseRoute);


// import { adminRouter } from './routes/admin.js';
const { adminRouter } = require('./routes/admin');
app.use('/admin', adminRouter);

async function main() {
    await mongoose.connect(process.env.MONGODB_URI);
    // await mongoose.connect("mongodb+srv://pcreu:KbpvloXY5MiRkGKD@cluster0.uxtzgqa.mongodb.net/hey1")
    app.listen(5000, () => {
        message = "Server is running on port 3000";
    })
    console.log("hello")
}

main();
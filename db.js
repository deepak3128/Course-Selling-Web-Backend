const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;


console.log("Connected Sucesfully")
// mongoose.connect("mongodb+srv://pcreu:KbpvloXY5MiRkGKD@cluster0.uxtzgqa.mongodb.net/hey1-2")

const userSchema = new Schema({
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
})


const adminSchema = new Schema({
     email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
})


const courseSchema = new Schema({
    title: {type: String, required: true},
    description: String,
    price: Number,
    imageUrl: String,
    creatorId: ObjectId
})



const purchaseSchema = new Schema({
    userId: ObjectId,
    CourseId: ObjectId
})



const userModel = mongoose.model('User', userSchema);
const adminModel = mongoose.model('Admin', adminSchema); 
const courseModel = mongoose.model('Course', courseSchema);
const purchaseModel = mongoose.model('Purchase', purchaseSchema);


module.exports = {
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}
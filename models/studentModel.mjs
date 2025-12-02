import mongoose from "mongoose";
// const Schema= mongoose.Schema;
const { Schema } = mongoose;
const studentSchema = new Schema({
  title: { type: String, required: [true, "Title is Required"] },


});
const Student = mongoose.model("Student", studentSchema);
export default Student;
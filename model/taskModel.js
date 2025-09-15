import { Schema,model } from "mongoose";

const taskSchema = new Schema({
    title : {
        type: String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
    status : {
        type : String,
        required : true,
    },
    priority : {
        type: String,
        required : false,
    }
},{timestamps:true});

const taskModel = model("taskModel",taskSchema);

export default taskModel;
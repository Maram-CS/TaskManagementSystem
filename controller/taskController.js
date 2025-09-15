import taskModel from "../model/taskModel.js";
import taskConfig from "../config/taskConfig.js";
import { config } from "dotenv";

config();
taskConfig(process.env.NAME_DB || "TASK_DB");

const addTask = async (req,res,next) => {
    try {
        const task = new taskModel(req.body);
        const taskWantedToAdd = await task.save();
        if(taskWantedToAdd) {
            res.status(200).json({taskWantedToAdd,message:"task added successfully"});
        }else {
            res.status(404).json({message:"we have a mistake somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const getAll = async(req,res,next)=> {
    try {
        const task = await taskModel.find({});
        if(task) {
            res.status(200).json({task,message:"done"});
        }else {
            res.status(404).json({message: "we have a mistake someWhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const getATask = async (req,res,next)=> {
    try {
        const task = await taskModel.findById(req.params.id);
        if(task) {
             res.status(200).json({task,message:"done"});
        }else {
            res.status(404).json({message: "we have a mistake someWhere"});

        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const updateATask = async (req,res,next)=> {
    try {
        const task = await taskModel.findByIdAndUpdate(req.params.id,req.body);
        if(task) {
            res.status(200).json({task,message:"done"});
        }else {
            res.status(404).json({message: "we have a mistake someWhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const deleteATask = async (req,res,next)=> {
    try {
        const task = await taskModel.findByIdAndDelete(req.params.id);
        if(task) {
            res.status(200).json({task,message:"this task was deleted"});
        }else {
            res.status(404).json({message: "we have a mistake someWhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

export {addTask,getATask,getAll,updateATask,deleteATask};

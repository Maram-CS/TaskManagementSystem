import {Router} from "express";
import { addTask,getATask,getAll,updateATask,deleteATask } from "../controller/taskController.js";

const taskRouter = Router();

taskRouter.post("/add",addTask);
taskRouter.get("/All",getAll);
taskRouter.get("/getATask/:id",getATask);
taskRouter.put("/update/:id",updateATask);
taskRouter.delete("/delete/:id",deleteATask);

export default taskRouter;


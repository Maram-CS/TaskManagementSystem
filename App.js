import { config } from "dotenv";
import express from "express";
import taskRouter from "./Router/taskRouter.js";

config();
const Port = process.env.PORT || 3000;

const App = express();
App.use(express.json());
App.use(express.urlencoded({extended : true}));
App.use("/task",taskRouter);

App.listen(Port,()=>{
    console.log(`server is working on Port :${Port}`);
})

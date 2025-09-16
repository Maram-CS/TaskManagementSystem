import { config } from "dotenv";
import express from "express";
import taskRouter from "./Router/taskRouter.js";
import viewRouter from "./Router/viewRouter.js";
import {join} from "path";
import ejs from "ejs";

config();
const Port = process.env.PORT || 3000;
const dirname = import.meta.dirname;
console.log("dirname is"+ dirname);

const App = express();
App.use(express.json());
App.use(express.urlencoded({extended : true}));

App.set("view engine","ejs");
App.set("views", join(dirname, "/views"));
App.use(express.static(join(dirname, "/public")));


App.use("/task",taskRouter);
App.use("/view",viewRouter);


App.listen(Port,()=>{
    console.log(`server is working on Port :${Port}`);
})

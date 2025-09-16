import {Router} from "express";

const viewRouter = Router();

viewRouter.get("/save",(req,res)=>{
    res.render("auth/save");
});
viewRouter.get("/getAll",(req,res)=>{
    res.render("auth/getAll");
})
viewRouter.get("/getATask",(req,res)=>{
    res.render("auth/getATask");
})

export default viewRouter;
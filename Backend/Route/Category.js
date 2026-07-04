import { Router } from "express";
import setCategory from "../controllers/CategoryControllers.js";



const CategoryRouter=Router();

CategoryRouter.post('/setCategory',setCategory);


export default CategoryRouter;
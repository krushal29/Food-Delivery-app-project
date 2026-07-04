import { Router } from "express";
import {setFeedback,  getFeedBack } from "../controllers/FeedBackControllers.js";
import verifyToken from "../middleware/verifyToken.js";


const FeedbackRouter=Router();

FeedbackRouter.post('/setFeedback',verifyToken,setFeedback);


FeedbackRouter.get('/getAllFeedback',verifyToken,getFeedBack);


export default FeedbackRouter;
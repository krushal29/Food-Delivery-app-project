import { Router } from "express";
import sendMessage from "../controllers/telegramControllers.js";

const telegramRoute=Router()

telegramRoute.post('/sendMessage',sendMessage);


export default telegramRoute;
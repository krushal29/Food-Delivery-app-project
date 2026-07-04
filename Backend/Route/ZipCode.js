import {Router} from 'express'
import verifyToken from '../middleware/verifyToken.js'
import  {addZipCode, getZipCode,GetAllZipCode,deleteZipcode } from '../controllers/ZipCodeControllers.js';


const ZipCodeRouter=Router()

ZipCodeRouter.post('/addZipCode',verifyToken,addZipCode);
ZipCodeRouter.post('/getZipcode',verifyToken,getZipCode);
ZipCodeRouter.post('/deleteZipcode',verifyToken,deleteZipcode);


ZipCodeRouter.get('/GetAllZipCode',verifyToken,GetAllZipCode);



export default ZipCodeRouter
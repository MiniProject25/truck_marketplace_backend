import express from 'express';
import orderController from "./orders/index";
import truckController from "./truck/index";
import listController from "./truck_list/index";
import userController from "./users/index";

const router = express.Router();

// define the routes here
router
    .use('/order', orderController)
    .use('/truck', truckController)
    .use('/list', listController)
    .use('/user', userController)

export default router;
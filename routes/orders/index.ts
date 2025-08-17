import express from "express"
import {
    bookTruck,
    viewOrders
} from "./controller/orderController";

const router = express.Router();

// add endpoints here
router
    .post("/book", bookTruck)
    .get("/view-orders", viewOrders)

export default router;
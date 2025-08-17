import express from "express"
import {
    addTruck,
    viewTrucks
} from "./controller/truckController";

const router = express.Router();

// add endpoints here
router
    .post("/add-truck", addTruck)
    .get("/view-trucks", viewTrucks)

export default router;
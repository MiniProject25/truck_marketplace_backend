import express from "express";
import { addListing, viewListings } from "./controller/listController";

const router = express.Router();

// add endpoints here
router
    .post("/add-listing", addListing)
    .get("/view-listings", viewListings)

export default router;
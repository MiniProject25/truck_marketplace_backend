import express from "express"
import {
    createUser,
    viewUsers
} from "./controller/userController";

const router = express.Router();

// add endpoints here
router
    .post("/add-user", createUser)
    .get("/view-users", viewUsers)

export default router;
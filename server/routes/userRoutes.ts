import express from "express";
import { getUsers, createUser, getUsersByDay, getUsersByMonth } from "../controllers/userController";

const router = express.Router();

router.get("/", getUsers);
router.post("/", createUser);
router.get("/stats/daily", getUsersByDay);
router.get("/stats/monthly", getUsersByMonth);



export default router;

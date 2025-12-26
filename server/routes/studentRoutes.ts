
import express from "express";
import { createStudent, getStudents , getDiscountedPrices, getStudentsByFeeRange } from "../controllers/studentController";

const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudents);
router.get("/stats/discounted-prices", getDiscountedPrices);
router.get("/stats/fee-ranges", getStudentsByFeeRange);

export default router;

import { Request, Response } from "express";
import Student from "../models/studentModel";

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { section, field, fees } = req.body;
    const newStudent = new Student({ section, field, fees });
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: "Error saving student", error });
  }
};

export const getStudents = async (_req: Request, res: Response) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};

export const getDiscountedPrices = async (req: Request, res: Response) => {
  try {
    const discountedPrices = await Student.aggregate([
      { $addFields: { discountedPrice: { $multiply: ["$fees", 0.8] } } },
    ]);
    res.json(discountedPrices);
  } catch (error) {
    res.status(500).json({ message: "Error fetching discounted prices" });
  }
};

export const getStudentsByFeeRange = async (req: Request, res: Response) => {
  try {
    const students = await Student.aggregate([
      {
        $bucket: {
          groupBy: "$fees", 
          boundaries: [0, 5000, 10000, 20000, 50000], 
          default: "Other", 
          output: {
            count: { $sum: 1 },
            students: { $push: "$$ROOT" },
          },
        },
      },
    ]);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students by fee range" });
  }
};


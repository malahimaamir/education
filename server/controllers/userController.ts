import { Request, Response } from "express";
import User from "../models/userModel";
import { Stats } from "fs";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({ name, email });
    res.status(201).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};

export const getUsersByDay = async (req: Request, res: Response) => {
  try {
    const usersByDay = await User.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalUsers: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(usersByDay);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error fetching user stats", error: error.message });
  }
};

export const getUsersByMonth = async (req: Request, res: Response) => {
  try {
    const usersByMonth = await User.aggregate([
      {
        $addFields: {
          month: { $month: "$createdAt" },
          year: { $year: "$createdAt" },
          day: { $dayOfMonth: "$createdAt" },
          hour: { $hour: "$createdAt" },
          minute: { $minute: "$createdAt" },
          second: { $second: "$createdAt" },
          millisecond: { $millisecond: "$createdAt" },
          week: { $week: "$createdAt" },
          dayOfWeek: { $dayOfWeek: "$createdAt" },
          dayOfYear: { $dayOfYear: "$createdAt" },
                  },
      },      
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
          "_id.day": 1,
          "_id.hour": 1,
          "_id.minute": 1,
          "_id.second": 1,
          "_id.millisecond": 1,
          "_id.week": 1,
          "_id.dayOfWeek": 1,
          "_id.dayOfYear": 1,       
        },
      },
    ]);
    res.json(usersByMonth);
  } catch (error: any) {
    res.status(500).json({
      message: "Error fetching user stats by month",
      error: error.message,
    });
  }
};


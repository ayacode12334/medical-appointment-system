import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import Schedule from "../models/schedule.model";

export async function createSchedule(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (req.user.role !== "Doctor") {
      return res.status(403).json({
        message: "Only doctors can create schedules",
      });
    }

    const {
      day,
      availableTimeSlots,
      availability,
    } = req.body;

    if (!day || !availableTimeSlots) {
      return res.status(400).json({
        message: "Day and available time slots are required",
      });
    }

    const schedule = await Schedule.create({
      doctor: req.user.userId,
      day,
      availableTimeSlots,
      availability:
        availability === undefined ? true : availability,
    });

    return res.status(201).json({
      message: "Schedule created successfully",
      schedule,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function getSchedules(
  req: AuthRequest,
  res: Response
) {
  try {
    const { doctorId } = req.query;

    const filter = doctorId
      ? { doctor: doctorId }
      : {};

    const schedules = await Schedule.find(filter)
      .populate("doctor", "-password");

    return res.status(200).json(schedules);
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function updateSchedule(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (req.user.role !== "Doctor") {
      return res.status(403).json({
        message: "Only doctors can update schedules",
      });
    }

    const { id } = req.params;

    const schedule = await Schedule.findOneAndUpdate(
      {
        _id: id,
        doctor: req.user.userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!schedule) {
      return res.status(404).json({
        message: "Schedule not found",
      });
    }

    return res.status(200).json({
      message: "Schedule updated successfully",
      schedule,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function deleteSchedule(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (req.user.role !== "Doctor") {
      return res.status(403).json({
        message: "Only doctors can delete schedules",
      });
    }

    const { id } = req.params;

    const schedule = await Schedule.findOneAndDelete({
      _id: id,
      doctor: req.user.userId,
    });

    if (!schedule) {
      return res.status(404).json({
        message: "Schedule not found",
      });
    }

    return res.status(200).json({
      message: "Schedule deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}
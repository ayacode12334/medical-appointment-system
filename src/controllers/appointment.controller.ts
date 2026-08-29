import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import Appointment from "../models/appointment.model";
import Schedule from "../models/schedule.model";

export async function createAppointment(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (req.user.role !== "Patient") {
      return res.status(403).json({
        message: "Only patients can book appointments",
      });
    }

    const {
      doctor,
      appointmentDate,
      timeSlot,
      notes,
    } = req.body;

    if (!doctor || !appointmentDate || !timeSlot) {
      return res.status(400).json({
        message: "Doctor, appointment date and time slot are required",
      });
    }

    const date = new Date(appointmentDate);

    if (isNaN(date.getTime()) || date <= new Date()) {
      return res.status(400).json({
        message: "Appointment must be in the future",
      });
    }

    const schedule = await Schedule.findOne({
      doctor,
      availableTimeSlots: timeSlot,
      availability: true,
    });

    if (!schedule) {
      return res.status(400).json({
        message: "Doctor is not available at this time",
      });
    }

    const existingAppointment = await Appointment.findOne({
      doctor,
      appointmentDate: date,
      timeSlot,
      status: {
        $in: ["Pending", "Confirmed"],
      },
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This time slot is already booked",
      });
    }

    const appointment = await Appointment.create({
      patient: req.user.userId,
      doctor,
      appointmentDate: date,
      timeSlot,
      notes,
      status: "Pending",
    });

    return res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function getMyAppointments(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const appointments = await Appointment.find({
      patient: req.user.userId,
    })
      .populate("doctor", "-password")
      .sort({ appointmentDate: 1 });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function getDoctorAppointments(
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
        message: "Only doctors can view their appointments",
      });
    }

    const appointments = await Appointment.find({
      doctor: req.user.userId,
    })
      .populate("patient", "-password")
      .sort({ appointmentDate: 1 });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function getAllAppointments(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (req.user.role !== "Admin") {
      return res.status(403).json({
        message: "Only admins can view all appointments",
      });
    }

    const { status } = req.query;

    const filter = status ? { status } : {};

    const appointments = await Appointment.find(filter)
      .populate("patient", "-password")
      .populate("doctor", "-password")
      .sort({ appointmentDate: 1 });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function cancelAppointment(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const { id } = req.params;

    const appointment = await Appointment.findOne({
      _id: id,
      patient: req.user.userId,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (
      appointment.status === "Completed" ||
      appointment.status === "Cancelled"
    ) {
      return res.status(400).json({
        message: "Appointment cannot be cancelled",
      });
    }

    if (appointment.appointmentDate <= new Date()) {
      return res.status(400).json({
        message: "Past appointments cannot be cancelled",
      });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function updateAppointmentStatus(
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
        message: "Only doctors can update appointment status",
      });
    }

    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findOne({
      _id: id,
      doctor: req.user.userId,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.status === "Completed") {
      return res.status(400).json({
        message: "Completed appointments cannot be edited",
      });
    }

    appointment.status = status;
    await appointment.save();

    return res.status(200).json({
      message: "Appointment status updated successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}
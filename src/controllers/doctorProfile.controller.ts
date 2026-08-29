import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import DoctorProfile from "../models/doctorProfile.model";
import User from "../models/user.model";

export async function upsertDoctorProfile(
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
        message: "Only doctors can manage their profile",
      });
    }

    const {
      specialty,
      experience,
      clinicAddress,
      consultationFee,
      workingHours,
      availabilityStatus,
    } = req.body;

    if (
      !specialty ||
      experience === undefined ||
      !clinicAddress ||
      consultationFee === undefined ||
      !workingHours
    ) {
      return res.status(400).json({
        message: "All profile fields are required",
      });
    }

    const profile = await DoctorProfile.findOneAndUpdate(
      { doctor: req.user.userId },
      {
        doctor: req.user.userId,
        specialty,
        experience,
        clinicAddress,
        consultationFee,
        workingHours,
        availabilityStatus:
          availabilityStatus === undefined
            ? true
            : availabilityStatus,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      message: "Doctor profile updated successfully",
      profile,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function getDoctors(
  req: AuthRequest,
  res: Response
) {
  try {
    const doctors = await User.find({ role: "Doctor" })
      .select("-password");

    const profiles = await DoctorProfile.find({
      doctor: { $in: doctors.map((doctor) => doctor._id) },
    });

    const result = doctors.map((doctor) => ({
      doctor,
      profile: profiles.find(
        (profile) =>
          profile.doctor.toString() === doctor._id.toString()
      ),
    }));

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

export async function removeDoctor(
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
        message: "Only admins can remove doctors",
      });
    }

    const { id } = req.params;

    const doctor = await User.findOneAndDelete({
      _id: id,
      role: "Doctor",
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    await DoctorProfile.findOneAndDelete({
      doctor: id,
    });

    return res.status(200).json({
      message: "Doctor removed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}
import { Schema, model, Types } from "mongoose";

const doctorProfileSchema = new Schema(
  {
    doctor: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    specialty: {
      type: String,
      required: true,
      trim: true,
    },

    experience: {
      type: Number,
      required: true,
      min: 0,
    },

    clinicAddress: {
      type: String,
      required: true,
      trim: true,
    },

    consultationFee: {
      type: Number,
      required: true,
      min: 0,
    },

    workingHours: {
      type: String,
      required: true,
    },

    availabilityStatus: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("DoctorProfile", doctorProfileSchema);
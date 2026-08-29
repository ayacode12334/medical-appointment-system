import { Schema, model } from "mongoose";

export type UserRole = "Patient" | "Doctor" | "Admin";

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["Patient", "Doctor", "Admin"],
      default: "Patient",
    },
  },
  {
    timestamps: true,
  }
);

export default model("User", userSchema);
import { Schema, model, Types } from "mongoose";

const scheduleSchema = new Schema(
  {
    doctor: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },

    day: {
      type: String,
      required: true,
      enum: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
    },

    availableTimeSlots: {
      type: [String],
      required: true,
      default: [],
    },

    availability: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("Schedule", scheduleSchema);
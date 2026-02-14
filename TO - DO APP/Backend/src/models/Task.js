import mongoose from "mongoose";

export default mongoose.model(
  "Task",
  new mongoose.Schema(
    {
      title: String,
      status: {
        type: String,
        enum: ["Pending", "In-Progress", "Completed"],
        default: "Pending",
      },
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },
    { timestamps: true }
  )
);

import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    max_api_keys: {
      type: Number,
      default: 1,
    },
    max_policies: {
      type: Number,
      default: 1,
    },
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    requests_per_minute: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Plan = mongoose.model("Plan", planSchema);

export default Plan;

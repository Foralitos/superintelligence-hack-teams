import mongoose from "mongoose";

// Cuántas consultas al juez lleva cada usuario por día. Es lo único que se
// guarda de una consulta: nunca títulos, casillas ni commits.
const usageSchema = mongoose.Schema(
  {
    userId: { type: String, required: true },
    // "YYYY-MM-DD" en UTC
    day: { type: String, required: true },
    count: { type: Number, default: 0 },
  },
  { timestamps: true }
);

usageSchema.index({ userId: 1, day: 1 }, { unique: true });

export default mongoose.models.Usage || mongoose.model("Usage", usageSchema);

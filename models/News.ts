import mongoose, { Schema, models, model } from "mongoose";
const NewsSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  slug: { type: String, required: true, unique: true, index: true },
  summary: { type: String, required: true, maxlength: 350 },
  content: { type: String, required: true },
  category: { type: String, required: true, index: true },
  coverImage: { type: String, default: "" },
  coverImagePublicId: { type: String, default: "" },
  videoUrl: { type: String, default: "" },
  author: { type: String, default: "न्यूज़ डेस्क" },
  status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
  isBreaking: { type: Boolean, default: false },
  publishedAt: { type: Date, default: null, index: true }
}, { timestamps: true });
NewsSchema.index({ title: "text", summary: "text", content: "text" });
export default (models.News as mongoose.Model<any>) || model("News", NewsSchema);

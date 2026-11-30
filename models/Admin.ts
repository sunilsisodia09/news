import mongoose, { Schema, models, model } from "mongoose";
const AdminSchema = new Schema({ username: { type: String, required: true, unique: true, lowercase: true, trim: true }, passwordHash: { type: String, required: true } }, { timestamps: true });
export default (models.Admin as mongoose.Model<any>) || model("Admin", AdminSchema);

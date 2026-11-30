import mongoose, { Schema, models, model } from "mongoose";
const SettingsSchema = new Schema({ key: { type: String, unique: true, required: true }, value: { type: String, default: "" } }, { timestamps: true });
export default (models.Settings as mongoose.Model<any>) || model("Settings", SettingsSchema);

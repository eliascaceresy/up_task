import mongoose, { Document, Schema, Types } from "mongoose";

export type TaskType = Document & {
  name: string;
  description: string;
  projectId: Types.ObjectId;
};

const TaskSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    projectId: {
      type: Types.ObjectId,
      required: true,
      ref: "Project",
    },
  },
  { timestamps: true },
);

const Task = mongoose.model<TaskType>("Task", TaskSchema);
export default Task;

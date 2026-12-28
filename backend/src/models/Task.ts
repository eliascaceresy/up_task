import mongoose, { Document, Schema, Types } from "mongoose";

const taskStatus = {
  PENDING: "pending",
  ON_HOLD: "on_hold",
  IN_PROGRESS: "in_progress",
  UNDER_REVIEW: "under_review",
  COMPLETED: "completed",
} as const;

export type TaskStatusType = (typeof taskStatus)[keyof typeof taskStatus];

export type TaskType = Document & {
  name: string;
  description: string;
  projectId: Types.ObjectId;
  status: TaskStatusType;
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
    status: {
      type: String,
      enum: Object.values(taskStatus),
      default: taskStatus.PENDING,
    },
  },
  { timestamps: true },
);

const Task = mongoose.model<TaskType>("Task", TaskSchema);
export default Task;

import mongoose, { Document, Schema, Types, PopulatedDoc } from "mongoose";
import { TaskType } from "./Task";

export type ProjectType = Document & {
  name: string;
  client: string;
  description: string;
  tasks: PopulatedDoc<TaskType & Document>[];
};

const ProjectSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    client: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    tasks: [
      {
        type: Types.ObjectId,
        ref: "Task",
      },
    ],
  },
  { timestamps: true },
);

const Project = mongoose.model<ProjectType>("Project", ProjectSchema);
export default Project;

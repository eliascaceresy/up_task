import mongoose, { Document, Schema } from "mongoose";

export type ProjectType = Document & {
  name: string;
  client: string;
  description: string;
};

const ProjectSchema: Schema = new Schema({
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
});

const Project = mongoose.model<ProjectType>("Project", ProjectSchema);
export default Project;

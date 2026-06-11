const mongoose = require("mongoose");
const slugify = require("slugify");
const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      unique: [true, "a project title must be unique"],
      required: [true, "the title is required"],
    },
    slug: String,
    description: {
      type: String,
      required: [true, "Enter the description"],
    },
    shortDescription: {
      type: String,
      required: [true, "Enter the shortDescription"],
    },
    technologies: Array,
    images: Array,
    geiHubUrl: String,
    liveUrl: String,
    category: [String],
    featured: Boolean,
    status: String,
    views: Number,
    author: {
      type: mongoose.Types.ObjectId,
      required: [true, "Enter the author please"],
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);
projectSchema.pre("save", function (doc) {
  if (this.isNew) {
    this.slug = slugify(this.title, { lower: true });
  }
});
const Project = mongoose.model("Project", projectSchema);

module.exports = Project;

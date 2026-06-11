const Project = require("../models/projectModel");
const factory = require("./factoryController");

exports.getAllProjects = factory.getAll(Project, {
  path: "author",
  select: "name _id",
});
exports.createProject = factory.createOne(Project);
exports.getProject = factory.getOne(Project);
exports.updateProject = factory.updateOne(Project);
exports.deleteProject = factory.deleteOne(Project);

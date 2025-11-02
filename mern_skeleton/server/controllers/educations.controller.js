import Education from "../models/educations.model.js";

// Create Education
export const createEducation = async (req, res) => {
  try {
    const education = new Education(req.body);
    await education.save();
    res.status(201).json({ message: "Education created successfully", education });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get All Educations
export const getEducations = async (req, res) => {
  try {
    const educations = await Education.find();
    res.json(educations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Education by ID
export const getEducationById = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education) return res.status(404).json({ message: "Education not found" });
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Education
export const updateEducation = async (req, res) => {
  try {
    const education = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Education updated successfully", education });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete Education
export const deleteEducation = async (req, res) => {
  try {
    await Education.findByIdAndDelete(req.params.id);
    res.json({ message: "Education deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete All Educations
export const deleteAllEducations = async (req, res) => {
  try {
    await Education.deleteMany({});
    res.json({ message: "All education records deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
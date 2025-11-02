import express from "express";
import {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact
} from "../controllers/contacts.controller.js";
import Contact from "../models/contacts.model.js";

const router = express.Router();

// CREATE a new contact
router.post("/", createContact);

// GET all contacts
router.get("/", getContacts);

// GET a single contact by ID
router.get("/:id", getContactById);

// UPDATE a contact by ID
router.put("/:id", updateContact);

// DELETE a single contact by ID
router.delete("/:id", deleteContact);

// ✅ DELETE all contacts
router.delete("/", async (req, res) => {
  try {
    await Contact.deleteMany({});
    res.json({ message: "All contacts deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
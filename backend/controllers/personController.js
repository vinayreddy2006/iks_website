const Person = require('../models/personModel');

// @desc    Get all team members
// @route   GET /api/people
// @access  Public
const getPeople = async (req, res) => {
  try {
    // Sort by priority (lower number = higher priority)
    const people = await Person.find({}).sort({ priority: 1 });
    res.status(200).json(people);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Add a new team member
// @route   POST /api/people
// @access  Private (Admin)
const addPerson = async (req, res) => {
  try {
    const { name, role, emails, image, priority } = req.body;

    if (!name || !role || !emails) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    const person = await Person.create({
      name,
      role,
      emails, // Expecting an array of strings
      image,
      priority,
    });

    res.status(201).json(person);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const verifyAdmin = (req, res) => {
  // If we reached here, the middleware already checked the password!
  res.status(200).json({ message: 'Password is correct' });
};

module.exports = { getPeople, addPerson, verifyAdmin };
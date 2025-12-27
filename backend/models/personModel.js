const mongoose = require('mongoose');

const personSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String, // e.g., "Chairperson", "Coordinator of..."
    required: true,
  },
  emails: [
    {
      type: String,
      required: true,
    },
  ],
  image: {
    type: String, // URL to the image
    default: '',
  },
  priority: {
    type: Number, // To sort them (e.g., Head comes first)
    default: 10,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Person', personSchema);
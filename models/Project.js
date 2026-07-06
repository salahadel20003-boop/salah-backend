const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  tags: [String],
  image: { type: String, default: '' },
  liveUrl: { type: String, default: '#' },
  githubUrl: { type: String, default: '#' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Project', projectSchema);

const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a complaint title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a complaint description'],
  },
  issueType: {
    type: String,
    required: [true, 'Please specify the issue type'],
    enum: {
      values: ['Water Leakage', 'Contaminated Water', 'No Water Supply', 'Drainage Overflow', 'Other'],
      message: '{VALUE} is not a valid issue type',
    },
  },
  location: {
    type: String,
    required: [true, 'Please provide the location of the issue'],
    trim: true,
  },
  image: {
    type: String, // Stores the local uploads filename or relative url
    default: '',
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending',
  },
  remarks: {
    type: String,
    default: '',
  },
  citizen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Complaint must belong to a citizen user'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Complaint', ComplaintSchema);

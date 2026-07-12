const Complaint = require('../models/Complaint');

// @desc    Submit a new complaint
// @route   POST /api/complaints
// @access  Private (Citizen only)
const createComplaint = async (req, res) => {
  try {
    const { title, description, issueType, location } = req.body;

    if (!title || !description || !issueType || !location) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Retrieve file name if multer uploaded it
    const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

    const complaint = await Complaint.create({
      title,
      description,
      issueType,
      location,
      image: imagePath,
      citizen: req.user._id,
    });

    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in citizen's complaints
// @route   GET /api/complaints/my
// @access  Private (Citizen only)
const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizen: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all complaints with filters for Officer
// @route   GET /api/complaints
// @access  Private (Officer only)
const getAllComplaints = async (req, res) => {
  try {
    const { status, location } = req.query;

    let queryObject = {};

    if (status && status !== 'All') {
      queryObject.status = status;
    }

    if (location) {
      // Case-insensitive search on location
      queryObject.location = { $regex: location, $options: 'i' };
    }

    // Populate citizen details (name, email)
    const complaints = await Complaint.find(queryObject)
      .populate('citizen', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get complaints breakdown metrics for Officer dashboard
// @route   GET /api/complaints/stats
// @access  Private (Officer only)
const getComplaintStats = async (req, res) => {
  try {
    const stats = await Complaint.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Format metrics dictionary
    const metrics = {
      total: 0,
      pending: 0,
      inProgress: 0,
      resolved: 0,
    };

    stats.forEach((item) => {
      if (item._id === 'Pending') metrics.pending = item.count;
      if (item._id === 'In Progress') metrics.inProgress = item.count;
      if (item._id === 'Resolved') metrics.resolved = item.count;
    });

    metrics.total = metrics.pending + metrics.inProgress + metrics.resolved;

    res.status(200).json({
      success: true,
      data: metrics,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint status & add remarks
// @route   PUT /api/complaints/:id
// @access  Private (Officer only)
const updateComplaint = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    let complaint = await Complaint.findById(req.query.id || req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Update fields if provided
    if (status) complaint.status = status;
    if (remarks !== undefined) complaint.remarks = remarks;

    await complaint.save();

    // Populate user email just in case we need it
    await complaint.populate('citizen', 'name email');

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete fake or duplicate complaints
// @route   DELETE /api/complaints/:id
// @access  Private (Officer only)
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.query.id || req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    await complaint.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getComplaintStats,
  updateComplaint,
  deleteComplaint,
};

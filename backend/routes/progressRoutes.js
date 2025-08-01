const express = require('express');
const Progress = require('../models/Progress');
const router = express.Router();
const { protect, isStudent } = require('../middleware/authMiddleware');

// ✅ Create or update progress when student submits a quiz
router.post('/update', protect, isStudent, async (req, res) => {
  const { studentId, courseId, quizId, score, status } = req.body;

  try {
    // Make sure the logged in student is the same as studentId in body
    if (String(req.user._id) !== String(studentId)) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    let progress = await Progress.findOne({
      student: studentId,
      course: courseId,
      quiz: quizId,
    });

    if (progress) {
      progress.score = score;
      progress.status = status || progress.status;
    } else {
      progress = new Progress({
        student: studentId,
        course: courseId,
        quiz: quizId,
        score,
        status: status || 'in-progress',
      });
    }

    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ Get all progress for one student — now secured!
router.get('/:studentId', protect, isStudent, async (req, res) => {
  const { studentId } = req.params;

  // 🛡️ Only allow logged-in student to see their own progress
  if (String(req.user._id) !== String(studentId)) {
    return res.status(403).json({ message: 'Unauthorized' });
  }

  try {
    const progress = await Progress.find({ student: studentId })
      .populate('course')
      .populate('quiz');

    res.json(progress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

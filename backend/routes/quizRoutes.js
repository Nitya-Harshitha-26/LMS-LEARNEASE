// routes/quizRoutes.js

const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const Progress = require('../models/Progress');
const { protect,isStudent,isTeacher } = require('../middleware/authMiddleware');

// Create Quiz
router.post('/create', protect, isTeacher, async (req, res) => {
  const { title, questions, courseId } = req.body;

  try {
    const quiz = new Quiz({
      title,
      questions,
      createdBy: req.user._id,
      course: courseId,
    });

    const createdQuiz = await quiz.save();
    res.status(201).json(createdQuiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ Get quizzes by course ID
router.get('/course/:courseId', protect, async (req, res) => {
  console.log('➡️ API CALLED: Finding quizzes for course:', req.params.courseId);
  const quizzes = await Quiz.find({ course: req.params.courseId });
  console.log('✅ Quizzes found:', quizzes);
  res.json(quizzes);
});

// Submit Quiz
// Add protect + isStudent

// ✅ Submit Quiz — grade AND store progress
router.post('/submit/:quizId', protect, isStudent, async (req, res) => {
  const { quizId } = req.params;
  const { answers } = req.body;

  try {
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) score++;
    });

    // ✅ Create or update progress directly
    let progress = await Progress.findOne({
      student: req.user._id,
      course: quiz.course,
      quiz: quiz._id,
    });

    if (progress) {
      progress.score = score;
      progress.status = 'completed';
    } else {
      progress = new Progress({
        student: req.user._id,
        course: quiz.course,
        quiz: quiz._id,
        score,
        status: 'completed',
      });
    }

    await progress.save();

    res.json({ score, total: quiz.questions.length, progress });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

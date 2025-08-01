const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, isStudent, isTeacher } = require('../middleware/authMiddleware');



// Create course (teacher only)
router.post('/create', protect, isTeacher, async (req, res) => {
  const { title, description } = req.body;

  try {
    const course = new Course({
      title,
      description,
      teacher: req.user._id,
      content: [],
    });
    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add content to course
//✅ Add content to course (protect & check teacher!)
router.put('/:id/add-content', protect, isTeacher, async (req, res) => {
  const { fileUrl } = req.body;
  const courseId = req.params.id;

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // ✅ Only allow teacher who owns the course to add content
    if (course.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this course' });
    }

    course.content.push(fileUrl);
    await course.save();

    res.json({ message: 'Content added!', course });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all courses
router.get('/', async (req, res) => {
  const courses = await Course.find().populate('teacher', 'name');
  res.json(courses);
});

// ✅ Get teacher’s own courses
router.get('/my-courses', protect, isTeacher, async (req, res) => {
  try {
    const courses = await Course.find({ teacher: req.user._id });
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch teacher courses' });
  }
});

// Enroll student
//✅ ENROLL student to course
router.post('/:courseId/enroll', protect, isStudent, async (req, res) => {
  const courseId = req.params.courseId;
  const studentId = req.user._id;

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // ✅ Add only if not already enrolled
    if (!course.students.includes(studentId)) {
      course.students.push(studentId);
      await course.save();
    }

    res.json({ message: 'Enrolled successfully', students: course.students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Enrollment failed' });
  }
});

module.exports = router;

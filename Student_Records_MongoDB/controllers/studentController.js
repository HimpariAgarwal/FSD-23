
const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST - Add new student
exports.addStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;

        const student = await Student.create({
            name,
            email,
            age,
            course
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// GET - Get all students
exports.getStudents = async (req, res) => {
    try {
        const minAge = req.query.minAge;

        const filter = {};

        if (minAge !== undefined) {
            const age = Number(minAge);

            if (!Number.isFinite(age) || age < 0) {
                return res.status(400).json({
                    message: 'Invalid minAge value'
                });
            }

            filter.age = { $gte: age };
        }

        const students = await Student.find(filter);

        res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to fetch students',
            error: error.message
        });
    }
};

// GET - Get student by ID
exports.getStudentById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findById(id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// PUT - Update student
exports.updateStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const allowedFields = ['name', 'email', 'age', 'course'];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Provide at least one field to update'
            });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// DELETE - Delete student
exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully',
            student
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

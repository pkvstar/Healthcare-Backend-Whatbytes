const express = require('express');
const Doctor = require('../model/Doctor');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticateToken, async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      message: 'Doctor created successfully',
      data: doctor
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json({
      data: doctors,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: 'Doctor not found'
      });
    }

    res.json({
      data: doctor
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        message: 'Doctor not found'
      });
    }

    res.json({
      message: 'Doctor updated successfully',
      data: doctor
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({
        message: 'Doctor not found'
      });
    }

    res.json({
      message: 'Doctor deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
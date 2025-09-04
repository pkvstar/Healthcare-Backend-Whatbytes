const express = require('express');
const Patient = require('../model/Patient');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticateToken, async (req, res) => {
  try {
    const patientData = {
      ...req.body,
      createdBy: req.user._id
    };

    const patient = await Patient.create(patientData);
    
    res.status(201).json({
      message: 'Patient created successfully',
      data: patient
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/', authenticateToken, async (req, res) => {
  try {
    const patients = await Patient.find({ createdBy: req.user._id })

    res.json({
      data: patients
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const patient = await Patient.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!patient) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json({
      data: patient
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json({
      message: 'Patient updated successfully',
      data: patient
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const patient = await Patient.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!patient) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json({
      message: 'Patient deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
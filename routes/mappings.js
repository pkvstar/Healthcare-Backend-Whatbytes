const express = require('express');
const MapPtoD = require('../model/Mapping');
const Patient = require('../model/Patient');
const Doctor = require('../model/Doctor');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticateToken, async (req, res) => {
  try {
    const { patient, doctor, notes } = req.body;

    const patientExists = await Patient.findOne({
      _id: patient,
      createdBy: req.user._id
    });

    if (!patientExists) {
      return res.status(404).json({
        message: 'Patient not found or not authorized'
      });
    }

    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({
        message: 'Doctor not found'
      });
    }

    const mapping = await MapPtoD.create({
      patient,
      doctor,
      notes,
      createdBy: req.user._id
    });

    const populatedMapping = await MapPtoD.findById(mapping._id)
      .populate('patient')
      .populate('doctor');

    res.status(201).json({
      message: 'Doctor assigned to patient successfully',
      data: populatedMapping
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/', authenticateToken, async (req, res) => {
  try {
    const mappings = await MapPtoD.find({ createdBy: req.user._id })
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization hospital');

    res.json({
      data: mappings
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get('/:patient_id', authenticateToken, async (req, res) => {
  try {
    const { patient_id } = req.params;

    const patientExists = await Patient.findOne({
      _id: patient_id,
      createdBy: req.user._id
    });

    if (!patientExists) {
      return res.status(404).json({
        message: 'Patient not found or not authorized'
      });
    }

    const mappings = await MapPtoD.find({
      patient: patient_id,
      createdBy: req.user._id
    })
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization hospital');

    res.json({
      data: mappings,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const mapping = await MapPtoD.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!mapping) {
      return res.status(404).json({
        message: 'Mapping not found or not authorized'
      });
    }

    res.json({
      message: 'Doctor removed from patient successfully'
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
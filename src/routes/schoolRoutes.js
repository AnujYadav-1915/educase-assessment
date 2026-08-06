const express = require('express');
const { addSchool, listSchools } = require('../controllers/schoolController');
const { validateAddSchool, validateListSchools } = require('../validators/schoolValidator');

const router = express.Router();

router.post('/addSchool', validateAddSchool, addSchool);
router.get('/listSchools', validateListSchools, listSchools);

module.exports = router;


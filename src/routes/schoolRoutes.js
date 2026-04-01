const express = require("express");
const { addSchool, listSchools } = require("../controllers/schoolController");
const {
  addSchoolValidation,
  listSchoolValidation,
  handleValidationErrors,
} = require("../validators/schoolValidator");

const router = express.Router();

router.post("/addSchool", addSchoolValidation, handleValidationErrors, addSchool);
router.get("/listSchools", listSchoolValidation, handleValidationErrors, listSchools);

module.exports = router;

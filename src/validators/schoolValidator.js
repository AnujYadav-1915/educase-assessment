const { body, query, validationResult } = require("express-validator");

const addSchoolValidation = [
  body("name").trim().notEmpty().withMessage("name is required"),
  body("address").trim().notEmpty().withMessage("address is required"),
  body("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("latitude must be a valid number between -90 and 90"),
  body("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("longitude must be a valid number between -180 and 180"),
];

const listSchoolValidation = [
  query("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("latitude query param must be between -90 and 90"),
  query("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("longitude query param must be between -180 and 180"),
];

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  return next();
}

module.exports = {
  addSchoolValidation,
  listSchoolValidation,
  handleValidationErrors,
};

// validators/orderValidator.js
const { body } = require("express-validator");

exports.createOrderRules = [
  body("name")
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .optional() // allow empty for now
    .isEmail()
    .withMessage("Must be a valid email if provided"),

  body("phone")
    .notEmpty()
    .withMessage("Phone is required"),

  body("serviceType")
    .notEmpty()
    .withMessage("Service type is required"),

  body("description")
    .optional() // allow empty description
    .isString()
    .withMessage("Description must be text"),
];

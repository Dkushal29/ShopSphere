import { body, param, query, validationResult } from "express-validator";

/**
 * Higher-order middleware to execute express-validator validation chains
 * and return standardized 400 Bad Request with field-level errors.
 */
export const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg
    }));

    return res.status(400).json({
      success: false,
      message: formattedErrors[0]?.message || "Validation failed",
      errors: formattedErrors
    });
  };
};

// ==========================================
// Authentication Validators
// ==========================================
export const registerValidator = validate([
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 60 }).withMessage("Name must be between 2 and 60 characters"),
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please provide a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long")
    .matches(/\d/).withMessage("Password must contain at least one number")
]);

export const loginValidator = validate([
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please provide a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty().withMessage("Password is required")
]);

// ==========================================
// Product Validators
// ==========================================
export const createProductValidator = validate([
  body("name")
    .trim()
    .notEmpty().withMessage("Product name is required")
    .isLength({ min: 2, max: 150 }).withMessage("Product name must be between 2 and 150 characters"),
  body("description")
    .trim()
    .notEmpty().withMessage("Product description is required"),
  body("price")
    .notEmpty().withMessage("Price is required")
    .isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("image")
    .trim()
    .notEmpty().withMessage("Product image URL is required")
    .isURL().withMessage("Image must be a valid URL"),
  body("category")
    .trim()
    .notEmpty().withMessage("Category ID is required")
    .isMongoId().withMessage("Invalid category ID format"),
  body("stock")
    .optional()
    .isInt({ min: 0 }).withMessage("Stock must be an integer greater than or equal to 0"),
  body("featured")
    .optional()
    .isBoolean().withMessage("Featured must be a boolean value")
]);

export const updateProductValidator = validate([
  param("id")
    .isMongoId().withMessage("Invalid product ID parameter"),
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 150 }).withMessage("Product name must be between 2 and 150 characters"),
  body("description")
    .optional()
    .trim()
    .notEmpty().withMessage("Description cannot be empty"),
  body("price")
    .optional()
    .isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("image")
    .optional()
    .trim()
    .isURL().withMessage("Image must be a valid URL"),
  body("category")
    .optional()
    .trim()
    .isMongoId().withMessage("Invalid category ID format"),
  body("stock")
    .optional()
    .isInt({ min: 0 }).withMessage("Stock must be an integer greater than or equal to 0"),
  body("featured")
    .optional()
    .isBoolean().withMessage("Featured must be a boolean value")
]);

export const mongoIdParamValidator = (paramName = "id") =>
  validate([
    param(paramName).isMongoId().withMessage(`Invalid ${paramName} parameter format`)
  ]);

// ==========================================
// Order / Checkout Validators
// ==========================================
export const createOrderValidator = validate([
  body("shippingAddress")
    .isObject().withMessage("Shipping address is required"),
  body("shippingAddress.name")
    .optional()
    .trim()
    .notEmpty().withMessage("Recipient name cannot be empty"),
  body("shippingAddress.phone")
    .trim()
    .notEmpty().withMessage("Phone number is required")
    .matches(/^[0-9+\s\-()]{10,15}$/).withMessage("Please enter a valid 10-15 digit phone number"),
  body("shippingAddress.street")
    .trim()
    .notEmpty().withMessage("Street address is required"),
  body("shippingAddress.city")
    .trim()
    .notEmpty().withMessage("City is required"),
  body("shippingAddress.state")
    .trim()
    .notEmpty().withMessage("State is required"),
  body("shippingAddress.postalCode")
    .trim()
    .notEmpty().withMessage("Postal code is required"),
  body("items")
    .optional()
    .isArray().withMessage("Items must be an array"),
  body("items.*.product")
    .optional()
    .isMongoId().withMessage("Item product ID must be a valid MongoDB ID"),
  body("items.*.quantity")
    .optional()
    .isInt({ min: 1 }).withMessage("Item quantity must be at least 1")
]);

export const updateOrderStatusValidator = validate([
  param("id")
    .isMongoId().withMessage("Invalid order ID parameter"),
  body("status")
    .trim()
    .notEmpty().withMessage("Status is required")
    .isIn(["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"])
    .withMessage("Status must be one of: Pending, Confirmed, Shipped, Delivered, Cancelled")
]);

// ==========================================
// Category Validators
// ==========================================
export const createCategoryValidator = validate([
  body("name")
    .trim()
    .notEmpty().withMessage("Category name is required")
    .isLength({ min: 2, max: 60 }).withMessage("Category name must be between 2 and 60 characters"),
  body("slug")
    .trim()
    .notEmpty().withMessage("Category slug is required")
    .matches(/^[a-z0-9-]+$/).withMessage("Slug must contain only lowercase letters, numbers, and hyphens"),
  body("description")
    .optional()
    .trim()
]);

export const updateCategoryValidator = validate([
  param("id")
    .isMongoId().withMessage("Invalid category ID parameter"),
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 60 }).withMessage("Category name must be between 2 and 60 characters"),
  body("slug")
    .optional()
    .trim()
    .matches(/^[a-z0-9-]+$/).withMessage("Slug must contain only lowercase letters, numbers, and hyphens"),
  body("description")
    .optional()
    .trim()
]);

// ==========================================
// Cart Validators
// ==========================================
export const addCartItemValidator = validate([
  body("productId")
    .trim()
    .notEmpty().withMessage("Product ID is required")
    .isMongoId().withMessage("Invalid product ID format"),
  body("quantity")
    .optional()
    .isInt({ min: 1 }).withMessage("Quantity must be an integer >= 1")
]);

export const updateCartItemValidator = validate([
  param("productId")
    .isMongoId().withMessage("Invalid product ID parameter"),
  body("quantity")
    .notEmpty().withMessage("Quantity is required")
    .isInt({ min: 1 }).withMessage("Quantity must be an integer >= 1")
]);

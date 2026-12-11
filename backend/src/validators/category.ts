import { body, param } from "express-validator";

export const createCategoryValidator = [
    body('name').isString().notEmpty({ ignore_whitespace: true }).withMessage('name is required'),
    body('description').isString().notEmpty({ ignore_whitespace: true }).withMessage('description is required'),
];

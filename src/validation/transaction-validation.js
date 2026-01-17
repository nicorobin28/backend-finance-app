import Joi from "joi";

const createTransactionValidation = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid("INCOME", "EXPENSE").required(),
  note: Joi.string().max(255).allow(null, ""),
  categoryId: Joi.number().positive().required(),
});

const searchTransactionValidation = Joi.object({
  page: Joi.number().min(1).default(1),
  size: Joi.number().min(1).positive().max(100).default(10),
  type: Joi.string().valid("INCOME", "EXPENSE").optional(),
  dateFrom: Joi.date().iso().optional(),
  dateTo: Joi.date().iso().optional(),
});

const updateTransactionValidation = Joi.object({
  id: Joi.number().positive().required(),
  amount: Joi.number().positive().required(),
  type: Joi.string().valid("INCOME", "EXPENSE").required(),
  note: Joi.string().max(255).allow(null, ""),
});

export {
  createTransactionValidation,
  searchTransactionValidation,
  updateTransactionValidation,
};

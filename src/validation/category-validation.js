import Joi from "joi";

const createCategoryValidation = Joi.object({
  name: Joi.string().min(3).max(50).required(),
});

const getCategoryValidation = Joi.number().positive().required();

const updateCategoryValidation = Joi.object({
  id: Joi.number().positive().required(),
  name: Joi.string().min(3).max(50).required(),
});

export {
  createCategoryValidation,
  getCategoryValidation,
  updateCategoryValidation,
};

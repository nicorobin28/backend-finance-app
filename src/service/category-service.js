import {
  createCategoryValidation,
  getCategoryValidation,
  updateCategoryValidation,
} from "../validation/category-validation.js";
import { validate } from "../validation/validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";

const create = async (email, request) => {
  const category = validate(createCategoryValidation, request);

  category.userId = email.id;

  return prismaClient.category.create({
    data: category,
    select: {
      id: true,
      name: true,
    },
  });
};

const get = async (email, categoryId) => {
  categoryId = validate(getCategoryValidation, categoryId);

  const category = await prismaClient.category.findFirst({
    where: {
      userId: email.id,
      id: categoryId,
    },
    select: {
      name: true,
    },
  });

  if (!category) {
    throw ResponseError(404, "Category not found");
  }
  return category;
};

const list = async (email) => {
  return prismaClient.category.findMany({
    where: {
      userId: email.id,
    },
    select: {
      id: true,
      name: true,
    },
  });
};

const update = async (email, request) => {
  const category = validate(updateCategoryValidation, request);

  const totalCategoryInDatabase = await prismaClient.category.count({
    where: {
      userId: email.id,
      id: category.id,
    },
  });

  if (totalCategoryInDatabase !== 1) {
    throw new ResponseError(404, "Category not found");
  }

  return prismaClient.category.update({
    where: {
      id: category.id,
    },
    data: {
      name: category.name,
    },
    select: {
      name: true,
    },
  });
};

const remove = async (email, categoryId) => {
  categoryId = validate(getCategoryValidation, categoryId);

  const totalCategoryInDatabase = await prismaClient.category.count({
    where: {
      userId: email.id,
      id: categoryId,
    },
  });

  if (totalCategoryInDatabase !== 1) {
    throw new ResponseError(404, "Category not found");
  }

  return prismaClient.category.delete({
    where: {
      id: categoryId,
    },
  });
};

export default { create, get, list, update, remove };

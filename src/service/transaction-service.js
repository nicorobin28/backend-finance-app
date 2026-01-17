import { validate } from "../validation/validation.js";
import {
  createTransactionValidation,
  updateTransactionValidation,
} from "../validation/transaction-validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import { DateTime } from "luxon";
import { getCategoryValidation } from "../validation/category-validation.js";
import { fuzzifySaving, fuzzifyExpense, inference, defuzzify, interpretScore } from "./fuzzy-service.js"

const create = async (email, request) => {
  const transaction = validate(createTransactionValidation, request);
  transaction.userId = email.id;

  const totalCategoryInDatabase = await prismaClient.category.count({
    where: {
      id: transaction.categoryId,
      userId: email.id,
    },
  });

  if (totalCategoryInDatabase !== 1) {
    throw new ResponseError(404, "Category not found");
  }

  return prismaClient.transaction.create({
    data: transaction,
    select: {
      id: true,
      type: true,
      amount: true,
      note: true,
    },
  });
};

const search = async (userId, query) => {
  const { type, dateFrom, dateTo } = query;

  const where = {
    userId,
    ...(type && { type }),
    ...(dateFrom &&
      dateTo && {
        createdAt: {
          gte: new Date(dateFrom),
          lte: new Date(`${dateTo}T23:59:59.999Z`),
        },
      }),
    ...(dateFrom &&
      !dateTo && {
        createdAt: {
          gte: new Date(dateFrom),
        },
      }),
    ...(!dateFrom &&
      dateTo && {
        createdAt: {
          lte: new Date(`${dateTo}T23:59:59.999Z`),
        },
      }),
  };

  return prismaClient.transaction.findMany({
    where,
    select: {
      id: true,
      type: true,
      amount: true,
      note: true,
      createdAt: true,
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getThisMonthRange = () => {
  const now = DateTime.now().setZone("Asia/Jakarta");
  const startOfMonth = now.startOf("month").toJSDate();
  const endOfMonth = now.endOf("month").toJSDate();
  return { startOfMonth, endOfMonth };
};

const getMonthlyFinance = async (userId) => {
  const { startOfMonth, endOfMonth } = getThisMonthRange();

  const transactions = await prismaClient.transaction.findMany({
    where: {
      userId,
      createdAt: {
        gte: startOfMonth,
        lte: endOfMonth,
      },
    },
  });

  const income = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expense,
  };
};

const evaluateFinance = async (income, expense) => {
  // Validasi input
  if (income < 0 || expense < 0) {
    return { 
      nilai: 0, 
      status: "Buruk",
      detail: { error: "Income dan expense tidak boleh negatif" }
    };
  }

  if (income === 0) {
    return { 
      nilai: 0, 
      status: "Buruk",
      detail: { 
        savingRatio: 0, 
        expenseRatio: 0,
        message: "Tidak ada pendapatan" 
      }
    };
  }

  // Hitung rasio
  const savingRatio = (income - expense) / income;
  const expenseRatio = expense / income;

  // 1. FUZZIFIKASI
  const fuzzySaving = fuzzifySaving(savingRatio);
  const fuzzyExpense = fuzzifyExpense(expenseRatio);

  console.log("FUZZIFIKASI");
  console.log("Saving Ratio:", savingRatio.toFixed(2));
  console.log("Fuzzy Saving:", fuzzySaving);
  console.log("Expense Ratio:", expenseRatio.toFixed(2));
  console.log("Fuzzy Expense:", fuzzyExpense);

  // 2. INFERENSI
  const fuzzyResult = inference(fuzzySaving, fuzzyExpense);
  console.log("INFERENSI");
  console.log("Fuzzy Result:", fuzzyResult);

  // 3. DEFUZZIFIKASI
  const finalScore = defuzzify(fuzzyResult);
  console.log("DEFUZZIFIKASI");
  console.log("Final Score:", finalScore.toFixed(2));

  // 4. INTERPRETASI
  const status = interpretScore(finalScore);
  console.log("Status:", status);

  return status
};

const getFinancialStatus = async (userId) => {
  const { income, expense } = await getMonthlyFinance(userId);
  const status = await evaluateFinance(income, expense);

  return {
    income,
    expense,
    status,
  };
};

const get = async (email, categoryId, addressId) => {
  const category = validate(getCategoryValidation, categoryId);

  const totalCategoryInDatabase = await prismaClient.category.count({
    where: {
      id: category,
      userId: email.id,
    },
  });

  if (totalCategoryInDatabase !== 1) {
    throw new ResponseError(404, "Category not found");
  }

  const transaction = validate(getCategoryValidation, addressId);

  const dataTransaction = await prismaClient.transaction.findFirst({
    where: {
      userId: email.id,
      id: transaction,
    },
    select: {
      id: true,
      type: true,
      amount: true,
      note: true,
      createdAt: true,
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  if (!dataTransaction) {
    throw new ResponseError(404, "Transaction not found");
  }

  return dataTransaction;
};

const update = async (email, categoryId, request) => {
  const category = validate(getCategoryValidation, categoryId);

  const totalCategoryInDatabase = await prismaClient.category.count({
    where: {
      id: category,
      userId: email.id,
    },
  });

  if (totalCategoryInDatabase !== 1) {
    throw new ResponseError(404, "Category not found");
  }

  const transaction = validate(updateTransactionValidation, request);

  const totalTransactionInDatabase = await prismaClient.transaction.count({
    where: {
      categoryId: categoryId,
      id: transaction.id,
    },
  });

  if (totalTransactionInDatabase !== 1) {
    throw new ResponseError(404, "Transaction not found");
  }

  return prismaClient.transaction.update({
    where: {
      categoryId: categoryId,
      id: transaction.id,
    },
    data: {
      categoryId: categoryId,
      type: transaction.type,
      amount: transaction.amount,
      note: transaction.note,
    },
    select: {
      id: true,
      type: true,
      amount: true,
      note: true,
      createdAt: true,
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export default { create, search, getFinancialStatus, get, update };

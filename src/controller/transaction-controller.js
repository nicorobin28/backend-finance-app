import transactionService from "../service/transaction-service.js";

const create = async (req, res, next) => {
  try {
    const email = req.email;
    const body = req.body;
    body.categoryId = req.params.categoryId;

    const result = await transactionService.create(email, body);

    return res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const search = async (req, res, next) => {
  try {
    const email = req.email;
    const query = req.query;

    const result = await transactionService.search(email.id, query);

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const status = async (req, res, next) => {
  try {
    const email = req.email.id;
    const result = await transactionService.getFinancialStatus(email);

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const get = async (req, res, next) => {
  try {
    const email = req.email;
    const transactionId = req.params.transactionId;
    const categoryId = req.params.categoryId;

    const result = await transactionService.get(
      email,
      categoryId,
      transactionId,
    );

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const email = req.email;
    const body = req.body;
    const categoryId = parseInt(req.params.categoryId);
    body.id = req.params.transactionId;

    const result = await transactionService.update(email, categoryId, body);

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default { create, search, status, get, update };

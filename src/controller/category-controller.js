import categoryService from "../service/category-service.js";

const create = async (req, res, next) => {
  try {
    const email = req.email;
    const result = await categoryService.create(email, req.body);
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
    const categoryId = req.params.categoryId;
    const result = await categoryService.get(email, categoryId);

    return res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const list = async (req, res, next) => {
  try {
    const email = req.email;
    const result = await categoryService.list(email);

    return res.status(200).json({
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
    body.id = req.params.categoryId;

    const result = await categoryService.update(email, body);

    return res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  const email = req.email;
  const categoryId = req.params.categoryId;
  await categoryService.remove(email, categoryId);
  return res.status(200).json({
    data: "OK",
  });
};

export default { create, get, list, update, remove };

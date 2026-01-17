import express from "express";
import userController from "../controller/user-controller.js";
import categoryController from "../controller/category-controller.js";
import transactionController from "../controller/transaction-controller.js";
import { authMiddleware } from "../middleware/auth-middleware.js";

const userRouter = express.Router();
userRouter.use(authMiddleware);
userRouter.get("/api/users/current", userController.get);
userRouter.patch("/api/users/current", userController.update);
userRouter.delete("/api/users/logout", userController.logout);

// Handle Category
userRouter.post("/api/category", categoryController.create);
userRouter.get("/api/category/:categoryId", categoryController.get);
userRouter.get("/api/category", categoryController.list);
userRouter.put("/api/category/:categoryId", categoryController.update);
userRouter.delete("/api/category/:categoryId", categoryController.remove);

// Handle Transaction
userRouter.post("/api/transaction/:categoryId", transactionController.create);
userRouter.get("/api/transactions", transactionController.search);
userRouter.get(
  "/api/transaction/:categoryId/:transactionId",
  transactionController.get
);
userRouter.put(
  "/api/transaction/:categoryId/:transactionId",
  transactionController.update
);

// Handle Financial Status
userRouter.get("/api/financial-status", transactionController.status);
export { userRouter };

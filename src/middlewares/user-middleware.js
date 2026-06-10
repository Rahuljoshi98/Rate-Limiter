import { StatusCodes } from "http-status-codes";
import { ErrorResponse } from "../utils/common/index.js";
import AppError from "../utils/errors/app-errors.js";

const validateCreateRequest = (req, res, next) => {
  if (!req.body) {
    return res.status(StatusCodes.BAD_REQUEST).json(
      ErrorResponse({
        message: "Something went wrong while creating user.",
        error: new AppError(["Request body missing"], StatusCodes.BAD_REQUEST),
      }),
    );
  }
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json(
      ErrorResponse({
        message: "Something went wrong while creating user.",
        error: new AppError(["Request data missing"], StatusCodes.BAD_REQUEST),
      }),
    );
  }
  next();
};

const validateLoginRequest = (req, res, next) => {
  if (!req.body) {
    return res.status(StatusCodes.BAD_REQUEST).json(
      ErrorResponse({
        message: "Something went wrong while login.",
        error: new AppError(["Request body missing"], StatusCodes.BAD_REQUEST),
      }),
    );
  }
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json(
      ErrorResponse({
        message: "Something went wrong while login.",
        error: new AppError(["Request data missing"], StatusCodes.BAD_REQUEST),
      }),
    );
  }
  next();
};

export { validateCreateRequest, validateLoginRequest };

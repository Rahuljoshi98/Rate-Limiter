import { StatusCodes } from "http-status-codes";
import { ErrorResponse } from "../utils/common/index.js";
import { decodeWebToken } from "../utils/common/jwt.js";
import AppError from "../utils/errors/app-errors.js";

const verifyUser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(StatusCodes.BAD_REQUEST).json(
        ErrorResponse({
          message: "Something went wrong.",
          error: new AppError(["Invalid token"], StatusCodes.BAD_REQUEST),
        }),
      );
    }

    const token = authHeader.split(" ")[1];
    const decoded = decodeWebToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (
      error.name == "TokenExpiredError" ||
      error.name == "JsonWebTokenError"
    ) {
      return res.status(StatusCodes.UNAUTHORIZED).json(
        ErrorResponse({
          message: "Something went wrong.",
          error: new AppError(["Unauthorized user"], StatusCodes.UNAUTHORIZED),
        }),
      );
    }
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(
      ErrorResponse({
        message: "Something went wrong.",
        error: new AppError(
          [error.message || "Something went wrong"],
          StatusCodes.INTERNAL_SERVER_ERROR,
        ),
      }),
    );
  }
};

export { verifyUser };

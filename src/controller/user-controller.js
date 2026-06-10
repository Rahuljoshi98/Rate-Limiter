import { StatusCodes } from "http-status-codes";
import { UserService } from "../services/index.js";
import { SuccessResponse, ErrorResponse } from "../utils/common/index.js";

const createUser = async (req, res) => {
  try {
    const user = await UserService.createUser(req.body);
    return res
      .status(StatusCodes.CREATED)
      .json(SuccessResponse({ message: "User created successfully" }));
  } catch (error) {
    return res
      .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json(
        ErrorResponse({
          message: "Something went wrong.",
          error,
        }),
      );
  }
};

const loginUser = async (req, res) => {
  try {
    const response = await UserService.loginUser(req.body);
    return res.status(StatusCodes.OK).json(
      SuccessResponse({
        data: response,
        message: "User logged in successfully",
      }),
    );
  } catch (error) {
    return res
      .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json(
        ErrorResponse({
          message: "Something went wrong.",
          error,
        }),
      );
  }
};

const logoutUser = async (req, res) => {
  try {
    const response = await UserService.logoutUser();
    return res.status(StatusCodes.OK).json(
      SuccessResponse({
        message: response.message,
      }),
    );
  } catch (error) {
    return res
      .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json(
        ErrorResponse({
          message: "Something went wrong.",
          error,
        }),
      );
  }
};

export { createUser, loginUser, logoutUser };

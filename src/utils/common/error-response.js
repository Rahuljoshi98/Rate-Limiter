const error = ({
  message = "Something went wrong",
  data = {},
  error = {},
} = {}) => ({
  success: false,
  message,
  data,
  error,
});

export default error;

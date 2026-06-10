const success = ({
  message = "Something completed the request.",
  data = {},
  error = {},
} = {}) => ({
  success: true,
  message,
  data,
  error,
});

export default success;

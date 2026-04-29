const resSukses = (res, code, status, message, data) => {
    return res.status(code).json({status, message, data})
}

const resError = (res, code, status, message, errors = null) => {
  const response = {
    status,
    message
  };

  if (errors) {
    response.errors = errors;
  }
  return res.status(code).json(response);
};

module.exports = {resSukses, resError};

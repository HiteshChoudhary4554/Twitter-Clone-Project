export const asyncHandler = (fun) => async (req, res, next) => {
  return Promise.resolve(fun(req, res, next)).catch((err) => next(err));
};

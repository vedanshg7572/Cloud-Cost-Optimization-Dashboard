const optService = require('../services/optimization.service');

exports.getRecommendations = async (req, res, next) => {
  try {
    const data = await optService.getRecommendations();
    res.json(data);
  } catch (error) { next(error); }
};
exports.getSavings = async (req, res, next) => {
  try {
    const data = await optService.getSavings();
    res.json(data);
  } catch (error) { next(error); }
};

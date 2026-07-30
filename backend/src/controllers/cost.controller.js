const ceService = require('../services/aws/costExplorer.service');

exports.getCostSummary = async (req, res, next) => {
  try {
    const data = await ceService.getCostSummary();
    res.json(data);
  } catch (error) { next(error); }
};
exports.getDailyCosts = async (req, res, next) => {
  try {
    const data = await ceService.getDailyCosts();
    res.json(data);
  } catch (error) { next(error); }
};
exports.getMonthlyCosts = async (req, res, next) => {
  try {
    const data = await ceService.getMonthlyCosts();
    res.json(data);
  } catch (error) { next(error); }
};
exports.getCostByService = async (req, res, next) => {
  try {
    const data = await ceService.getCostByService();
    res.json(data);
  } catch (error) { next(error); }
};
exports.getCostByRegion = async (req, res, next) => {
  try {
    const data = await ceService.getCostByRegion();
    res.json(data);
  } catch (error) { next(error); }
};

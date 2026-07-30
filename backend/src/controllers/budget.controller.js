const budgetsService = require('../services/aws/budgets.service');

exports.getBudgets = async (req, res, next) => {
  try {
    const data = await budgetsService.getBudgets();
    res.json(data);
  } catch (error) { next(error); }
};
exports.createBudget = async (req, res, next) => {
  try {
    const data = await budgetsService.createBudget(req.body);
    res.status(201).json(data);
  } catch (error) { next(error); }
};
exports.updateBudget = async (req, res, next) => {
  try {
    const data = await budgetsService.updateBudget(req.params.id, req.body);
    res.json(data);
  } catch (error) { next(error); }
};
exports.getBudgetAlerts = async (req, res, next) => {
  try {
    const data = await budgetsService.getBudgetAlerts();
    res.json(data);
  } catch (error) { next(error); }
};

exports.getDateRange = (start, end) => ({ start, end });
exports.formatDate = (date) => new Date(date).toISOString();
exports.getLastNDays = (n) => new Date(Date.now() - n * 86400000);
exports.getLastNMonths = (n) => {
  let d = new Date();
  d.setMonth(d.getMonth() - n);
  return d;
};

const aiService = require("../services/aiService");

const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend running successfully",
  });
};

const compareModels = (req, res) => {
  const { prompt } = req.body;

  const result = aiService.processPrompt(prompt);

  res.status(200).json(result);
};

module.exports = {
  healthCheck,
  compareModels,
};
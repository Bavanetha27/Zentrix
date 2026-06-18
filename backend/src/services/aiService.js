const processPrompt = (prompt) => {
  return {
    success: true,
    message: "AI gateway ready for integrations",
    prompt,
  };
};

module.exports = {
  processPrompt,
};
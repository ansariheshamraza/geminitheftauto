module.exports = (req, res) => {
  res.setHeader("Cache-Control", "public, max-age=60");
  res.status(200).json({
    sheetExecUrl: process.env.GOOGLE_SHEET_API_URL || ""
  });
};

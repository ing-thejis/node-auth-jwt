const getProfile = (req, res) => {
  const { id, email } = req.user;
  res.status(200).json({ id, email });
};

module.exports = { getProfile };

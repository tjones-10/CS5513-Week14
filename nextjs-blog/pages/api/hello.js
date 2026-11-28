// Respond with a simple JSON payload from the /api/hello endpoint.
export default (req, res) => {
  res.status(200).json({ text: 'Hello' });
};

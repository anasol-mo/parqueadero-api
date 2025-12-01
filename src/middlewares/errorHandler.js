export default (err, req, res, next) => {
  console.error(err);
  // si err tiene status
  if(err.status) return res.status(err.status).json({ error: err.message });
  res.status(500).json({ error: 'Internal Server Error' });
};
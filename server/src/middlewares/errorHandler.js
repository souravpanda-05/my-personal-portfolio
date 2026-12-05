
export function errorHandler(err, req, res, next) {
  console.error('Backend Error:', err.message)

  const statusCode = err.statusCode || 500

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? 'Internal Server Error. Please try again later.'
        : err.message,
  })
}

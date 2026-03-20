// errorHandler.js — Global error handling middleware
// This catches ANY error thrown anywhere in the application
// Express knows this is an error handler because it has
// FOUR parameters: (err, req, res, next)
// Normal middleware has three: (req, res, next)
// This is how Express identifies error handling middleware

const errorHandler = (err, req, res, next) => {

  // Log the full error in the terminal for debugging
  // In production you'd use a proper logger like Winston
  console.error('─────────────────────────────────────');
  console.error('ERROR NAME    :', err.name);
  console.error('ERROR MESSAGE :', err.message);
  console.error('STACK TRACE   :', err.stack);
  console.error('─────────────────────────────────────');

  // Default error values
  let statusCode = err.statusCode || 500;
  let message    = err.message    || 'Internal Server Error';

  
  // HANDLE SPECIFIC ERROR TYPES
  

  // SyntaxError: Invalid JSON in request body
  // Example: user sends "{ name: Gaming Mouse }" (missing quotes)
  if (err instanceof SyntaxError && err.status === 400) {
    statusCode = 400;
    message = 'Invalid JSON format in request body';
  }

  // TypeError: Code tried to use something that is undefined
  if (err instanceof TypeError) {
    statusCode = 500;
    message = 'Internal server error — type mismatch';
  }

  // Send clean JSON error response
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      // Only show stack trace in development mode
      // Never expose stack traces in production
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack
      })
    }
  });
};

module.exports = errorHandler;
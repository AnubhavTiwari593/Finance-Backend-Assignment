/**
 * Role-Based Access Control (RBAC) Middleware
 * 
 * Access Rules:
 * - Viewer: GET requests only (read-only access)
 * - Analyst: GET and POST requests (can view and create)
 * - Admin: Full access (GET, POST, PUT, DELETE)
 */

const checkRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      const userRole = req.user.role;
      const method = req.method;
      
      // Admin has full access to everything
      if (userRole === 'admin') {
        return next();
      }
      
      // Viewer can only perform GET requests
      if (userRole === 'viewer') {
        if (method === 'GET') {
          return next();
        }
        return res.status(403).json({
          success: false,
          message: 'Access denied. Viewers can only view data.'
        });
      }
      
      // Analyst can perform GET and POST requests, but not DELETE or PUT
      if (userRole === 'analyst') {
        if (method === 'GET' || method === 'POST') {
          return next();
        }
        return res.status(403).json({
          success: false,
          message: 'Access denied. Analysts cannot modify or delete existing records.'
        });
      }
      
      // If role is specified in allowedRoles, check if user role is in the list
      if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role: ${allowedRoles.join(' or ')}`
        });
      }
      
      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Authorization error',
        error: error.message
      });
    }
  };
};

module.exports = checkRole;

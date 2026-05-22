const User = require('../models/User');
const ApiResponse = require('../utils/apiResponse');

// @desc    Get all users (by role filter)
// @route   GET /api/users
exports.getUsers = async (req, res, next) => {
  try {
    const { role, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (role) query.role = role;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    return ApiResponse.paginated(res, users, page, limit, total);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return ApiResponse.error(res, 'User not found', 404);
    return ApiResponse.success(res, user);
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats
// @route   GET /api/users/stats/dashboard
exports.getDashboardStats = async (req, res, next) => {
  try {
    const judges = await User.countDocuments({ role: 'judge' });
    const lawyers = await User.countDocuments({ role: 'lawyer' });
    const police = await User.countDocuments({ role: 'police' });
    return ApiResponse.success(res, { judges, lawyers, police });
  } catch (error) {
    next(error);
  }
};

/**
 * API Features class for filtering, sorting, pagination, and field limiting
 */
class ApiFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  /**
   * Filter by query params
   * Supports: exact match, gte, gt, lte, lt
   */
  filter() {
    const queryObj = { ...this.queryString };

    // Exclude special fields
    const excludeFields = ['page', 'limit', 'sort', 'fields', 'search'];
    excludeFields.forEach(field => delete queryObj[field]);

    // Advanced filtering (gte, gt, lte, lt)
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  /**
   * Text search on indexed fields
   */
  search(fields = []) {
    if (this.queryString.search) {
      const searchQuery = this.queryString.search;

      // Use MongoDB text search if available
      if (fields.length === 0) {
        this.query = this.query.find({
          $text: { $search: searchQuery }
        });
      } else {
        // Search across specific fields using regex
        const orConditions = fields.map(field => ({
          [field]: { $regex: searchQuery, $options: 'i' }
        }));
        this.query = this.query.find({ $or: orConditions });
      }
    }
    return this;
  }

  /**
   * Sort results
   * Default: newest first (-createdAt)
   */
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  /**
   * Limit fields returned
   */
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v'); // Exclude __v by default
    }
    return this;
  }

  /**
   * Paginate results
   */
  paginate() {
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = parseInt(this.queryString.limit, 10) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);

    this.pagination = { page, limit, skip };
    return this;
  }

  /**
   * Get pagination metadata
   */
  async getPaginationData(Model, filter = {}) {
    const totalItems = await Model.countDocuments(filter);
    const { page = 1, limit = 10 } = this.pagination || {};
    const totalPages = Math.ceil(totalItems / limit);

    return {
      page,
      limit,
      totalPages,
      totalItems,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    };
  }
}

module.exports = ApiFeatures;

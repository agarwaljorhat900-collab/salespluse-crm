/**
 * Builds MongoDB filter, search, sort, and pagination parameters from req.query.
 */
export const buildQueryOptions = (query, searchFields = [], filterFields = []) => {
  const filter = {};

  for (const field of filterFields) {
    if (query[field] && query[field] !== 'All') {
      filter[field] = query[field];
    }
  }

  if (query.search && searchFields.length > 0) {
    const regex = new RegExp(query.search.trim(), 'i');
    filter.$or = searchFields.map((f) => ({ [f]: regex }));
  }

  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 20));
  const skip = (page - 1) * limit;
  const sort = query.sort || '-createdAt';

  return { filter, page, limit, skip, sort };
};

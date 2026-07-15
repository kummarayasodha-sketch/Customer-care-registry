export function buildQuery(modelQuery, query) {
  const { page = 1, limit = 20, sort = "-createdAt" } = query;
  return modelQuery.sort(sort).skip((Math.max(Number(page), 1) - 1) * Number(limit)).limit(Math.min(Number(limit), 100));
}

export function sendCreated(res, data, message = "Created successfully") {
  return res.status(201).json({ success: true, message, data });
}

export function sendOk(res, data, message) {
  return res.json({ success: true, ...(message ? { message } : {}), data });
}

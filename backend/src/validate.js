// Checks the data sent by the client.
// partial = true (PATCH): only the fields that were sent are checked.
export function validateBook(body, partial = false) {
  const data = {};
  const errors = [];
  const input = body && typeof body === 'object' ? body : {};
  const has = (field) => input[field] !== undefined;

  for (const field of ['title', 'author', 'genre']) {
    if (partial && !has(field)) continue;
    const value = input[field];
    if (typeof value !== 'string' || value.trim() === '') {
      errors.push(`${field} is required`);
    } else {
      data[field] = value.trim();
    }
  }

  if (!partial || has('publishedYear')) {
    const year = input.publishedYear;
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
      errors.push(`publishedYear must be a whole number from 1000 to ${currentYear}`);
    } else {
      data.publishedYear = year;
    }
  }

  if (has('isAvailable')) {
    if (typeof input.isAvailable !== 'boolean') {
      errors.push('isAvailable must be true or false');
    } else {
      data.isAvailable = input.isAvailable;
    }
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push('No valid fields to update');
  }

  return { data, errors };
}

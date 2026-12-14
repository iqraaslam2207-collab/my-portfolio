// Small, dependency-free validation helpers.
export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.status = 400;
  }
}

const URL_RE = /^(https?:\/\/[^\s]+|\/uploads\/[\w.-]+)$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function str(value, field, { max = 500, required = false, min = 0 } = {}) {
  if (value === undefined || value === null) {
    if (required) throw new ValidationError(`${field} is required`);
    return undefined;
  }
  if (typeof value !== 'string') throw new ValidationError(`${field} must be text`);
  const v = value.trim();
  if (required && !v) throw new ValidationError(`${field} is required`);
  if (v.length < min) throw new ValidationError(`${field} must be at least ${min} characters`);
  if (v.length > max) throw new ValidationError(`${field} must be at most ${max} characters`);
  return v;
}

export function url(value, field) {
  const v = str(value, field, { max: 500 });
  if (v === undefined || v === '') return v;
  if (!URL_RE.test(v)) throw new ValidationError(`${field} must be a valid link starting with http:// or https://`);
  return v;
}

export function email(value, field, opts = {}) {
  const v = str(value, field, { max: 120, ...opts });
  if (v === undefined || v === '') return v;
  if (!EMAIL_RE.test(v)) throw new ValidationError(`${field} must be a valid email`);
  return v.toLowerCase();
}

export function num(value, field, { min = -1e9, max = 1e9 } = {}) {
  if (value === undefined || value === null || value === '') return undefined;
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new ValidationError(`${field} must be a number between ${min} and ${max}`);
  return n;
}

export function bool(value) {
  if (value === undefined) return undefined;
  return value === true || value === 'true';
}

export function strList(value, field, { maxItems = 20, maxLen = 40 } = {}) {
  if (value === undefined) return undefined;
  let arr = value;
  if (typeof arr === 'string') arr = arr.split(',');
  if (!Array.isArray(arr)) throw new ValidationError(`${field} must be a list`);
  const out = [...new Set(arr.map((x) => String(x).trim()).filter(Boolean))];
  if (out.length > maxItems) throw new ValidationError(`${field} can have at most ${maxItems} items`);
  if (out.some((x) => x.length > maxLen)) throw new ValidationError(`Each ${field} item must be at most ${maxLen} characters`);
  return out;
}

export function compact(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));
}

export const asyncH = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

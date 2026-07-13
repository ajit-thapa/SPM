export async function withRetry(fn, retries = 2) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try { return await fn(); } catch (error) { lastError = error; }
  }
  throw lastError;
}

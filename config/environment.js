const DEFAULT_BASE_URL = 'https://automationexercise.com';

function getBaseUrl() {
  const configuredBaseUrl = process.env.BASE_URL?.trim() || DEFAULT_BASE_URL;
  let parsedBaseUrl;

  try {
    parsedBaseUrl = new URL(configuredBaseUrl);
  } catch {
    throw new Error('BASE_URL must be an absolute HTTP or HTTPS URL.');
  }

  if (!['http:', 'https:'].includes(parsedBaseUrl.protocol)) {
    throw new Error('BASE_URL must use HTTP or HTTPS.');
  }

  return parsedBaseUrl.toString().replace(/\/$/, '');
}

module.exports = { DEFAULT_BASE_URL, getBaseUrl };

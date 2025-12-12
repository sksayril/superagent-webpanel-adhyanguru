// export const API_BASE_URL = 'https://7cvccltb-3000.inc1.devtunnels.ms/api/super-agent';
// export const ADMIN_API_BASE_URL = 'https://7cvccltb-3000.inc1.devtunnels.ms/api/super-admin';
export const API_BASE_URL = 'https://api.adhyan.guru/api/super-agent';
export const ADMIN_API_BASE_URL = 'https://api.adhyan.guru/api/super-admin';

export const getAuthHeaders = (token?: string, includeContentType: boolean = true) => {
  const headers: Record<string, string> = {};

  if (includeContentType) {
    headers['Content-Type'] = 'application/json';
  }

  const authToken = token || localStorage.getItem('superAgentToken');
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
};

export const getAuthHeadersMultipart = (token?: string) => {
  const headers: Record<string, string> = {};

  const authToken = token || localStorage.getItem('superAgentToken');
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
};

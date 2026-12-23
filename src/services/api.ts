const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TOKEN_KEY = 'salespulse_auth_token';

export const getAuthToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
};

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | undefined>;
}

export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers, ...rest } = options;

  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== '') search.append(k, String(v));
    });
    const qs = search.toString();
    if (qs) url += `?${qs}`;
  }

  const token = getAuthToken();
  const isFormData = rest.body instanceof FormData;

  const response = await fetch(url, {
    ...rest,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export const crmApi = {
  health: () => apiRequest<{ success: boolean; status: string }>('/health'),

  auth: {
    login: (payload: { email: string; password: string; rememberMe: boolean }) =>
      apiRequest<{ success: boolean; token: string; user: Record<string, unknown> }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    register: (payload: Record<string, unknown>) =>
      apiRequest<{ success: boolean; token: string; user: Record<string, unknown> }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    forgotPassword: (email: string) =>
      apiRequest<{ success: boolean; resetToken?: string }>('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      }),
    resetPassword: (token: string, password: string) =>
      apiRequest<{ success: boolean; message: string }>('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      }),
    me: () => apiRequest<{ success: boolean; user: Record<string, unknown> }>('/auth/me'),
  },

  leads: {
    list: (params?: Record<string, string | number | undefined>) =>
      apiRequest('/leads', { params }),
    create: (payload: Record<string, unknown>) =>
      apiRequest('/leads', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id: string, payload: Record<string, unknown>) =>
      apiRequest(`/leads/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    updateStage: (id: string, stage: string) =>
      apiRequest(`/leads/${id}/stage`, { method: 'PATCH', body: JSON.stringify({ stage }) }),
    remove: (id: string) => apiRequest(`/leads/${id}`, { method: 'DELETE' }),
  },

  customers: {
    list: (params?: Record<string, string | number | undefined>) =>
      apiRequest('/customers', { params }),
    create: (payload: Record<string, unknown>) =>
      apiRequest('/customers', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id: string, payload: Record<string, unknown>) =>
      apiRequest(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id: string) => apiRequest(`/customers/${id}`, { method: 'DELETE' }),
  },

  deals: {
    list: (params?: Record<string, string | number | undefined>) =>
      apiRequest('/deals', { params }),
    create: (payload: Record<string, unknown>) =>
      apiRequest('/deals', { method: 'POST', body: JSON.stringify(payload) }),
    updateStage: (id: string, stage: string, probability?: number) =>
      apiRequest(`/deals/${id}/stage`, {
        method: 'PATCH',
        body: JSON.stringify({ stage, probability }),
      }),
    remove: (id: string) => apiRequest(`/deals/${id}`, { method: 'DELETE' }),
  },

  tasks: {
    list: (params?: Record<string, string | number | undefined>) =>
      apiRequest('/tasks', { params }),
    create: (payload: Record<string, unknown>) =>
      apiRequest('/tasks', { method: 'POST', body: JSON.stringify(payload) }),
    updateStatus: (id: string, status: string) =>
      apiRequest(`/tasks/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    remove: (id: string) => apiRequest(`/tasks/${id}`, { method: 'DELETE' }),
  },

  notes: {
    list: (entityType: string, entityId: string) =>
      apiRequest('/notes', { params: { entityType, entityId } }),
    create: (payload: { entityType: string; entityId: string; content: string }) =>
      apiRequest('/notes', { method: 'POST', body: JSON.stringify(payload) }),
    remove: (id: string) => apiRequest(`/notes/${id}`, { method: 'DELETE' }),
  },

  files: {
    upload: (entityType: string, entityId: string, file: File) => {
      const formData = new FormData();
      formData.append('entityType', entityType);
      formData.append('entityId', entityId);
      formData.append('file', file);
      return apiRequest('/files/upload', { method: 'POST', body: formData });
    },
    remove: (id: string) => apiRequest(`/files/${id}`, { method: 'DELETE' }),
  },

  users: {
    list: (params?: Record<string, string | number | undefined>) =>
      apiRequest('/users', { params }),
    create: (payload: Record<string, unknown>) =>
      apiRequest('/users', { method: 'POST', body: JSON.stringify(payload) }),
    updateRole: (id: string, role: string) =>
      apiRequest(`/users/${id}/role`, { method: 'PATCH', body: JSON.stringify({ role }) }),
    updateStatus: (id: string, status: string) =>
      apiRequest(`/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },

  reports: {
    overview: () => apiRequest('/reports/overview'),
  },
};

const isLocal = window.location.hostname === 'localhost';
const BACKEND_URL = isLocal 
    ? 'http://localhost:3000' 
    : 'https://task-3backendcore-production.up.railway.app';

const API_BASE = `${BACKEND_URL}/api`;

export const apiClient = async (endpoint, options = {}) => {
    const defaultHeaders = {
        'X-API-Version': '1', // Mandatory Stage 3 requirement
        'Content-Type': 'application/json'
    };

    const config = {
        ...options,
        headers: { ...defaultHeaders, ...options.headers },
        credentials: 'include' // Required for HTTP-only cookies
    };

    const response = await fetch(`${API_BASE}${endpoint}`, config);

    if (response.status === 401) {
        // Handle token expiry / redirect to login
        window.location.href = '/';
        return;
    }

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'API request failed');
    }

    return response.json();
};
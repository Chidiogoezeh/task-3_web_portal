/**
 * Insighta Labs+ Auth Manager
 * Handles GitHub OAuth redirection and session termination
 */

const isLocal = window.location.hostname === 'localhost';
const BACKEND_URL = isLocal 
    ? 'http://localhost:3000' 
    : 'https://task-3backendcore-production.up.railway.app';

const AUTH_BASE = `${BACKEND_URL}/auth`;
const API_BASE = `${BACKEND_URL}/api`;

export const authManager = {
    async checkSession() {
        try {
            // Updated to use AUTH_BASE constant
            const response = await fetch(`${AUTH_BASE}/whoami`, {
                headers: { 'X-API-Version': '1' },
                credentials: 'include' 
            });
            
            if (!response.ok) return this.redirectToLogin();
            return await response.json();
        } catch (error) {
            this.redirectToLogin();
        }
    },

    // Trigger GitHub OAuth flow
    loginWithGitHub() {
        window.location.href = `${AUTH_BASE}/github`;
    },

    // Secure logout
    async logout() {
        try {
            await fetch(`${AUTH_BASE}/logout`, { // Use AUTH_BASE
                method: 'POST',
                headers: { 'X-API-Version': '1' },
                credentials: 'include' // CRITICAL for HTTP-only cookies
            });
            this.redirectToLogin();
        } catch (error) {
            // ...
        }
    },

    redirectToLogin() {
        if (!window.location.pathname.endsWith('index.html')) {
            window.location.href = 'index.html';
        }
    }
};

// Global Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => authManager.logout());
    }

    const githubLoginBtn = document.getElementById('github-login-btn');
    if (githubLoginBtn) {
        githubLoginBtn.addEventListener('click', () => authManager.loginWithGitHub());
    }
});
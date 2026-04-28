/**
 * Insighta Labs+ Auth Manager
 * Handles GitHub OAuth redirection and session termination
 */

const AUTH_BASE = "http://localhost:3000/auth";
const API_BASE = 'http://localhost:3000/api';

export const authManager = {
    // Check if user is authenticated by fetching profile
    async checkSession() {
        try {
            // Note: whoami is on /auth, not /api
            const response = await fetch(`http://localhost:3000/auth/whoami`, {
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
import { apiClient } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
    try {
        // In a real scenario, you'd have a specific metrics endpoint
        // For now, we fetch the first page of profiles to verify access
        const profiles = await apiClient('/profiles?limit=1');
        const statsGrid = document.getElementById('statsGrid');
        
        statsGrid.innerHTML = `
            <div class="card">
                <h3>Total Records</h3>
                <p>${profiles.total}</p>
            </div>
        `;
    } catch (err) {
        console.error('Dashboard load failed:', err.message);
    }
});

document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    try {
        await fetch('http://localhost:3000/auth/logout', { method: 'POST', credentials: 'include' });
        window.location.href = '/';
    } catch (err) {
        alert('Logout failed');
    }
});
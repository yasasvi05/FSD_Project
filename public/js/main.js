// VYANA – Global JavaScript Utilities

// Toast notification system
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.style.background = type === 'error' ? '#DC2626' : '#4A3B5C';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Format date
function formatDate(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
  if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
  if (d.toDateString() === now.toDateString()) return 'Today ' + d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Check auth status on protected pages
async function checkAuth() {
  try {
    const res = await fetch('/dashboard/api/info');
    if (res.status === 302 || res.redirected) {
      window.location.href = '/auth/login';
    }
  } catch(e) {}
}

// Smooth page load animation
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '1';
  });
});

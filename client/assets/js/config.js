// API Configuration - Dynamic base URL
const API_BASE_URL = (() => {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  // Jika pakai VS Code Dev Tunnels (*.devtunnels.ms)
  if (hostname.includes('devtunnels.ms')) {
    return `${protocol}//${hostname}/api`;
  }
  
  // Jika akses dari localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000/api';
  }
  
  // Jika akses dari IP lokal (HP di WiFi yang sama)
  return `http://${hostname}:3000/api`;
})();

// Static files base URL (untuk images, uploads, dll)
const STATIC_BASE_URL = (() => {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  // Jika pakai VS Code Dev Tunnels (*.devtunnels.ms)
  if (hostname.includes('devtunnels.ms')) {
    return `${protocol}//${hostname}`;
  }
  
  // Jika akses dari localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000';
  }
  
  // Jika akses dari IP lokal (HP di WiFi yang sama)
  return `http://${hostname}:3000`;
})();

console.log('API Base URL:', API_BASE_URL);
console.log('Static Base URL:', STATIC_BASE_URL);
console.log('Current hostname:', window.location.hostname);

const API_ENDPOINTS = {
  // Public endpoints
  PUBLIC_MENUS: `${API_BASE_URL}/public/menus`,
  PUBLIC_ORDERS: `${API_BASE_URL}/public/orders`,
  PUBLIC_QRIS: `${API_BASE_URL}/public/qris`,
  
  // Auth endpoints
  LOGIN: `${API_BASE_URL}/auth/login`,
  
  // Admin endpoints
  ADMIN_MENUS: `${API_BASE_URL}/admin/menus`,
  ADMIN_USERS: `${API_BASE_URL}/admin/users`,
  ADMIN_ORDERS: `${API_BASE_URL}/admin/orders`,
  ADMIN_REPORTS: `${API_BASE_URL}/admin/reports/daily`,
  ADMIN_REPORTS_PERIOD: `${API_BASE_URL}/admin/reports/period`,
  ADMIN_QRIS: `${API_BASE_URL}/admin/settings/qris`,
  
  // Waiter endpoints
  WAITER_ORDERS: `${API_BASE_URL}/waiter/orders`,
  WAITER_PAYMENTS: `${API_BASE_URL}/waiter/payments`,
  
  // Chef endpoints
  CHEF_ORDERS: `${API_BASE_URL}/chef/orders`
};

// Helper untuk menyimpan dan mengambil token
const AuthStorage = {
  setToken(token) {
    localStorage.setItem('auth_token', token);
  },
  
  getToken() {
    return localStorage.getItem('auth_token');
  },
  
  removeToken() {
    localStorage.removeItem('auth_token');
  },
  
  setUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  removeUser() {
    localStorage.removeItem('user');
  },
  
  logout() {
    this.removeToken();
    this.removeUser();
    window.location.href = 'login.html';
  }
};

// Helper untuk API request dengan auth
async function apiRequest(url, options = {}) {
  const token = AuthStorage.getToken();
  
  const headers = {
    ...options.headers
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // PENTING: Jangan set Content-Type untuk FormData
  // Browser akan otomatis set dengan boundary yang benar
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  } else {
    // Hapus Content-Type jika ada, biar browser yang handle
    delete headers['Content-Type'];
  }
  
  const response = await fetch(url, {
    ...options,
    headers
  });
  
  if (response.status === 401) {
    AuthStorage.logout();
    return;
  }
  
  return response;
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

// Format date
function formatDate(dateString) {
  return new Date(dateString).toLocaleString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Status badge helper
function getStatusBadge(status) {
  const badges = {
    'baru': 'badge-info',
    'dikonfirmasi': 'badge-warning',
    'dimasak': 'badge-warning',
    'siap': 'badge-success',
    'dibatalkan': 'badge-danger'
  };
  return badges[status] || 'badge-info';
}

// Status text helper
function getStatusText(status) {
  const texts = {
    'baru': 'Pesanan Baru',
    'dikonfirmasi': 'Dikonfirmasi',
    'dimasak': 'Sedang Dimasak',
    'siap': 'Siap Disajikan',
    'dibatalkan': 'Dibatalkan'
  };
  return texts[status] || status;
}

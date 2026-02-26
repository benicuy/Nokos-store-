// File: js/data.js
// ============================================
// DATA STORAGE NOKOSSTORE
// ============================================

console.log('🚀 FILE data.js DIMULAI');

// ============================================
// DATA USERS - PASTIKAN INI ADA
// ============================================
let users = [
    {
        id: 1,
        name: 'Admin NokosStore',
        email: 'admin@nokos.com',
        whatsapp: '081234567890',
        password: 'admin123',
        balance: 10000000,
        role: 'admin'
    },
    {
        id: 2,
        name: 'User Demo',
        email: 'user@demo.com',
        whatsapp: '081234567891',
        password: 'user123',
        balance: 150000,
        role: 'user'
    }
];

console.log('✅ Users dimuat:', users.length, 'user');
console.log('📧 Admin email:', users[0].email);
console.log('🔑 Admin password:', users[0].password);

// ============================================
// DATA PRODUCTS
// ============================================
let products = [
    { id: 1, country: 'indonesia', flag: '🇮🇩', name: 'Indonesia', platform: 'WhatsApp', number: '0812-1234-5678', price: 7000, status: 'available' },
    { id: 2, country: 'indonesia', flag: '🇮🇩', name: 'Indonesia', platform: 'WhatsApp', number: '0813-1234-5678', price: 7000, status: 'available' },
    { id: 3, country: 'indonesia', flag: '🇮🇩', name: 'Indonesia', platform: 'Telegram', number: '0812-1234-5680', price: 7000, status: 'available' },
    { id: 4, country: 'malaysia', flag: '🇲🇾', name: 'Malaysia', platform: 'WhatsApp', number: '6012-345-6789', price: 17000, status: 'available' },
    { id: 5, country: 'singapore', flag: '🇸🇬', name: 'Singapore', platform: 'WhatsApp', number: '8123-4567', price: 17000, status: 'available' },
    { id: 6, country: 'usa', flag: '🇺🇸', name: 'USA', platform: 'WhatsApp', number: '+1-202-555-0123', price: 50000, status: 'available' },
];

console.log('✅ Products dimuat:', products.length, 'produk');

// ============================================
// DATA TRANSAKSI
// ============================================
let topupRequests = [];
let orders = [];
let purchasedNumbers = [];

// ============================================
// VARIABEL GLOBAL
// ============================================
let currentUser = null;
let currentFilter = 'all';
let searchTerm = '';
let selectedNominal = 0;
let uploadedFile = null;
let uploadedFilePreview = null;

console.log('✅ SEMUA DATA SIAP');
// ============================================
// ADMIN FUNCTIONS - MANAGE USER BALANCE
// ============================================

// Load admin data
function loadAdminData() {
    document.getElementById('admin-section').style.display = 'block';
    loadTopUpRequests();
    loadTopUpHistory();
    loadOrders();
    loadUsers();
    loadNumbers();
}

// Show admin tab
function showAdminTab(tabId) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabId).classList.add('active');
    
    // Refresh data
    if (tabId === 'topup-requests') loadTopUpRequests();
    if (tabId === 'topup-history') loadTopUpHistory();
    if (tabId === 'orders') loadOrders();
    if (tabId === 'users') loadUsers();
    if (tabId === 'numbers') loadNumbers();
}

// ============================================
// USERS MANAGEMENT - DENGAN FITUR ATUR SALDO
// ============================================

// Load users
function loadUsers() {
    const tbody = document.getElementById('usersList');
    
    tbody.innerHTML = users.map(u => `
        <tr>
            <td>
                <strong>${u.name}</strong>
                <br><small style="color:#b3b3b3;">ID: ${u.id}</small>
            </td>
            <td>${u.email}</td>
            <td>${u.whatsapp}</td>
            <td>
                <strong style="color:#00d09c; font-size:18px;" id="balance-${u.id}">Rp ${u.balance.toLocaleString()}</strong>
            </td>
            <td>
                <span class="role ${u.role}">
                    ${u.role === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
            </td>
            <td>
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                    ${u.role !== 'admin' ? `
                        <button class="btn-verify" onclick="openEditBalanceModal(${u.id}, '${u.name}', ${u.balance})" style="padding:8px 12px; background:#6c5ce7;">
                            <i class="fas fa-edit"></i> Atur Saldo
                        </button>
                        <button class="btn-delete" onclick="deleteUser(${u.id})" style="padding:8px 12px;">
                            <i class="fas fa-trash"></i> Hapus
                        </button>
                    ` : '-'}
                </div>
            </td>
        </tr>
    `).join('');
}

// ============================================
// EDIT BALANCE MODAL
// ============================================

// Open edit balance modal
function openEditBalanceModal(userId, userName, currentBalance) {
    // Simpan data user ke global
    window.editingUserId = userId;
    
    // Buat modal HTML
    const modalHtml = `
        <div id="editBalanceModal" class="modal" style="display:block; z-index:3000;">
            <div class="modal-header">
                <h2>Atur Saldo User</h2>
                <button class="close-modal" onclick="closeEditBalanceModal()"><i class="fas fa-times"></i></button>
            </div>
            
            <div style="text-align:center; margin:20px 0;">
                <div style="font-size:48px; margin-bottom:10px;">👤</div>
                <h3 style="color:#00d09c;">${userName}</h3>
                <p style="color:#b3b3b3;">ID: ${userId}</p>
            </div>
            
            <div class="balance-info" style="background:rgba(108,92,231,0.2);">
                <p style="font-size:16px;">Saldo Saat Ini</p>
                <p style="font-size:32px; font-weight:700; color:#00d09c;">Rp ${currentBalance.toLocaleString()}</p>
            </div>
            
            <div class="form-group">
                <label><i class="fas fa-coins"></i> Nominal Baru</label>
                <input type="number" id="newBalanceAmount" class="form-control" placeholder="Masukkan nominal" min="0" step="1000">
            </div>
            
            <div class="preset-grid" style="margin:15px 0;">
                <button class="preset-btn" onclick="setBalancePreset(10000)">+10K</button>
                <button class="preset-btn" onclick="setBalancePreset(50000)">+50K</button>
                <button class="preset-btn" onclick="setBalancePreset(100000)">+100K</button>
                <button class="preset-btn" onclick="setBalancePreset(200000)">+200K</button>
                <button class="preset-btn" onclick="setBalancePreset(500000)">+500K</button>
                <button class="preset-btn" onclick="setBalancePreset(1000000)">+1JT</button>
            </div>
            
            <div style="display:flex; gap:10px; margin-top:20px;">
                <button class="btn-modal" onclick="updateUserBalance('add')" style="background:linear-gradient(135deg, #00d09c, #6c5ce7);">
                    <i class="fas fa-plus-circle"></i> Tambah Saldo
                </button>
                <button class="btn-modal" onclick="updateUserBalance('set')" style="background:linear-gradient(135deg, #6c5ce7, #00d09c);">
                    <i class="fas fa-pen"></i> Set Saldo
                </button>
                <button class="btn-modal" onclick="updateUserBalance('reduce')" style="background:linear-gradient(135deg, #ff6b6b, #dc3545);">
                    <i class="fas fa-minus-circle"></i> Kurangi
                </button>
            </div>
            
            <div style="display:flex; gap:10px; margin-top:10px;">
                <button class="btn-modal" onclick="updateUserBalance('reset')" style="background:#ffa500;">
                    <i class="fas fa-undo"></i> Reset ke 0
                </button>
                <button class="btn-modal" onclick="closeEditBalanceModal()" style="background:#666;">
                    <i class="fas fa-times"></i> Batal
                </button>
            </div>
        </div>
        <div class="modal-overlay" style="display:block; z-index:2999;" onclick="closeEditBalanceModal()"></div>
    `;
    
    // Tambahkan ke body
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHtml;
    document.body.appendChild(modalContainer);
    
    // Focus ke input
    setTimeout(() => {
        document.getElementById('newBalanceAmount')?.focus();
    }, 100);
}

// Close edit balance modal
function closeEditBalanceModal() {
    const modal = document.getElementById('editBalanceModal');
    const overlay = document.querySelector('.modal-overlay:last-child');
    if (modal) modal.remove();
    if (overlay) overlay.remove();
    window.editingUserId = null;
}

// Set balance preset
function setBalancePreset(amount) {
    const input = document.getElementById('newBalanceAmount');
    if (input) {
        const currentValue = parseInt(input.value) || 0;
        input.value = currentValue + amount;
    }
}

// Update user balance
function updateUserBalance(action) {
    const userId = window.editingUserId;
    const amount = parseInt(document.getElementById('newBalanceAmount')?.value) || 0;
    
    // Cari user
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        alert('User tidak ditemukan!');
        closeEditBalanceModal();
        return;
    }
    
    let oldBalance = user.balance;
    let newBalance = oldBalance;
    
    switch(action) {
        case 'add':
            if (amount <= 0) {
                alert('Masukkan nominal yang valid!');
                return;
            }
            newBalance = oldBalance + amount;
            break;
            
        case 'reduce':
            if (amount <= 0) {
                alert('Masukkan nominal yang valid!');
                return;
            }
            if (amount > oldBalance) {
                if (!confirm(`⚠️ Saldo user hanya Rp ${oldBalance.toLocaleString()}. Kurangi semua saldo?`)) {
                    return;
                }
                newBalance = 0;
            } else {
                newBalance = oldBalance - amount;
            }
            break;
            
        case 'set':
            if (amount < 0) {
                alert('Nominal tidak boleh minus!');
                return;
            }
            newBalance = amount;
            break;
            
        case 'reset':
            newBalance = 0;
            break;
    }
    
    // Konfirmasi perubahan
    const actionText = {
        'add': 'menambahkan',
        'reduce': 'mengurangi',
        'set': 'mengatur menjadi',
        'reset': 'mereset menjadi 0'
    };
    
    if (!confirm(`✅ Konfirmasi perubahan saldo\n\n` +
                 `User: ${user.name}\n` +
                 `Saldo lama: Rp ${oldBalance.toLocaleString()}\n` +
                 `Aksi: ${actionText[action]} ${action === 'set' ? `Rp ${newBalance.toLocaleString()}` : action === 'reset' ? '' : `Rp ${amount.toLocaleString()}`}\n` +
                 `Saldo baru: Rp ${newBalance.toLocaleString()}\n\n` +
                 `Lanjutkan?`)) {
        return;
    }
    
    // Update saldo
    user.balance = newBalance;
    
    // Catat history transaksi admin (opsional)
    const transaction = {
        id: topupRequests.length + orders.length + 1,
        type: 'admin_adjustment',
        userId: user.id,
        userName: user.name,
        oldBalance: oldBalance,
        newBalance: newBalance,
        action: action,
        amount: amount,
        admin: currentUser?.name || 'Admin',
        date: new Date().toLocaleString()
    };
    
    console.log('💰 Admin adjust balance:', transaction);
    
    // Update tampilan
    const balanceElement = document.getElementById(`balance-${userId}`);
    if (balanceElement) {
        balanceElement.textContent = `Rp ${newBalance.toLocaleString()}`;
    }
    
    // Refresh users list
    loadUsers();
    
    // Jika user yang diedit adalah current user, update tampilan balance
    if (currentUser && currentUser.id === userId) {
        updateBalanceDisplay();
    }
    
    alert(`✅ Saldo user ${user.name} berhasil diupdate!\n\n` +
          `Saldo lama: Rp ${oldBalance.toLocaleString()}\n` +
          `Saldo baru: Rp ${newBalance.toLocaleString()}`);
    
    closeEditBalanceModal();
}

// ============================================
// TOP UP REQUESTS
// ============================================

// Load pending topup requests
function loadTopUpRequests() {
    const tbody = document.getElementById('topupRequestsList');
    const pendingRequests = topupRequests.filter(r => r.status === 'pending');
    
    if (pendingRequests.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:40px; color:#666;">
                    <i class="fas fa-check-circle" style="font-size:40px; margin-bottom:10px; color:#00d09c;"></i>
                    <br>Tidak ada request top up pending
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = pendingRequests.map(r => `
        <tr>
            <td>
                <strong>${r.userName}</strong><br>
                <small style="color:#b3b3b3;">${r.userEmail}</small>
                <br><small style="color:#6c5ce7;">ID: ${r.id}</small>
            </td>
            <td>
                <strong style="color:#00d09c; font-size:16px;">Rp ${r.nominal.toLocaleString()}</strong><br>
                <small style="color:#b3b3b3;">+ Admin 500</small>
                <br><strong>Total: Rp ${(r.nominal + 500).toLocaleString()}</strong>
            </td>
            <td>
                <img src="${r.proof.data}" alt="Proof" class="proof-thumbnail" onclick="openImagePreview('${r.proof.data}')">
                <br><small style="color:#b3b3b3;">${r.proof.name}</small>
            </td>
            <td>
                <span class="status pending">⏳ Pending</span>
                <br><small>${r.date}</small>
            </td>
            <td>
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                    <button class="btn-verify" onclick="verifyTopUp(${r.id})" style="padding:10px 15px;">
                        <i class="fas fa-check-circle"></i> Verifikasi
                    </button>
                    <button class="btn-reject" onclick="rejectTopUp(${r.id})" style="padding:10px 15px;">
                        <i class="fas fa-times-circle"></i> Tolak
                    </button>
                </div>
                <br>
                <button class="btn-delete" onclick="deleteTopUpRequest(${r.id})" style="padding:5px 10px; font-size:12px;">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

// Load all topup history
function loadTopUpHistory() {
    const tbody = document.getElementById('topupHistoryList');
    
    if (topupRequests.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:40px; color:#666;">
                    <i class="fas fa-history" style="font-size:40px; margin-bottom:10px;"></i>
                    <br>Belum ada history top up
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = topupRequests.map(r => `
        <tr>
            <td>${r.userName}</td>
            <td>Rp ${r.nominal.toLocaleString()}</td>
            <td>
                <img src="${r.proof.data}" alt="Proof" class="proof-thumbnail" onclick="openImagePreview('${r.proof.data}')">
            </td>
            <td>
                <span class="status ${r.status}">
                    ${r.status === 'verified' ? '✅ Verified' : 
                      r.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                </span>
            </td>
            <td>${r.date}</td>
        </tr>
    `).join('');
}

// Verify topup
function verifyTopUp(requestId) {
    const request = topupRequests.find(r => r.id === requestId);
    
    if (!request) {
        alert('Request tidak ditemukan!');
        return;
    }
    
    if (confirm(`✅ Verifikasi top up dari ${request.userName}?\n\n` +
                 `Nominal: Rp ${request.nominal.toLocaleString()}\n` +
                 `Total: Rp ${(request.nominal + 500).toLocaleString()}\n\n` +
                 `Klik OK untuk menambahkan saldo ke user.`)) {
        
        request.status = 'verified';
        
        const user = users.find(u => u.id === request.userId);
        
        if (user) {
            user.balance += request.nominal;
            
            alert(`✅ Top Up BERHASIL diverifikasi!\n\n` +
                  `User: ${user.name}\n` +
                  `Saldo ditambahkan: Rp ${request.nominal.toLocaleString()}\n` +
                  `Saldo sekarang: Rp ${user.balance.toLocaleString()}`);
            
            console.log('Top Up Verified:', { request, user, newBalance: user.balance });
        }
        
        loadTopUpRequests();
        loadTopUpHistory();
        loadUsers(); // Refresh users list
    }
}

// Reject topup
function rejectTopUp(requestId) {
    const request = topupRequests.find(r => r.id === requestId);
    
    if (!request) {
        alert('Request tidak ditemukan!');
        return;
    }
    
    if (confirm(`❌ Tolak top up dari ${request.userName}?\n\nNominal: Rp ${request.nominal.toLocaleString()}\n\nKlik OK untuk menolak.`)) {
        request.status = 'rejected';
        alert('✅ Top Up ditolak!');
        loadTopUpRequests();
        loadTopUpHistory();
    }
}

// Delete topup request
function deleteTopUpRequest(requestId) {
    const request = topupRequests.find(r => r.id === requestId);
    
    if (!request) {
        alert('Request tidak ditemukan!');
        return;
    }
    
    if (confirm(`🗑️ Hapus request top up dari ${request.userName}?\n\nStatus: ${request.status}\nNominal: Rp ${request.nominal.toLocaleString()}\n\nData akan dihapus permanen!`)) {
        const index = topupRequests.findIndex(r => r.id === requestId);
        if (index !== -1) {
            topupRequests.splice(index, 1);
            alert('✅ Request berhasil dihapus!');
            loadTopUpRequests();
            loadTopUpHistory();
        }
    }
}

// ============================================
// ORDERS MANAGEMENT
// ============================================

function loadOrders() {
    const tbody = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:40px; color:#666;">
                    <i class="fas fa-shopping-cart" style="font-size:40px; margin-bottom:10px;"></i>
                    <br>Belum ada orders
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = orders.map(o => `
        <tr>
            <td>${o.userName}</td>
            <td>${o.userWhatsapp}</td>
            <td>${o.platform}</td>
            <td>${o.countryName}</td>
            <td>Rp ${o.total.toLocaleString()}</td>
            <td>
                ${o.numbers.map(num => `
                    <div style="background:#2a2a35; padding:5px; margin:2px; border-radius:5px; font-family:monospace;">
                        ${num}
                    </div>
                `).join('')}
            </td>
            <td>${o.date}</td>
        </tr>
    `).join('');
}

// ============================================
// NUMBERS MANAGEMENT
// ============================================

function loadNumbers() {
    const tbody = document.getElementById('numbersList');
    
    tbody.innerHTML = products.map(p => `
        <tr>
            <td>
                <span style="font-size:24px;">${p.flag}</span> ${p.name}
            </td>
            <td>${p.platform}</td>
            <td style="font-family:monospace;">${p.number}</td>
            <td>
                <strong style="color:#00d09c;">Rp ${p.price.toLocaleString()}</strong>
            </td>
            <td>
                <span class="status ${p.status}">
                    ${p.status === 'available' ? '✅ Available' : '❌ Sold'}
                </span>
            </td>
            <td>
                <button class="btn-delete" onclick="deleteNumber(${p.id})" style="padding:8px 12px;">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

function deleteNumber(productId) {
    const product = products.find(p => p.id === productId);
    
    if (confirm(`🗑️ Hapus nomor?\n\nNegara: ${product.flag} ${product.name}\nPlatform: ${product.platform}\nNomor: ${product.number}\nHarga: Rp ${product.price.toLocaleString()}`)) {
        products = products.filter(p => p.id !== productId);
        alert('✅ Nomor berhasil dihapus!');
        loadNumbers();
        if (typeof loadProducts === 'function') loadProducts();
    }
}

// ============================================
// ADD NEW NUMBER
// ============================================

function openAddNumberModal() {
    document.getElementById('addNumberModal').style.display = 'block';
    document.getElementById('modalOverlay').style.display = 'block';
}

function closeAddNumberModal() {
    document.getElementById('addNumberModal').style.display = 'none';
    document.getElementById('modalOverlay').style.display = 'none';
}

function addNumber() {
    const country = document.getElementById('addNumberCountry').value;
    const platform = document.getElementById('addNumberPlatform').value;
    const number = document.getElementById('addNumberNumber').value;
    
    if (!number) {
        alert('❌ Nomor harus diisi!');
        return;
    }
    
    if (number.length < 8) {
        alert('❌ Nomor terlalu pendek! Minimal 8 karakter');
        return;
    }
    
    let flag, name, price;
    switch(country) {
        case 'indonesia':
            flag = '🇮🇩'; name = 'Indonesia'; price = 7000;
            break;
        case 'malaysia':
            flag = '🇲🇾'; name = 'Malaysia'; price = 17000;
            break;
        case 'singapore':
            flag = '🇸🇬'; name = 'Singapore'; price = 17000;
            break;
        case 'usa':
            flag = '🇺🇸'; name = 'USA'; price = 50000;
            break;
        case 'uk':
            flag = '🇬🇧'; name = 'UK'; price = 50000;
            break;
        case 'japan':
            flag = '🇯🇵'; name = 'Jepang'; price = 50000;
            break;
        default:
            flag = '🌏'; name = country; price = 50000;
    }
    
    const newProduct = {
        id: products.length + 1,
        country: country,
        flag: flag,
        name: name,
        platform: platform,
        number: number,
        price: price,
        status: 'available'
    };
    
    products.push(newProduct);
    
    alert(`✅ Nomor berhasil ditambahkan!\n\n` +
          `${flag} ${name}\n` +
          `Platform: ${platform}\n` +
          `Nomor: ${number}\n` +
          `Harga: Rp ${price.toLocaleString()}`);
    
    loadNumbers();
    if (typeof loadProducts === 'function') loadProducts();
    closeAddNumberModal();
    document.getElementById('addNumberNumber').value = '';
}

// Delete user
function deleteUser(userId) {
    if (userId === 1) {
        alert('❌ Tidak bisa menghapus admin utama!');
        return;
    }
    
    const user = users.find(u => u.id === userId);
    
    if (confirm(`🗑️ Hapus user ${user.name}?\n\nEmail: ${user.email}\nSaldo: Rp ${user.balance.toLocaleString()}\n\nSemua data user akan dihapus permanen!`)) {
        users = users.filter(u => u.id !== userId);
        alert('✅ User berhasil dihapus!');
        loadUsers();
    }
}

// ============================================
// EXPORT FUNCTIONS
// ============================================

window.loadAdminData = loadAdminData;
window.showAdminTab = showAdminTab;
window.loadUsers = loadUsers;
window.openEditBalanceModal = openEditBalanceModal;
window.closeEditBalanceModal = closeEditBalanceModal;
window.setBalancePreset = setBalancePreset;
window.updateUserBalance = updateUserBalance;
window.loadTopUpRequests = loadTopUpRequests;
window.loadTopUpHistory = loadTopUpHistory;
window.verifyTopUp = verifyTopUp;
window.rejectTopUp = rejectTopUp;
window.deleteTopUpRequest = deleteTopUpRequest;
window.loadOrders = loadOrders;
window.deleteUser = deleteUser;
window.loadNumbers = loadNumbers;
window.deleteNumber = deleteNumber;
window.openAddNumberModal = openAddNumberModal;
window.closeAddNumberModal = closeAddNumberModal;
window.addNumber = addNumber;
// File: js/auth.js
// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

console.log('🚀 FILE auth.js DIMULAI');

// Login
function handleLogin() {
    console.log('🔍 Fungsi handleLogin dipanggil');
    
    // Ambil nilai dari input
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    
    if (!emailInput || !passwordInput) {
        console.error('❌ Elemen input tidak ditemukan!');
        alert('Error: Form login tidak lengkap!');
        return;
    }
    
    const email = emailInput.value;
    const password = passwordInput.value;
    
    console.log('📧 Email input:', email);
    console.log('🔑 Password input:', password);
    
    // Validasi input tidak kosong
    if (!email || !password) {
        alert('Email dan password harus diisi!');
        return;
    }
    
    // Cek apakah users ada
    if (typeof users === 'undefined') {
        console.error('❌ Variabel users tidak ditemukan!');
        alert('Error: Database users tidak ditemukan!');
        return;
    }
    
    console.log('📊 Data users:', users);
    
    // Cari user di database
    const user = users.find(u => u.email === email && u.password === password);
    
    console.log('👤 User ditemukan:', user);
    
    if (user) {
        currentUser = user;
        console.log('✅ Login berhasil:', user.name);
        
        // Update UI
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('registerBtn').style.display = 'none';
        document.getElementById('userProfile').style.display = 'flex';
        document.getElementById('userName').textContent = user.name;
        
        // Update balance
        updateBalanceDisplay();
        
        // Close modal
        closeModal();
        
        // Tampilkan menu admin jika role = admin
        if (user.role === 'admin') {
            console.log('👑 Admin login, menampilkan admin panel');
            document.getElementById('adminMenu').style.display = 'block';
            if (typeof loadAdminData === 'function') {
                loadAdminData();
            } else {
                console.warn('⚠️ Fungsi loadAdminData tidak ditemukan');
            }
        }
        
        // Load history
        if (typeof loadHistory === 'function') {
            loadHistory();
        }
        
        alert(`Selamat datang, ${user.name}!`);
    } else {
        console.log('❌ Login gagal: email/password salah');
        alert('Email atau password salah!');
    }
}

// Register
function handleRegister() {
    console.log('🔍 Fungsi handleRegister dipanggil');
    
    const name = document.getElementById('regName')?.value;
    const email = document.getElementById('regEmail')?.value;
    const whatsapp = document.getElementById('regWhatsapp')?.value;
    const password = document.getElementById('regPassword')?.value;
    
    if (!name || !email || !whatsapp || !password) {
        alert('Semua field harus diisi!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password minimal 6 karakter!');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('Email sudah terdaftar!');
        return;
    }
    
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        whatsapp: whatsapp,
        password: password,
        balance: 0,
        role: 'user'
    };
    
    users.push(newUser);
    console.log('✅ User baru terdaftar:', newUser);
    
    alert('Registrasi berhasil! Silakan login.');
    switchModal('login');
}

// Logout
function logout() {
    console.log('🔍 Fungsi logout dipanggil');
    
    currentUser = null;
    
    document.getElementById('loginBtn').style.display = 'inline-block';
    document.getElementById('registerBtn').style.display = 'inline-block';
    document.getElementById('userProfile').style.display = 'none';
    document.getElementById('adminMenu').style.display = 'none';
    document.getElementById('admin-section').style.display = 'none';
    document.getElementById('riwayat').style.display = 'none';
    
    updateBalanceDisplay();
    
    if (typeof loadProducts === 'function') {
        loadProducts();
    }
    
    alert('Logout berhasil!');
    console.log('✅ Logout berhasil');
}

// Update balance display
function updateBalanceDisplay() {
    const balance = currentUser ? currentUser.balance : 0;
    document.querySelectorAll('.balance-amount').forEach(el => {
        el.textContent = balance.toLocaleString();
    });
}

console.log('✅ Fungsi auth siap');
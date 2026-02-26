// Load products (hanya menampilkan kombinasi platform & negara)
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    // Buat unique combinations
    const combinations = [];
    const seen = new Set();
    
    products.forEach(p => {
        if (p.status === 'available') {
            const key = `${p.country}-${p.platform}`;
            if (!seen.has(key)) {
                seen.add(key);
                combinations.push({
                    country: p.country,
                    flag: p.flag,
                    name: p.name,
                    platform: p.platform,
                    price: p.price,
                    count: products.filter(x => x.country === p.country && x.platform === p.platform && x.status === 'available').length
                });
            }
        }
    });
    
    // Filter by search
    let filtered = combinations;
    if (searchTerm) {
        filtered = filtered.filter(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.platform.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    // Filter by country
    if (currentFilter !== 'all') {
        if (currentFilter === 'international') {
            filtered = filtered.filter(c => 
                c.country !== 'indonesia' && c.country !== 'malaysia' && c.country !== 'singapore'
            );
        } else {
            filtered = filtered.filter(c => c.country === currentFilter);
        }
    }
    
    grid.innerHTML = filtered.map(c => `
        <div class="product-card">
            <div class="product-flag">${c.flag}</div>
            <div class="product-country">${c.name}</div>
            <div class="product-platform">${c.platform}</div>
            <div class="product-price">Rp ${c.price.toLocaleString()}</div>
            <div class="stock-info">Tersedia: ${c.count} nomor</div>
            <button class="btn-buy" onclick="openBeliModal('${c.country}', '${c.platform}', ${c.price})" ${!currentUser ? 'disabled style="opacity:0.5"' : ''}>
                Beli Sekarang
            </button>
        </div>
    `).join('');
}

// Search
function searchNumbers() {
    searchTerm = document.getElementById('searchInput').value;
    loadProducts();
}

// Filter
function filterAll() {
    currentFilter = 'all';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    loadProducts();
}

function filterCountry(country) {
    currentFilter = country;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    loadProducts();
}

// Open beli modal
function openBeliModal(country, platform, price) {
    if (!currentUser) {
        alert('Silakan login terlebih dahulu!');
        openModal('login');
        return;
    }
    
    document.getElementById('beliCountry').value = country;
    document.getElementById('beliPlatform').value = platform;
    document.getElementById('beliPrice').textContent = price.toLocaleString();
    document.getElementById('beliBalance').textContent = currentUser.balance.toLocaleString();
    updateBeliTotal();
    openModal('beli');
}

// Update price
function updateBeliPrice() {
    const select = document.getElementById('beliCountry');
    const price = parseInt(select.options[select.selectedIndex].dataset.price);
    document.getElementById('beliPrice').textContent = price.toLocaleString();
    updateBeliTotal();
}

// Update total
function updateBeliTotal() {
    const select = document.getElementById('beliCountry');
    const price = parseInt(select.options[select.selectedIndex].dataset.price);
    const jumlah = parseInt(document.getElementById('beliJumlah').value) || 1;
    const total = price * jumlah;
    document.getElementById('beliTotal').textContent = total.toLocaleString();
}
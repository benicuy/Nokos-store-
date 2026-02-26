// Select nominal
function selectNominal(nominal) {
    selectedNominal = nominal;
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('customNominalField').style.display = 'none';
}

// Custom nominal
function customNominal() {
    document.getElementById('customNominalField').style.display = 'block';
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}

// Handle file upload
function handleFileUpload(input) {
    const file = input.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        alert('Hanya file gambar yang diperbolehkan!');
        return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file maksimal 2MB!');
        return;
    }
    
    uploadedFile = file;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedFilePreview = e.target.result;
        
        const uploadArea = document.querySelector('.upload-area');
        uploadArea.innerHTML = `
            <div class="upload-preview">
                <img src="${e.target.result}" alt="Preview" onclick="openImagePreview('${e.target.result}')">
                <button class="remove-preview" onclick="removeUploadedFile(event)"><i class="fas fa-times"></i></button>
            </div>
        `;
    };
    reader.readAsDataURL(file);
}

// Remove uploaded file
function removeUploadedFile(event) {
    event.stopPropagation();
    uploadedFile = null;
    uploadedFilePreview = null;
    
    const uploadArea = document.querySelector('.upload-area');
    uploadArea.innerHTML = `
        <i class="fas fa-cloud-upload-alt"></i>
        <p>Klik untuk upload bukti transfer</p>
        <small>Format: JPG/PNG, Max 2MB</small>
        <input type="file" id="proofFile" accept="image/*" style="display: none;" onchange="handleFileUpload(this)">
    `;
    
    document.getElementById('proofFile').value = '';
}

// Process topup
function processTopUp() {
    if (!currentUser) {
        alert('Silakan login terlebih dahulu!');
        closeModal();
        openModal('login');
        return;
    }
    
    let nominal = selectedNominal;
    if (document.getElementById('customNominalField').style.display === 'block') {
        nominal = parseInt(document.getElementById('customNominal').value);
    }
    
    if (!nominal || nominal < 10000) {
        alert('Pilih nominal minimal Rp 10.000!');
        return;
    }
    
    if (!uploadedFile) {
        alert('Upload bukti pembayaran!');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const request = {
            id: topupRequests.length + 1,
            userId: currentUser.id,
            userName: currentUser.name,
            userEmail: currentUser.email,
            nominal: nominal,
            adminFee: 500,
            total: nominal + 500,
            proof: {
                name: uploadedFile.name,
                data: e.target.result,
                type: uploadedFile.type
            },
            status: 'pending',
            date: new Date().toLocaleString()
        };
        
        topupRequests.push(request);
        
        alert('Bukti pembayaran diterima! Menunggu verifikasi admin.');
        closeModal();
        resetTopUpForm();
    };
    reader.readAsDataURL(uploadedFile);
}

// Reset topup form
function resetTopUpForm() {
    uploadedFile = null;
    uploadedFilePreview = null;
    selectedNominal = 0;
    
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        uploadArea.innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <p>Klik untuk upload bukti transfer</p>
            <small>Format: JPG/PNG, Max 2MB</small>
            <input type="file" id="proofFile" accept="image/*" style="display: none;" onchange="handleFileUpload(this)">
        `;
    }
    
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('customNominalField').style.display = 'none';
    document.getElementById('customNominal').value = '';
}
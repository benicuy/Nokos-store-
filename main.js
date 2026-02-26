// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateBalanceDisplay();
});

// Modal functions
function openModal(type) {
    closeModal();
    document.getElementById('modalOverlay').style.display = 'block';
    document.getElementById(type + 'Modal').style.display = 'block';
    
    if (type === 'topup' && currentUser) {
        document.getElementById('currentBalance').textContent = currentUser.balance.toLocaleString();
    }
    if (type === 'beli' && currentUser) {
        document.getElementById('beliBalance').textContent = currentUser.balance.toLocaleString();
        updateBeliTotal();
    }
}

function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}

function switchModal(type) {
    closeModal();
    openModal(type);
}

// Image Preview
function openImagePreview(imageSrc) {
    const modal = document.getElementById('imagePreviewModal');
    const previewImage = document.getElementById('previewImage');
    
    previewImage.src = imageSrc;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeImagePreview(event) {
    if (event) {
        event.stopPropagation();
    }
    
    const modal = document.getElementById('imagePreviewModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Quick search
function quickSearch(platform) {
    searchTerm = platform;
    document.getElementById('searchInput').value = platform;
    loadProducts();
    window.location.href = '#produk';
}

// Export functions untuk HTML
window.openModal = openModal;
window.closeModal = closeModal;
window.switchModal = switchModal;
window.openImagePreview = openImagePreview;
window.closeImagePreview = closeImagePreview;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.logout = logout;
window.searchNumbers = searchNumbers;
window.filterAll = filterAll;
window.filterCountry = filterCountry;
window.openBeliModal = openBeliModal;
window.updateBeliPrice = updateBeliPrice;
window.updateBeliTotal = updateBeliTotal;
window.processAutoOrder = processAutoOrder;
window.selectNominal = selectNominal;
window.customNominal = customNominal;
window.handleFileUpload = handleFileUpload;
window.removeUploadedFile = removeUploadedFile;
window.processTopUp = processTopUp;
window.showAdminTab = showAdminTab;
window.verifyTopUp = verifyTopUp;
window.rejectTopUp = rejectTopUp;
window.openAddNumberModal = openAddNumberModal;
window.closeAddNumberModal = closeAddNumberModal;
window.addNumber = addNumber;
// Export tambahan untuk order functions
window.processAutoOrder = processAutoOrder;
window.sendToAdmin = sendToAdmin;
window.closeAdminChoiceModal = closeAdminChoiceModal;
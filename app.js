/**
 * Medical Store Management System - Main JavaScript File
 * This file contains shared utility functions used across all pages
 */

/**
 * Show a notification message to the user
 * @param {string} message - The message to display
 * @param {string} type - Type of notification (success, error, warning)
 */
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Format a date string to a readable format
 * @param {string} dateString - Date string to format
 * @returns {string} Formatted date string
 */
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} Escaped HTML string
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Initialize LocalStorage with default data structure if needed
 * This ensures the app works even on first load
 */
function initializeLocalStorage() {
    // Initialize medicines array if it doesn't exist
    if (!localStorage.getItem('medicines')) {
        localStorage.setItem('medicines', JSON.stringify([]));
    }

    // Initialize daily sales array if it doesn't exist
    if (!localStorage.getItem('dailySales')) {
        localStorage.setItem('dailySales', JSON.stringify([]));
    }

    // Initialize daily purchases array if it doesn't exist
    if (!localStorage.getItem('dailyPurchases')) {
        localStorage.setItem('dailyPurchases', JSON.stringify([]));
    }
}

/**
 * Get all medicines from LocalStorage
 * @returns {Array} Array of medicine objects
 */
function getAllMedicines() {
    return JSON.parse(localStorage.getItem('medicines') || '[]');
}

/**
 * Get all daily sales from LocalStorage
 * @returns {Array} Array of sale objects
 */
function getAllSales() {
    return JSON.parse(localStorage.getItem('dailySales') || '[]');
}

/**
 * Get all daily purchases from LocalStorage
 * @returns {Array} Array of purchase objects
 */
function getAllPurchases() {
    return JSON.parse(localStorage.getItem('dailyPurchases') || '[]');
}

/**
 * Save a medicine to LocalStorage
 * @param {Object} medicine - Medicine object to save
 */
function saveMedicine(medicine) {
    const medicines = getAllMedicines();
    medicines.push(medicine);
    localStorage.setItem('medicines', JSON.stringify(medicines));
}

/**
 * Update a medicine in LocalStorage
 * @param {string} id - Medicine ID
 * @param {Object} updatedMedicine - Updated medicine object
 */
function updateMedicine(id, updatedMedicine) {
    const medicines = getAllMedicines();
    const index = medicines.findIndex(m => m.id === id);
    if (index !== -1) {
        medicines[index] = updatedMedicine;
        localStorage.setItem('medicines', JSON.stringify(medicines));
    }
}

/**
 * Delete a medicine from LocalStorage
 * @param {string} id - Medicine ID to delete
 */
function deleteMedicine(id) {
    const medicines = getAllMedicines();
    const filtered = medicines.filter(m => m.id !== id);
    localStorage.setItem('medicines', JSON.stringify(filtered));
}

/**
 * Save a sale to LocalStorage
 * @param {Object} sale - Sale object to save
 */
function saveSale(sale) {
    const sales = getAllSales();
    sales.push(sale);
    localStorage.setItem('dailySales', JSON.stringify(sales));
}

/**
 * Get sales for a specific date
 * @param {string} date - Date string (YYYY-MM-DD)
 * @returns {Array} Array of sales for that date
 */
function getSalesByDate(date) {
    const sales = getAllSales();
    return sales.filter(sale => sale.date === date);
}

/**
 * Get sales for a specific month
 * @param {number} year - Year
 * @param {number} month - Month (1-12)
 * @returns {Array} Array of sales for that month
 */
function getSalesByMonth(year, month) {
    const sales = getAllSales();
    return sales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getFullYear() === year && saleDate.getMonth() + 1 === month;
    });
}

/**
 * Calculate total revenue from sales
 * @param {Array} sales - Array of sale objects
 * @returns {number} Total revenue
 */
function calculateTotalRevenue(sales) {
    return sales.reduce((sum, sale) => sum + parseFloat(sale.totalAmount || 0), 0);
}

/**
 * Calculate total quantity sold
 * @param {Array} sales - Array of sale objects
 * @returns {number} Total quantity
 */
function calculateTotalQuantity(sales) {
    return sales.reduce((sum, sale) => sum + parseInt(sale.quantity || 0), 0);
}

/**
 * Check if a medicine is low in stock
 * @param {Object} medicine - Medicine object
 * @param {number} threshold - Low stock threshold (default: 10)
 * @returns {boolean} True if low stock
 */
function isLowStock(medicine, threshold = 10) {
    return parseInt(medicine.quantity) < threshold;
}

/**
 * Check if a medicine is expiring soon
 * @param {Object} medicine - Medicine object
 * @param {number} days - Days threshold (default: 60)
 * @returns {boolean} True if expiring soon
 */
function isExpiringSoon(medicine, days = 60) {
    const expiryDate = new Date(medicine.expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= days && daysUntilExpiry >= 0;
}

/**
 * Check if a medicine is expired
 * @param {Object} medicine - Medicine object
 * @returns {boolean} True if expired
 */
function isExpired(medicine) {
    const expiryDate = new Date(medicine.expiryDate);
    const today = new Date();
    return expiryDate < today;
}

/**
 * Get today's date in YYYY-MM-DD format
 * @returns {string} Today's date
 */
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

/**
 * Validate medicine data before saving
 * @param {Object} medicine - Medicine object to validate
 * @returns {Object} Validation result with isValid and errors
 */
function validateMedicine(medicine) {
    const errors = [];

    if (!medicine.name || medicine.name.trim() === '') {
        errors.push('Medicine name is required');
    }

    if (!medicine.buyingPrice || medicine.buyingPrice <= 0) {
        errors.push('Buying price must be greater than 0');
    }

    if (!medicine.sellingPrice || medicine.sellingPrice <= 0) {
        errors.push('Selling price must be greater than 0');
    }

    if (medicine.sellingPrice < medicine.buyingPrice) {
        errors.push('Selling price should be greater than or equal to buying price');
    }

    if (!medicine.quantity || medicine.quantity < 0) {
        errors.push('Quantity must be 0 or greater');
    }

    if (!medicine.expiryDate) {
        errors.push('Expiry date is required');
    }

    if (!medicine.supplierContact || medicine.supplierContact.trim() === '') {
        errors.push('Supplier contact is required');
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

/**
 * Export data to JSON (for backup purposes)
 * @returns {string} JSON string of all data
 */
function exportDataToJSON() {
    const data = {
        medicines: getAllMedicines(),
        dailySales: getAllSales(),
        dailyPurchases: getAllPurchases(),
        exportDate: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
}

/**
 * Import data from JSON (for restore purposes)
 * @param {string} jsonString - JSON string to import
 * @returns {boolean} True if import successful
 */
function importDataFromJSON(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        
        if (data.medicines) {
            localStorage.setItem('medicines', JSON.stringify(data.medicines));
        }
        
        if (data.dailySales) {
            localStorage.setItem('dailySales', JSON.stringify(data.dailySales));
        }
        
        if (data.dailyPurchases) {
            localStorage.setItem('dailyPurchases', JSON.stringify(data.dailyPurchases));
        }
        
        return true;
    } catch (error) {
        console.error('Error importing data:', error);
        return false;
    }
}

// Initialize LocalStorage when the script loads
initializeLocalStorage();

// Export functions to global scope for use in HTML files
window.showNotification = showNotification;
window.formatDate = formatDate;
window.escapeHtml = escapeHtml;
window.getAllMedicines = getAllMedicines;
window.getAllSales = getAllSales;
window.getAllPurchases = getAllPurchases;
window.getTodayDate = getTodayDate;



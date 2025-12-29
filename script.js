// Persian Date and Time
function updatePersianDateTime() {
    const now = new Date();
    const persianDate = now.toLocaleDateString('fa-IR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const time = now.toLocaleTimeString('fa-IR');
    
    const dateElements = document.querySelectorAll('#persian-date');
    dateElements.forEach(el => {
        if (el) {
            el.innerHTML = `<i class="fas fa-calendar me-2"></i>${persianDate} - ${time}`;
        }
    });
}

// Sidebar Toggle
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Persian Date
    updatePersianDateTime();
    setInterval(updatePersianDateTime, 1000);
    
    // Sidebar Collapse
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function() {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('active');
            
            const mainContent = document.querySelector('.main-content');
            if (sidebar.classList.contains('active')) {
                mainContent.style.marginRight = '80px';
                sidebar.style.width = '80px';
                
                // Hide text in sidebar
                document.querySelectorAll('.sidebar ul li a span').forEach(el => {
                    el.style.display = 'none';
                });
                
                document.querySelectorAll('.sidebar ul li a').forEach(el => {
                    el.style.textAlign = 'center';
                    el.style.padding = '15px 5px';
                });
                
                document.querySelectorAll('.sidebar ul li a i').forEach(el => {
                    el.style.margin = '0';
                    el.style.width = '100%';
                });
                
                // Show only icons in header
                const sidebarHeader = document.querySelector('.sidebar-header');
                if (sidebarHeader) {
                    sidebarHeader.querySelector('h3').style.display = 'none';
                    sidebarHeader.querySelector('strong').style.display = 'block';
                }
            } else {
                mainContent.style.marginRight = '250px';
                sidebar.style.width = '250px';
                
                // Show text in sidebar
                document.querySelectorAll('.sidebar ul li a span').forEach(el => {
                    el.style.display = 'inline';
                });
                
                document.querySelectorAll('.sidebar ul li a').forEach(el => {
                    el.style.textAlign = 'right';
                    el.style.padding = '12px 15px';
                });
                
                document.querySelectorAll('.sidebar ul li a i').forEach(el => {
                    el.style.marginLeft = '10px';
                    el.style.width = '20px';
                });
                
                // Show full header
                const sidebarHeader = document.querySelector('.sidebar-header');
                if (sidebarHeader) {
                    sidebarHeader.querySelector('h3').style.display = 'block';
                    sidebarHeader.querySelector('strong').style.display = 'none';
                }
            }
        });
    }
    
    // Search functionality
    const searchInputs = document.querySelectorAll('.search-box input');
    searchInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const tableId = e.target.dataset.table;
            
            if (tableId) {
                const table = document.getElementById(tableId);
                if (table) {
                    const rows = table.querySelectorAll('tbody tr');
                    rows.forEach(row => {
                        const text = row.textContent.toLowerCase();
                        if (text.includes(searchTerm)) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                }
            }
        });
    });
    
    // Confirm before delete
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!confirm('آیا از حذف این آیتم مطمئن هستید؟')) {
                e.preventDefault();
            }
        });
    });
    
    // Print functionality
    const printButtons = document.querySelectorAll('.btn-print');
    printButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.print();
        });
    });
    
    // Export to Excel
    const exportButtons = document.querySelectorAll('.btn-export');
    exportButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tableId = this.dataset.table;
            if (tableId) {
                exportTableToExcel(tableId, 'خروجی_' + new Date().toLocaleDateString('fa-IR'));
            }
        });
    });
    
    // Form validation
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
    
    // Auto-save forms
    const autoSaveForms = document.querySelectorAll('.auto-save');
    autoSaveForms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('change', function() {
                const formData = new FormData(form);
                localStorage.setItem('form_auto_save', JSON.stringify(Object.fromEntries(formData)));
                showToast('تغییرات ذخیره شد', 'success');
            });
        });
        
        // Load saved data
        const savedData = localStorage.getItem('form_auto_save');
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = data[key];
                }
            });
        }
    });
    
    // Show toast notifications
    window.showToast = function(message, type = 'info') {
        // Remove existing toast container
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.style.position = 'fixed';
            toastContainer.style.top = '20px';
            toastContainer.style.right = '20px';
            toastContainer.style.zIndex = '9999';
            document.body.appendChild(toastContainer);
        }
        
        const toastId = 'toast-' + Date.now();
        const toast = document.createElement('div');
        toast.id = toastId;
        toast.className = `alert alert-${type} alert-dismissible fade show`;
        toast.style.minWidth = '300px';
        toast.style.marginBottom = '10px';
        toast.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        toast.innerHTML = `
            <i class="fas fa-${getToastIcon(type)} me-2"></i>
            ${message}
            <button type="button" class="btn-close" onclick="document.getElementById('${toastId}').remove()"></button>
        `;
        
        toastContainer.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            const toastElement = document.getElementById(toastId);
            if (toastElement) {
                toastElement.remove();
            }
        }, 5000);
    };
    
    function getToastIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'error': 
            case 'danger': return 'times-circle';
            default: return 'info-circle';
        }
    }
    
    // Export table to Excel
    window.exportTableToExcel = function(tableId, filename = '') {
        const table = document.getElementById(tableId);
        if (!table) return;
        
        let tableHTML = table.outerHTML;
        
        // Create download link
        const blob = new Blob(['\ufeff', tableHTML], {
            type: 'application/vnd.ms-excel'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename || 'table_export.xls';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    
    // Image preview
    window.previewImage = function(input, previewId) {
        const preview = document.getElementById(previewId);
        const file = input.files[0];
        
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                preview.src = e.target.result;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            preview.src = '';
            preview.style.display = 'none';
        }
    };
    
    // Generate random data for demo
    window.generateDemoData = function() {
        const firstNames = ['علی', 'فاطمه', 'رضا', 'مریم', 'حسین', 'زهرا', 'محمد', 'سارا'];
        const lastNames = ['محمدی', 'کریمی', 'احمدی', 'حسینی', 'رضایی', 'جعفری', 'کاظمی', 'مهدوی'];
        const cities = ['کابل', 'هرات', 'مزارشریف', 'کندهار', 'جلال‌آباد', 'پلخمری', 'قندهار', 'غزنی'];
        
        return {
            firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
            lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
            phone: '07' + Math.floor(Math.random() * 90000000 + 10000000),
            city: cities[Math.floor(Math.random() * cities.length)],
            orderAmount: Math.floor(Math.random() * 500000) + 50000
        };
    };
    
    // Add sample data button
    const addSampleBtn = document.getElementById('addSampleData');
    if (addSampleBtn) {
        addSampleBtn.addEventListener('click', function() {
            const table = document.querySelector('table tbody');
            if (table) {
                const data = generateDemoData();
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td>${data.firstName} ${data.lastName}</td>
                    <td>${data.phone}</td>
                    <td>${data.city}</td>
                    <td>${data.orderAmount.toLocaleString()} افغانی</td>
                    <td><span class="badge bg-success">فعال</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                table.appendChild(newRow);
                showToast('دموی داده اضافه شد', 'success');
            }
        });
    }
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
            
            if (document.body.classList.contains('dark-mode')) {
                showToast('حالت تاریک فعال شد', 'info');
            } else {
                showToast('حالت روشن فعال شد', 'info');
            }
        });
        
        // Check saved preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }
    }
    
    // Add dark mode styles
    if (!document.querySelector('#dark-mode-styles')) {
        const style = document.createElement('style');
        style.id = 'dark-mode-styles';
        style.textContent = `
            body.dark-mode {
                background-color: #121212;
                color: #ffffff;
            }
            
            body.dark-mode .card {
                background-color: #1e1e1e;
                color: #ffffff;
            }
            
            body.dark-mode .table {
                color: #ffffff;
            }
            
            body.dark-mode .table thead {
                background-color: #2d2d2d;
            }
            
            body.dark-mode .form-control {
                background-color: #2d2d2d;
                border-color: #404040;
                color: #ffffff;
            }
            
            body.dark-mode .modal-content {
                background-color: #1e1e1e;
            }
            
            body.dark-mode .sidebar {
                background-color: #1a1a1a;
            }
            
            body.dark-mode .navbar {
                background-color: #2d2d2d !important;
            }
        `;
        document.head.appendChild(style);
    }
});

// Initialize when page loads
window.addEventListener('load', function() {
    // Any initialization code that needs to run after everything is loaded
    
    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    const status = urlParams.get('status');
    const type = urlParams.get('type');
    
    if (action === 'add') {
        // Auto open add modal based on page
        const page = window.location.pathname.split('/').pop();
        switch(page) {
            case 'customers.html':
                setTimeout(() => $('#addCustomerModal').modal('show'), 500);
                break;
            case 'orders.html':
                setTimeout(() => $('#addOrderModal').modal('show'), 500);
                break;
        }
    }
    
    // Apply filters based on status
    if (status) {
        showToast(`فیلتر اعمال شد: ${getStatusText(status)}`, 'info');
    }
    
    // Apply report type
    if (type) {
        showToast(`گزارش ${getReportTypeText(type)} بارگذاری شد`, 'info');
    }
});

function getStatusText(status) {
    const statusMap = {
        'pending': 'در انتظار',
        'active': 'فعال',
        'completed': 'تکمیل شده',
        'cancelled': 'لغو شده'
    };
    return statusMap[status] || status;
}

function getReportTypeText(type) {
    const typeMap = {
        'sales': 'فروش',
        'customers': 'مشتریان',
        'inventory': 'انبار',
        'financial': 'مالی'
    };
    return typeMap[type] || type;
}

// Backup functions
window.createBackup = function(type = 'full') {
    showToast('در حال ایجاد پشتیبان...', 'info');
    
    setTimeout(() => {
        showToast('پشتیبان با موفقیت ایجاد شد', 'success');
    }, 3000);
};

window.restoreBackup = function(filename) {
    if (confirm('آیا از بازیابی این پشتیبان مطمئن هستید؟')) {
        showToast('در حال بازیابی...', 'warning');
        
        setTimeout(() => {
            showToast('بازیابی با موفقیت انجام شد', 'success');
            setTimeout(() => {
                location.reload();
            }, 2000);
        }, 3000);
    }
};

window.downloadBackupFile = function(filename) {
    showToast('در حال دانلود...', 'info');
    
    setTimeout(() => {
        showToast('دانلود با موفقیت انجام شد', 'success');
    }, 1000);
};
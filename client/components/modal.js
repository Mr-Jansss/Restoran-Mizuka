// Modal & Toast Alert Component for Restoran Mizuka - Premium Redesign

class Modal {
  constructor(title, content) {
    this.modal = document.createElement('div');
    // Modal Overlay: backdrop blur and animated opacity
    this.modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md opacity-0 pointer-events-none transition-opacity duration-300';
    
    this.modalContent = document.createElement('div');
    // Modal Box: warm cream background, elegant borders, scale transition, responsive max width
    this.modalContent.className = 'w-full max-w-lg bg-[#FAF5EE] rounded-3xl border border-[#4A2C1B]/15 shadow-2xl overflow-hidden transform scale-90 transition-transform duration-300 relative';
    
    // Header
    const header = document.createElement('div');
    header.className = 'flex items-center justify-between px-6 py-5 bg-[#2E1A11] border-b border-[#4A2C1B]/10';
    
    const titleEl = document.createElement('h2');
    titleEl.className = 'font-outfit font-bold text-lg text-white tracking-wide uppercase';
    titleEl.textContent = title;
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'text-white/60 hover:text-white text-3xl font-light focus:outline-none transition-colors duration-300 leading-none';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => this.close();
    
    header.appendChild(titleEl);
    header.appendChild(closeBtn);
    
    // Body
    const body = document.createElement('div');
    body.className = 'p-6 max-h-[80vh] overflow-y-auto text-[#2E1A11] font-sans';
    
    if (typeof content === 'string') {
      body.innerHTML = content;
    } else {
      body.appendChild(content);
    }
    
    this.modalContent.appendChild(header);
    this.modalContent.appendChild(body);
    this.modal.appendChild(this.modalContent);
    
    // Close on outside click
    this.modal.onclick = (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    };
  }
  
  open() {
    document.body.appendChild(this.modal);
    document.body.classList.add('overflow-hidden'); // Disable background scrolling
    
    // Trigger smooth transitions
    setTimeout(() => {
      this.modal.classList.remove('opacity-0', 'pointer-events-none');
      this.modalContent.classList.remove('scale-90');
      this.modal.classList.add('opacity-100', 'pointer-events-auto');
      this.modalContent.classList.add('scale-100');
    }, 15);
  }
  
  close() {
    this.modal.classList.remove('opacity-100', 'pointer-events-auto');
    this.modalContent.classList.remove('scale-100');
    this.modal.classList.add('opacity-0', 'pointer-events-none');
    this.modalContent.classList.add('scale-90');
    
    setTimeout(() => {
      document.body.classList.remove('overflow-hidden');
      if (this.modal.parentNode) {
        this.modal.parentNode.removeChild(this.modal);
      }
    }, 300);
  }
}

// Modern Custom Alert Modal System
function showCustomAlert(message, type = 'info', title = '') {
  // Remove existing alert modal if any
  const existingModal = document.getElementById('custom-alert-modal');
  if (existingModal) {
    existingModal.remove();
  }

  // Set default titles and icons based on type
  const config = {
    success: {
      title: title || 'Berhasil!',
      icon: '✓',
      iconBg: '#4CAF50',
      buttonColor: '#4CAF50'
    },
    error: {
      title: title || 'Oops!',
      icon: '✕',
      iconBg: '#FF5722',
      buttonColor: '#FF5722'
    },
    warning: {
      title: title || 'Perhatian',
      icon: '⚠',
      iconBg: '#FF6B35',
      buttonColor: '#FF6B35'
    },
    info: {
      title: title || 'Informasi',
      icon: 'ℹ',
      iconBg: '#3a86ff',
      buttonColor: '#3a86ff'
    }
  };

  const settings = config[type] || config.info;

  // Create modal HTML
  const modalHTML = `
    <div id="custom-alert-modal" style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      animation: fadeIn 0.3s ease;
    ">
      <div style="
        background: white;
        border-radius: 20px;
        padding: 0;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        animation: slideUp 0.3s ease;
        overflow: hidden;
      ">
        <!-- Icon Header -->
        <div style="
          background: ${settings.iconBg};
          padding: 30px;
          text-align: center;
          position: relative;
        ">
          <div style="
            width: 80px;
            height: 80px;
            background: white;
            border-radius: 50%;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            color: ${settings.iconBg};
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          ">
            ${settings.icon}
          </div>
        </div>

        <!-- Content -->
        <div style="padding: 30px; text-align: center;">
          <h3 style="
            margin: 0 0 15px 0;
            font-size: 24px;
            color: #333;
            font-weight: 600;
          ">${settings.title}</h3>
          <p style="
            margin: 0 0 25px 0;
            color: #666;
            font-size: 16px;
            line-height: 1.5;
          ">${message}</p>
          
          <!-- Button -->
          <button onclick="document.getElementById('custom-alert-modal').remove()" style="
            background: ${settings.buttonColor};
            color: white;
            border: none;
            padding: 12px 40px;
            border-radius: 25px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 6px 16px rgba(0, 0, 0, 0.2)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 12px rgba(0, 0, 0, 0.15)'">
            OK
          </button>
        </div>
      </div>
    </div>

    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    </style>
  `;

  // Add to body
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Close on backdrop click
  document.getElementById('custom-alert-modal').addEventListener('click', function(e) {
    if (e.target.id === 'custom-alert-modal') {
      this.remove();
    }
  });
}

// Modern Custom Confirm Modal System
function showCustomConfirm(message, title = 'Konfirmasi', onConfirm, onCancel) {
  // Remove existing confirm modal if any
  const existingModal = document.getElementById('custom-confirm-modal');
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal HTML
  const modalHTML = `
    <div id="custom-confirm-modal" style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      animation: fadeIn 0.3s ease;
    ">
      <div style="
        background: white;
        border-radius: 20px;
        padding: 0;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        animation: slideUp 0.3s ease;
        overflow: hidden;
      ">
        <!-- Icon Header -->
        <div style="
          background: linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%);
          padding: 30px;
          text-align: center;
          position: relative;
        ">
          <div style="
            width: 80px;
            height: 80px;
            background: white;
            border-radius: 50%;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            color: #FF6B35;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          ">
            ?
          </div>
        </div>

        <!-- Content -->
        <div style="padding: 30px; text-align: center;">
          <h3 style="
            margin: 0 0 15px 0;
            font-size: 24px;
            color: #333;
            font-weight: 600;
          ">${title}</h3>
          <p style="
            margin: 0 0 25px 0;
            color: #666;
            font-size: 16px;
            line-height: 1.5;
          ">${message}</p>
          
          <!-- Buttons -->
          <div style="display: flex; gap: 12px; justify-content: center;">
            <button id="confirm-cancel-btn" style="
              background: #f5f5f5;
              color: #666;
              border: none;
              padding: 12px 30px;
              border-radius: 25px;
              font-size: 16px;
              font-weight: 600;
              cursor: pointer;
              transition: all 0.3s ease;
              min-width: 120px;
            " onmouseover="this.style.background='#e0e0e0'" onmouseout="this.style.background='#f5f5f5'">
              Batal
            </button>
            <button id="confirm-ok-btn" style="
              background: #FF6B35;
              color: white;
              border: none;
              padding: 12px 30px;
              border-radius: 25px;
              font-size: 16px;
              font-weight: 600;
              cursor: pointer;
              transition: all 0.3s ease;
              box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
              min-width: 120px;
            " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 6px 16px rgba(255, 107, 53, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 12px rgba(255, 107, 53, 0.3)'">
              OK
            </button>
          </div>
        </div>
      </div>
    </div>

    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    </style>
  `;

  // Add to body
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('custom-confirm-modal');
  const cancelBtn = document.getElementById('confirm-cancel-btn');
  const okBtn = document.getElementById('confirm-ok-btn');

  // Handle cancel
  cancelBtn.addEventListener('click', function() {
    modal.remove();
    if (onCancel) onCancel();
  });

  // Handle confirm - support both sync and async callbacks
  okBtn.addEventListener('click', async function() {
    // Disable buttons to prevent double-click
    okBtn.disabled = true;
    cancelBtn.disabled = true;
    okBtn.textContent = 'Memproses...';
    
    try {
      if (onConfirm) {
        // Call the callback and wait if it's a promise
        const result = onConfirm();
        if (result && typeof result.then === 'function') {
          await result;
        }
      }
      modal.remove();
    } catch (error) {
      console.error('Error in confirm callback:', error);
      modal.remove();
      showCustomAlert('Terjadi kesalahan: ' + error.message, 'error');
    }
  });

  // Close on backdrop click (acts as cancel)
  modal.addEventListener('click', function(e) {
    if (e.target.id === 'custom-confirm-modal') {
      modal.remove();
      if (onCancel) onCancel();
    }
  });
}

// Big Center Toast Notification - Perfect for "Added to Cart" messages
function showAlert(message, type = 'info') {
  // Remove existing center toast if any
  const existingToast = document.getElementById('center-toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Styling based on alert type
  let bgColor = '#FAF5EE';
  let borderColor = '#3a86ff';
  let textColor = '#2E1A11';
  let icon = 'ℹ️';
  let iconBg = '#3a86ff';
  
  if (type === 'success') {
    bgColor = '#E8F5E9';
    borderColor = '#16A34A';
    textColor = '#1B5E20';
    icon = '✅';
    iconBg = '#16A34A';
  } else if (type === 'error' || type === 'danger') {
    bgColor = '#FFEBEE';
    borderColor = '#D32F2F';
    textColor = '#B71C1C';
    icon = '❌';
    iconBg = '#D32F2F';
  } else if (type === 'warning') {
    bgColor = '#FFF9E6';
    borderColor = '#DDAF26';
    textColor = '#8B6914';
    icon = '⚠️';
    iconBg = '#DDAF26';
  }

  // Create big center toast with inline styles for maximum compatibility
  const toastHTML = `
    <div id="center-toast" style="
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.8);
      z-index: 9999;
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      pointer-events: none;
    ">
      <div style="
        background: ${bgColor};
        border: 3px solid ${borderColor};
        border-radius: 24px;
        padding: 32px 40px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        min-width: 320px;
        max-width: 500px;
        text-align: center;
      ">
        <!-- Big Icon -->
        <div style="
          width: 100px;
          height: 100px;
          background: ${iconBg};
          border-radius: 50%;
          margin: 0 auto 20px auto;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 56px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
          animation: bounceIn 0.6s ease;
        ">
          ${icon}
        </div>
        
        <!-- Message -->
        <p style="
          margin: 0;
          color: ${textColor};
          font-size: 20px;
          font-weight: 700;
          line-height: 1.4;
          font-family: 'Plus Jakarta Sans', sans-serif;
        ">${message}</p>
      </div>
    </div>

    <style>
      @keyframes bounceIn {
        0% { transform: scale(0); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
      }
    </style>
  `;

  // Add to body
  document.body.insertAdjacentHTML('beforeend', toastHTML);

  const toast = document.getElementById('center-toast');

  // Animate in
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, -50%) scale(1)';
    toast.style.pointerEvents = 'auto';
  }, 10);

  // Auto remove after 2.5 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translate(-50%, -50%) scale(0.8)';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 2500);
}

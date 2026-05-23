// Footer Component for Restoran Mizuka - Premium Redesign

function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'w-full bg-[#FAF5EE] border-t border-[#4A2C1B]/10 py-10 mt-16';
  
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p class="font-outfit font-extrabold text-[#2E1A11] tracking-wider text-base mb-2">RESTORAN MIZUKA</p>
      <p class="font-sans text-xs text-[#2E1A11]/60 mb-1">Sistem Pemesanan Makanan Online &bull; Premium Culinary Experience</p>
      <p class="font-sans text-[11px] text-[#2E1A11]/45">&copy; ${year} Restoran Mizuka. All rights reserved.</p>
    </div>
  `;
  
  return footer;
}

// Render footer
function renderFooter() {
  const footerContainer = document.getElementById('footer');
  if (!footerContainer) return;
  
  footerContainer.innerHTML = '';
  footerContainer.appendChild(createFooter());
}

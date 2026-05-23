// Navbar Component for Restoran Mizuka - Premium Redesign

function createNavbar(title, menuItems = [], showLogo = true) {
  const navbar = document.createElement('nav');
  // Sticky, glassmorphic premium background with bottom border
  navbar.className = 'sticky top-0 z-50 w-full backdrop-blur-md bg-[#FAF5EE]/90 border-b border-[#4A2C1B]/10 shadow-sm transition-all duration-300';
  
  const content = document.createElement('div');
  content.className = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
  
  const flexContainer = document.createElement('div');
  flexContainer.className = 'flex items-center justify-between h-20';
  
  // Left part: Logo & Brand
  const brandContainer = document.createElement('div');
  brandContainer.className = 'flex items-center gap-4';
  
  if (showLogo) {
    const logoLink = document.createElement('a');
    logoLink.href = '../pages/login.html';
    logoLink.className = 'group flex items-center justify-center p-1 bg-white rounded-full border border-[#4A2C1B]/15 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105';
    logoLink.title = 'Staff Login';
    
    const logo = document.createElement('img');
    logo.src = '../assets/img/logo-toko.png';
    logo.alt = 'Restoran Mizuka';
    logo.className = 'h-11 w-11 rounded-full object-cover';
    
    // Add a fallback in case image doesn't exist
    logo.onerror = () => {
      logo.src = 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=100';
    };
    
    logoLink.appendChild(logo);
    brandContainer.appendChild(logoLink);
  }
  
  const brandTextLink = document.createElement('a');
  brandTextLink.href = '../pages/home.html';
  // Use premium Outfit font in bold and capital for a luxury Japanese feel
  brandTextLink.className = 'font-outfit font-extrabold text-2xl tracking-wider text-[#2E1A11] hover:text-[#DDAF26] transition-colors duration-300';
  brandTextLink.textContent = title.toUpperCase();
  brandContainer.appendChild(brandTextLink);
  
  // Right part: Navigation Menu
  const menuContainer = document.createElement('ul');
  menuContainer.className = 'flex items-center gap-6 sm:gap-8';
  
  menuItems.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = item.href || '#';
    a.textContent = item.text;
    
    // Determine active menu item by looking at the filename
    const currentPath = window.location.pathname;
    const isCart = item.text.toUpperCase() === 'KERANJANG';
    const isMyOrders = item.text.toUpperCase() === 'PESANAN SAYA';
    const isActive = (item.href && currentPath.endsWith(item.href.split('/').pop()));
    
    // Styling navigation links with modern aesthetics
    if (isCart) {
      a.className = `relative flex items-center gap-2 px-4 py-2 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 
        ${isActive 
          ? 'bg-[#16A34A] text-white shadow-md' 
          : 'bg-[#FAF5EE] text-[#2E1A11] border border-[#4A2C1B]/15 hover:bg-[#4A2C1B] hover:text-white hover:border-[#4A2C1B]'}`;
      
      // Inject cart count indicator inside the button
      const countSpan = document.createElement('span');
      countSpan.className = 'cart-count bg-[#DDAF26] text-[#2E1A11] text-[10px] font-extrabold px-1.5 py-0.5 rounded-full min-w-[18px] text-center ml-1 animate-pulse';
      countSpan.style.display = 'none'; // Will be handled by Cart.updateCartCount()
      a.appendChild(countSpan);
      
    } else if (item.text.toUpperCase() === 'LOGOUT') {
      a.className = 'px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 hover:border-red-600 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer';
    } else {
      a.className = `px-3 py-2 font-sans font-extrabold text-xs uppercase tracking-wider transition-all duration-300 relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#DDAF26] after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left 
        ${isActive ? 'text-[#DDAF26] after:scale-x-100' : 'text-[#2E1A11] hover:text-[#DDAF26]'}`;
    }
    
    if (item.onClick) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        item.onClick();
      });
    }
    
    li.appendChild(a);
    menuContainer.appendChild(li);
  });
  
  flexContainer.appendChild(brandContainer);
  flexContainer.appendChild(menuContainer);
  content.appendChild(flexContainer);
  navbar.appendChild(content);
  
  return navbar;
}

// Render navbar untuk halaman yang berbeda
function renderNavbar(type = 'public') {
  const navbarContainer = document.getElementById('navbar');
  if (!navbarContainer) return;
  
  let navbar;
  
  // Clear container
  navbarContainer.innerHTML = '';
  
  switch (type) {
    case 'admin':
      navbar = createNavbar('RESTORAN MIZUKA', [
        { text: 'DASHBOARD', href: '../pages/admin.html' },
        { text: 'LOGOUT', onClick: () => AuthStorage.logout() }
      ], false);
      break;
      
    case 'waiter':
      navbar = createNavbar('RESTORAN MIZUKA', [
        { text: 'DASHBOARD', href: '../pages/waiter.html' },
        { text: 'LOGOUT', onClick: () => AuthStorage.logout() }
      ], false);
      break;
      
    case 'chef':
      navbar = createNavbar('RESTORAN MIZUKA', [
        { text: 'DASHBOARD', href: '../pages/chef.html' },
        { text: 'LOGOUT', onClick: () => AuthStorage.logout() }
      ], false);
      break;
      
    default:
      navbar = createNavbar('RESTORAN MIZUKA', [
        { text: 'HOME', href: '../pages/home.html' },
        { text: 'MENU', href: '../pages/menu.html' },
        { text: 'PESANAN SAYA', href: '../pages/track-order.html' },
        { text: 'KERANJANG', href: '../pages/cart.html' }
      ], true);
  }
  
  navbarContainer.appendChild(navbar);
}

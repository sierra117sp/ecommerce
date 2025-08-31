const products = [
  {
    id: 1,
    name: 'Laptop Gaming RGB Pro',
    description: 'Intel i7, 16GB RAM, RTX 4060, 512GB SSD',
    price: 1299.99,
    category: 'laptops',
    brand: 'dell',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    description: '128GB, Cámara Pro, Chip A17 Pro',
    price: 899.99,
    category: 'smartphones',
    brand: 'apple',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 3,
    name: 'iPad Pro 11"',
    description: '256GB, Chip M2, Compatible con Apple Pencil',
    price: 599.99,
    category: 'tablets',
    brand: 'apple',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 4,
    name: 'Auriculares Inalámbricos Pro',
    description: 'Cancelación de ruido, 30h batería, Bluetooth 5.0',
    price: 199.99,
    category: 'accessories',
    brand: 'sony',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 5,
    name: 'Samsung Galaxy S24',
    description: '256GB, Triple Cámara, 5G, Pantalla AMOLED',
    price: 749.99,
    category: 'smartphones',
    brand: 'samsung',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 6,
    name: 'Laptop Profesional HP',
    description: 'Intel i5, 8GB RAM, 256GB SSD, 14" FHD',
    price: 899.99,
    category: 'laptops',
    brand: 'hp',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 7,
    name: 'Mouse Inalámbrico Pro',
    description: 'Ergonómico, Precisión 4000 DPI, Batería 2 años',
    price: 89.99,
    category: 'accessories',
    brand: 'logitech',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  {
    id: 8,
    name: 'Monitor 4K Ultra HD',
    description: '27", IPS, 144Hz, HDR10, USB-C',
    price: 299.99,
    category: 'accessories',
    brand: 'lg',
    image: 'https://images.unsplash.com/photo-1551645120-d70bfe84c826?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  }
];


const appState = {
  currentTheme: localStorage.getItem('theme') || 'light',
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  filters: {
    categories: [],
    priceRanges: [],
    brands: [],
    searchTerm: ''
  },
  sortBy: 'featured'
};


const domElements = {
  themeToggle: document.getElementById('themeToggle'),
  themeIcon: document.getElementById('themeIcon'),
  searchInput: document.getElementById('searchInput'),
  searchInputMobile: document.getElementById('searchInputMobile'),
  cartToggle: document.getElementById('cartToggle'),
  cartBadge: document.getElementById('cartBadge'),
  cartModal: document.getElementById('cartModal'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartClose: document.getElementById('cartClose'),
  cartItems: document.getElementById('cartItems'),
  cartEmpty: document.getElementById('cartEmpty'),
  cartFooter: document.getElementById('cartFooter'),
  cartTotal: document.getElementById('cartTotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  productsGrid: document.getElementById('productsGrid'),
  sortSelect: document.getElementById('sortSelect'),
  noProductsMessage: document.getElementById('noProductsMessage'),
  categoryFilters: document.getElementById('categoryFilters'),
  priceFilters: document.getElementById('priceFilters'),
  brandFilters: document.getElementById('brandFilters'),
  
  toast: document.getElementById('toast'),
  toastContent: document.getElementById('toastContent')
};


class ThemeManager {
  constructor() {
    this.init();
  }

  init() {
    this.applyTheme(appState.currentTheme);
    this.updateThemeIcon();
    domElements.themeToggle.addEventListener('click', () => this.toggleTheme());
  }

  toggleTheme() {
    appState.currentTheme = appState.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(appState.currentTheme);
    this.updateThemeIcon();
    this.saveTheme();
    this.showToast(`Tema cambiado a ${appState.currentTheme === 'light' ? 'claro' : 'oscuro'}`);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 300);
  }

  updateThemeIcon() {
    const icon = domElements.themeIcon;
    if (appState.currentTheme === 'light') {
      icon.className = 'fas fa-moon';
    } else {
      icon.className = 'fas fa-sun';
    }
    
    icon.style.transform = 'rotate(180deg)';
    setTimeout(() => {
      icon.style.transform = 'rotate(0deg)';
    }, 150);
  }

  saveTheme() {
    localStorage.setItem('theme', appState.currentTheme);
  }

  showToast(message) {
    domElements.toastContent.textContent = message;
    domElements.toast.classList.add('toast--visible');
    
    setTimeout(() => {
      domElements.toast.classList.remove('toast--visible');
    }, 3000);
  }
}


class CartManager {
  constructor() {
    this.init();
  }

  init() {
    this.updateCartUI();
    this.bindEvents();
  }

  bindEvents() {
    domElements.cartToggle.addEventListener('click', () => this.openCart());
    domElements.cartOverlay.addEventListener('click', () => this.closeCart());
    domElements.cartClose.addEventListener('click', () => this.closeCart());
    domElements.checkoutBtn.addEventListener('click', () => this.checkout());
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && domElements.cartModal.classList.contains('cart-modal--visible')) {
        this.closeCart();
      }
    });
  }

  addToCart(product) {
    const existingItem = appState.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      appState.cart.push({ ...product, quantity: 1 });
    }
    
    this.saveCart();
    this.updateCartUI();
    this.showAddToCartAnimation();
    this.showToast(`${product.name} añadido al carrito`);
  }

  removeFromCart(productId) {
    const index = appState.cart.findIndex(item => item.id === productId);
    if (index > -1) {
      const product = appState.cart[index];
      appState.cart.splice(index, 1);
      this.saveCart();
      this.updateCartUI();
      this.showToast(`${product.name} eliminado del carrito`);
    }
  }

  updateQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.saveCart();
        this.updateCartUI();
      }
    }
  }

  updateCartUI() {
    this.updateCartBadge();
    this.updateCartItems();
    this.updateCartTotal();
  }

  updateCartBadge() {
    const itemCount = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    domElements.cartBadge.textContent = itemCount;
    
    if (itemCount > 0) {
      domElements.cartBadge.classList.add('header__cart-badge--visible');
    } else {
      domElements.cartBadge.classList.remove('header__cart-badge--visible');
    }
  }

  updateCartItems() {
    if (appState.cart.length === 0) {
      domElements.cartEmpty.style.display = 'block';
      domElements.cartFooter.style.display = 'none';
      domElements.cartItems.innerHTML = '';
      domElements.cartItems.appendChild(domElements.cartEmpty);
    } else {
      domElements.cartEmpty.style.display = 'none';
      domElements.cartFooter.style.display = 'block';
      
      domElements.cartItems.innerHTML = '';
      appState.cart.forEach(item => {
        const cartItemElement = this.createCartItemElement(item);
        domElements.cartItems.appendChild(cartItemElement);
      });
    }
  }

  createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.setAttribute('data-testid', `cart-item-${item.id}`);
    
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item__image" data-testid="img-cart-item-${item.id}">
      <div class="cart-item__details">
        <h4 class="cart-item__name" data-testid="text-cart-item-name-${item.id}">${item.name}</h4>
        <p class="cart-item__price" data-testid="text-cart-item-price-${item.id}">$${item.price.toFixed(2)}</p>
        <div class="cart-item__controls">
          <button class="cart-item__btn" onclick="cartManager.updateQuantity(${item.id}, -1)" data-testid="button-decrease-${item.id}">
            <i class="fas fa-minus"></i>
          </button>
          <span class="cart-item__quantity" data-testid="text-cart-item-quantity-${item.id}">${item.quantity}</span>
          <button class="cart-item__btn" onclick="cartManager.updateQuantity(${item.id}, 1)" data-testid="button-increase-${item.id}">
            <i class="fas fa-plus"></i>
          </button>
          <button class="cart-item__btn cart-item__btn--remove" onclick="cartManager.removeFromCart(${item.id})" data-testid="button-remove-${item.id}">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    `;
    
    return div;
  }

  updateCartTotal() {
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    domElements.cartTotal.textContent = `$${total.toFixed(2)}`;
  }

  openCart() {
    domElements.cartModal.classList.add('cart-modal--visible');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
      domElements.cartModal.querySelector('.cart-modal__content').style.transform = 'translateX(0)';
    }, 10);
  }

  closeCart() {
    domElements.cartModal.classList.remove('cart-modal--visible');
    document.body.style.overflow = '';
  }

  showAddToCartAnimation() {
    domElements.cartBadge.classList.add('bounce');
    setTimeout(() => {
      domElements.cartBadge.classList.remove('bounce');
    }, 600);
  }

  checkout() {
    if (appState.cart.length === 0) {
      this.showToast('El carrito está vacío');
      return;
    }
    
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Funcionalidad de pago en desarrollo.\nTotal: $${total.toFixed(2)}`);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(appState.cart));
  }

  showToast(message) {
    domElements.toastContent.textContent = message;
    domElements.toast.classList.add('toast--visible');
    
    setTimeout(() => {
      domElements.toast.classList.remove('toast--visible');
    }, 3000);
  }
}


class ProductManager {
  constructor() {
    this.filteredProducts = [...products];
    this.init();
  }

  init() {
    this.renderProducts();
    this.bindFilterEvents();
    this.bindSearchEvents();
    this.bindSortEvents();
  }

  bindFilterEvents() {
    const categoryInputs = domElements.categoryFilters.querySelectorAll('input[type="checkbox"]');
    categoryInputs.forEach(input => {
      input.addEventListener('change', (e) => {
        this.updateCategoryFilter(e.target.value, e.target.checked);
      });
    });

    const priceInputs = domElements.priceFilters.querySelectorAll('input[type="checkbox"]');
    priceInputs.forEach(input => {
      input.addEventListener('change', (e) => {
        this.updatePriceFilter(e.target.value, e.target.checked);
      });
    });

    const brandInputs = domElements.brandFilters.querySelectorAll('input[type="checkbox"]');
    brandInputs.forEach(input => {
      input.addEventListener('change', (e) => {
        this.updateBrandFilter(e.target.value, e.target.checked);
      });
    });
  }

  bindSearchEvents() {
    domElements.searchInput.addEventListener('input', (e) => {
      this.updateSearchFilter(e.target.value);
      domElements.searchInputMobile.value = e.target.value;
    });

    domElements.searchInputMobile.addEventListener('input', (e) => {
      this.updateSearchFilter(e.target.value);
      domElements.searchInput.value = e.target.value;
    });
  }

  bindSortEvents() {
    domElements.sortSelect.addEventListener('change', (e) => {
      appState.sortBy = e.target.value;
      this.applyFiltersAndSort();
    });
  }

  updateCategoryFilter(category, checked) {
    if (checked) {
      appState.filters.categories.push(category);
    } else {
      appState.filters.categories = appState.filters.categories.filter(c => c !== category);
    }
    this.applyFiltersAndSort();
  }

  updatePriceFilter(range, checked) {
    if (checked) {
      appState.filters.priceRanges.push(range);
    } else {
      appState.filters.priceRanges = appState.filters.priceRanges.filter(r => r !== range);
    }
    this.applyFiltersAndSort();
  }

  updateBrandFilter(brand, checked) {
    if (checked) {
      appState.filters.brands.push(brand);
    } else {
      appState.filters.brands = appState.filters.brands.filter(b => b !== brand);
    }
    this.applyFiltersAndSort();
  }

  updateSearchFilter(searchTerm) {
    appState.filters.searchTerm = searchTerm;
    this.applyFiltersAndSort();
  }

  applyFiltersAndSort() {
    let filtered = [...products];

    if (appState.filters.searchTerm) {
      const searchLower = appState.filters.searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
      );
    }

    if (appState.filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        appState.filters.categories.includes(product.category)
      );
    }

    if (appState.filters.priceRanges.length > 0) {
      filtered = filtered.filter(product => {
        return appState.filters.priceRanges.some(range => {
          switch (range) {
            case '0-500':
              return product.price <= 500;
            case '500-1000':
              return product.price > 500 && product.price <= 1000;
            case '1000-2000':
              return product.price > 1000 && product.price <= 2000;
            case '2000+':
              return product.price > 2000;
            default:
              return false;
          }
        });
      });
    }

    if (appState.filters.brands.length > 0) {
      filtered = filtered.filter(product =>
        appState.filters.brands.includes(product.brand)
      );
    }

    this.sortProducts(filtered);
    
    this.filteredProducts = filtered;
    this.renderProducts();
    this.showFilterAnimation();
  }

  sortProducts(products) {
    products.sort((a, b) => {
      switch (appState.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }

  renderProducts() {
    domElements.productsGrid.innerHTML = '';
    
    if (this.filteredProducts.length === 0) {
      domElements.noProductsMessage.style.display = 'block';
    } else {
      domElements.noProductsMessage.style.display = 'none';
      
      this.filteredProducts.forEach((product, index) => {
        const productElement = this.createProductElement(product);
        
        setTimeout(() => {
          productElement.classList.add('fade-in');
        }, index * 50);
        
        domElements.productsGrid.appendChild(productElement);
      });
    }
  }

  createProductElement(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.setAttribute('data-testid', `card-product-${product.id}`);
    
    div.innerHTML = `
      <div class="product-card__image">
        <img src="${product.image}" alt="${product.name}" data-testid="img-product-${product.id}">
      </div>
      <div class="product-card__content">
        <h3 class="product-card__name" data-testid="text-product-name-${product.id}">${product.name}</h3>
        <p class="product-card__description" data-testid="text-product-description-${product.id}">${product.description}</p>
        <div class="product-card__footer">
          <span class="product-card__price" data-testid="text-product-price-${product.id}">$${product.price.toFixed(2)}</span>
          <button class="product-card__add-btn" onclick="cartManager.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})" data-testid="button-add-to-cart-${product.id}">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `;
    
    return div;
  }

  showFilterAnimation() {
    domElements.productsGrid.style.opacity = '0.7';
    setTimeout(() => {
      domElements.productsGrid.style.opacity = '1';
    }, 150);
  }
}


class AnimationManager {
  constructor() {
    this.init();
  }

  init() {
    this.addScrollAnimations();
    this.addHoverEffects();
    this.addLoadingAnimations();
  }

  addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const animatedElements = document.querySelectorAll('.product-card, .filter-group, .hero');
    animatedElements.forEach(el => observer.observe(el));
  }

  addHoverEffects() {
    document.addEventListener('mousemove', (e) => {
      const cards = document.querySelectorAll('.product-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const deltaX = (x - centerX) / centerX;
          const deltaY = (y - centerY) / centerY;
          
          card.style.transform = `perspective(1000px) rotateY(${deltaX * 2}deg) rotateX(${-deltaY * 2}deg) translateZ(5px)`;
        } else {
          card.style.transform = '';
        }
      });
    });
  }

  addLoadingAnimations() {
    window.addEventListener('load', () => {
      document.body.classList.add('loaded');
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.style.opacity = '0';
        hero.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
          hero.style.transition = 'all 0.8s ease-out';
          hero.style.opacity = '1';
          hero.style.transform = 'translateY(0)';
        }, 200);
      }
    });
  }
}


class UtilityManager {
  constructor() {
    this.init();
  }

  init() {
    this.addKeyboardNavigation();
    this.addAccessibilityFeatures();
    this.addPerformanceOptimizations();
  }

  addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        if (domElements.cartModal.classList.contains('cart-modal--visible')) {
          cartManager.closeCart();
        } else {
          cartManager.openCart();
        }
      }
      
      if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        themeManager.toggleTheme();
      }
      
      if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        domElements.searchInput.focus();
      }
    });
  }

  addAccessibilityFeatures() {
    this.createLiveRegion();
    this.addFocusManagement();
  }

  createLiveRegion() {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
  }

  announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
    }
  }

  addFocusManagement() {
    const originalCartToggle = cartManager.openCart;
    cartManager.openCart = function() {
      originalCartToggle.call(this);
      setTimeout(() => {
        domElements.cartClose.focus();
      }, 100);
    };
  }

  addPerformanceOptimizations() {
    this.addImageLazyLoading();
    this.addSearchDebounce();
  }

  addImageLazyLoading() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });

      const observeImages = () => {
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
      };

      observeImages();
      
      const gridObserver = new MutationObserver(observeImages);
      gridObserver.observe(domElements.productsGrid, { childList: true });
    }
  }

  addSearchDebounce() {
    let searchTimeout;
    const originalUpdateSearch = productManager.updateSearchFilter;
    
    productManager.updateSearchFilter = function(searchTerm) {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        originalUpdateSearch.call(this, searchTerm);
      }, 300);
    };
  }

  static formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  }

  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}


class App {
  constructor() {
    this.init();
  }

  init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeApp());
    } else {
      this.initializeApp();
    }
  }

  initializeApp() {
    console.log('🚀 Inicializando TechStore...');
    
    try {
      window.themeManager = new ThemeManager();
      window.cartManager = new CartManager();
      window.productManager = new ProductManager();
      window.animationManager = new AnimationManager();
      window.utilityManager = new UtilityManager();
      
      console.log('✅ TechStore inicializado correctamente');
      
      setTimeout(() => {
        themeManager.showToast('¡Bienvenido a TechStore!');
      }, 1000);
      
    } catch (error) {
      console.error('❌ Error al inicializar TechStore:', error);
    }
  }
}


const additionalStyles = `
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  
  .lazy {
    opacity: 0;
    transition: opacity 0.3s;
  }
  
  .lazy.loaded {
    opacity: 1;
  }
  
  .product-card {
    transition: all 0.3s ease;
  }
  
  .product-card:hover {
    transform: translateY(-4px) !important;
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);


new App();
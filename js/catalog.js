document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("product-grid");
  const noResultsMsg = document.getElementById("no-results");
  const searchInput = document.getElementById("search-input");
  const priceFilter = document.getElementById("price-filter");
  const categoryBtns = document.querySelectorAll(".filter-btn");

  // 1. Read URL parameter right away and set the current category
  const urlParams = new URLSearchParams(window.location.search);
  let currentCategory = urlParams.get('category') || 'all';

  // 2. Sync the UI buttons to match the category from the URL
  categoryBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-category') === currentCategory) {
      btn.classList.add('active');
    }
  });

  // 3. Run filters immediately on load using the URL category
  applyFilters();

  // --- EVENT LISTENERS ---

  // Search Input
  searchInput.addEventListener("input", applyFilters);

  // Price Dropdown
  priceFilter.addEventListener("change", applyFilters);

  // Category Buttons
  categoryBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      categoryBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      
      currentCategory = e.target.getAttribute("data-category");
      applyFilters();
    });
  });

  // --- CORE FUNCTIONS ---

  function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const priceValue = priceFilter.value;

    const filteredProducts = PRODUCTS.filter(product => {
      // Category Match
      const matchesCategory = currentCategory === "all" || product.category === currentCategory;

      // Search Match
      const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                            product.description.toLowerCase().includes(searchTerm);

      // Price Match
      let matchesPrice = true;
      if (priceValue === "under100") {
        matchesPrice = product.price < 100;
      } else if (priceValue === "100to200") {
        matchesPrice = product.price >= 100 && product.price <= 200;
      } else if (priceValue === "over200") {
        matchesPrice = product.price > 200;
      }

      return matchesCategory && matchesSearch && matchesPrice;
    });

    renderProducts(filteredProducts);
  }

  function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    if (productsToRender.length === 0) {
      document.getElementById('no-results').style.display = 'block';
      return;
    } else {
      document.getElementById('no-results').style.display = 'none';
    }

    let cardsHTML = '';

    productsToRender.forEach(product => {
      cardsHTML += `
        <div class="col-md-4 col-sm-6">
          <div class="card product-card h-100 bg-dark border-0 shadow-sm">
            
            <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 400px; object-fit: cover; object-position: center;">
            
            <div class="card-body d-flex flex-column">
              <h5 class="card-title text-white">${product.name}</h5>
              
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="price fw-bold accent fs-5">$${product.price.toFixed(2)}</span>
                ${product.oldPrice ? `<span class="text-secondary text-decoration-line-through small">$${product.oldPrice.toFixed(2)}</span>` : ''}
              </div>
              
              <a href="productdetail.html?id=${product.id}" class="btn btn-wc-accent w-100 mt-auto fw-bold text-dark">View Details</a>
            </div>
          </div>
        </div>
      `;
});

    grid.innerHTML = cardsHTML;
  }
});

// Placeholder fallback for cart matching logic
if (typeof addToCart === 'undefined') {
  window.addToCart = function(productId) {
    const toastEl = document.getElementById('add-toast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
    console.log(`Product ${productId} added to cart!`);
  };
}
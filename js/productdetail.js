// js/productdetail.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Get the product ID from the URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));

  // 2. Find the product in the data
  const product = PRODUCTS.find(p => p.id === productId);
  const container = document.getElementById('product-container');

  if (!product) {
    container.innerHTML = `<div class="col-12 text-center py-5"><h2>Product not found.</h2><a href="products.html" class="btn btn-dark mt-3">Back to Catalog</a></div>`;
    return;
  }

  // 3. Format specifications into a table/list
  let specsHTML = '';
  if (product.specs) {
    specsHTML = '<ul class="list-group list-group-flush mb-4 accent">';
    for (const [key, value] of Object.entries(product.specs)) {
      specsHTML += `<li class="list-group-item bg-transparent text-white px-0 px-0 d-flex justify-content-between"><span class="accent">${key}</span> <strong>${value}</strong></li>`;
    }
    specsHTML += '</ul>';
  }

  // 4. Inject the HTML
  container.innerHTML = `
    <div class="col-md-6">
      <div class="bg-light p-4 rounded text-center mb-3">
        <img src="${product.image}" alt="${product.name}" class="img-fluid rounded shadow-sm" style="max-height: 500px; object-fit: contain;">
      </div>
      <div class="row g-2">
        ${product.gallery ? product.gallery.map(img => `
          <div class="col-4">
            <div class="ratio ratio-1x1">
              <img src="${img}" class="img-fluid rounded border" alt="Gallery image" style="object-fit: cover; object-position: center;">
            </div>
          </div>
        `).join('') : ''}
      </div>
    </div>

    <div class="col-md-6 d-flex flex-column justify-content-center">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb mb-2">
          <li class="breadcrumb-item"><a href="products.html" class="text-muted text-decoration-none">Products</a></li>
          <li class="breadcrumb-item"><a href="products.html?category=${product.category}" class="text-muted text-decoration-none text-capitalize">${product.category}</a></li>
        </ol>
      </nav>
      
      <h1 class="display-6 fw-bold mb-3">${product.name}</h1>
      
      <div class="d-flex align-items-center mb-4">
        <span class="fs-2 fw-bold me-3">$${product.price.toFixed(2)}</span>
        ${product.oldPrice ? `<span class="fs-5 text-muted text-decoration-line-through">$${product.oldPrice.toFixed(2)}</span>` : ''}
      </div>

      <p class="lead mb-4">${product.description}</p>

      <h5 class="fw-bold mb-3">Specifications</h5>
      ${specsHTML}

      <div class="d-grid mt-auto pt-3">
        <button class="btn btn-wc-accent btn-lg py-3" onclick="handleAddToCart(${product.id})">
          Add to Cart — $${product.price.toFixed(2)}
        </button>
      </div>
    </div>
  `;
});

// 5. Handle the Add to Cart click cleanly
function handleAddToCart(id) {
  if (typeof addToCart === 'function') {
    addToCart(id); // Fixed typo here (removed trailing 'a')
    
    // Select and trigger the Bootstrap toast markup
    const toastEl = document.getElementById('add-toast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  } else {
    console.error("addToCart function not found in cart.js");
  }
}
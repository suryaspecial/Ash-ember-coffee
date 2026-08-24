 // ---------- Navbar scroll state ----------
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
 
  // ---------- Product data ----------
 
  const products = [
    {
      name: "Sunrise Ethiopia", origin: "Yirgacheffe, Ethiopia", tag: "Light Roast", level: "light", roastStep: 1,
      notes: "Floral, bergamot, lemon", price: 18,
      img: "images/Sunrise Ethiopia.png"
    },
    {
      name: "Kenya AA", origin: "Nyeri, Kenya", tag: "Light-Medium", level: "light", roastStep: 2,
      notes: "Blackberry, wine-like acidity", price: 21,
      img:  "images/Kenya AA.png"
    },
    {
      name: "Andes Gold", origin: "Huila, Colombia", tag: "Medium Roast", level: "medium", roastStep: 3,
      notes: "Caramel, red apple, walnut", price: 16,
      img: "images/Andes Gold.png"
    },
    {
      name: "Highland Decaf", origin: "Popayán, Colombia · Decaf", tag: "Medium Roast", level: "medium", roastStep: 3,
      notes: "Toasted nut, brown sugar", price: 15,
      img: "images/Highland Decaf.png"
    },
    {
      name: "Cold Brew Reserve", origin: "Minas Gerais, Brazil", tag: "Medium-Dark", level: "medium", roastStep: 4,
      notes: "Dark chocolate, low acid", price: 20,
      img: "images/Cold Brew Reserve.png"
    },
    {
      name: "Midnight Sumatra", origin: "Aceh, Sumatra", tag: "Dark Roast", level: "dark", roastStep: 5,
      notes: "Earthy, cedar, dark cocoa", price: 17,
      img: "images/Midnight Sumatra.png"
    },
    {
      name: "Espresso Forte", origin: "Italian-style blend", tag: "Dark Roast", level: "dark", roastStep: 5,
      notes: "Toffee crema, roasted almond", price: 19,
      img: "images/Espresso Forte.png"
    },
    {
      name: "French Quarter", origin: "New Orleans-style blend", tag: "French Roast", level: "dark", roastStep: 6,
      notes: "Smoky, robust, bittersweet", price: 17,
      img: "images/French Quarter.png"
    }
  ];
 
  function roastDial(step){
    let segs = '';
    for(let i=1;i<=6;i++){
      segs += `<div class="rd-seg ${i<=step ? 'filled':''}"></div>`;
    }
    return segs;
  }
 
  const grid = document.getElementById('productGrid');
  function renderProducts(filter){
    grid.innerHTML = '';
    products.filter(p => filter === 'all' || p.level === filter).forEach((p, i) => {
      const col = document.createElement('div');
      col.className = 'col-sm-6 col-lg-3';
      col.innerHTML = `
        <div class="product-card">
          <div class="product-img">
            <img src="${p.img}" alt="${p.name} coffee beans" loading="lazy">
            <span class="product-tag">${p.tag}</span>
          </div>
          <div class="product-body">
            <h5>${p.name}</h5>
            <div class="product-origin">${p.origin}</div>
            <div class="roast-dial">
              <div class="rd-label"><span>Light</span><span>Dark</span></div>
              <div class="rd-track">${roastDial(p.roastStep)}</div>
            </div>
            <div class="product-origin" style="margin-bottom:0;">${p.notes}</div>
            <div class="product-foot">
              <span class="product-price">$${p.price.toFixed(2)}</span>
              <button class="add-cart-btn" data-name="${p.name}" data-price="${p.price}">
                <i class="bi bi-plus-lg"></i> Add
              </button>
            </div>
          </div>
        </div>
      `;
      grid.appendChild(col);
    });
    attachCartHandlers();
  }
  renderProducts('all');
 
  document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
 
  // ---------- Cart ----------
  let cartCount = 0;
  const cartCountEl = document.getElementById('cartCount');
  const toast = document.getElementById('cartToast');
  const toastText = document.getElementById('cartToastText');
  let toastTimer;
 
  function attachCartHandlers(){
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cartCount++;
        cartCountEl.textContent = cartCount;
        toastText.textContent = `Added "${btn.dataset.name}" — $${parseFloat(btn.dataset.price).toFixed(2)}`;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
 
        const original = btn.innerHTML;
        btn.classList.add('added');
        btn.innerHTML = '<i class="bi bi-check-lg"></i> Added';
        setTimeout(() => {
          btn.classList.remove('added');
          btn.innerHTML = original;
        }, 1200);
      });
    });
  }
 
  // ---------- Review carousel custom dots ----------
  const carouselEl = document.getElementById('reviewCarousel');
  const dotsWrap = document.getElementById('carouselDots');
  const slides = carouselEl.querySelectorAll('.carousel-item');
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    if (i === 0) b.classList.add('active');
    b.addEventListener('click', () => bootstrap.Carousel.getOrCreateInstance(carouselEl).to(i));
    dotsWrap.appendChild(b);
  });
  carouselEl.addEventListener('slide.bs.carousel', (e) => {
    dotsWrap.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === e.to));
  });
 
  // ---------- Contact form validation ----------
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    successMsg.style.display = 'block';
    form.reset();
    form.classList.remove('was-validated');
    setTimeout(() => successMsg.style.display = 'none', 5000);
  });
 
  // ---------- Newsletter ----------
  const nlForm = document.getElementById('newsletterForm');
  const nlMsg = document.getElementById('newsletterMsg');
  nlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    nlMsg.style.display = 'block';
    nlForm.reset();
    setTimeout(() => nlMsg.style.display = 'none', 4000);
  });
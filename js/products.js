(() => {
  const products = [
    {id:'soap',name:'صابون العناية',category:'الصابون',image:'assets/images/products/soap.jpg',description:'منتجات صابون مصممة للاستخدام اليومي بعناية وجودة ثابتة.',features:['خيارات متعددة للاستخدام اليومي','تركيبات قابلة للتطوير حسب الاحتياج','تعبئة وتجهيز احترافي']},
    {id:'laundry',name:'منظفات الملابس',category:'منظفات الملابس',image:'assets/images/products/laundry.svg',description:'حلول تنظيف للغسيل تجمع بين الفعالية والاعتمادية.',features:['تنظيف فعال','خيارات روائح متعددة','أحجام وتعبئات متنوعة']},
    {id:'surface',name:'منظفات الأسطح',category:'منظفات الأسطح',image:'assets/images/products/surface.svg',description:'حلول عملية لتنظيف الأسطح المنزلية والمهنية.',features:['مناسب لأسطح متعددة','تركيبات عملية','خيارات تعبئة مختلفة']},
    {id:'kitchen',name:'منظفات المطابخ',category:'منظفات المطابخ',image:'assets/images/products/kitchen.svg',description:'منتجات مخصصة لمهام التنظيف اليومية في المطبخ.',features:['إزالة فعالة للأوساخ','استخدام عملي','تصميمات تعبئة متعددة']},
    {id:'freshener',name:'المعطرات',category:'المعطرات',image:'assets/images/products/freshener.svg',description:'روائح ومنتجات تعطير مصممة لتجربة منعشة ومتوازنة.',features:['روائح متنوعة','حلول منزلية متعددة','إمكانية تطوير روائح خاصة']},
    {id:'polish',name:'منتجات التلميع',category:'التلميع',image:'assets/images/products/polish.svg',description:'حلول تلميع للعناية بالمظهر النهائي للأسطح والمنتجات.',features:['لمسة نهائية نظيفة','تطبيق عملي','أحجام تعبئة متنوعة']}
  ];

  const grid = document.querySelector('#productGrid');
  const modal = document.querySelector('#productModal');
  if(!grid || !modal) return;

  const render = filter => {
    grid.innerHTML = products
      .filter(p => filter === 'all' || p.category === filter)
      .map(p => `
        <article class="product-card reveal is-visible">
          <div class="product-media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='assets/images/product-placeholder.svg'">
          </div>
          <div class="product-info">
            <div class="product-category">${p.category}</div>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-description">${p.description}</p>
            <button class="product-link" type="button" data-product="${p.id}" aria-label="اكتشف ${p.name}">
              اكتشف المنتج <span>←</span>
            </button>
          </div>
        </article>
      `).join('');
  };

  const openProduct = id => {
    const p = products.find(x => x.id === id);
    if(!p) return;
    modal.querySelector('[data-modal-image]').src = p.image;
    modal.querySelector('[data-modal-image]').alt = p.name;
    modal.querySelector('[data-modal-category]').textContent = p.category;
    modal.querySelector('[data-modal-title]').textContent = p.name;
    modal.querySelector('[data-modal-description]').textContent = p.description;
    modal.querySelector('[data-modal-features]').innerHTML = p.features.map(f => `<div class="modal-feature">${f}</div>`).join('');
    modal.classList.add('open');
    document.body.classList.add('menu-open');
  };

  grid.addEventListener('click', e => {
    const btn = e.target.closest('[data-product]');
    if(btn) openProduct(btn.dataset.product);
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  modal.querySelector('.modal-close')?.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
  modal.addEventListener('click', e => {
    if(e.target === modal){
      modal.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });

  render('all');
})();

const MENU_ITEMS = [
  {
    id: 1,
    category: 'kofte',
    name: 'Meşhur Tekirdağ Köftesi',
    badge: 'İmza Lezzet',
    image: 'kofte-tabak.jpg',
    desc: 'Özel dinlendirilmiş dana kıymadan meşe közünde pişirilmiş klasik Tekirdağ köftesi; piyaz, köz biber ve domates ile.'
  },
  {
    id: 2,
    category: 'kofte',
    name: 'Patlıcan Beğendili Köfte',
    badge: 'Şefin Önerisi',
    image: 'kofte-tabak.jpg',
    desc: 'Közlenmiş patlıcan beğendi yatağı üzerinde sıcak ızgara Tekirdağ köfteleri ve tereyağlı sos.'
  },
  {
    id: 3,
    category: 'kofte',
    name: 'Kasap & Karışık Köfte Sepeti',
    badge: 'Bol Porsiyon',
    image: 'hero-mangal.jpg',
    desc: 'Kasap köfte, kaşarlı köfte ve Tekirdağ köftesinden oluşan doyurucu ızgara sunumu.'
  },
  {
    id: 4,
    category: 'corba',
    name: 'Mercimek & Ezogelin Çorbası',
    badge: 'Sıcak Başlangıç',
    image: 'corba-kelle.jpg',
    desc: 'Kemik suyuyla hazırlanan günlük taze çorba; kızgın tereyağlı sos, limon ve kızarmış ekmek eşliğinde.'
  },
  {
    id: 5,
    category: 'corba',
    name: 'Kelle Paça & İşkembe Çorbası',
    badge: '23:30’a Kadar',
    image: 'corba-kelle.jpg',
    desc: 'Sarımsak, sirke ve özel baharatlarla servis edilen şifa dolu geleneksel çorba çeşitleri.'
  },
  {
    id: 6,
    category: 'corba',
    name: 'Saray & Tavuk Suyu Çorbası',
    badge: 'Ev Yapımı',
    image: 'corba-kelle.jpg',
    desc: 'Aromatik sebzeler ve tiftiklenmiş tavuk etiyle hazırlanan doyurucu sıcak çorba seçenekleri.'
  },
  {
    id: 7,
    category: 'mangal',
    name: 'Yalçın Özel Karışık Izgara',
    badge: 'Paylaşımlık',
    image: 'hero-mangal.jpg',
    desc: 'Tekirdağ köfte, dana bonfile, kuzu bonfile, tavuk pirzola ve sucuk ızgara bir arada.'
  },
  {
    id: 8,
    category: 'mangal',
    name: 'Dana & Kuzu Bonfile Izgara',
    badge: 'Meşe Közü',
    image: 'hero-mangal.jpg',
    desc: 'Özel marine edilmiş lokum gibi bonfile dilimleri, közlenmiş sebzeler ve tırnak pide eşliğinde.'
  },
  {
    id: 9,
    category: 'mangal',
    name: 'Tavuk Pirzola & Mantar Soslu Tavuk',
    badge: 'Taze Izgara',
    image: 'kofte-tabak.jpg',
    desc: 'Mangal ateşinde nar gibi kızarmış tavuk pirzola veya kremalı mantar soslu tavuk bonfile.'
  },
  {
    id: 10,
    category: 'burger',
    name: 'Yalçın Özel Mangal Burger',
    badge: 'Çok Sevilen',
    image: 'gurme-burger.jpg',
    desc: 'Köz ateşinde pişmiş kalın dana köftesi, erimiş cheddar peyniri, karamelize soğan ve çıtır patates kızartması.'
  },
  {
    id: 11,
    category: 'burger',
    name: 'Lokum Burger (Dana Bonfileli)',
    badge: 'Gurme Seri',
    image: 'gurme-burger.jpg',
    desc: 'Yumuşacık brioche ekmeği arasında ızgara dana bonfile dilimleri, özel burger sosu ve patates kızartması.'
  },
  {
    id: 12,
    category: 'burger',
    name: 'Füme Etli Cheeseburger',
    badge: 'Özel Soslu',
    image: 'gurme-burger.jpg',
    desc: 'Dana füme et, çift cheddar peyniri, turşu ve ızgara köfte uyumuyla doyurucu burger deneyimi.'
  },
  {
    id: 13,
    category: 'yan',
    name: 'Piyaz, Gavurdağı & Çoban Salata',
    badge: 'Günlük Taze',
    image: 'kofte-tabak.jpg',
    desc: 'Köfte ve mangal keyfinin vazgeçilmezi sumaklı piyaz, cevizli gavurdağı ve mevsim salataları.'
  },
  {
    id: 14,
    category: 'yan',
    name: 'İçli Köfte & Çıtır Patates',
    badge: 'Ara Sıcak',
    image: 'gurme-burger.jpg',
    desc: 'El yapımı kızarmış içli köfte, turşu çeşitleri ve baharatlı patates kızartması.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const topbar = document.getElementById('topbar');
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  const menuGrid = document.getElementById('menuGrid');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const reservationForm = document.getElementById('reservationForm');
  const dateInput = document.getElementById('resDate');
  const toast = document.getElementById('toast');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  let activeCategory = 'all';
  let searchQuery = '';

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 36);
  });

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  function openLightbox(src, caption) {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption);
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
      }
    });
  }

  function renderMenu() {
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: #fff; border-radius: 12px; border: 1px dashed rgba(24,19,16,0.2);">
          <p style="color: #65574c;">Aradığınız kritere uygun lezzet bulunamadı.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map(
        (item, idx) => `
      <article class="dish-card" style="animation: heroFadeUp 0.4s cubic-bezier(0.22,1,0.36,1) ${Math.min(idx * 0.04, 0.35)}s both;">
        <div class="dish-img" data-lightbox="${item.image}" data-caption="${item.name}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="dish-content">
          <div class="dish-head">
            <h4>${item.name}</h4>
            <span class="dish-price">Fiyat: Yakında</span>
          </div>
          <p>${item.desc}</p>
        </div>
      </article>
    `
      )
      .join('');

    menuGrid.querySelectorAll('[data-lightbox]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        openLightbox(thumb.dataset.lightbox, thumb.dataset.caption);
      });
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderMenu();
    });
  });

  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
  }

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resName').value.trim();
      const guests = document.getElementById('resGuests').value;
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;

      showToast(
        `Teşekkürler ${name}! ${date} saat ${time} için ${guests} kişilik talebiniz alındı. Onay için (0282) 652 12 65'i arayabilirsiniz.`
      );
      reservationForm.reset();
      if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }
    });
  }

  renderMenu();
});

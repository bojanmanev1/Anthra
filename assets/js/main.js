document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
      });
    });
  }

  // Mobile Direct Call Picker Modal
  const mobileCallBtn = document.getElementById('mobileCallBtn');
  const callPickerModal = document.getElementById('callPickerModal');
  const callPickerBackdrop = document.getElementById('callPickerBackdrop');
  const closeCallPickerBtn = document.getElementById('closeCallPickerBtn');
  const cancelCallPickerBtn = document.getElementById('cancelCallPickerBtn');

  function openCallPicker() {
    if (callPickerModal) {
      callPickerModal.classList.remove('hidden');
      callPickerModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCallPicker() {
    if (callPickerModal) {
      callPickerModal.classList.add('hidden');
      callPickerModal.classList.remove('flex');
      document.body.style.overflow = '';
    }
  }

  if (mobileCallBtn) {
    mobileCallBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCallPicker();
    });
  }

  if (callPickerBackdrop) callPickerBackdrop.addEventListener('click', closeCallPicker);
  if (closeCallPickerBtn) closeCallPickerBtn.addEventListener('click', closeCallPicker);
  if (cancelCallPickerBtn) cancelCallPickerBtn.addEventListener('click', closeCallPicker);

  // Close modal when pressing Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && callPickerModal && !callPickerModal.classList.contains('hidden')) {
      closeCallPicker();
    }
  });

  // 2. Interactive Multi-Room Before / After Renovation Slider
  const baWrapper = document.getElementById('baWrapper');
  const baRange = document.getElementById('baRange');
  const baBeforeImg = document.getElementById('baBeforeImg');
  const baBeforeImgTag = document.getElementById('baBeforeImgTag');
  const baAfterImgTag = document.getElementById('baAfterImgTag');
  const baHandle = document.getElementById('baHandle');
  const baPercent = document.getElementById('baPercent');
  const baAfterBadge = document.getElementById('baAfterBadge');
  const baAfterDetail = document.getElementById('baAfterDetail');
  const baBeforeBadge = document.getElementById('baBeforeBadge');
  const baBeforeDetail = document.getElementById('baBeforeDetail');
  const baCurrentTitle = document.getElementById('baCurrentTitle');
  const baSlideCounter = document.getElementById('baSlideCounter');
  const baLegendBefore = document.getElementById('baLegendBefore');
  const baLegendAfter = document.getElementById('baLegendAfter');
  const baPrevBtn = document.getElementById('baPrevBtn');
  const baNextBtn = document.getElementById('baNextBtn');
  const baOuterPrevBtn = document.getElementById('baOuterPrevBtn');
  const baOuterNextBtn = document.getElementById('baOuterNextBtn');
  const baTabBtns = document.querySelectorAll('.ba-tab-btn');

  function getBeforeAfterSlides() {
    if (window.AnthraI18n && window.AnthraI18n.getData) {
      return window.AnthraI18n.getData().beforeAfterSlides;
    }
    return [];
  }

  let currentSlideIndex = 0;

  function syncBeforeImageSize() {
    if (baWrapper && baBeforeImgTag) {
      baBeforeImgTag.style.width = baWrapper.offsetWidth + 'px';
    }
  }

  function updateSliderPosition(val) {
    if (baBeforeImg) baBeforeImg.style.width = `${val}%`;
    if (baHandle) baHandle.style.left = `${val}%`;
    if (baPercent) baPercent.textContent = `${val}%`;

    // Smoothly fade out badges when the slider covers them
    if (baAfterBadge) {
      baAfterBadge.style.opacity = val > 75 ? '0' : '1';
    }
    if (baAfterDetail) {
      baAfterDetail.style.opacity = val > 70 ? '0' : '1';
    }
    if (baBeforeBadge) {
      baBeforeBadge.style.opacity = val < 25 ? '0' : '1';
    }
    if (baBeforeDetail) {
      baBeforeDetail.style.opacity = val < 30 ? '0' : '1';
    }
  }

  function applySlideText(slide, index, total) {
    if (!slide) return;
    if (baAfterDetail) {
      baAfterDetail.textContent = slide.afterDetail || '';
      baAfterDetail.style.display = slide.afterDetail ? '' : 'none';
    }
    if (baBeforeDetail) {
      baBeforeDetail.textContent = slide.beforeDetail || '';
      baBeforeDetail.style.display = slide.beforeDetail ? '' : 'none';
    }
    if (baCurrentTitle) baCurrentTitle.textContent = slide.title;
    if (baLegendBefore) baLegendBefore.textContent = slide.beforeLegend;
    if (baLegendAfter) baLegendAfter.textContent = slide.afterLegend;
    if (baSlideCounter) baSlideCounter.textContent = `0${index + 1} / 0${total}`;
  }

  function renderSlide(index) {
    const slides = getBeforeAfterSlides();
    if (!slides.length) return;
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentSlideIndex = index;
    const slide = slides[index];

    // Subtle fade effect for smooth room transition
    if (baWrapper) {
      baWrapper.style.transition = 'opacity 0.15s ease';
      baWrapper.style.opacity = '0.75';
    }

    setTimeout(() => {
      if (baAfterImgTag) baAfterImgTag.src = slide.afterImg;
      if (baBeforeImgTag) baBeforeImgTag.src = slide.beforeImg;
      applySlideText(slide, index, slides.length);

      // Reset slider to 50%
      if (baRange) baRange.value = 50;
      updateSliderPosition(50);
      syncBeforeImageSize();

      if (baWrapper) {
        baWrapper.style.opacity = '1';
      }
    }, 150);

    // Update Tab Styles
    baTabBtns.forEach(btn => {
      const btnSlide = parseInt(btn.getAttribute('data-slide'), 10);
      if (btnSlide === index) {
        btn.className = 'ba-tab-btn px-4 py-2 rounded-xl text-xs font-bold transition-all bg-[#E5252A] text-white shadow-lg glow-red-sm';
      } else {
        btn.className = 'ba-tab-btn px-4 py-2 rounded-xl text-xs font-semibold transition-all bg-[#16181E] text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/5';
      }
    });
  }

  // Preload all slide images for instant, flicker-free switching
  getBeforeAfterSlides().forEach(s => {
    const img1 = new Image();
    img1.src = s.beforeImg;
    const img2 = new Image();
    img2.src = s.afterImg;
  });

  // Ensure initial slide text matches active language on load
  (function syncInitialSlide() {
    const slides = getBeforeAfterSlides();
    if (slides[currentSlideIndex]) {
      applySlideText(slides[currentSlideIndex], currentSlideIndex, slides.length);
    }
  })();

  if (baRange && baBeforeImg && baHandle) {
    syncBeforeImageSize();
    window.addEventListener('resize', syncBeforeImageSize);

    baRange.addEventListener('input', (e) => {
      updateSliderPosition(Number(e.target.value));
    });

    // Wire up tab clicks
    baTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-slide'), 10);
        renderSlide(idx);
      });
    });

    // Wire up top arrow buttons
    if (baPrevBtn) baPrevBtn.addEventListener('click', () => renderSlide(currentSlideIndex - 1));
    if (baNextBtn) baNextBtn.addEventListener('click', () => renderSlide(currentSlideIndex + 1));

    // Wire up external side navigation arrows (bold red, no circle)
    if (baOuterPrevBtn) baOuterPrevBtn.addEventListener('click', () => renderSlide(currentSlideIndex - 1));
    if (baOuterNextBtn) baOuterNextBtn.addEventListener('click', () => renderSlide(currentSlideIndex + 1));

    // Wire up mobile bottom navigation buttons
    const baMobilePrevBtn = document.getElementById('baMobilePrevBtn');
    const baMobileNextBtn = document.getElementById('baMobileNextBtn');
    if (baMobilePrevBtn) baMobilePrevBtn.addEventListener('click', () => renderSlide(currentSlideIndex - 1));
    if (baMobileNextBtn) baMobileNextBtn.addEventListener('click', () => renderSlide(currentSlideIndex + 1));
  }

  // 3. Interactive Renovation Stage Visualizer (4 Phases with 2x2 Unified House Grid)
  const stageButtons = document.querySelectorAll('.stage-btn');
  const stageTitle = document.getElementById('stageTitle');
  const stageBadge = document.getElementById('stageBadge');
  const stageDesc = document.getElementById('stageDesc');
  const stagePoints = document.getElementById('stagePoints');
  const visualizerGrid = document.getElementById('visualizerGrid');

  const visImg0 = document.getElementById('visImg0');
  const visLabel0 = document.getElementById('visLabel0');
  const visSub0 = document.getElementById('visSub0');

  const visImg1 = document.getElementById('visImg1');
  const visLabel1 = document.getElementById('visLabel1');
  const visSub1 = document.getElementById('visSub1');

  const visImg2 = document.getElementById('visImg2');
  const visLabel2 = document.getElementById('visLabel2');
  const visSub2 = document.getElementById('visSub2');

  const visImg3 = document.getElementById('visImg3');
  const visLabel3 = document.getElementById('visLabel3');
  const visSub3 = document.getElementById('visSub3');

  function getStageData() {
    if (window.AnthraI18n && window.AnthraI18n.getData) {
      return window.AnthraI18n.getData().stageData;
    }
    return {};
  }

  let currentStage = '1';

  function renderStageContent(stage, animate = true) {
    currentStage = String(stage);
    const data = getStageData()[currentStage];
    if (!data) return;

    const applyRoomContent = () => {
      if (data.rooms && data.rooms.length === 4) {
        if (visImg0) visImg0.src = data.rooms[0].img;
        if (visLabel0) visLabel0.textContent = data.rooms[0].name;
        if (visSub0) visSub0.textContent = data.rooms[0].status;

        if (visImg1) visImg1.src = data.rooms[1].img;
        if (visLabel1) visLabel1.textContent = data.rooms[1].name;
        if (visSub1) visSub1.textContent = data.rooms[1].status;

        if (visImg2) visImg2.src = data.rooms[2].img;
        if (visLabel2) visLabel2.textContent = data.rooms[2].name;
        if (visSub2) visSub2.textContent = data.rooms[2].status;

        if (visImg3) visImg3.src = data.rooms[3].img;
        if (visLabel3) visLabel3.textContent = data.rooms[3].name;
        if (visSub3) visSub3.textContent = data.rooms[3].status;
      }
    };

    if (visualizerGrid && animate) {
      visualizerGrid.style.opacity = '0.3';
      setTimeout(() => {
        applyRoomContent();
        visualizerGrid.style.opacity = '1';
      }, 180);
    } else {
      applyRoomContent();
    }

    if (stageTitle) stageTitle.textContent = data.title;
    if (stageBadge) stageBadge.textContent = data.badge;
    if (stageDesc) stageDesc.textContent = data.desc;
    if (stagePoints) {
      stagePoints.innerHTML = data.points
        .map(p => `<li class="flex items-start gap-2.5 text-zinc-300 text-sm">
          <span class="w-1.5 h-1.5 rounded-full bg-[#E5252A] mt-2 shrink-0"></span>
          <span>${p}</span>
        </li>`).join('');
    }
  }

  // Ensure initial stage text matches active language on load
  renderStageContent(currentStage, false);

  stageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const stage = btn.dataset.stage;
      collapseAllCards();
      
      stageButtons.forEach(b => {
        b.classList.remove('bg-[#E5252A]', 'text-white', 'border-[#E5252A]', 'glow-red-sm');
        b.classList.add('bg-[#14161A]', 'text-zinc-400', 'border-white/10');
      });

      btn.classList.remove('bg-[#14161A]', 'text-zinc-400', 'border-white/10');
      btn.classList.add('bg-[#E5252A]', 'text-white', 'border-[#E5252A]', 'glow-red-sm');

      renderStageContent(stage, true);
    });
  });

  // React to language changes for dynamic visualizer & before/after slider
  window.addEventListener('anthra:langchange', () => {
    renderStageContent(currentStage, false);
    const slides = getBeforeAfterSlides();
    if (slides[currentSlideIndex]) {
      applySlideText(slides[currentSlideIndex], currentSlideIndex, slides.length);
    }
  });

  // Interactive Expanding Multi-Room Grid on Hover / Tap (Smooth Luxury Transition)
  const visCards = document.querySelectorAll('.vis-card');
  const visGrid = document.getElementById('visualizerGrid');
  const visMobileCollapseBtn = document.getElementById('visMobileCollapseBtn');

  function expandCard(index) {
    visCards.forEach((c, idx) => {
      if (idx === index) {
        c.classList.add('is-expanded');
      } else {
        c.classList.remove('is-expanded');
      }
    });
    if (visMobileCollapseBtn) {
      visMobileCollapseBtn.classList.remove('opacity-0', 'pointer-events-none');
      visMobileCollapseBtn.classList.add('opacity-100', 'pointer-events-auto');
    }
  }

  function collapseAllCards() {
    visCards.forEach(c => c.classList.remove('is-expanded'));
    if (visMobileCollapseBtn) {
      visMobileCollapseBtn.classList.add('opacity-0', 'pointer-events-none');
      visMobileCollapseBtn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  }

  visCards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      expandCard(idx);
    });
    card.addEventListener('click', (e) => {
      if (!card.classList.contains('is-expanded')) {
        expandCard(idx);
      }
    });
  });

  if (visMobileCollapseBtn) {
    visMobileCollapseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      collapseAllCards();
    });
  }

  if (visGrid) {
    visGrid.addEventListener('mouseleave', () => {
      collapseAllCards();
    });
  }

  // Preload all stage visualizer images for instant switching
  Object.values(getStageData()).forEach(stg => {
    if (stg.rooms) {
      stg.rooms.forEach(r => {
        const img = new Image();
        img.src = r.img;
      });
    }
  });

  // 4. Project Gallery Filter & Lightbox (with Dynamic CMS Integration & Load More Pagination)
  const galleryFilterContainer = document.getElementById('galleryFilterContainer');
  const galleryContainer = document.getElementById('galleryContainer');
  const galleryLoadMoreContainer = document.getElementById('galleryLoadMoreContainer');
  const galleryLoadMoreBtn = document.getElementById('galleryLoadMoreBtn');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeLightbox = document.getElementById('closeLightbox');

  const ITEMS_PER_PAGE = 6;
  let visibleItemsCount = ITEMS_PER_PAGE;
  let activeGalleryFilter = 'all';

  function applyGalleryFilter(filter, resetPagination = false) {
    activeGalleryFilter = filter;
    if (resetPagination) {
      visibleItemsCount = ITEMS_PER_PAGE;
    }

    const items = document.querySelectorAll('.gallery-item');
    const matchingItems = [];

    items.forEach(item => {
      if (filter === 'all' || (item.dataset.category && item.dataset.category.includes(filter))) {
        matchingItems.push(item);
      } else {
        item.classList.add('hidden');
      }
    });

    matchingItems.forEach((item, index) => {
      if (index < visibleItemsCount) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });

    if (galleryLoadMoreContainer) {
      if (matchingItems.length > visibleItemsCount) {
        galleryLoadMoreContainer.classList.remove('hidden');
      } else {
        galleryLoadMoreContainer.classList.add('hidden');
      }
    }
  }

  // Load More Button Click Handler
  if (galleryLoadMoreBtn) {
    galleryLoadMoreBtn.addEventListener('click', () => {
      visibleItemsCount += ITEMS_PER_PAGE;
      applyGalleryFilter(activeGalleryFilter, false);
    });
  }

  // Initial filter & pagination pass
  applyGalleryFilter('all', true);

  // Delegated Filter Button Handler (works for both default & dynamically created category buttons)
  if (galleryFilterContainer) {
    galleryFilterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.gallery-filter-btn');
      if (!btn) return;

      const allBtns = galleryFilterContainer.querySelectorAll('.gallery-filter-btn');
      allBtns.forEach(b => {
        b.classList.remove('bg-[#E5252A]', 'text-white', 'border-[#E5252A]');
        b.classList.add('bg-[#14161A]', 'text-zinc-400', 'border-white/10');
      });
      btn.classList.remove('bg-[#14161A]', 'text-zinc-400', 'border-white/10');
      btn.classList.add('bg-[#E5252A]', 'text-white', 'border-[#E5252A]');
      applyGalleryFilter(btn.dataset.filter, true);
    });
  }

  // Delegated Lightbox Click Handler (works for both static and dynamically added projects)
  if (galleryContainer) {
    galleryContainer.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;

      const img = item.querySelector('img');
      const i18nData = window.AnthraI18n ? window.AnthraI18n.getData() : null;
      const title = item.dataset.title || (i18nData ? i18nData.defaultProjectTitle : 'Проект на ANTHRA');
      const desc = item.dataset.desc || (i18nData ? i18nData.defaultProjectDesc : 'Професионална изведба со највисок квалитет.');

      if (lightboxModal && lightboxImg && img) {
        lightboxImg.src = img.src;
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxDesc) lightboxDesc.textContent = desc;
        lightboxModal.classList.remove('hidden');
        lightboxModal.classList.add('flex');
      }
    });
  }

  // Dynamic CMS Project Loader
  async function loadDynamicGalleryProjects() {
    if (!window.AnthraCMS || !galleryContainer) return;

    try {
      const projects = await window.AnthraCMS.getProjects();
      if (!projects || projects.length === 0) return;

      const i18nData = window.AnthraI18n ? window.AnthraI18n.getData() : null;
      const stdCats = (i18nData && i18nData.standardCategories) || {};
      const clickDetailText = window.AnthraI18n ? window.AnthraI18n.t('gal_click_detail') : 'Кликни за детален приказ';

      // Create and prepend custom uploaded projects to the gallery
      const dynamicElements = projects.map(p => {
        const div = document.createElement('div');
        div.className = 'gallery-item dynamic-item group cursor-pointer';
        div.dataset.category = p.category || 'all';
        div.dataset.title = p.title || (i18nData ? i18nData.defaultProjectTitle : 'Проект на ANTHRA');
        div.dataset.desc = p.description || (i18nData ? i18nData.defaultProjectDesc : 'Професионална изведба со највисок квалитет.');

        const isContain = (p.image_fit === 'contain') || (p.image_url && p.image_url.includes('fit=contain'));
        const badgeLabel = (p.category && stdCats[p.category]) || p.category_label || p.category;

        div.innerHTML = `
          <div class="gallery-img-container rounded-2xl overflow-hidden border border-white/10 bg-[#14161A] h-72 relative flex items-center justify-center">
            ${isContain ? `
              <img src="${p.image_url}" alt="" class="absolute inset-0 w-full h-full object-cover filter blur-md opacity-30 scale-110 pointer-events-none">
              <img src="${p.image_url}" alt="${p.title}" class="relative z-10 max-h-full max-w-full object-contain p-2 group-hover:scale-105 transition-transform duration-500">
            ` : `
              <img src="${p.image_url}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            `}
            <div class="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span class="dynamic-gal-badge text-[#E5252A] text-xs font-sans font-bold uppercase">${badgeLabel}</span>
              <h4 class="text-white font-bold text-base line-clamp-1">${p.title}</h4>
              <p class="dynamic-gal-click text-zinc-300 text-xs mt-1">${clickDetailText}</p>
            </div>
          </div>
        `;
        return div;
      });

      // Insert at the beginning of the gallery
      dynamicElements.reverse().forEach(el => {
        galleryContainer.prepend(el);
      });

      // Automatically register and display new category filter buttons if not already present
      if (galleryFilterContainer) {
        projects.forEach(p => {
          if (!p.category || p.category === 'all') return;
          const existingBtn = galleryFilterContainer.querySelector(`[data-filter="${p.category}"]`);
          if (!existingBtn) {
            const newFilterBtn = document.createElement('button');
            newFilterBtn.dataset.filter = p.category;
            newFilterBtn.className = 'gallery-filter-btn px-4 py-2 rounded-lg bg-[#14161A] text-zinc-400 border border-white/10 hover:text-white text-xs sm:text-sm font-semibold transition-all';
            newFilterBtn.textContent = p.category_label || p.category;
            galleryFilterContainer.appendChild(newFilterBtn);
          }
        });
      }

      // Re-apply active filter if any
      applyGalleryFilter(activeGalleryFilter);
    } catch (err) {
      console.warn('Anthra: Failed to load dynamic gallery items:', err);
    }
  }

  // Trigger dynamic loading
  loadDynamicGalleryProjects();

  if (closeLightbox && lightboxModal) {
    closeLightbox.addEventListener('click', () => {
      lightboxModal.classList.add('hidden');
      lightboxModal.classList.remove('flex');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.add('hidden');
        lightboxModal.classList.remove('flex');
      }
    });
  }

  // 5. Interactive On-Site Inspection Configurator (Direct WhatsApp & Viber 1-Click Send)
  const inquiryForm = document.getElementById('inquiryForm');
  const whatsappInquiryBtn = document.getElementById('whatsappInquiryBtn');
  const viberInquiryBtn = document.getElementById('viberInquiryBtn');

  // Official ANTHRA Contact Numbers
  const ANTHRA_WHATSAPP_NUMBER = '38970616028'; // WhatsApp: 070 616 028
  const ANTHRA_VIBER_NUMBER = '38971778256';    // Viber: 071 778 256

  function handleInquirySend(channel) {
    const inq = (window.AnthraI18n && window.AnthraI18n.getData().inquiry) || {
      missingFieldsAlert: 'Ве молиме пополнете ги задолжителните полиња (Име и Телефон) пред да испратите.',
      defaultCity: 'Скопје',
      defaultSpace: 'Стан',
      defaultSqm: 'Ориентационо',
      defaultServices: 'Општо барање за увид',
      greeting: 'Почитувани ANTHRA,\nБи сакал да закажам теренски увид:',
      labelName: 'Име',
      labelPhone: 'Телефон',
      labelCity: 'Град/Локација',
      labelSpace: 'Објект',
      labelServices: 'Потребни услуги',
      labelNotes: 'Забелешка',
      closing: 'Ве молам за повратна информација за термин за увид.'
    };

    const clientName = document.getElementById('inquiryName')?.value.trim();
    const clientPhone = document.getElementById('inquiryPhone')?.value.trim();
    const city = document.getElementById('inquiryCity')?.value.trim() || inq.defaultCity;
    const spaceType = document.querySelector('input[name="spaceType"]:checked')?.value || inq.defaultSpace;
    const sqm = document.getElementById('inquirySqm')?.value.trim() || inq.defaultSqm;
    const notes = document.getElementById('inquiryNotes')?.value.trim() || '';

    if (!clientName || !clientPhone) {
      alert(inq.missingFieldsAlert);
      if (!clientName) document.getElementById('inquiryName')?.focus();
      else document.getElementById('inquiryPhone')?.focus();
      return;
    }

    // Collect selected services
    const selectedServices = [];
    document.querySelectorAll('.inquiry-service:checked').forEach(cb => {
      selectedServices.push(cb.value);
    });
    const servicesText = selectedServices.length > 0 ? selectedServices.join(', ') : inq.defaultServices;

    // Structured message template
    const message = `${inq.greeting}\n\n` +
      `👤 ${inq.labelName}: ${clientName}\n` +
      `📞 ${inq.labelPhone}: ${clientPhone}\n` +
      `📍 ${inq.labelCity}: ${city}\n` +
      `🏠 ${inq.labelSpace}: ${spaceType} (~${sqm})\n` +
      `🔨 ${inq.labelServices}: ${servicesText}\n` +
      (notes ? `📝 ${inq.labelNotes}: ${notes}\n\n` : '\n') +
      inq.closing;

    const encoded = encodeURIComponent(message);

    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${ANTHRA_WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    } else if (channel === 'viber') {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href = `viber://chat?number=%2B${ANTHRA_VIBER_NUMBER}&draft=${encoded}`;
      } else {
        window.open(`viber://chat?number=%2B${ANTHRA_VIBER_NUMBER}`, '_blank');
      }
    }
  }

  if (whatsappInquiryBtn) {
    whatsappInquiryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleInquirySend('whatsapp');
    });
  }

  if (viberInquiryBtn) {
    viberInquiryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleInquirySend('viber');
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleInquirySend('whatsapp');
    });
  }

  // 6. Smooth Interactive Mouse Cursor Glow & Spotlight Effect (Desktop only)
  const cursorRing = document.getElementById('cursorGlowRing');
  const cursorDot = document.getElementById('cursorGlowDot');
  const cursorSpotlight = document.getElementById('cursorAmbientSpotlight');

  if (cursorRing && cursorSpotlight && window.innerWidth > 768) {
    let mouseX = -500, mouseY = -500;
    let ringX = -500, ringY = -500;
    let spotX = -500, spotY = -500;
    let isVisible = false;

    const hideCursor = () => {
      isVisible = false;
      cursorRing.style.opacity = '0';
      if (cursorDot) cursorDot.style.opacity = '0';
      cursorSpotlight.style.opacity = '0';
      document.body.classList.remove('cursor-hover');
    };

    window.addEventListener('touchstart', hideCursor, { passive: true });
    window.addEventListener('touchmove', hideCursor, { passive: true });
    window.addEventListener('touchend', hideCursor, { passive: true });
    document.addEventListener('mouseleave', hideCursor);

    const handlePointer = (e) => {
      if (e.pointerType === 'touch') {
        hideCursor();
        return;
      }

      if (window.innerWidth <= 768) {
        hideCursor();
        return;
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        spotX = mouseX;
        spotY = mouseY;
        cursorRing.style.opacity = '1';
        cursorSpotlight.style.opacity = '1';
      }
    };

    if (window.PointerEvent) {
      window.addEventListener('pointermove', handlePointer, { passive: true });
    } else {
      window.addEventListener('mousemove', handlePointer, { passive: true });
    }

    // Smooth animation loop for the glowing ring and ambient spotlight
    function animateCursor() {
      if (isVisible) {
        // Fluid interpolation for the glowing ring
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

        // Ambient spotlight follows with smooth gentle trailing
        spotX += (mouseX - spotX) * 0.09;
        spotY += (mouseY - spotY) * 0.09;
        cursorSpotlight.style.transform = `translate3d(${spotX}px, ${spotY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Event delegation: expands glowing circle when hovering any clickable item
    document.addEventListener('mouseover', (e) => {
      if (!isVisible) return;
      const interactive = e.target.closest('a, button, input, label, select, textarea, .gallery-item, .stage-btn, [role="button"], #baWrapper');
      if (interactive) {
        document.body.classList.add('cursor-hover');
      } else {
        document.body.classList.remove('cursor-hover');
      }
    });
  }
});

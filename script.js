// Initialize Lucide icons
lucide.createIcons();

// Set footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
mobileMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => mobileMenu.classList.add("hidden"))
);

// ============ PORTFOLIO DATA (swap image paths & details here) ============
const portfolioItems = [
  {
    title: "Artisan Cafe Feature Wall",
    category: "cafe",
    categoryLabel: "Cafe & Restaurant",
    meta: "",
    img: "images/portfolio/art-cafe.jpeg",
  },
  {
    title: "Fit Flex Pro Gym Mural",
    category: "gym",
    categoryLabel: "Gym & Fitness",
    meta: "",
    img: "images/portfolio/gym.jpeg",
  },
  {
    title: "Boutique Hotel Lobby Relief",
    category: "hotel",
    categoryLabel: "Hotel & Hospitality",
    meta: "",
    img: "images/portfolio/hotel-lobby.jpeg",
  },
  {
    title: "Wedding Live Canvas Painting",
    category: "live",
    categoryLabel: "Live Painting",
    meta: "",
    img: "images/portfolio/live-paint.jpg",
  },
  {
    title: "BFA Still Life Selection Work",
    category: "student",
    categoryLabel: "Student & BFA Works",
    meta: "Charcoal & Watercolor",
    img: "images/portfolio/bfa-stu.png",
  },
  {
    title: "Rooftop Lounge Botanical Mural",
    category: "cafe",
    categoryLabel: "Cafe & Restaurant",
    meta: "",
    img: "images/portfolio/cafe-2.jpeg",
  },
];

// Render Portfolio
const portfolioGrid = document.getElementById("portfolioGrid");
function renderPortfolio(filter = "all") {
  const list =
    filter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  portfolioGrid.innerHTML = list
    .map(
      (item, idx) => `
    <article
      class="card-glass rounded-2xl overflow-hidden group cursor-pointer hover:border-gold transition"
      onclick="openLightbox('${item.img}', '${item.title}', '${item.categoryLabel}', '${item.meta}')"
    >
      <div class="relative overflow-hidden aspect-[4/3]">
        <img
          src="${item.img}"
          alt="${item.title}"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          onerror="this.src='https://placehold.co/640x480/0A2530/F1D37A?text=${encodeURIComponent(item.title)}'"
        />
        <span class="absolute bottom-3 left-3 bg-midnight/85 border border-gold/40 text-goldlight text-[11px] px-2.5 py-0.5 rounded-full">
          ${item.categoryLabel}
        </span>
      </div>
      <div class="p-4 flex items-center justify-between gap-2">
        <h3 class="font-display text-sm sm:text-base text-ivory truncate">${item.title}</h3>
        <span class="text-[11px] text-gold/90 shrink-0">${item.meta}</span>
      </div>
    </article>`
    )
    .join("");
}
renderPortfolio();
// ============ PORTFOLIO FILTER BUTTONS ============
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
  });
});

// ============ RENDER INFINITE MARQUEE ============
const marqueeTrack = document.getElementById("marqueeTrack");

if (marqueeTrack) {
  const buildCard = (item) => `
    <button
      type="button"
      class="group relative shrink-0 w-64 sm:w-80 aspect-[16/10] rounded-xl overflow-hidden border border-gold/35 bg-midnight text-left focus:outline-none focus:border-goldlight"
      onclick="openLightbox('${item.img}', '${item.title}', '${item.categoryLabel}', '${item.meta}')"
    >
      <img
        src="${item.img}"
        alt="${item.title}"
        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        onerror="this.src='https://placehold.co/640x400/0A2530/F1D37A?text=${encodeURIComponent(item.title)}'"
      />
      <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight via-midnight/75 to-transparent p-3">
        <span class="block text-[10px] font-display tracking-[0.18em] text-gold uppercase">${item.categoryLabel}</span>
        <span class="block text-xs sm:text-sm text-ivory font-medium truncate">${item.title}</span>
      </div>
    </button>
  `;

  // Duplicate list once so translateX(-50%) loops seamlessly
  const cardsHTML = portfolioItems.map(buildCard).join("");
  marqueeTrack.innerHTML = cardsHTML + cardsHTML;

  // Mobile tap-and-hold pause support
  marqueeTrack.addEventListener("touchstart", () => marqueeTrack.classList.add("is-paused"), { passive: true });
  marqueeTrack.addEventListener("touchend", () => marqueeTrack.classList.remove("is-paused"));
  marqueeTrack.addEventListener("touchcancel", () => marqueeTrack.classList.remove("is-paused"));
}


// ============ LIGHTBOX ============
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCat = document.getElementById("lbCat");
const lbTitle = document.getElementById("lbTitle");
const lbMeta = document.getElementById("lbMeta");
const lbWhatsapp = document.getElementById("lbWhatsapp");

window.openLightbox = (img, title, cat, meta) => {
  lbImg.src = img;
  lbImg.alt = title;
  lbImg.onerror = () => {
    lbImg.src = `https://placehold.co/960x640/0A2530/F1D37A?text=${encodeURIComponent(title)}`;
  };
  lbTitle.textContent = title;
  lbCat.textContent = cat;
  lbMeta.textContent = meta;
  const waText = `Hi Mural Prayagi Art Studio! I loved "${title}" (${cat}) on your website and would like to enquire about a similar project.`;
  lbWhatsapp.href = `https://wa.me/917523873059?text=${encodeURIComponent(waText)}`;
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
  document.body.style.overflow = "hidden";
};

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  document.body.style.overflow = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.classList.contains("hidden")) closeLightbox();
});

// ============ SMART WHATSAPP INQUIRY FORM ============
const inqType = document.getElementById("inqType");
const dynamicLabel = document.getElementById("dynamicLabel");
const dynamicInput = document.getElementById("dynamicInput");

const fieldPrompts = {
  "Commercial Wall Painting / Mural": [
    "Business Type & Approx. Wall Size (sq. ft.)",
    "e.g. Cafe, ~250 sq. ft.",
  ],
  "Live Painting Event": [
    "Event Type & Date",
    "e.g. Wedding Reception, 15 Feb",
  ],
  "Regular Art Classes (Kids / Adults)": [
    "Student Age Group",
    "e.g. 10 years old / Adult beginner",
  ],
  "BFA Entrance Crash Course": [
    "Current Class & Target University",
    "e.g. Class 12th, AU / BHU",
  ],
};

inqType.addEventListener("change", () => {
  const [label, placeholder] = fieldPrompts[inqType.value];
  dynamicLabel.textContent = label;
  dynamicInput.placeholder = placeholder;
});

// Pre-fill dropdown from CTA buttons
document.querySelectorAll("[data-prefill]").forEach((el) => {
  el.addEventListener("click", () => {
    inqType.value = el.dataset.prefill;
    inqType.dispatchEvent(new Event("change"));
  });
});

document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inqName").value.trim();
  const type = inqType.value;
  const extra = dynamicInput.value.trim() || "Not specified";
  const notes = document.getElementById("inqNotes").value.trim() || "None";

  const msg = `Hi Mural Prayagi Art Studio!%0A%0A*Name:* ${encodeURIComponent(
    name
  )}%0A*Inquiry:* ${encodeURIComponent(type)}%0A*Details:* ${encodeURIComponent(
    extra
  )}%0A*Notes:* ${encodeURIComponent(notes)}`;

  window.open(`https://wa.me/917523873059?text=${msg}`, "_blank");
});
// ============ SCROLL REVEAL ANIMATIONS ============
function initScrollReveals() {
  const targets = document.querySelectorAll(
    "section > div > div.text-center, .reel-card, .card-glass, #academy .grid > div, footer"
  );

  targets.forEach((el, idx) => {
    // Skip hero elements so above-the-fold content shows immediately
    if (el.closest("#top")) return;

    el.classList.add("reveal");
    // Subtle stagger for cards inside grids
    const siblingIndex = Array.from(el.parentElement?.children || []).indexOf(el);
    const delay = Math.min(siblingIndex * 80, 320);
    el.style.transitionDelay = `${delay}ms`;
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate once cleanly
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

initScrollReveals();

// ============ TIME-LAPSE REEL CONTROLS ============
document.querySelectorAll(".reel-card").forEach((card) => {
  const video = card.querySelector(".reel-video");
  const toggleBtn = card.querySelector(".reel-toggle");

  if (!video || !toggleBtn) return;

  const setIcon = (isPlaying) => {
    toggleBtn.innerHTML = `<i data-lucide="${isPlaying ? "pause" : "play"}" class="w-4 h-4"></i>`;
    toggleBtn.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");
    lucide.createIcons({ nodes: [toggleBtn] });
  };

  video.addEventListener("play", () => setIcon(true));
  video.addEventListener("pause", () => setIcon(false));
  toggleBtn.addEventListener("click", () => {
    if (video.paused) {
      video.play().catch(() => setIcon(false));
    } else {
      video.pause();
    }
  });
});

// Pause reels outside the viewport to reduce unnecessary playback.
if ("IntersectionObserver" in window) {
  const reelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.35 }
  );

  document.querySelectorAll(".reel-video").forEach((video) => reelObserver.observe(video));
}

// ============ HERO FULL-WIDTH SLIDESHOW (6 IMAGES) ============
const heroSlideData = [
  { img: "images/hero/slide-1.jpg", tag: "Studio Inauguration", caption: "A New Home for Creativity in Prayagraj" },
  { img: "images/hero/slide-2.jpg", tag: "Art & Community", caption: "Bringing People Together Through Art" },
  { img: "images/hero/slide-3.webp", tag: "Grand Opening", caption: "Celebrating a Colorful New Chapter" },
  { img: "images/hero/slide-4.webp", tag: "Our Studio Community", caption: "Artists, Students & Friends, Together" },
  { img: "images/hero/slide-5.webp", tag: "Art Appreciation", caption: "Sharing the Stories Behind Every Artwork" },
  { img: "images/hero/slide-6.webp", tag: "A Day to Remember", caption: "Celebrating Creativity, Community & New Beginnings" },
];

const heroCarousel = document.getElementById("heroCarousel");
const heroSlidesWrap = document.getElementById("heroSlides");
const heroDotsWrap = document.getElementById("heroDots");
const heroSlideTag = document.getElementById("heroSlideTag");
const heroSlideCaption = document.getElementById("heroSlideCaption");

if (heroCarousel && heroSlidesWrap && heroDotsWrap && heroSlideTag && heroSlideCaption) {
  let heroIndex = 0;
  let heroTimer = null;
  heroSlidesWrap.innerHTML = heroSlideData.map((slide, i) => `
    <div class="hero-slide ${i === 0 ? "is-active" : ""}">
      <img src="${slide.img}" alt="${slide.caption}" class="w-full h-full object-cover object-center" />
    </div>`).join("");
  lucide.createIcons({ nodes: [heroCarousel] });
  heroDotsWrap.innerHTML = heroSlideData.map((_, i) =>
    `<button type="button" class="hero-dot ${i === 0 ? "is-active" : ""}" aria-label="Go to slide ${i + 1}" aria-current="${i === 0 ? "true" : "false"}" data-index="${i}"></button>`
  ).join("");

  const slideEls = heroSlidesWrap.querySelectorAll(".hero-slide");
  const dotEls = heroDotsWrap.querySelectorAll(".hero-dot");
  function showHeroSlide(index) {
    heroIndex = (index + heroSlideData.length) % heroSlideData.length;
    slideEls.forEach((el, i) => el.classList.toggle("is-active", i === heroIndex));
    dotEls.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === heroIndex);
      dot.setAttribute("aria-current", i === heroIndex ? "true" : "false");
    });
    heroSlideTag.textContent = heroSlideData[heroIndex].tag;
    heroSlideCaption.textContent = heroSlideData[heroIndex].caption;
  }
  function stopAutoSlide() {
    if (heroTimer !== null) { clearInterval(heroTimer); heroTimer = null; }
  }
  function startAutoSlide() {
    stopAutoSlide();
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 5000);
  }
  document.getElementById("heroPrev")?.addEventListener("click", () => { showHeroSlide(heroIndex - 1); startAutoSlide(); });
  document.getElementById("heroNext")?.addEventListener("click", () => { showHeroSlide(heroIndex + 1); startAutoSlide(); });
  dotEls.forEach((dot) => dot.addEventListener("click", () => { showHeroSlide(Number(dot.dataset.index)); startAutoSlide(); }));
  heroCarousel.addEventListener("mouseenter", stopAutoSlide);
  heroCarousel.addEventListener("mouseleave", startAutoSlide);
  let swipeStartX = 0;
  heroCarousel.addEventListener("touchstart", (event) => { swipeStartX = event.changedTouches[0].screenX; stopAutoSlide(); }, { passive: true });
  heroCarousel.addEventListener("touchend", (event) => {
    const diff = swipeStartX - event.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) showHeroSlide(diff > 0 ? heroIndex + 1 : heroIndex - 1);
    startAutoSlide();
  });
  showHeroSlide(0);
  startAutoSlide();
}

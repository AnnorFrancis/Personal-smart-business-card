// ------------------------------------
// Digital Business Card PRO (Service)
// BUILDER MODE + DELIVERY MODE
// ------------------------------------

const DEFAULT_DATA = {
  // Personal and company details
  name: "Perkins Creative",
  role: "Creative Digital Agency",
  company: "Perkins Creative",
  bio: "We provide creative and digital solutions to help your business stand out.",
  primaryColor: "#ad8a56",
  // Use the user-provided avatar image instead of the default SVG
  avatarSrc: "assets/mineImg.png",

  // Contact information
  phone: "+233538713916",
  email: "info@perkinscreative.com",
  website: "https://perkinscreative.com",
  whatsapp: "+233538713916",
  linkedin: "",
  twitter: "",
  instagram: "https://instagram.com/perkinscreative",

  // Tagline and service definitions
  tagline: "Design. Develop. Dominate.",
  // Human‑readable category names shown as tags on the hero section
  serviceTags: [
    "Web & IT",
    "Digital Cards",
    "Graphic Design",
    "Writing & Editing",
    "Research & Thesis",
    "Ad Management",
  ],
  services: [
    {
      title: "Web & IT",
      icon: "fas fa-laptop-code",
      desc: "Website design, software installation, e‑commerce solutions and maintenance.",
    },
    {
      title: "Digital Business Cards",
      icon: "fas fa-id-card",
      desc: "Interactive digital cards with QR codes and smart links for modern networking.",
    },
    {
      title: "Graphic Design",
      icon: "fas fa-palette",
      desc: "Logos, branding packages, social media kits and promotional materials.",
    },
    {
      title: "Writing & Editing",
      icon: "fas fa-file-alt",
      desc: "Professional resumes, cover letters, CVs, assignments, SOPs and editing services.",
    },
    {
      title: "Research & Thesis",
      icon: "fas fa-book-reader",
      desc: "Support for theses, dissertations, research papers and academic editing.",
    },
    {
      title: "Ad Management",
      icon: "fas fa-bullhorn",
      desc: "Social media and Google ad campaigns, campaign management and analytics.",
    },
  ],

  // Gallery items – four images per category with labels and sample pricing
  gallery: [
    // Web & IT
    {
      src: "assets/web_it/1.png",
      label: "Website Design",
      category: "web_it",
      price: "GHS 1000+",
    },
    {
      src: "assets/web_it/2.png",
      label: "Software Installation",
      category: "web_it",
      price: "GHS 200+",
    },
    {
      src: "assets/web_it/3.png",
      label: "E‑commerce Solutions",
      category: "web_it",
      price: "GHS 1500+",
    },
    {
      src: "assets/web_it/4.png",
      label: "Website Maintenance",
      category: "web_it",
      price: "GHS 500+",
    },

    // Digital Business Cards
    {
      src: "assets/digital_cards/1.png",
      label: "Smart Card Basic",
      category: "digital",
      price: "GHS 200+",
    },
    {
      src: "assets/digital_cards/2.png",
      label: "Smart Card Premium",
      category: "digital",
      price: "GHS 300+",
    },
    {
      src: "assets/digital_cards/3.png",
      label: "Smart Card Pro",
      category: "digital",
      price: "GHS 400+",
    },
    {
      src: "assets/digital_cards/4.png",
      label: "Company Card",
      category: "digital",
      price: "GHS 500+",
    },

    // Graphic Design
    {
      src: "assets/graphic_design/1.png",
      label: "Logo Design",
      category: "design",
      price: "GHS 300+",
    },
    {
      src: "assets/graphic_design/2.png",
      label: "Branding Package",
      category: "design",
      price: "GHS 600+",
    },
    {
      src: "assets/graphic_design/3.png",
      label: "Social Media Kit",
      category: "design",
      price: "GHS 250+",
    },
    {
      src: "assets/graphic_design/4.png",
      label: "Flyer Design",
      category: "design",
      price: "GHS 150+",
    },

    // Writing & Editing
    {
      src: "assets/writing/1.png",
      label: "Resume & Cover Letter",
      category: "writing",
      price: "GHS 150+",
    },
    {
      src: "assets/writing/2.png",
      label: "CV & Personal Statement",
      category: "writing",
      price: "GHS 200+",
    },
    {
      src: "assets/writing/3.png",
      label: "Assignments & SOP",
      category: "writing",
      price: "GHS 100+",
    },
    {
      src: "assets/writing/4.png",
      label: "Proofreading & Editing",
      category: "writing",
      price: "GHS 80+",
    },

    // Research & Thesis
    {
      src: "assets/research/1.png",
      label: "Thesis & Dissertation",
      category: "research",
      price: "GHS 600+",
    },
    {
      src: "assets/research/2.png",
      label: "Research Paper Assistance",
      category: "research",
      price: "GHS 400+",
    },
    {
      src: "assets/research/3.png",
      label: "Academic Editing",
      category: "research",
      price: "GHS 300+",
    },
    {
      src: "assets/research/4.png",
      label: "Data Analysis Support",
      category: "research",
      price: "GHS 350+",
    },

    // Ad Management
    {
      src: "assets/ad_management/1.png",
      label: "Social Media Ads",
      category: "ads",
      price: "GHS 300+",
    },
    {
      src: "assets/ad_management/2.png",
      label: "Google Ads Campaigns",
      category: "ads",
      price: "GHS 350+",
    },
    {
      src: "assets/ad_management/3.png",
      label: "Campaign Management",
      category: "ads",
      price: "GHS 400+",
    },
    {
      src: "assets/ad_management/4.png",
      label: "Analytics & Reporting",
      category: "ads",
      price: "GHS 250+",
    },
  ],

  testimonials: [
    { name: "Ama", text: "Excellent design and service!", stars: 5 },
    { name: "Kofi", text: "My digital card boosted my networking.", stars: 5 },
    { name: "Esi", text: "Great value and responsive team.", stars: 4 },
  ],

  // Operating hours and location
  hours: "Mon–Sat, 9am–8pm",
  location: "Accra, Ghana",
  mapsUrl: "",

  // Theme preset and palette definitions
  themePreset: "gold",
  themes: {
    royal: { primaryColor: "#0654ba" },
    rose: { primaryColor: "#e91e63" },
    emerald: { primaryColor: "#009688" },
    gold: { primaryColor: "#ad8a56" },
    lavender: { primaryColor: "#9c27b0" },
  },

  // vCard information for contact export
  vcard: {
    org: "Perkins Creative",
    title: "Creative Digital Agency",
    note: "Smart digital business card",
  },
};

const STORAGE_KEY = "dbc_pro_data_v2";
const LOCK_KEY = "dbc_pro_locked_v2";
const MODE_KEY = "dbc_pro_mode_v2"; // builder | delivery
const IS_LOCAL_DEV =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

// NEW: hosted client file name (keep it exactly this)
const HOSTED_DATA_FILE = "data.json";

const $ = (id) => document.getElementById(id);
const toastEl = $("toast");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function normalizeUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://"))
    return trimmed;
  return "https://" + trimmed;
}

function resizeDataUrl(
  dataUrl,
  maxWidth = 800,
  maxHeight = 800,
  quality = 0.7,
) {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        let nw = w;
        let nh = h;
        if (nw > maxWidth) {
          nh = Math.round((maxWidth / nw) * nh);
          nw = maxWidth;
        }
        if (nh > maxHeight) {
          nw = Math.round((maxHeight / nh) * nw);
          nh = maxHeight;
        }
        const canvas = document.createElement("canvas");
        canvas.width = nw;
        canvas.height = nh;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, nw, nh);
        const isPng = dataUrl.indexOf("data:image/png") === 0;
        try {
          const out = canvas.toDataURL(
            isPng ? "image/png" : "image/jpeg",
            quality,
          );
          resolve(out);
        } catch (e) {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    } catch (e) {
      resolve(dataUrl);
    }
  });
}

function cleanPhone(phone) {
  return (phone || "")
    .trim()
    .replace(/(?!^)\+/g, "")
    .replace(/[^+\d]/g, "");
}

/**
 * LOCAL ONLY: parse localStorage data (returns null if nothing saved)
 */
function getLocalDataOrNull() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);

    // --- MIGRATION STEP ---
    // Older versions of the smart card stored categories such as hair, makeup, nails, etc.
    // If those obsolete categories are detected in the gallery, discard the saved data so
    // that the new default (customised for Perkins Creative) loads instead. Without this
    // migration, stale localStorage from previous prototypes may continue to show
    // outdated categories in the editor panel.
    const invalidCats = [
      "hair",
      "makeup",
      "nails",
      "food",
      "outfits",
      "delivery",
    ];
    const hasInvalidCategory =
      Array.isArray(parsed?.gallery) &&
      parsed.gallery.some((it) => {
        const cat = (it.category || "").toLowerCase();
        return invalidCats.includes(cat);
      });
    if (hasInvalidCategory) {
      // remove the invalid local data and ignore it
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      return null;
    }

    // If the saved avatarSrc refers to one of the old default avatars (avatar.png or avatar.svg),
    // upgrade it to use the new user-provided image. This ensures that stale local storage
    // entries don't revert the profile photo back to the placeholder. Do not override
    // if the user has uploaded a custom base64 photo (data URL) or another file.
    if (typeof parsed.avatarSrc === "string") {
      const av = parsed.avatarSrc;
      if (
        av.endsWith("/avatar.png") ||
        av.endsWith("/avatar.svg") ||
        av === "assets/avatar.png" ||
        av === "assets/avatar.svg"
      ) {
        parsed.avatarSrc = "assets/mineImg.png";
      }
    }

    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      vcard: { ...DEFAULT_DATA.vcard, ...(parsed.vcard || {}) },
    };
  } catch {
    return null;
  }
}

/**
 * LOCAL ONLY: always returns usable data (default if nothing)
 */
function getLocalData() {
  const local = getLocalDataOrNull();
  return local ? local : structuredClone(DEFAULT_DATA);
}

/**
 * NEW (Option A): Remote-first data loader for hosting.
 *
 * Priority rules:
 *  - Builder mode: if localStorage exists (your in-progress edits), use it.
 *  - Delivery mode: prefer hosted data.json (client build), fall back to local/default.
 *
 * This is what stops GitHub pages from showing DEFAULT_DATA.
 */
async function getData() {
  const mode = getMode(); // builder | delivery
  const local = getLocalDataOrNull();

  // In BUILDER mode, keep your local edits if you already have them
  if (mode === "builder" && local) return local;

  // Try hosted file (GitHub Pages / Netlify / etc.)
  try {
    const res = await fetch(HOSTED_DATA_FILE, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      const merged = {
        ...structuredClone(DEFAULT_DATA),
        ...json,
        vcard: { ...DEFAULT_DATA.vcard, ...(json.vcard || {}) },
      };

      // If there is no local data yet, seed it (useful so builder tools still work)
      if (!local) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {}
      }

      return merged;
    }
  } catch (e) {
    // ignore and fall back
  }

  // Fallback to local/default
  return local ? local : structuredClone(DEFAULT_DATA);
}

function setData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    // likely quota exceeded
    try {
      toast("Save failed: browser storage full. Use Export JSON to backup.");
    } catch {}
    return false;
  }
}

function isLocked() {
  return localStorage.getItem(LOCK_KEY) === "1";
}

function setLocked(v) {
  localStorage.setItem(LOCK_KEY, v ? "1" : "0");
}

function getMode() {
  // For public deployments, force delivery mode
  if (!IS_LOCAL_DEV) return "delivery";
  // Local development: use saved mode or default to builder
  return localStorage.getItem(MODE_KEY) || "builder";
}

function setMode(mode) {
  localStorage.setItem(MODE_KEY, mode);
}

function setPrimaryColor(hex) {
  const val = (hex || "").trim() || DEFAULT_DATA.primaryColor;
  document.documentElement.style.setProperty("--primary-color", val);
}

function buildButtons(data) {
  const buttons = [];

  const phone = cleanPhone(data.phone);
  if (phone)
    buttons.push({
      label: "Call",
      icon: "fas fa-phone",
      href: "tel:" + phone,
    });

  if (data.email)
    buttons.push({
      label: "Email",
      icon: "fas fa-envelope",
      href: "mailto:" + data.email.trim(),
    });

  const linkedin = normalizeUrl(data.linkedin);
  if (linkedin)
    buttons.push({
      label: "LinkedIn",
      icon: "fab fa-linkedin",
      href: linkedin,
    });

  const twitter = normalizeUrl(data.twitter);
  if (twitter)
    buttons.push({
      label: "X",
      icon: "fab fa-twitter",
      href: twitter,
    });

  const wrap = $("buttons");
  wrap.innerHTML = "";
  for (const b of buttons) {
    const a = document.createElement("a");
    a.className = "btn";
    a.href = b.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<i class="${b.icon}"></i><span>${b.label}</span>`;
    wrap.appendChild(a);
  }
}

function buildCategories(tags) {
  const wrap = $("categories");
  // If the categories element does not exist (removed in this customised build), skip
  if (!wrap) return;
  wrap.innerHTML = "";
  (tags || []).forEach((t) => {
    const span = document.createElement("span");
    span.className = "tag-pill";
    span.textContent = t;
    wrap.appendChild(span);
  });
}

function buildGallery(data) {
  const wrap = $("galleryGrid");
  wrap.innerHTML = "";
  const filter = arguments[1] || null;
  let items = (data.gallery || []).slice();
  if (filter) {
    items = items.filter((it) => (it.category || "").toLowerCase() === filter);
  } else {
    // For "All" view, show first item from each category
    const categories = [
      "web_it",
      "digital",
      "design",
      "writing",
      "research",
      "ads",
    ];
    const firstOfEach = [];
    categories.forEach((cat) => {
      const first = items.find(
        (it) => (it.category || "").toLowerCase() === cat,
      );
      if (first) firstOfEach.push(first);
    });
    items = firstOfEach;
  }

  items.slice(0, 4).forEach((g) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.innerHTML = `<img src="${g.src}" alt="${g.label}" /><div class="overlay-label">${g.label}</div>`;
    div.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (selectedService === "all" && g.category && g.category !== "all") {
        selectedService = g.category;
        buildGallery(data, g.category);
        const wrap = $("serviceSelector");
        Array.from(wrap.children).forEach((c) =>
          c.classList.toggle("active", c.dataset.service === selectedService),
        );
      } else {
        $("modalImg").src = g.src;
        $("modalLabel").textContent = g.label;
        const priceEl = $("modalPrice");
        if (priceEl) {
          priceEl.textContent = g.price ? String(g.price) : "";
          priceEl.style.display = g.price ? "block" : "none";
        }
        $("galleryModal").classList.add("show");
      }
    });
    wrap.appendChild(div);
  });
}

function buildTestimonials(data) {
  const wrap = $("testimonials");
  if (!wrap) return;
  wrap.innerHTML = "";
  (data.testimonials || []).forEach((t) => {
    const div = document.createElement("div");
    div.className = "testimonial";
    let stars = "";
    for (let i = 0; i < (t.stars || 5); i++)
      stars += '<i class="fas fa-star"></i>';
    div.innerHTML =
      `<div class="testimonial-stars">${stars}</div>` +
      `<div class="testimonial-text">"${t.text}"</div>` +
      `<div class="testimonial-name">— ${t.name}</div>`;
    wrap.appendChild(div);
  });
}

let selectedService = "all";
function buildServiceSelector(data) {
  const wrap = $("serviceSelector");
  wrap.innerHTML = "";

  // Define the categories available in the smart card. These correspond to
  // the service tags defined in DEFAULT_DATA. Keeping this list here allows
  // the service selector UI to remain dynamic and easy to update when adding
  // new offerings.
  const services = [
    { key: "all", label: "All" },
    { key: "web_it", label: "Web & IT" },
    { key: "digital", label: "Digital Cards" },
    { key: "design", label: "Graphic Design" },
    { key: "writing", label: "Writing & Editing" },
    { key: "research", label: "Research & Thesis" },
    { key: "ads", label: "Ad Management" },
  ];

  services.forEach((s) => {
    const btn = document.createElement("button");
    btn.textContent = s.label;
    btn.dataset.service = s.key;
    if (s.key === selectedService) btn.classList.add("active");
    btn.addEventListener("click", () => {
      selectedService = s.key;
      Array.from(wrap.children).forEach((c) =>
        c.classList.toggle("active", c.dataset.service === selectedService),
      );
      buildGallery(data, selectedService === "all" ? null : selectedService);
      updateWhatsAppLink(data);
    });
    wrap.appendChild(btn);
  });
}

function updateWhatsAppLink(data) {
  const wa = cleanPhone(data.whatsapp);
  const waDigits = wa.replace(/^\+/, "");
  const message = "Hi, I want to book an appointment.";
  const encoded = encodeURIComponent(message);
  const href = waDigits ? `https://wa.me/${waDigits}?text=${encoded}` : "#";
  $("waPrimaryBtn").href = href;
  $("whatsappSticky").href = href;
}

function updateHeroSecondary(data) {
  const phone = cleanPhone(data.phone);
  $("callHero").href = phone ? `tel:${phone}` : "#";
  $("callSticky").href = phone ? `tel:${phone}` : "#";
  const insta = normalizeUrl(data.instagram || data.linkedin || "") || "#";
  $("instaHero").href = insta;
}

function buildLocation(data) {
  // Only update hours if the element exists (it was removed in this customised version)
  const hoursEl = $("hours");
  if (hoursEl) hoursEl.textContent = data.hours || "";
  // Always update location
  $("location").textContent = data.location || "";
  const maps = normalizeUrl(data.mapsUrl || "");
  const mapsEl = $("mapsBtn");
  if (mapsEl) mapsEl.href = maps || "#";
}

function buildGalleryUploadUI(data) {
  const container = $("galleryUploadContainer");
  if (!container) return;

  container.innerHTML = "";
  const gallery = data.gallery || [];

  // Categories with their display names
  // Categories with their display names (customised for Perkins Creative)
  const categories = [
    { key: "web_it", label: "Web & IT" },
    { key: "digital", label: "Digital Cards" },
    { key: "design", label: "Graphic Design" },
    { key: "writing", label: "Writing & Editing" },
    { key: "research", label: "Research & Thesis" },
    { key: "ads", label: "Ad Management" },
  ];

  categories.forEach((cat) => {
    // Create category section header
    const catSection = document.createElement("div");
    catSection.style.cssText = `
      grid-column: 1 / -1;
      margin-top: 15px;
      margin-bottom: 10px;
      border-bottom: 2px solid #e0e0e0;
      padding-bottom: 8px;
    `;
    const catTitle = document.createElement("h4");
    catTitle.textContent = cat.label;
    catTitle.style.cssText = `margin: 0; font-size: 1rem; color: #0654ba;`;
    catSection.appendChild(catTitle);
    container.appendChild(catSection);

    // Get gallery items for this category
    const categoryItems = gallery.filter((g) => g.category === cat.key);

    // Create upload slots for this category (up to 4)
    categoryItems.slice(0, 4).forEach((item) => {
      // Find the actual index in the gallery array
      const actualIdx = gallery.indexOf(item);

      const uploadWrapper = document.createElement("div");
      uploadWrapper.style.cssText = `
        border: 2px solid #e0e0e0;
        border-radius: 8px;
        padding: 10px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s;
      `;

      const preview = document.createElement("img");
      preview.src = item.src;
      preview.style.cssText = `
        max-width: 100%;
        max-height: 100px;
        object-fit: cover;
        border-radius: 4px;
        margin-bottom: 8px;
      `;

      const label = document.createElement("div");
      label.textContent = item.label || "";
      label.style.cssText = `font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;`;

      const inputFile = document.createElement("input");
      inputFile.type = "file";
      inputFile.accept = "image/*";
      inputFile.style.display = "none";
      inputFile.id = `gallery_upload_${actualIdx}`;

      inputFile.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (ev) => {
          const base64 = ev.target?.result;
          // resize/compress before storing to avoid localStorage quota issues
          const resized = await resizeDataUrl(String(base64), 800, 800, 0.7);
          data.gallery[actualIdx].src = resized;
          const ok = setData(data);
          if (!ok) {
            toast(
              "Save failed: browser storage full. Use Export JSON to backup.",
            );
          }
          buildGalleryUploadUI(data);
          buildGallery(data);
          toast(`${cat.label} image updated!`);
        };
        reader.readAsDataURL(file);
      });

      const btnText = document.createElement("small");
      btnText.textContent = "Click to upload";
      btnText.style.cssText = `color: #999; display: block; margin-bottom: 8px;`;

      const priceInput = document.createElement("input");
      priceInput.type = "text";
      priceInput.placeholder = "Price (e.g., GHS 50)";
      priceInput.value = item.price || "";
      priceInput.style.cssText = `
        width: 100%;
        padding: 6px 8px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 0.8rem;
        box-sizing: border-box;
      `;
      priceInput.addEventListener("change", () => {
        data.gallery[actualIdx].price = priceInput.value;
        setData(data);
        toast("Price updated!");
      });

      // Prevent clicks on the price input from triggering the image file picker
      priceInput.addEventListener("click", (e) => e.stopPropagation());
      priceInput.addEventListener("mousedown", (e) => e.stopPropagation());
      priceInput.addEventListener("pointerdown", (e) => e.stopPropagation());
      priceInput.addEventListener("focus", (e) => e.stopPropagation());

      uploadWrapper.appendChild(preview);
      uploadWrapper.appendChild(label);
      uploadWrapper.appendChild(inputFile);
      uploadWrapper.appendChild(btnText);
      uploadWrapper.appendChild(priceInput);

      uploadWrapper.addEventListener("click", () => inputFile.click());
      uploadWrapper.addEventListener("mouseover", () => {
        uploadWrapper.style.borderColor = "#0654ba";
        uploadWrapper.style.backgroundColor = "rgba(6, 84, 186, 0.05)";
      });
      uploadWrapper.addEventListener("mouseout", () => {
        uploadWrapper.style.borderColor = "#e0e0e0";
        uploadWrapper.style.backgroundColor = "transparent";
      });

      container.appendChild(uploadWrapper);
    });
  });
}

function buildQr() {
  const url = window.location.href;
  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
    encodeURIComponent(url);
  $("qrImg").src = qrUrl;
}

function render(data) {
  $("name").textContent = data.name || DEFAULT_DATA.name;
  // Only set role and company if the corresponding elements exist. The customised
  // layout removes these lines from the card, but the editor still includes
  // fields for editing. Without these guards the page would throw errors.
  const roleEl = $("role");
  if (roleEl) roleEl.textContent = data.role || DEFAULT_DATA.role;
  const companyEl = $("company");
  if (companyEl) companyEl.textContent = data.company || DEFAULT_DATA.company;
  $("bio").textContent = data.bio || DEFAULT_DATA.bio;

  setPrimaryColor(data.primaryColor);
  $("avatar").src = data.avatarSrc || DEFAULT_DATA.avatarSrc;

  buildButtons(data);
  buildCategories(data.serviceTags || []);
  $("tagline").textContent = data.tagline || "";
  buildGallery(data);

  buildLocation(data);
  buildServiceSelector(data);
  buildGalleryUploadUI(data);
  updateHeroSecondary(data);
  updateWhatsAppLink(data);
  buildQr();
  syncEditorFields(data);

  applyModeUI();
}

// Share
async function shareCard() {
  const shareUrl = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url: shareUrl });
    } catch (e) {}
  } else if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("Card link copied!");
    } catch {
      toast("Copy failed. Please copy the URL manually.");
    }
  } else {
    toast("Share not supported. Copy the URL manually.");
  }
}

// vCard
function vcardEscape(s) {
  return (s || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function buildVCard(data) {
  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const phone = cleanPhone(data.phone);
  const website = normalizeUrl(data.website);

  const org = (data.vcard?.org || data.company || "").trim();
  const title = (data.vcard?.title || data.role || "").trim();
  const note = (data.vcard?.note || "").trim();

  const parts = name.split(/\s+/).filter(Boolean);
  const last = parts.length ? parts[parts.length - 1] : "";
  const first =
    parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0] || "";

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vcardEscape(last)};${vcardEscape(first)};;;`,
    `FN:${vcardEscape(name)}`,
  ];

  if (org) lines.push(`ORG:${vcardEscape(org)}`);
  if (title) lines.push(`TITLE:${vcardEscape(title)}`);
  if (phone) lines.push(`TEL;TYPE=CELL:${vcardEscape(phone)}`);
  if (email) lines.push(`EMAIL;TYPE=INTERNET:${vcardEscape(email)}`);
  if (website) lines.push(`URL:${vcardEscape(website)}`);
  if (note) lines.push(`NOTE:${vcardEscape(note)}`);

  lines.push("END:VCARD");
  return lines.join("\n");
}

function downloadTextFile(filename, text, mime) {
  const blob = new Blob([text], { type: mime || "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function saveContact() {
  const data = await getData(); // NEW: use hosted data if present
  const vcf = buildVCard(data);
  const safeName = (data.name || "contact")
    .trim()
    .replace(/[^a-z0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "");
  downloadTextFile(`${safeName || "contact"}.vcf`, vcf, "text/vcard");
  toast("Contact file downloaded (.vcf)");
}

// ------------------------------------
// THEME PACKS (multi-theme + backgrounds + animations)
// Click Theme button to cycle through theme packs
// ------------------------------------

const THEME_PACKS = [
  {
    id: "rose-gold",
    label: "Rose Gold",
    icon: "fas fa-palette",
    bodyClass: "theme-rose-gold",
  },
  {
    id: "blush",
    label: "Blush",
    icon: "fas fa-heart",
    bodyClass: "theme-blush",
  },
  {
    id: "nude",
    label: "Nude Marble",
    icon: "fas fa-tag",
    bodyClass: "theme-nude",
  },
  {
    id: "lavender",
    label: "Lavender",
    icon: "fas fa-palette",
    bodyClass: "theme-lavender",
  },
  {
    id: "emerald",
    label: "Emerald Luxe",
    icon: "fas fa-gem",
    bodyClass: "theme-emerald",
  },
  {
    id: "gold",
    label: "Gold Glitter",
    icon: "fas fa-crown",
    bodyClass: "theme-gold",
  },
  {
    id: "sunset",
    label: "Sunset",
    icon: "fas fa-sun",
    bodyClass: "theme-sunset",
  },
  {
    id: "cocoa",
    label: "Cocoa",
    icon: "fas fa-coffee",
    bodyClass: "theme-cocoa",
  },
  {
    id: "midnight",
    label: "Midnight",
    icon: "fas fa-moon",
    bodyClass: "theme-midnight",
  },
  {
    id: "white-marble",
    label: "White Marble",
    icon: "fas fa-feather-alt",
    bodyClass: "theme-white-marble",
  },
  {
    id: "black-marble",
    label: "Black Marble",
    icon: "fas fa-bolt",
    bodyClass: "theme-black-marble",
  },
  {
    id: "cyan",
    label: "Cyan Pop",
    icon: "fas fa-tint",
    bodyClass: "theme-cyan",
  },
];

function getSavedThemeId() {
  // For public deployments, always lock to Gold Glitter theme
  if (!IS_LOCAL_DEV) {
    return "gold";
  }
  // For local development, allow theme switching
  const saved = localStorage.getItem("dbc_theme_pack");
  if (!saved) {
    const legacy = localStorage.getItem("dbc_theme");
    if (legacy === "dark") return "midnight";
    if (legacy === "light") return "ocean";
    return "gold"; // Default to Gold for consistency
  }
  return saved;
}

/**
 * NEW: snapshot current CARD vars so we can fade them out after theme switch
 */
function snapshotCardVars() {
  const cardEl = document.querySelector(".card");
  if (!cardEl) return;

  const csCard = getComputedStyle(cardEl);
  const prevCardImg = csCard.getPropertyValue("--card-image").trim() || "none";
  const prevCardGrad = csCard.getPropertyValue("--card-grad").trim() || "none";
  const prevCardOpacity =
    csCard.getPropertyValue("--card-img-opacity").trim() || "0.28";

  cardEl.style.setProperty("--card-image-prev", prevCardImg);
  cardEl.style.setProperty("--card-grad-prev", prevCardGrad);
  cardEl.style.setProperty("--card-img-opacity-prev", prevCardOpacity);

  // show prev layer immediately, then fade it out
  cardEl.style.setProperty("--card-prev-opacity", "1");
}

/**
 * NEW: fade out and cleanup card prev vars
 */
function fadeOutCardPrev() {
  const cardEl = document.querySelector(".card");
  if (!cardEl) return;

  // fade out (CSS transition handles the smooth fade)
  window.clearTimeout(fadeOutCardPrev._fade);
  fadeOutCardPrev._fade = window.setTimeout(() => {
    cardEl.style.setProperty("--card-prev-opacity", "0");
  }, 40);

  // cleanup after fade
  window.clearTimeout(fadeOutCardPrev._t);
  fadeOutCardPrev._t = window.setTimeout(() => {
    cardEl.style.setProperty("--card-prev-opacity", "0");
    cardEl.style.setProperty("--card-image-prev", "none");
    cardEl.style.setProperty("--card-grad-prev", "none");
  }, 760);
}

function applyThemePack(themeId, { animate = true } = {}) {
  const pack = THEME_PACKS.find((t) => t.id === themeId) || THEME_PACKS[0];

  // 1) snapshot CARD (for card crossfade)
  snapshotCardVars();

  // 2) snapshot BODY background vars (for body crossfade)
  const cs = getComputedStyle(document.body);
  const prevBgImg = cs.getPropertyValue("--bg-image").trim() || "none";
  const prevBgGrad = cs.getPropertyValue("--bg-grad").trim() || "none";
  const prevBgFilter =
    cs.getPropertyValue("--bg-filter").trim() || "saturate(1) contrast(1)";
  const prevBgScale = cs.getPropertyValue("--bg-scale").trim() || "1";

  document.body.style.setProperty("--bg-image-prev", prevBgImg);
  document.body.style.setProperty("--bg-grad-prev", prevBgGrad);
  document.body.style.setProperty("--bg-filter-prev", prevBgFilter);
  document.body.style.setProperty("--bg-scale-prev", prevBgScale);
  document.body.style.setProperty("--bg-prev-opacity", "1");

  // remove previous theme-* classes without touching other body classes
  [...document.body.classList].forEach((c) => {
    if (c.startsWith("theme-") || c === "dark-mode")
      document.body.classList.remove(c);
  });

  // apply new theme
  document.body.classList.add(pack.bodyClass);
  // Only save theme to localStorage on local development; public always stays locked to Gold
  if (IS_LOCAL_DEV) {
    localStorage.setItem("dbc_theme_pack", pack.id);
  }

  // update the button label/icon so client can SEE the innovation
  const btn = $("themeBtn");
  if (btn) {
    const i = btn.querySelector("i");
    const span = btn.querySelector("span");
    if (i) i.className = pack.icon;
    if (span) span.textContent = pack.label;
    btn.title = `Theme: ${pack.label}`;
  }

  if (animate) {
    document.body.classList.add("theme-swap");

    // fade out previous BODY background layer
    window.clearTimeout(applyThemePack._fade);
    applyThemePack._fade = window.setTimeout(() => {
      document.body.style.setProperty("--bg-prev-opacity", "0");
    }, 40);

    // fade out previous CARD background layer (NEW)
    fadeOutCardPrev();

    window.clearTimeout(applyThemePack._t);
    applyThemePack._t = window.setTimeout(() => {
      document.body.classList.remove("theme-swap");

      // cleanup body prev
      document.body.style.setProperty("--bg-prev-opacity", "0");
      document.body.style.setProperty("--bg-image-prev", "none");
      document.body.style.setProperty("--bg-grad-prev", "none");
    }, 760);
  } else {
    // no animation, clear prev immediately
    document.body.style.setProperty("--bg-prev-opacity", "0");
    document.body.style.setProperty("--bg-image-prev", "none");
    document.body.style.setProperty("--bg-grad-prev", "none");

    // clear card prev immediately
    const cardEl = document.querySelector(".card");
    if (cardEl) {
      cardEl.style.setProperty("--card-prev-opacity", "0");
      cardEl.style.setProperty("--card-image-prev", "none");
      cardEl.style.setProperty("--card-grad-prev", "none");
    }
  }
}

function cycleThemePack() {
  // Public deployments: theme switching disabled
  if (!IS_LOCAL_DEV) {
    toast("Theme locked for this public version.");
    return;
  }
  const currentId = getSavedThemeId();
  const idx = THEME_PACKS.findIndex((t) => t.id === currentId);
  const next = THEME_PACKS[(idx + 1 + THEME_PACKS.length) % THEME_PACKS.length];
  applyThemePack(next.id);
}

// Theme preset (editor presets, separate from theme packs)
// NOTE: This uses local data because it's an editor action.
function applyThemePreset(preset) {
  const data = getLocalData();
  const themes =
    data.themes && Object.keys(data.themes).length
      ? data.themes
      : DEFAULT_DATA.themes;
  const theme = themes[preset];
  if (theme && theme.primaryColor) {
    document.documentElement.style.setProperty(
      "--primary-color",
      theme.primaryColor,
    );
    data.primaryColor = theme.primaryColor;
    data.themePreset = preset;
    setData(data);
  }
}

// Editor
function syncEditorFields(data) {
  $("f_name").value = data.name || "";
  $("f_role").value = data.role || "";
  $("f_company").value = data.company || "";
  $("f_bio").value = data.bio || "";
  $("f_color").value = data.primaryColor || DEFAULT_DATA.primaryColor;

  $("f_phone").value = data.phone || "";
  $("f_email").value = data.email || "";
  $("f_whatsapp").value = data.whatsapp || "";
  $("f_linkedin").value = data.linkedin || "";
  $("f_twitter").value = data.twitter || "";

  $("f_tagline").value = data.tagline || "";
  $("f_hours").value = data.hours || "";
  $("f_location").value = data.location || "";
  $("f_instagram").value = data.instagram || "";
  // pricing and WhatsApp presets fields removed from editor

  const preset = data.themePreset || DEFAULT_DATA.themePreset;
  if ($("f_themePreset")) $("f_themePreset").value = preset;
}

function collectEditorFields() {
  const existing = getLocalData();
  const next = {
    ...existing,
    name: $("f_name").value.trim() || existing.name,
    role: $("f_role").value.trim() || existing.role,
    company: $("f_company").value.trim() || existing.company,
    bio: $("f_bio").value.trim() || existing.bio,
    primaryColor: $("f_color").value.trim() || existing.primaryColor,

    phone: $("f_phone").value.trim() || existing.phone,
    email: $("f_email").value.trim() || existing.email,
    whatsapp: $("f_whatsapp").value.trim() || existing.whatsapp,
    linkedin: $("f_linkedin").value.trim() || existing.linkedin,
    twitter: $("f_twitter").value.trim() || existing.twitter,

    tagline: $("f_tagline").value.trim() || existing.tagline,
    hours: $("f_hours").value.trim() || existing.hours,
    location: $("f_location").value.trim() || existing.location,
    instagram: $("f_instagram").value.trim() || existing.instagram,
    // pricing removed
  };

  next.themePreset =
    ($("f_themePreset") && $("f_themePreset").value.trim()) ||
    existing.themePreset ||
    DEFAULT_DATA.themePreset;

  next.vcard = {
    ...existing.vcard,
    org: next.company,
    title: next.role,
  };

  return next;
}

function toggleEditor() {
  if (!IS_LOCAL_DEV) return; // Public deployments: editing disabled
  if (isLocked()) return toast("Locked. Unlock to edit.");
  $("editor").classList.toggle("show");
}

function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  toast("Reset done");
  render(getLocalData());
}

function exportJson() {
  const data = getLocalData();
  downloadTextFile(
    "digital_card_client.json",
    JSON.stringify(data, null, 2),
    "application/json",
  );
  toast("Exported JSON");
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const merged = {
        ...structuredClone(DEFAULT_DATA),
        ...parsed,
        vcard: { ...DEFAULT_DATA.vcard, ...(parsed.vcard || {}) },
      };
      setData(merged);
      toast("Imported! Updated card.");
      render(getLocalData());
    } catch {
      toast("Invalid JSON file.");
    }
  };
  reader.readAsText(file);
}

// Modes
function applyModeUI() {
  const mode = getMode();
  const locked = isLocked();

  const modeBtn = $("modeBtn");
  const actionsBar = $("actionsBar");
  const themeBtn = $("themeBtn");

  if (mode === "builder" && IS_LOCAL_DEV) {
    // Local development: full builder mode with all controls visible
    modeBtn.style.display = "inline-flex";
    modeBtn.innerHTML = '<i class="fas fa-tools"></i> <span>Builder</span>';
    themeBtn.style.display = "inline-flex";
    actionsBar.style.display = "flex";

    $("editToggleBtn").style.display = locked ? "none" : "inline-flex";
    $("lockBtn").innerHTML = locked
      ? '<i class="fas fa-unlock"></i> Unlock'
      : '<i class="fas fa-lock"></i> Lock';
    $("lockBtn").style.display = "inline-flex";

    const sticky = $("stickyBar");
    if (sticky) sticky.style.display = "none";
  } else {
    // Public/Delivery mode: hide all builder controls completely
    $("editor").classList.remove("show");

    // Hide all builder-related buttons completely
    modeBtn.style.display = "none";
    themeBtn.style.display = "none";
    $("editToggleBtn").style.display = "none";
    $("lockBtn").style.display = "none";

    // Keep actions bar visible so Share and Save Contact remain accessible
    actionsBar.style.display = "flex";

    const sticky = $("stickyBar");
    if (sticky) sticky.style.display = "";
  }
}

function toggleMode() {
  // Public deployments: mode switching disabled
  if (!IS_LOCAL_DEV) {
    toast("Locked to delivery mode for this public version.");
    return;
  }
  const mode = getMode();
  const next = mode === "builder" ? "delivery" : "builder";
  setMode(next);
  toast(next === "builder" ? "Builder Mode" : "Delivery Mode");
  applyModeUI();
}

// Init
(async function init() {
  applyThemePack(getSavedThemeId(), { animate: false });

  // For local development, set default to builder; public always uses delivery
  if (IS_LOCAL_DEV && !localStorage.getItem(MODE_KEY)) setMode("builder");

  // IMPORTANT: Removed the destructive "reset/migration" block you had here
  // because it was wiping client edits (tagline/serviceTags/gallery) every load.
  // If you ever need a migration, do it conditionally and safely (not hard reset).

  $("themeBtn").addEventListener("click", () => cycleThemePack());
  $("modeBtn").addEventListener("click", (e) => {
    e.preventDefault();
    toggleMode();
  });

  $("shareBtn").addEventListener("click", shareCard);
  $("saveContactBtn").addEventListener("click", saveContact);
  $("editToggleBtn").addEventListener("click", toggleEditor);

  $("saveEditsBtn").addEventListener("click", async () => {
    const next = collectEditorFields();
    setData(next);
    if (next.themePreset) applyThemePreset(next.themePreset);
    // In builder mode, render local; in delivery it will still show hosted anyway
    render(getLocalData());
    toast("Saved!");
  });

  $("resetBtn").addEventListener("click", resetAll);
  $("exportBtn").addEventListener("click", exportJson);

  $("importInput").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) importJson(f);
    e.target.value = "";
  });

  // Set up avatar upload handler: allow customizing the profile photo in the builder
  const avatarInput = $("f_avatarFile");
  if (avatarInput) {
    avatarInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const base64 = ev.target?.result;
        // Resize/compress the uploaded image to reduce localStorage usage
        const resized = await resizeDataUrl(String(base64), 800, 800, 0.8);
        const data = getLocalData();
        data.avatarSrc = resized;
        setData(data);
        // Immediately update the avatar in the card
        const avatarEl = $("avatar");
        if (avatarEl) avatarEl.src = resized;
        toast("Profile photo updated!");
      };
      reader.readAsDataURL(file);
    });
  }

  $("lockBtn").addEventListener("click", () => {
    const locked = isLocked();
    setLocked(!locked);
    toast(!locked ? "Locked" : "Unlocked");
    if (!locked) $("editor").classList.remove("show");
    render(getLocalData());
  });

  $("modalClose").addEventListener("click", () => {
    $("galleryModal").classList.remove("show");
  });

  document.addEventListener("click", (e) => {
    const modalEl = $("galleryModal");
    if (!modalEl.classList.contains("show")) return;
    const imgEl = $("modalImg");
    const closeBtn = $("modalClose");
    if (imgEl.contains(e.target) || closeBtn.contains(e.target)) return;
    modalEl.classList.remove("show");
  });

  document.addEventListener("keyup", (e) => {
    if (e.key === "Escape") $("galleryModal").classList.remove("show");
  });

  // NEW: render using remote-first loader so GitHub link loads client data.json
  const data = await getData();
  render(data);

  window.addEventListener("hashchange", buildQr);
})();

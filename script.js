document.addEventListener("DOMContentLoaded", function () {
  // --- 1. SLIDER LOGIC ---
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.querySelector(".slider-dots");

  if (slides.length > 0) {
    let currentSlide = 0;
    let slideInterval;

    slides.forEach((slide, index) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        goToSlide(index);
        resetInterval();
      });
      if (dotsContainer) dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function goToSlide(slideNumber) {
      slides[currentSlide].classList.remove("active");
      if (dots[currentSlide]) dots[currentSlide].classList.remove("active");

      currentSlide = slideNumber;

      slides[currentSlide].classList.add("active");
      if (dots[currentSlide]) dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
      let next = currentSlide + 1;
      if (next >= slides.length) next = 0;
      goToSlide(next);
    }

    function startInterval() {
      slideInterval = setInterval(nextSlide, 5000);
    }
    function resetInterval() {
      clearInterval(slideInterval);
      startInterval();
    }
    startInterval();
  }

  // --- 2. MOBILE MENU ---
  const menuToggle = document.querySelector("#mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("is-active");
    });
    // Tutup menu saat link diklik
    navLinks.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("is-active");
    });
  }

  // --- 3. MODAL PRODUCT POPUP (UPDATED FOR REVISION) ---
  const modal = document.getElementById("product-modal");
  const closeBtn = document.querySelector(".close-modal");
  const detailButtons = document.querySelectorAll(".btn-details");

  // Element di dalam modal
  const modalImg = document.getElementById("modal-image");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");

  // Element Baru
  const modalIngredients = document.getElementById("modal-ingredients");
  const modalVolume = document.getElementById("modal-volume");
  const modalPrice = document.getElementById("modal-price");
  const modalRating = document.getElementById("modal-rating");
  const btnShopee = document.getElementById("btn-shopee");
  const btnTiktok = document.getElementById("btn-tiktok");

  if (modal) {
    detailButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        // Ambil data dari atribut tombol
        const imgSrc = btn.getAttribute("data-img");
        const title = btn.getAttribute("data-title");
        const desc = btn.getAttribute("data-desc");
        const ingredients = btn.getAttribute("data-ingredients");
        const volume = btn.getAttribute("data-volume");
        const price = btn.getAttribute("data-price");
        const rating = btn.getAttribute("data-rating");
        const shopeeLink = btn.getAttribute("data-shopee");
        const tiktokLink = btn.getAttribute("data-tiktok");

        // Isi modal
        modalImg.src = imgSrc;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        // Isi Data Baru
        if (modalIngredients) modalIngredients.textContent = ingredients || "-";
        if (modalVolume) modalVolume.textContent = volume || "-";
        if (modalPrice) modalPrice.textContent = price || "Rp -";
        if (modalRating) modalRating.textContent = rating || "5.0";

        // Set Link Tombol
        if (btnShopee) btnShopee.href = shopeeLink || "#";
        if (btnTiktok) btnTiktok.href = tiktokLink || "#";

        // Tampilkan modal
        modal.classList.add("active");
      });
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });

    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  }

  // --- 4. CONTACT FORM FEEDBACK ---
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const btn = contactForm.querySelector("button");
      btn.innerText = "SENDING...";
      btn.disabled = true;

      // Simulasi loading 2 detik lalu sukses
      setTimeout(() => {
        contactForm.innerHTML = `
          <div style="text-align: center; color: white; padding: 2rem; background: rgba(255,255,255,0.1); border-radius: 10px;">
            <i class="fas fa-check-circle" style="font-size: 3rem; color: #4CAF50; margin-bottom: 1rem;"></i>
            <h3>Pesan Terkirim!</h3>
            <p>Terima kasih telah menghubungi OrbitGrow. Tim kami akan membalas email Anda secepatnya.</p>
            <button onclick="location.reload()" class="btn" style="margin-top:1rem;">Kirim Pesan Lain</button>
          </div>
        `;
      }, 2000);
    });
  }
});

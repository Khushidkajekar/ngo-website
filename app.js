/* ==========================================================================
   Hope Foundation - Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. Sticky Navbar & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburger-toggle');
  const closeDrawerBtn = document.getElementById('close-drawer');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Scroll Header backdrop
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Drawer Toggle
  function openMobileNav() {
    mobileDrawer.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileDrawer.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileNav);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileNav);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileNav);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ------------------------------------------------------------------------
     2. Animated Stat Counters
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('.counter');
  let animated = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; // 2 seconds
      const increment = Math.ceil(target / (duration / 16));

      let current = 0;
      const updateCount = () => {
        current += increment;
        if (current < target) {
          counter.innerText = current.toLocaleString();
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };
      updateCount();
    });
  }

  // Trigger when hero stat ribbon comes into view
  const heroRibbon = document.querySelector('.hero-stats-ribbon');
  if (heroRibbon) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(heroRibbon);
  }

  /* ------------------------------------------------------------------------
     3. Programs Filter System
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('#program-filters .tab-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      programCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Testimonials Carousel
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  let currentSlide = 0;
  let carouselInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  // Auto slide every 6s
  if (slides.length > 0) {
    carouselInterval = setInterval(nextSlide, 6000);

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        clearInterval(carouselInterval);
        showSlide(index);
        carouselInterval = setInterval(nextSlide, 6000);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Gallery Lightbox
     ------------------------------------------------------------------------ */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeLightboxBtn = document.getElementById('close-lightbox');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src') || item.querySelector('img').src;
      lightboxImg.src = src;
      lightboxModal.classList.add('active');
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive Donation Modal & Calculator
     ------------------------------------------------------------------------ */
  const donateModal = document.getElementById('donate-modal');
  const openDonateBtns = document.querySelectorAll('.open-donate-modal');
  const closeDonateBtn = document.getElementById('close-donate-modal');
  const modalProgramName = document.getElementById('modal-program-name');
  
  const typeBtns = document.querySelectorAll('.donation-type-toggle .toggle-btn');
  const amountBtns = document.querySelectorAll('.amount-btn');
  const customAmountInput = document.getElementById('custom-amount');
  const impactHeadline = document.getElementById('impact-headline');
  const impactDetail = document.getElementById('impact-detail');
  const processDonationBtn = document.getElementById('process-donation-btn');

  let currentAmount = 50;
  let currentType = 'one-time';

  // Open Donate Modal
  openDonateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const progName = btn.getAttribute('data-program');
      if (modalProgramName) {
        modalProgramName.innerText = progName ? progName : 'General Hope Fund';
      }
      donateModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close Donate Modal
  function closeDonateModal() {
    donateModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeDonateBtn) closeDonateBtn.addEventListener('click', closeDonateModal);
  if (donateModal) {
    donateModal.addEventListener('click', (e) => {
      if (e.target === donateModal) closeDonateModal();
    });
  }

  // Toggle Type (One-time vs Monthly)
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentType = btn.getAttribute('data-type');
      updateImpactCalculator();
    });
  });

  // Amount Preset Buttons
  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customAmountInput.value = '';
      currentAmount = parseFloat(btn.getAttribute('data-amount')) || 50;
      updateImpactCalculator();
    });
  });

  // Custom Amount Input
  if (customAmountInput) {
    customAmountInput.addEventListener('input', (e) => {
      amountBtns.forEach(b => b.classList.remove('active'));
      const val = parseFloat(e.target.value);
      currentAmount = isNaN(val) || val <= 0 ? 0 : val;
      updateImpactCalculator();
    });
  }

  // Update Calculator Text dynamically
  function updateImpactCalculator() {
    const isMonthly = currentType === 'monthly';
    const frequencyText = isMonthly ? '/month' : '';

    if (currentAmount >= 250) {
      impactHeadline.innerText = `Full Semester Scholarship & Supplies`;
      impactDetail.innerText = `Your $${currentAmount}${frequencyText} gift sponsors a student's entire semester tuition, books, and solar tech access.`;
    } else if (currentAmount >= 100) {
      impactHeadline.innerText = `Solar Energy Kit & Clean Water Well Contribution`;
      impactDetail.innerText = `Your $${currentAmount}${frequencyText} provides solar lighting for a school classroom or 20 clean water filters.`;
    } else if (currentAmount >= 50) {
      impactHeadline.innerText = `Clean Water For 5 Families`;
      impactDetail.innerText = `Your $${currentAmount}${frequencyText} provides clean water, water testing kits, and sanitation supplies.`;
    } else if (currentAmount >= 25) {
      impactHeadline.innerText = `Digital Textbooks For 10 Students`;
      impactDetail.innerText = `Your $${currentAmount}${frequencyText} equips 10 students with digital learning subscriptions for a year.`;
    } else {
      impactHeadline.innerText = `Every Dollar Counts`;
      impactDetail.innerText = `Your gift directly supports frontline humanitarian work where needed most.`;
    }

    if (processDonationBtn) {
      processDonationBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Complete $${currentAmount} ${isMonthly ? 'Monthly' : ''} Donation`;
    }
  }

  // Process Simulated Donation
  if (processDonationBtn) {
    processDonationBtn.addEventListener('click', () => {
      if (currentAmount <= 0) {
        alert('Please enter or select a valid donation amount.');
        return;
      }

      processDonationBtn.disabled = true;
      processDonationBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Secure Payment...`;

      setTimeout(() => {
        alert(`Thank you so much! Your tax-deductible donation of $${currentAmount} to Hope Foundation has been received successfully. A receipt has been sent to your email.`);
        processDonationBtn.disabled = false;
        updateImpactCalculator();
        closeDonateModal();
      }, 1500);
    });
  }

  /* ------------------------------------------------------------------------
     7. Form Submissions (Volunteer & Contact)
     ------------------------------------------------------------------------ */
  const volunteerForm = document.getElementById('volunteer-form');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('vol-name').value;
      alert(`Thank you, ${name}! Your volunteer application has been received. Our team will contact you within 48 hours.`);
      volunteerForm.reset();
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      alert(`Thank you, ${name}! Your message has been sent to Hope Foundation. We will respond promptly.`);
      contactForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to the Hope Foundation newsletter!');
      newsletterForm.reset();
    });
  }

});

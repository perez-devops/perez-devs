// Counter animation function
function animateCounter(counter) {
  const target = parseInt(counter.dataset.target);
  let current = 0;
  const increment = target / 50; // Divide animation into 50 steps

  const updateCounter = () => {
    if (current < target) {
      current += increment;
      counter.textContent = Math.ceil(current) + "+"; // Ensure it's a string
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = target + "+"; // Ensure it's a string
    }
  };

  updateCounter();
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
        animateCounter(entry.target);
        entry.target.classList.add("counted"); // Prevent re-animation
      }
    });
  },
  { threshold: 0.5 }
);

// Observe all counter elements
document.addEventListener("DOMContentLoaded", () => {
  // Setup counter observers
  document.querySelectorAll(".counter").forEach((counter) => {
    counterObserver.observe(counter);
  });

  // Original typing effect code below
  const jobElement = document.getElementById("job");

  if (!jobElement) return;
  const jobTitles = ["Web Developer?", "Graphic Designer?", "Web Designer?"];

  const typingDelay = 100;
  const deletingDelay = 50;
  const pauseWhenFull = 1200;

  let currentTitleIndex = 0;
  let currentCharCount = 0;
  let currentlyDeleting = false;

  function render() {
    const fullTitle = jobTitles[currentTitleIndex];
    jobElement.textContent = fullTitle.slice(0, currentCharCount);
  }

  function scheduleNext(delay) {
    setTimeout(animationStep, delay);
  }

  function animationStep() {
    const fullTitle = jobTitles[currentTitleIndex];

    if (!currentlyDeleting) {
      currentCharCount += 1;
      render();

      if (currentCharCount === fullTitle.length) {
        currentlyDeleting = true;
        scheduleNext(pauseWhenFull);
        return;
      }
      scheduleNext(typingDelay);
      return;
    }

    currentCharCount -= 1;
    render();

    if (currentCharCount === 0) {
      currentlyDeleting = false;
      currentTitleIndex = (currentTitleIndex + 1) % jobTitles.length;
      scheduleNext(typingDelay);
      return;
    }

    scheduleNext(deletingDelay);
  }
  animationStep();

  // Testimonial Slider
  const sliderTrack = document.querySelector(".testimonial-track");
  const slides = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".dot");
  const prevButton = document.querySelector(".slider-nav.prev");
  const nextButton = document.querySelector(".slider-nav.next");

  let currentSlide = 0;
  const slideCount = slides.length;

  // Initialize slider
  function initSlider() {
    sliderTrack.style.width = `${slideCount * 100}%`;
    slides.forEach((slide) => (slide.style.width = `${100 / slideCount}%`));
    updateSlider();
  }

  // Update slider position and dots
  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${
      currentSlide * (100 / slideCount)
    }%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }

  // Next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    updateSlider();
  }

  // Previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateSlider();
  }

  // Event listeners
  prevButton.addEventListener("click", prevSlide);
  nextButton.addEventListener("click", nextSlide);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      updateSlider();
    });
  });

  // Auto-advance slides every 5 seconds
  setInterval(nextSlide, 5000);

  // Initialize the slider
  initSlider();
});

// Animate skills progress bars and percentage numbers when skills section is visible
document.addEventListener("DOMContentLoaded", () => {
  const skillsSection = document.querySelector(".skills");
  if (!skillsSection) return;

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate each skill
          document.querySelectorAll(".skill").forEach((skill) => {
            const bar = skill.querySelector(".progress-bar");
            const percentEl = skill.querySelector(".percentage");
            const target = parseInt(percentEl.dataset.target, 10) || 0;

            // Animate bar width via CSS transition
            const widthTarget = bar.dataset.width || target;
            bar.style.width = widthTarget + "%";
            skill.classList.add("animated");

            // Count up number
            let current = 0;
            const steps = 60; // smoothness
            const increment = target / steps;
            const stepTime = 1200 / steps; // total ~1.2s

            const counterInterval = setInterval(() => {
              current += increment;
              if (current >= target) {
                percentEl.textContent = target + "%";
                clearInterval(counterInterval);
              } else {
                percentEl.textContent = Math.ceil(current) + "%";
              }
            }, stepTime);
          });

          // Once animated, stop observing
          observer.unobserve(skillsSection);
        }
      });
    },
    { threshold: 0.4 }
  );

  skillObserver.observe(skillsSection);
});

// Navbar mobile toggle and scroll behavior
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navbar = document.querySelector(".navbar");
  if (!navToggle || !navLinks || !navbar) return;

  let lastScrollTop = 0;
  const scrollThreshold = 100; // How far to scroll before showing/hiding navbar

  // Handle mobile toggle
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    navToggle.classList.toggle("active");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("li").forEach((item) => {
    item.addEventListener("click", () => {
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });
  });

  // Handle scroll behavior
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
      // Scrolling down & past threshold - hide navbar
      navbar.classList.remove("visible");
      navbar.classList.add("hidden");
    } else {
      // Scrolling up or at top - show navbar
      navbar.classList.remove("hidden");
      navbar.classList.add("visible");
    }

    lastScrollTop = scrollTop;
  });
});

const swiperTestimonial = new Swiper(".testimonial__swiper", {
  loop: true,
  slidesPerView: "auto",
  centeredSlides: "auto",
  spaceBetween: 16,
  grabCursor: true,
  speed: 600,
  effect: "coverflow",
  coverflowEffect: {
    rotate: -90,
    depth: 600,
    modifier: 0.5,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});

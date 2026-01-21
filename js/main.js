document.addEventListener("DOMContentLoaded", () => {

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  hamburger?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  const images = [
    "assets/images/Rectangle 6723.jpg",
    "assets/images/Arose.jpg",
    "assets/images/Bella.jpg",
    "assets/images/opt3.jpg"
  ];

  let currentIndex = 0;
  const mainImage = document.getElementById("mainImage");
  const dots = document.querySelectorAll(".dot");
  const nextBtn = document.querySelector(".slider-btn.next");
  const prevBtn = document.querySelector(".slider-btn.prev");

  function updateSlider(index) {
    currentIndex = index;
    mainImage.src = images[currentIndex];

    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex]?.classList.add("active");


    thumbnails.forEach(t => t.classList.remove("active"));
    thumbnails[currentIndex]?.classList.add("active");
  }

  nextBtn?.addEventListener("click", () => {
    updateSlider((currentIndex + 1) % images.length);
  });

  prevBtn?.addEventListener("click", () => {
    updateSlider((currentIndex - 1 + images.length) % images.length);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => updateSlider(i));
  });


const thumbnails = document.querySelectorAll(
  ".product-thumbnails-1 img, .product-thumbnails-2 img"
);

thumbnails.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    const imageIndex = i % images.length; 
    updateSlider(imageIndex);

    thumbnails.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

  const subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
  const singleSub = document.querySelector(".subscription.single");
  const doubleSub = document.querySelector(".subscription.double");
  const mostPopular = document.querySelector(".most-popular");

  function updateSubscription(type) {
    if (type === "single") {
      singleSub.classList.add("subscription-active");
      doubleSub.classList.remove("subscription-active");
      mostPopular.style.display = "block";
    } else {
      doubleSub.classList.add("subscription-active");
      singleSub.classList.remove("subscription-active");
      mostPopular.style.display = "none";
    }
  }

  subscriptionRadios.forEach(radio => {
    radio.addEventListener("change", () => updateSubscription(radio.value));
  });

  updateSubscription("single");

  const addToCartBtn = document.querySelector(".add-to-cart");

  function getSelectedValue(name) {
    return document.querySelector(`input[name="${name}"]:checked`)?.nextElementSibling?.textContent || "";
  }

  function updateAddToCartLink() {
    const subscription = document.querySelector('input[name="subscription"]:checked')?.value;
    const fragrance1 = getSelectedValue("double-frag-1");
    const fragrance2 = subscription === "double" ? getSelectedValue("double-frag-2") : "";

    const url = `https://dummy-checkout.com/cart?type=${subscription}&f1=${fragrance1}&f2=${fragrance2}`;
    addToCartBtn.href = url;
  }

  document.querySelectorAll("input[type='radio']").forEach(radio => {
    radio.addEventListener("change", updateAddToCartLink);
  });

  updateAddToCartLink();

  const counters = document.querySelectorAll(".percent");

  const runCounter = (el) => {
    const target = Number(el.dataset.value);
    let count = 0;

    const step = () => {
      if (count < target) {
        count++;
        el.textContent = count + "%";
        requestAnimationFrame(step);
      } else {
        el.textContent = target + "%";
      }
    };
    step();
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  
  counters.forEach(counter => observer.observe(counter));

  document.querySelectorAll(".accordion-item").forEach(item => {
    item.querySelector(".accordion-header").addEventListener("click", () => {
      document.querySelectorAll(".accordion-item").forEach(i => {
        i.classList.remove("active");
        i.querySelector(".accordion-icon").textContent = "+";
      });
      item.classList.add("active");
      item.querySelector(".accordion-icon").textContent = "−";
    });
  });

  document.querySelectorAll("img").forEach(img => {
    img.setAttribute("loading", "lazy");
  });

});

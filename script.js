document.addEventListener("DOMContentLoaded", function () {

  const images = document.querySelectorAll(".gallery-item img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const closeBtn = document.querySelector(".close");

  let currentIndex = 0;

  images.forEach((img, index) => {
    img.addEventListener("click", function () {
      currentIndex = index;
      lightbox.classList.add("active");
      lightboxImg.src = img.src;
    });
  });

  closeBtn.onclick = () => lightbox.classList.remove("active");

  lightbox.onclick = (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  };

  prevBtn.onclick = (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
  };

  nextBtn.onclick = (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
  };

});
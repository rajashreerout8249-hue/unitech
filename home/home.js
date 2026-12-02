/* =========================================================
   HOME PAGE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* Hero text slide-in */
  const hero = document.querySelector(".hero-copy");

  if (hero) {
    setTimeout(function () {
      hero.classList.add("show");
    }, 150);
  }


  /* Portfolio/image slider, if the Home page contains one. */
  const slideImage = document.getElementById("slideImage");
  const thumbs = document.querySelectorAll(".thumb");

  if (slideImage && thumbs.length) {
    const images = [
      "../assets/images/portfolio-1.jpg",
      "../assets/images/portfolio-2.jpg",
      "../assets/images/portfolio-3.jpg",
      "../assets/images/portfolio-4.jpg"
    ];

    let current = 0;

    function showSlide(index) {
      current = index;
      slideImage.src = images[current];
      thumbs.forEach(function (t) {
        t.classList.remove("active");
      });
      if (thumbs[current]) {
        thumbs[current].classList.add("active");
      }
    }

    setInterval(function () {
      showSlide((current + 1) % images.length);
    }, 3000);

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener("click", function () {
        showSlide(index);
      });
    });
  }
});

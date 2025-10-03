document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('opacity-100');
      slide.classList.add('opacity-0');
    });
    slides[index].classList.remove('opacity-0');
    slides[index].classList.add('opacity-100');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  // প্রথম স্লাইডটি দেখান
  showSlide(currentSlide);

  // প্রতি 5 সেকেন্ড পর পর স্লাইড পরিবর্তন করুন
  setInterval(nextSlide, 5000);
});
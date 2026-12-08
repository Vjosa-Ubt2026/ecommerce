// Glowing JavaScript
// Slider: move between the three original collection images.
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function(slide, i) { slide.hidden = i !== currentSlide; });
    document.getElementById('slide-number').textContent = (currentSlide + 1) + ' / ' + slides.length;
}
if (slides.length) {
    document.getElementById('prev').addEventListener('click', function() { showSlide(currentSlide - 1); });
    document.getElementById('next').addEventListener('click', function() { showSlide(currentSlide + 1); });
}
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
// Show/hide passwords without storing any credentials.
document.querySelectorAll('.toggle-password').forEach(function(button) {
    button.addEventListener('click', function() {
        const field = document.getElementById(button.dataset.target);
        field.type = field.type === 'password' ? 'text' : 'password';
        button.textContent = field.type === 'password' ? 'Show' : 'Hide';
    });
});
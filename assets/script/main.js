document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageNums = document.querySelectorAll('.page-num');
    const arrowBtns = document.querySelectorAll('.arrow-btn');

    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        if (index >= totalSlides) {
            currentSlide = 0;
        }
        else if (index < 0) {
            currentSlide = totalSlides - 1;
        }
        else {
            currentSlide = index;
        }

        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');

        pageNums.forEach(num => num.classList.remove('active'));
        if(pageNums[currentSlide]) {
            pageNums[currentSlide].classList.add('active');
        }
    }

    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });

    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });

    
    pageNums.forEach((num, index) => {
        num.addEventListener('click', () => {
            showSlide(index);
        });
    });

    arrowBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            if(event.target.classList.contains('next')){
                showSlide(currentSlide + 1);
            } else {
                showSlide(currentSlide - 1);
            }
        });
    });

    showSlide(0);
});
let slides = document.querySelectorAll(".slide");
        let pageNums = document.querySelectorAll(".page-num");
        let prevBtn = document.getElementById("prevBtn");
        let nextBtn = document.getElementById("nextBtn");
        let currentIndex = 0;
        const totalSlides = slides.length;

        function showSlide(index) {
          if(index >= totalSlides) currentIndex = 0;
          else if(index < 0) currentIndex = totalSlides - 1;
          else currentIndex = index;

          slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
          });

          pageNums.forEach((btn, i) => {
            btn.classList.toggle("active", i === currentIndex);
          });
        }

        nextBtn.addEventListener("click", () => {
          showSlide(currentIndex + 1);
        });

        prevBtn.addEventListener("click", () => {
          showSlide(currentIndex - 1);
        });

        pageNums.forEach((btn, i) => {
          btn.addEventListener("click", () => {
            showSlide(i);
          });
        });
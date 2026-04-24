
// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function () {

    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");

    // Change icon
    if(navMenu.classList.contains("active")){
        hamburger.innerHTML = "✕";
    }else{
        hamburger.innerHTML = "☰";
    }

});

// Sticky Header Scroll Effect
window.addEventListener("scroll", function(){
    const header = document.querySelector("header");

    if(window.scrollY > 20){
        header.classList.add("scrolled");
    }
    else{
        header.classList.remove("scrolled");
    }
})

// Animated Counters
const counters = document.querySelectorAll('.counter');

const startCounter = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      counters.forEach(counter => {
        const target = +counter.dataset.target;
        let count = 0;

        const updateCounter = () => {
          const increment = Math.ceil(target / 100);

          if (count < target) {
            count += increment;
            counter.textContent =
              (count > target ? target : count) + "+";

            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + "+";
          }
        };

        updateCounter();
      });

      observer.disconnect();
    }
  });
};

const observer = new IntersectionObserver(startCounter,{
  threshold:0.5
});

observer.observe(document.querySelector('.stats'));

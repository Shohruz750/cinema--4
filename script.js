const slider = document.querySelector(".slider");


const slides = [...slider.children];
slides.forEach(slide => {
  slider.appendChild(slide.cloneNode(true));
});


slider.addEventListener("scroll", () => {
  if (slider.scrollLeft >= slider.scrollWidth / 2) {
    slider.scrollLeft = 0;
  }
});



const track2 = document.querySelector(".slider-track");
const slides2 = Array.from(track2.children);

let index2 = 0;
const slideCount2 = slides2.length;
const slideWidth2 = slides2[0].offsetWidth + 20;  
let isAnimating2 = false;

slides2.forEach(slide => {
  const clone = slide.cloneNode(true);
  track2.appendChild(clone);
});
slides2.forEach(slide => {
  const clone = slide.cloneNode(true);
  track2.insertBefore(clone, track2.firstChild);
});

function setPosition2() {
  track2.style.transform = `translateX(${-index2 * slideWidth2}px)`;
}


const prevBtn2 = document.querySelector(".prev");
const nextBtn2 = document.querySelector(".next");
const counter2 = document.querySelector(".counter");

function updateCounter2() {
  let displayIndex = (index2 % slideCount2) + 1;
  if (displayIndex <= 0) displayIndex = slideCount2;
  counter2.textContent = `${displayIndex} / ${slideCount2}`;
}

function moveSlide2(step) {
  if (isAnimating2) return;
  isAnimating2 = true;

  index2 += step;
  track2.style.transition = "transform 0.4s ease-in-out";
  setPosition2();
  updateCounter2();

  track2.addEventListener("transitionend", () => {
    if (index2 >= slideCount2 * 2) {
      track2.style.transition = "none";
      index2 = slideCount2;
      setPosition2();
    }
    if (index2 <= 0) {
      track2.style.transition = "none";
      index2 = slideCount2;
      setPosition2();
    }
    isAnimating2 = false;
  }, { once: true });
}

nextBtn2.addEventListener("click", () => moveSlide2(1));
prevBtn2.addEventListener("click", () => moveSlide2(-1));


index2 = slideCount2;
setPosition2();
updateCounter2();

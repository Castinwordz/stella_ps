/*
=========================
PIN
=========================
*/

const correctPin = "1210";

/*
=========================
ELEMENTS
=========================
*/

const slides =
  document.querySelectorAll(".slide");

const music =
  document.getElementById("bgMusic");

const input =
  document.getElementById("pinInput");

const message =
  document.getElementById("message");

const overlay =
  document.querySelector(".overlay");

/*
=========================
CURRENT SLIDE
=========================
*/

let currentSlide = 0;

/*
=========================
SHOW SLIDE
=========================
*/

function showSlide(index){

  slides.forEach((slide) => {

    slide.classList.remove("active");

  });

  slides[index].classList.add("active");
}

/*
=========================
NEXT SLIDE
=========================
*/

function nextSlide(){

  currentSlide++;

  if(currentSlide >= slides.length){

    currentSlide = 0;
  }

  showSlide(currentSlide);
}

/*
=========================
PREVIOUS SLIDE
=========================
*/

function prevSlide(){

  currentSlide--;

  if(currentSlide < 0){

    currentSlide =
      slides.length - 1;
  }

  showSlide(currentSlide);
}

/*
=========================
AUTO SLIDESHOW
=========================
*/

setInterval(() => {

  nextSlide();

}, 5000);

/*
=========================
AUTOPLAY MUSIC
=========================
*/

window.addEventListener("load", () => {

  music.play().catch(() => {

    console.log(
      "Autoplay blocked"
    );

  });

});

/*
=========================
CHECK PIN
=========================
*/

function checkPin(){

  const pin = input.value;

  // START MUSIC AFTER USER INTERACTION
  music.play();

  if(pin === correctPin){

    slides.forEach((slide) => {

      slide.classList.add(
        "unlocked"
      );

    });

    message.style.color =
      "#00ff99";

    message.innerHTML =
      "✅ ACCESS GRANTED";

    // CINEMATIC FADE OUT
    setTimeout(() => {

      overlay.style.opacity = "0";

      setTimeout(() => {

        overlay.style.display =
          "none";

      }, 1000);

    }, 500);

  }

  else{

    slides.forEach((slide) => {

      slide.classList.remove(
        "unlocked"
      );

    });

    message.style.color =
      "#ff4444";

    message.innerHTML =
      "❌ WRONG PIN";

  }

}

/*
=========================
ENTER KEY SUPPORT
=========================
*/

input.addEventListener(
  "keypress",
  function(event){

    if(event.key === "Enter"){

      checkPin();

    }

  }
);

/*
=========================
SWIPE SUPPORT
=========================
*/

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener(
  "touchstart",
  (event) => {

    touchStartX =
      event.changedTouches[0].screenX;

  }
);

document.addEventListener(
  "touchend",
  (event) => {

    touchEndX =
      event.changedTouches[0].screenX;

    handleSwipe();

  }
);

/*
=========================
HANDLE SWIPE
=========================
*/

function handleSwipe(){

  const swipeDistance =
    touchEndX - touchStartX;

  // SWIPE RIGHT
  if(swipeDistance > 50){

    prevSlide();
  }

  // SWIPE LEFT
  else if(swipeDistance < -50){

    nextSlide();
  }

}

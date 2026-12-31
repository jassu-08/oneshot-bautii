
document.addEventListener("DOMContentLoaded", () => {

  // SMOOTH SECTION NAVIGATION
  document.querySelectorAll("[data-scroll]").forEach(button => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.dataset.scroll);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });


  // NEW YEAR COUNTDOWN
  // Midnight, January 1, 2027 in the visitor's local timezone.
  const newYear = new Date(2027, 0, 1, 0, 0, 0);

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  function updateCountdown() {
    const now = new Date();
    const difference = newYear.getTime() - now.getTime();

    if (difference <= 0) {
      daysElement.textContent = "00";
      hoursElement.textContent = "00";
      minutesElement.textContent = "00";
      secondsElement.textContent = "00";

      openNewYearReveal();
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);


  // NEW YEAR REVEAL
  const revealButton = document.getElementById("revealButton");
  const revealMessage = document.getElementById("revealMessage");
  const fireworks = document.getElementById("fireworks");

  let revealOpened = false;

  function openNewYearReveal() {
    if (revealOpened) return;

    revealOpened = true;

    revealMessage.textContent =
      "HAPPY NEW YEAR! A whole new adventure begins. I hope this year brings you countless wonderful moments. Let's make more memories!";

    revealButton.textContent = "MESSAGE OPENED ✦";
    revealButton.disabled = true;
    revealButton.classList.add("opened");

    fireworks.classList.add("active");

    clearInterval(countdownInterval);
  }

  revealButton.addEventListener("click", () => {
    openNewYearReveal();
  });


  // BUTTON FEEDBACK
  document.querySelectorAll(".game-button").forEach(button => {
    button.addEventListener("click", () => {
      button.blur();
    });
  });


  // REVEAL SECTION ANIMATION WHEN ENTERING VIEW
  const revealSection = document.getElementById("reveal");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        revealSection.classList.add("visible");
      }
    });
  }, {
    threshold: 0.2
  });

  observer.observe(revealSection);


  // FINAL CONSOLE MESSAGE
  console.log("ONE SHOT // NEW YEAR EDITION");
  console.log("Transmission successful. Happy New Year!");

});

const niko = document.getElementById("niko");
const nikoStage = document.getElementById("nikoStage");

if (niko && nikoStage) {
  let nikoX = 0;
  let nikoY = 0;

  let targetX = 0;
  let targetY = 0;

  function moveNiko() {
    nikoX += (targetX - nikoX) * 0.035;
    nikoY += (targetY - nikoY) * 0.035;

    niko.style.translate = `${nikoX}px ${nikoY}px`;

    requestAnimationFrame(moveNiko);
  }

  moveNiko();

  nikoStage.addEventListener("pointermove", (event) => {
    const rect = nikoStage.getBoundingClientRect();

    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 22;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
  });

  nikoStage.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });
}

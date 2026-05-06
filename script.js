const loader = document.querySelector(".loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 900);
});

const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const bars = document.querySelectorAll(".bar div");

let countersStarted = false;
let barsStarted = false;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

reveals.forEach((element) => {
  observer.observe(element);
});

function animateCounter(counter) {
  const target = parseFloat(counter.dataset.target);
  const duration = 1800;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = target * easedProgress;

    if (target % 1 !== 0) {
      counter.textContent = currentValue.toFixed(2);
    } else {
      counter.textContent = Math.floor(currentValue).toString();
    }

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      if (target % 1 !== 0) {
        counter.textContent = target.toFixed(2);
      } else {
        counter.textContent = target.toString();
      }
    }
  }

  requestAnimationFrame(updateCounter);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;

        counters.forEach((counter) => {
          animateCounter(counter);
        });
      }
    });
  },
  {
    threshold: 0.4,
  }
);

if (counters.length > 0) {
  counterObserver.observe(counters[0]);
}

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !barsStarted) {
        barsStarted = true;

        bars.forEach((bar) => {
          const width = bar.dataset.width;
          bar.style.width = width;
        });
      }
    });
  },
  {
    threshold: 0.4,
  }
);

if (bars.length > 0) {
  barObserver.observe(bars[0]);
}
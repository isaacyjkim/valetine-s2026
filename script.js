document.addEventListener("DOMContentLoaded", () => {
  const page1 = document.getElementById("page1");
  const page2 = document.getElementById("page2");
  const page3 = document.getElementById("page3");

  const btnYesQuestion = document.getElementById("btn-yes-question");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");

  function showPage(hide, show) {
    hide.classList.remove("active");
    setTimeout(() => {
      show.classList.add("active");
    }, 300);
  }

  // Page 1 → Page 2
  btnYesQuestion.addEventListener("click", () => {
    showPage(page1, page2);
  });

  // Confetti effect
  function launchConfetti() {
    const colors = ["#9b59b6", "#e091c9", "#b899cc", "#d4a0d4", "#f0c4e0", "#ff69b4"];
    const container = document.createElement("div");
    container.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:100;overflow:hidden";
    document.body.appendChild(container);

    for (let i = 0; i < 120; i++) {
      const piece = document.createElement("div");
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 2;
      const size = Math.random() * 8 + 4;
      const duration = Math.random() * 2 + 2;

      piece.style.cssText =
        "position:absolute;top:-10px;left:" + left + "%;" +
        "width:" + size + "px;height:" + size + "px;" +
        "background:" + color + ";" +
        "border-radius:" + (Math.random() > 0.5 ? "50%" : "0") + ";" +
        "animation:confetti-fall " + duration + "s ease-in " + delay + "s forwards";
      container.appendChild(piece);
    }

    setTimeout(() => container.remove(), 5000);
  }

  // Page 2 → Page 3 (Yes)
  btnYes.addEventListener("click", () => {
    showPage(page2, page3);
    setTimeout(launchConfetti, 300);
  });

  // "No" button: moves randomly, shrinks, and cycles images
  const page2Img = document.getElementById("page2-img");
  const noImages = ["0.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"];
  let noClickCount = 0;
  let noScale = 1;

  btnNo.addEventListener("click", () => {
    noClickCount++;
    if (noClickCount >= noImages.length) {
      btnNo.style.display = "none";
      btnYes.style.transform = "scale(10)";
      return;
    }
    page2Img.src = "img/" + noImages[noClickCount];
    noScale *= 0.75;

    const padding = 20;
    const btnRect = btnNo.getBoundingClientRect();
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    btnNo.style.position = "fixed";
    btnNo.style.left = newX + "px";
    btnNo.style.top = newY + "px";
    btnNo.style.zIndex = "10";
    btnNo.style.transform = "scale(" + noScale + ")";
  });
});

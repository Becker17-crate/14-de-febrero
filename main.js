  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  let escala = 1;

  function moverBoton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    escala += 0.5;
    yesBtn.style.transform = `translateX(-50%) scale(${escala})`;

    if (navigator.vibrate) {
  navigator.vibrate(80);
  }

  }

  noBtn.addEventListener("mouseover", moverBoton);
  noBtn.addEventListener("touchstart", moverBoton);

  function acepta() {
    document.querySelector(".card").innerHTML = `
      <h1>🥰 Gracias por decir que sí 🥰</h1>
      <p class="mensaje">
      No sabes lo feliz que me hace compartir este momento contigo.
      Prometo cuidarte, escucharte, hacerte reír
      y convertir los pequeños instantes en recuerdos inolvidables.<br>

      Este 14 de febrero no es solo una fecha…
      es el comienzo de algo bonito contigo 💖🌹<br>

    💕 Mi San Valentín 💕
      </p>
    `;
    lanzarConfeti();
    if (navigator.vibrate) {
  navigator.vibrate([200, 100, 200, 100, 300]);
  }

    setTimeout(() => {
    html2canvas(document.body).then(canvas => {
      const link = document.createElement("a");
      link.download = "Nuestro_San_Valentin.png";
      link.href = canvas.toDataURL();
      link.click();
    });
  }, 800);

  }

  function lanzarConfeti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 20,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confetti.forEach(c => {
        ctx.beginPath();
        ctx.fillStyle = c.color;
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        c.y += Math.cos(c.d) + 3;
        if (c.y > canvas.height) c.y = -10;
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

    const heartsContainer = document.querySelector(".hearts");

  function crearCorazon() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 5 + "s";
    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 8000);
  }

  setInterval(crearCorazon, 300);


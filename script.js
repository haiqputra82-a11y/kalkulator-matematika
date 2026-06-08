function setRumus(value) {
  const select = document.getElementById("rumus");
  if (select) select.value = value;

  const slider = document.getElementById("rumusSlider");
  if (!slider) return;

  slider.querySelectorAll(".option").forEach((btn) => {
    const isActive = btn.dataset.value === value;
    btn.classList.toggle("option--active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function initOptionSlider() {
  const slider = document.getElementById("rumusSlider");
  if (!slider) return;

  const buttons = Array.from(slider.querySelectorAll(".option"));
  const order = buttons.map((b) => b.dataset.value);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setRumus(btn.dataset.value));
  });

  let snapLock = false;
  slider.addEventListener("scroll", () => {
    if (snapLock) return;
    snapLock = true;

    const optionH = buttons[0]?.offsetHeight || 0;
    if (!optionH) {
      snapLock = false;
      return;
    }

    const idx = Math.round(slider.scrollTop / optionH);
    const nextVal = order[Math.max(0, Math.min(order.length - 1, idx))];

    setRumus(nextVal);
    slider.scrollTo({ top: idx * optionH, behavior: "smooth" });

    setTimeout(() => {
      snapLock = false;
    }, 160);
  });

  const active = buttons.find((b) => b.classList.contains("option--active")) || buttons[0];
  if (active) setRumus(active.dataset.value);
}

function hitung() {
  let a = parseFloat(document.getElementById("a").value);
  let r = parseFloat(document.getElementById("r").value);
  let nRaw = document.getElementById("n").value;
  let n = parseInt(nRaw, 10);
  let hasil = document.getElementById("output");
  let rumus = document.getElementById("rumus").value;


  if (isNaN(a) || isNaN(r) || isNaN(n)) {
    hasil.innerText = "Masukkan a, r, dan n dengan benar!";
    return;
  }

  if (!Number.isFinite(n) || n < 1) {
    hasil.innerText = "Nilai n harus bilangan bulat >= 1!";
    return;
  }

  // Opsi: Sₙ
  if (rumus === "Sn") {
    // r = 1
    if (r === 1) {
      let Sn = a * n;
      hasil.innerText = "Sₙ (r = 1) = " + Sn;
      return;
    }

    // rumus umum: Sₙ = a*(r^n - 1)/(r-1)
    let Sn = a * (Math.pow(r, n) - 1) / (r - 1);
    hasil.innerText = "Sₙ = " + Sn.toFixed(2);
    return;
  }

  // Opsi: S∞
  if (rumus === "Sinf") {
    if (Math.abs(r) >= 1) {
      hasil.innerText = "S∞ tidak konvergen untuk |r| >= 1 (r saat ini: " + r + ")";
      return;
    }

    let S_inf = a / (1 - r);
    hasil.innerText = "S∞ = a/(1-r) = " + S_inf.toFixed(2);
    return;
  }

  // Opsi: Uₙ (suku ke-n)
  if (rumus === "Un") {
    // U₁ = a => Uₙ = a * r^(n-1)
    let Un = a * Math.pow(r, n - 1);
    hasil.innerText = "Uₙ = a·r^(n-1) = " + Un.toFixed(2);
    return;
  }

  hasil.innerText = "Opsi rumus tidak dikenali!";
}

function resetUI() {
  document.getElementById("a").value = "";
  document.getElementById("r").value = "";
  document.getElementById("n").value = "";
  setRumus("Sn");
  document.getElementById("output").innerText = "—";
}

// init
window.addEventListener("DOMContentLoaded", () => {
  initOptionSlider();
});



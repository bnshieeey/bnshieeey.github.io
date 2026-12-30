document.addEventListener("DOMContentLoaded", () => {
  // 1. Typing Animation for Motto
  const taglineText = "Build Secure.\nExplore Beyond.";
  const typedEl = document.getElementById("typed-text");
  let idx = 0;

  function typeMotto() {
    if (!typedEl) return;
    if (idx <= taglineText.length) {
      typedEl.innerHTML = taglineText.slice(0, idx).replace("\n", "<br>&nbsp;");
      idx++;
      setTimeout(typeMotto, 85);
    } else {
      setTimeout(() => {
        idx = 0;
        typeMotto();
      }, 4500);
    }
  }
  typeMotto();

  // 2. Animated Dotted World Map Background
  const canvas = document.getElementById("world-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const worldGrid = [
      "00001111000000011100000000000111111111100000000",
      "00111111110000111100000011111111111111111100000",
      "01111111111000011000001111111111111111111111000",
      "00111111110000000000001111111111111111111110000",
      "00011111100000000000000111111111111111111000000",
      "00001110000000000000001111111111111111100000000",
      "00000111000000000000011111111101111110000000000",
      "00000011111000000000011111111000111000000000000",
      "00000011111100000000001111110000010011100000000",
      "00000001111100000000000111100000000000011110000",
      "00000001111000000000000111000000000000111111000",
      "00000000110000000000000010000000000000011110000"
    ];

    let dots = [];

    function initWorldDots() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      dots = [];

      const rows = worldGrid.length;
      const cols = worldGrid[0].length;
      const cellW = canvas.width / cols;
      const cellH = (canvas.height * 0.72) / rows;
      const offsetY = canvas.height * 0.14;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (worldGrid[r][c] === "1") {
            for (let subR = 0; subR < 2; subR++) {
              for (let subC = 0; subC < 2; subC++) {
                dots.push({
                  x: c * cellW + subC * (cellW / 2) + 8,
                  y: offsetY + r * cellH + subR * (cellH / 2),
                  phase: Math.random() * Math.PI * 2,
                  speed: 0.02 + Math.random() * 0.03
                });
              }
            }
          }
        }
      }
    }

    window.addEventListener("resize", initWorldDots);
    initWorldDots();

    function animateMap() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let d of dots) {
        d.phase += d.speed;
        const alpha = 0.15 + (Math.sin(d.phase) + 1) * 0.25;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(d.x, d.y, 2.2, 2.2);
      }
      requestAnimationFrame(animateMap);
    }
    animateMap();
  }

  // 3. Interactive Kali Linux Terminal Logic
  const kaliInput = document.getElementById("kali-input");
  const kaliOutput = document.getElementById("kali-output");
  const kaliTerminal = document.getElementById("kali-terminal");

  if (kaliTerminal && kaliInput && kaliOutput) {
    kaliTerminal.addEventListener("click", () => {
      kaliInput.focus();
    });

    const commands = {
      help: "Commands: whoami, skills, projects, github, contact, clear",
      whoami: "Bensheer Shebin | Cybersecurity Student | Ethical Hacker & SOC Analyst",
      skills: "Kali Linux, Splunk SIEM, Python, Nmap, Wireshark, Sigma/YARA, PenTesting",
      projects: "SOC Home Lab, Splunk Monitoring, Ethical Hacking Labs, Threat Detection",
      github: "Opening GitHub profile...",
      contact: "Email: shebinbensheer@gmail.com | Opening Contact Window..."
    };

    kaliInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const rawCmd = kaliInput.value.trim();
        const cmd = rawCmd.toLowerCase();

        const userLine = document.createElement("div");
        userLine.className = "kali-line";
        userLine.innerHTML = `<span style="color:#fff;font-weight:700;">└─#</span> ${rawCmd}`;
        kaliOutput.appendChild(userLine);

        if (cmd === "clear") {
          kaliOutput.innerHTML = "";
        } else if (cmd !== "") {
          const replyLine = document.createElement("div");
          replyLine.className = "kali-line";

          if (commands[cmd]) {
            replyLine.textContent = commands[cmd];
            if (cmd === "github") {
              window.open("https://github.com", "_blank");
            }
            if (cmd === "contact" && contactModal) {
              contactModal.style.display = "flex";
            }
          } else {
            replyLine.textContent = `zsh: command not found: ${cmd}. Type 'help'`;
          }
          kaliOutput.appendChild(replyLine);
        }

        kaliInput.value = "";
        kaliOutput.scrollTop = kaliOutput.scrollHeight;
      }
    });
  }

  // 4. Contact Modal Pop-up Logic
  const contactModal = document.getElementById("contact-modal");
  const openContactBtn = document.getElementById("open-contact-btn");
  const closeContactBtn = document.getElementById("close-contact-btn");
  const topSecureLink = document.getElementById("top-secure-link");

  function openModal(e) {
    e.preventDefault();
    if (contactModal) {
      contactModal.style.display = "flex";
    }
  }

  if (openContactBtn) openContactBtn.addEventListener("click", openModal);
  if (topSecureLink) topSecureLink.addEventListener("click", openModal);

  if (closeContactBtn && contactModal) {
    closeContactBtn.addEventListener("click", () => {
      contactModal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.style.display = "none";
    }
  });
});

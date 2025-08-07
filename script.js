const cityMap = {
  "TR01": "Adana", "TR02": "Adiyaman", "TR03": "Afyonkarahisar", "TR04": "Agri", "TR05": "Amasya",
  "TR06": "Ankara", "TR07": "Antalya", "TR08": "Artvin", "TR09": "Aydin", "TR10": "Balikesir",
  "TR11": "Bilecik", "TR12": "Bingöl", "TR13": "Bitlis", "TR14": "Bolu", "TR15": "Burdur",
  "TR16": "Bursa", "TR17": "Çanakkale", "TR18": "Çankiri", "TR19": "Çorum", "TR20": "Denizli",
  "TR21": "Diyarbakir", "TR22": "Edirne", "TR23": "Elazig", "TR24": "Erzincan", "TR25": "Erzurum",
  "TR26": "Eskisehir", "TR27": "Gaziantep", "TR28": "Giresun", "TR29": "Gümüshane", "TR30": "Hakkari",
  "TR31": "Hatay", "TR32": "Isparta", "TR33": "Mersin", "TR34": "Istanbul", "TR35": "Izmir",
  "TR36": "Kars", "TR37": "Kastamonu", "TR38": "Kayseri", "TR39": "Kirklareli", "TR40": "Kirsehir",
  "TR41": "Kocaeli", "TR42": "Konya", "TR43": "Kütahya", "TR44": "Malatya", "TR45": "Manisa",
  "TR46": "K. Maras", "TR47": "Mardin", "TR48": "Mugla", "TR49": "Mus", "TR50": "Nevsehir",
  "TR51": "Nigde", "TR52": "Ordu", "TR53": "Rize", "TR54": "Sakarya", "TR55": "Samsun",
  "TR56": "Siirt", "TR57": "Sinop", "TR58": "Sivas", "TR59": "Tekirdag", "TR60": "Tokat",
  "TR61": "Trabzon", "TR62": "Tunceli", "TR63": "Sanliurfa", "TR64": "Usak", "TR65": "Van",
  "TR66": "Yozgat", "TR67": "Zinguldak", "TR68": "Aksaray", "TR69": "Bayburt", "TR70": "Karaman",
  "TR71": "Kinkkale", "TR72": "Batman", "TR73": "Sirnak", "TR74": "Bartın", "TR75": "Ardahan",
  "TR76": "Iğdir", "TR77": "Yalova", "TR78": "Karabük", "TR79": "Kilis", "TR80": "Osmaniye",
  "TR81": "Düzce"
};

let selectedWarrior = null;
const warriors = [];
const defaultColor = "#ffffff";
let deleteMode = false;


function darkenColor(hex, amount = 30) {
  let col = hex.replace("#", "");
  if (col.length === 3) col = col.split("").map(c => c + c).join("");
  const num = parseInt(col, 16);
  let r = (num >> 16) - amount;
  let g = ((num >> 8) & 0x00FF) - amount;
  let b = (num & 0x0000FF) - amount;
  r = Math.max(0, r);
  g = Math.max(0, g);
  b = Math.max(0, b);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function rgbToHex(rgb) {
  if (rgb.startsWith("#")) return rgb;
  const result = rgb.match(/\d+/g);
  if (!result || result.length < 3) return "#000000";
  return "#" + result.slice(0, 3).map(x => {
    const hex = parseInt(x).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("");
}

function getCityIdFromPath(path) {
  return path.id || (path.getAttribute("class")?.match(/TR\d{2}/)?.[0]) || null;
}


  setTimeout(() => {
  const cityMap = {}; // her savaşçının şehirlerini sıfırla
  warriors.forEach(w => cityMap[w.name] = []);

  document.querySelectorAll("svg path").forEach(path => {
    const id = getCityIdFromPath(path);
    const state = cityStates.find(c => c.id === id);
    if (state) {
      path.dataset.fill = state.fill;
      path.dataset.owner = state.owner;
      path.style.fill = state.fill || defaultColor;

      if (state.owner) {
        cityMap[state.owner]?.push(id);
      }
    } else {
      path.dataset.fill = defaultColor;
      path.dataset.owner = "";
      path.style.fill = defaultColor;
    }
  });

  // her savaşçının şehir listesini yeniden yükle
  warriors.forEach(w => {
    w.cities = cityMap[w.name] || [];
  });

  renderWarriorList();

  // Sonradan görsel olarak etiketleri göster
  setTimeout(() => {
    requestAnimationFrame(() => {
      warriors.forEach(w => updateProtectionDisplay(w));
    });
  }, 100);

}, 0);




window.onload = () => {
  const addWarriorBtn = document.getElementById('add-warrior-btn');
  const warriorPanel = document.getElementById('warrior-panel');
  const nameInput = document.getElementById('warrior-name');
  const colorInput = document.getElementById('warrior-color');
  const confirmAddBtn = document.getElementById('confirm-add-warrior');
  const warriorList = document.getElementById('warrior-list');
  const svg = document.querySelector('svg');
  const closeBtn = document.getElementById('close-warrior-panel');
  const hoverSound = document.getElementById("hover-sound");
  const addProtectionBtn = document.getElementById("add-protection-btn");
const protectionPanel = document.getElementById("protection-panel");
const protectionInput = document.getElementById("protection-input");
const confirmProtectionBtn = document.getElementById("confirm-protection");
const closeProtectionBtn = document.getElementById("close-protection-panel");

addProtectionBtn.addEventListener("click", () => {
  if (!selectedWarrior) {
    alert("Lütfen önce bir savaşçı seçin.");
    return;
  }
  const existing = selectedWarrior.protection || 0;
  protectionInput.value = existing;
  protectionPanel.classList.remove("hidden");
});

const removeCityBtn = document.getElementById("remove-city-btn");
removeCityBtn.addEventListener("click", () => {
  deleteMode = true;
  alert("Silmek istediğiniz şehre tıklayın.");
});


closeProtectionBtn.addEventListener("click", () => {
  protectionPanel.classList.add("hidden");
});

confirmProtectionBtn.addEventListener("click", () => {
  const value = parseInt(protectionInput.value) || 0;
  selectedWarrior.protection = value;
  updateProtectionDisplay(selectedWarrior);
  protectionPanel.classList.add("hidden");
});

  let lastPlayTime = 0;
  const hoverDelay = 100;

function showDeletionNotification(warrior) {
}

document.getElementById("notification-close").addEventListener("click", () => {
  document.getElementById("notification").classList.add("hidden");
});



  closeBtn.addEventListener('click', () => {
    warriorPanel.classList.add('hidden');
  });

  svg.querySelectorAll("path").forEach(path => {
    const tooltip = document.getElementById("tooltip");

    path.addEventListener("mousemove", (e) => {
      const classAttr = path.getAttribute("class");
      const match = classAttr && classAttr.match(/TR\d{2}/);
      const cityName = match && cityMap[match[0]] ? cityMap[match[0]] : "Bilinmeyen Şehir";
      tooltip.textContent = cityName;
      tooltip.style.left = e.pageX + 15 + "px";
      tooltip.style.top = e.pageY + 15 + "px";
      tooltip.style.display = "block";
    });

    path.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });

    if (!path.dataset.fill) path.dataset.fill = defaultColor;
    if (!path.dataset.owner) path.dataset.owner = "";
    if (!path.style.fill) path.style.fill = defaultColor;

    path.addEventListener("mouseenter", () => {
      const baseColor = path.dataset.fill || path.style.fill || defaultColor;
      const hexColor = rgbToHex(baseColor);
      path.dataset.prevFill = hexColor;
      path.style.fill = darkenColor(hexColor);

      const now = Date.now();
      if (now - lastPlayTime > hoverDelay) {
        hoverSound.currentTime = 0;
        hoverSound.play();
        lastPlayTime = now;
      }
    });

    path.addEventListener("mouseleave", () => {
      path.style.fill = path.dataset.fill || defaultColor;
    });

    path.addEventListener("click", () => {
      const clickSound = document.getElementById("click-sound");
      clickSound.currentTime = 0;
      clickSound.play();
    
      const cityId = getCityIdFromPath(path);
    
      // Silme modu aktifse, şehri sahipsiz yap
      if (deleteMode) {
        const currentOwnerName = path.dataset.owner;
        if (currentOwnerName) {
          const owner = warriors.find(w => w.name === currentOwnerName);
          if (owner) {
            const index = owner.cities.indexOf(cityId);
            if (index !== -1) owner.cities.splice(index, 1);
          }
        }
      
        path.dataset.owner = "";
        path.dataset.fill = defaultColor;
        path.style.fill = defaultColor;
      
        path.classList.remove("glow-border"); // 👈 Burası yeni eklendi
      
        updateWarriorList();
        deleteMode = false;
        return;
      }
      
    
      if (!selectedWarrior) {
        alert("Lütfen önce bir savaşçı seçin.");
        return;
      }
    
      const previousOwnerName = path.dataset.owner;
      const previousOwner = warriors.find(w => w.name === previousOwnerName);
      if (previousOwner) {
        const index = previousOwner.cities.indexOf(cityId);
        if (index !== -1) previousOwner.cities.splice(index, 1);
      }
    
      selectedWarrior.cities.push(cityId);
      path.dataset.owner = selectedWarrior.name;
    
      const darkened = darkenColor(selectedWarrior.color);
      path.style.fill = darkened;
      path.dataset.fill = darkened;
    
      updateGlowEffect();
      updateWarriorList();
      
    });
    

  });

  addWarriorBtn.addEventListener('click', () => {
    warriorPanel.classList.remove('hidden');
  });

  confirmAddBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
const upperName = name.toUpperCase(); // Tüm harfleri büyüt
    const color = colorInput.value;

    if (!name) {
      alert("Lütfen savaşçı adı girin.");
      return;
    }

    const warrior = { name: upperName, color, cities: [] };
    warriors.push(warrior);
    selectedWarrior = warrior;

    nameInput.value = '';
    warriorPanel.classList.add('hidden');

    renderWarriorList();
	updateGlowEffect();
  });

  function renderWarriorList() {
  warriorList.innerHTML = '';
  warriors
    .sort((a, b) => b.cities.length - a.cities.length)
    .forEach((warrior, index) => {
      const li = document.createElement('li');
      li.textContent = `${index + 1}. ${warrior.name} (${warrior.cities.length})`;
      li.style.borderLeft = `10px solid ${warrior.color}`;
      li.style.cursor = 'pointer';
      li.style.backgroundColor = selectedWarrior && selectedWarrior.name === warrior.name
        ? '#4caf50' : '#111';
      li.style.color = 'white'; // yazı beyaz
      li.addEventListener('click', () => {
        selectedWarrior = warrior;
        renderWarriorList();
		updateGlowEffect();
      });
      warriorList.appendChild(li);
    });
}


  function updateWarriorList() {
    for (let i = warriors.length - 1; i >= 0; i--) {
      if (warriors[i].cities.length === 0) {
        if (selectedWarrior && selectedWarrior.name === warriors[i].name) {
          selectedWarrior = null;
        }
showDeletionNotification(warriors[i]);

        warriors.splice(i, 1);
      }
    }
    renderWarriorList();
  }

if (warriors.length > 0 && !selectedWarrior) {
  selectedWarrior = warriors[0]; // varsayılan olarak ilk kullanıcıyı seç
renderWarriorList();
document.getElementById("warrior-list").style.display = "block";
}
};

function updateProtectionDisplay(warrior) {
  const existing = document.querySelector(`.protection-label[data-warrior="${warrior.name}"]`);
  if (existing) existing.remove();

  if (!warrior.cities.length || !warrior.protection) return;

  let totalX = 0, totalY = 0, count = 0;
  warrior.cities.forEach(cityId => {
    const path = [...document.querySelectorAll("path")].find(p => getCityIdFromPath(p) === cityId);
    if (path) {
      const rect = path.getBoundingClientRect();
      totalX += rect.left + rect.width / 2;
      totalY += rect.top + rect.height / 2;
      count++;
    }
  });

  if (count === 0) return;
  const avgX = (totalX / count) + window.scrollX;
  const avgY = (totalY / count) + window.scrollY;


  const label = document.createElement("div");
  label.className = "protection-label";
  label.dataset.warrior = warrior.name;
  label.style.position = "absolute";
  label.style.left = `${avgX}px`;
  label.style.top = `${avgY}px`;
  label.style.transform = "translate(-50%, -50%)";
  label.style.fontSize = "40px";
label.style.fontWeight = "900";
label.style.color = "#fff"; // her zaman beyaz yazı
label.style.textShadow = "0 0 4px black, 1px 1px 4px black"; // siyah arka gölge efekti
label.style.padding = "2px 6px";
label.style.borderRadius = "8px";
label.style.pointerEvents = "none"; // tıklamaya engel olmasın
label.innerText = `🛡️ ${warrior.protection}`;

  document.body.appendChild(label);
}

function updateGlowEffect() {
  // Tüm şehirlerden önceki glow-border'ları temizle
  document.querySelectorAll("svg path").forEach(path => {
    path.classList.remove("glow-border");
  });

  if (warriors.length === 0) return;

  // En çok şehre sahip savaşçıyı bul
  let topWarrior = warriors.reduce((a, b) =>
    b.cities.length > a.cities.length ? b : a
  );

  // O savaşçının şehirlerine glow-border sınıfı ekle
  topWarrior.cities.forEach(cityId => {
    const path = [...document.querySelectorAll("svg path")].find(p => getCityIdFromPath(p) === cityId);
    if (path) {
      path.classList.add("glow-border");
    }
  });
}
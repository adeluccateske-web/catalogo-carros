const cars = [
  {
    id: 1,
    brand: "Jeep",
    model: "Compass Longitude",
    category: "SUV",
    year: 2026,
    color: "#1e3a5f",
    engine: "1.3 Turbo Flex T270",
    power: "185 cv",
    torque: "27,5 kgfm",
    transmission: "Automático 6 marchas",
    acceleration: "8,8 s (0-100 km/h)",
    consumption: "10,4 km/l (G) cidade",
    trunk: "476 litros",
    price: "R$ 192.990",
    image2d: "assets/compass.jpg",
    description: "Um dos SUVs médios mais vendidos do Brasil, combinando bom acabamento interno, pacote completo de assistência à condução e motor turbo eficiente."
  },
  {
    id: 2,
    brand: "Toyota",
    model: "Corolla Altis Hybrid",
    category: "Sedan",
    year: 2026,
    color: "#cbd5e1",
    engine: "1.8 Híbrido Flex",
    power: "122 cv",
    torque: "16,6 kgfm",
    transmission: "CVT",
    acceleration: "11,0 s (0-100 km/h)",
    consumption: "18,5 km/l (G) cidade",
    trunk: "470 litros",
    price: "R$ 198.890",
    description: "Referência em confiabilidade e economia de combustível no segmento de sedans médios, com sistema híbrido flex pioneiro no mercado brasileiro."
  },
  {
    id: 3,
    brand: "BYD",
    model: "Dolphin Plus",
    category: "Elétrico",
    year: 2026,
    color: "#06b6d4",
    engine: "Elétrico Dianteiro",
    power: "204 cv",
    torque: "31,6 kgfm",
    transmission: "Automático 1 marcha",
    acceleration: "7,0 s (0-100 km/h)",
    consumption: "330 km (Inmetro)",
    trunk: "345 litros",
    price: "R$ 179.800",
    image2d: "assets/byd-dolphin.webp",
    description: "Hatchback 100% elétrico que popularizou os veículos a bateria no Brasil, com central multimídia giratória, teto panorâmico e recarga rápida."
  },
  {
    id: 4,
    brand: "Porsche",
    model: "911 Carrera",
    category: "Esportivo",
    year: 2026,
    color: "#dc2626",
    engine: "3.0 Boxer Biturbo",
    power: "394 cv",
    torque: "45,9 kgfm",
    transmission: "PDK 8 marchas",
    acceleration: "3,9 s (0-100 km/h)",
    consumption: "7,8 km/l (G) cidade",
    trunk: "135 litros",
    price: "R$ 868.000",
    image2d: "assets/porsche-911.webp",
    description: "Ícone dos esportivos mundiais, entrega dirigibilidade precisa, motor traseiro biturbo e desempenho de pista com conforto para uso diário."
  },
  {
    id: 5,
    brand: "Volkswagen",
    model: "Nivus Highline",
    category: "SUV",
    year: 2026,
    color: "#475569",
    engine: "1.0 200 TSI Flex",
    power: "128 cv",
    torque: "20,4 kgfm",
    transmission: "Automático 6 marchas",
    acceleration: "9,9 s (0-100 km/h)",
    consumption: "12,1 km/l (G) cidade",
    trunk: "415 litros",
    price: "R$ 153.990",
    description: "SUV cupê compacto projetado no Brasil, com visual esportivo, painel digital configurável e ótimo espaço de porta-malas."
  },
  {
    id: 6,
    brand: "Honda",
    model: "Civic Touring e:HEV",
    category: "Sedan",
    year: 2026,
    color: "#1e293b",
    engine: "2.0 Híbrido",
    power: "184 cv",
    torque: "32,1 kgfm",
    transmission: "e-CVT",
    acceleration: "7,8 s (0-100 km/h)",
    consumption: "18,3 km/l (G) cidade",
    trunk: "495 litros",
    price: "R$ 265.900",
    description: "Sedan médio com foco em sofisticação e dinâmica apurada, equipado com sistema híbrido que prioriza a tração elétrica na maior parte do tempo."
  },
  {
    id: 7,
    brand: "Volvo",
    model: "EX30 Ultra",
    category: "Elétrico",
    year: 2026,
    color: "#eab308",
    engine: "Elétrico Traseiro",
    power: "272 cv",
    torque: "35,0 kgfm",
    transmission: "Automático 1 marcha",
    acceleration: "5,3 s (0-100 km/h)",
    consumption: "338 km (Inmetro)",
    trunk: "318 litros",
    price: "R$ 293.950",
    description: "SUV compacto premium 100% elétrico com design escandinavo minimalista, materiais reciclados e foco máximo em segurança ativa."
  },
  {
    id: 8,
    brand: "Ford",
    model: "Mustang GT Performance",
    category: "Esportivo",
    year: 2026,
    color: "#2563eb",
    engine: "5.0 V8 Coyote",
    power: "488 cv",
    torque: "57,5 kgfm",
    transmission: "Automático 10 marchas",
    acceleration: "4,3 s (0-100 km/h)",
    consumption: "6,2 km/l (G) cidade",
    trunk: "382 litros",
    price: "R$ 529.000",
    description: "O clássico muscle car norte-americano em sua geração mais moderna, mantendo o ronco inconfundível do motor V8 aspirado."
  }
];

const paintPalette = ["#dc2626", "#2563eb", "#06b6d4", "#eab308", "#cbd5e1", "#1e293b"];

const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

let activeCategory = "Todos";
let searchTerm = "";
let activeAnimationId = null;

function build3DCar(category, hexColor) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexColor),
    metalness: 0.65,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.1
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  const isSUV = category === "SUV";
  const isSport = category === "Esportivo";
  const isElectric = category === "Elétrico";

  const bodyH = isSUV ? 0.65 : isSport ? 0.42 : 0.5;
  const bodyL = isElectric ? 3.5 : 4.0;
  const bodyW = isSport ? 1.85 : 1.72;
  const clearance = isSUV ? 0.48 : isSport ? 0.3 : 0.36;

  // Chassi principal
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(bodyL, bodyH, bodyW), bodyMat);
  chassis.position.y = clearance + bodyH / 2;
  group.add(chassis);

  // Cabine
  const cabinL = isSport ? 1.7 : isSUV ? 2.2 : 2.0;
  const cabinH = isSUV ? 0.58 : isSport ? 0.4 : 0.5;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(cabinL, cabinH, bodyW - 0.18), glassMat);
  cabin.position.set(isSport ? -0.2 : -0.1, clearance + bodyH + cabinH / 2 - 0.04, 0);
  group.add(cabin);

  // Aerofólio para esportivo
  if (isSport) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, bodyW - 0.1), bodyMat);
    wing.position.set(-bodyL / 2 + 0.18, clearance + bodyH + 0.18, 0);
    group.add(wing);
  }

  // Faróis dianteiros e lanternas traseiras
  const lightGeo = new THREE.BoxGeometry(0.06, 0.14, 0.34);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-bodyW / 2 + 0.28, bodyW / 2 - 0.28].forEach((zPos) => {
    const head = new THREE.Mesh(lightGeo, headMat);
    head.position.set(bodyL / 2 + 0.01, clearance + bodyH * 0.55, zPos);
    group.add(head);

    const tail = new THREE.Mesh(lightGeo, tailMat);
    tail.position.set(-bodyL / 2 - 0.01, clearance + bodyH * 0.55, zPos);
    group.add(tail);
  });

  // Rodas
  const wheelR = isSUV ? 0.38 : 0.33;
  const wheelPositions = [
    [bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [bodyL * 0.32, wheelR, -bodyW / 2 - 0.02],
    [-bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [-bodyL * 0.32, wheelR, -bodyW / 2 - 0.02]
  ];

  wheelPositions.forEach(([x, y, z]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, 0.24, 24), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, y, z);
    group.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.58, wheelR * 0.58, 0.25, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, y, z);
    group.add(rim);
  });

  // Interior (painel, volante, tela multimídia e bancos)
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, bodyW - 0.24), dashMat);
  dash.position.set(0.55, clearance + bodyH + 0.08, 0);
  group.add(dash);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.18, 0.28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  screen.position.set(0.32, clearance + bodyH + 0.16, 0);
  group.add(screen);

  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.025, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  wheel.rotation.y = Math.PI / 2;
  wheel.position.set(0.28, clearance + bodyH + 0.16, -0.36);
  group.add(wheel);

  const seatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  [-0.36, 0.36].forEach((zPos) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), seatMat);
    seat.position.set(-0.35, clearance + bodyH + 0.12, zPos);
    group.add(seat);
  });

  return { group, bodyMat, cabin, clearance, bodyH };
}

function renderCardThumbnail(car) {
  if (typeof THREE === "undefined") return "";
  const width = 400;
  const height = 220;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(4.3, 2.1, 4.3);
  camera.lookAt(0, 0.6, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const dir = new THREE.DirectionalLight(0xffffff, 1.4);
  dir.position.set(5, 8, 5);
  scene.add(dir);

  const { group } = build3DCar(car.category, car.color);
  scene.add(group);
  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL();
  renderer.dispose();
  return dataUrl;
}

const thumbnails = {};
cars.forEach((car) => {
  thumbnails[car.id] = renderCardThumbnail(car);
});

function renderCars() {
  const filtered = cars.filter((car) => {
    const matchesCategory = activeCategory === "Todos" || car.category === activeCategory;
    const text = `${car.brand} ${car.model} ${car.engine} ${car.category}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "modelo encontrado" : "modelos encontrados"}`;

  if (filtered.length === 0) {
    carsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  carsGrid.innerHTML = filtered
    .map(
      (car) => `
      <article class="car-card" data-id="${car.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${car.brand} ${car.model}">
        <div class="car-image-wrap">
          <img src="${car.image2d || thumbnails[car.id]}" alt="${car.brand} ${car.model}" />
          <span class="category-badge badge-${car.category}">${car.category}</span>
        </div>
        <div class="car-body">
          <div class="car-header">
            <div>
              <div class="car-brand">${car.brand}</div>
              <h2 class="car-title">${car.model}</h2>
            </div>
            <span class="car-year">${car.year}</span>
          </div>
          <div class="car-specs">
            <div class="spec-item">
              <span>Motor</span>
              <strong>${car.engine}</strong>
            </div>
            <div class="spec-item">
              <span>Potência</span>
              <strong>${car.power}</strong>
            </div>
          </div>
          <div class="car-footer">
            <span class="car-price">${car.price}</span>
            <button class="btn-details" type="button">Ver em 3D</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function startInteractive3D(container, car) {
  if (typeof THREE === "undefined") return;
  const width = container.clientWidth || 680;
  const height = container.clientHeight || 300;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(4.5, 2.2, 4.5);
  camera.lookAt(0, 0.55, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
  keyLight.position.set(5, 8, 5);
  scene.add(keyLight);

  const { group, bodyMat, cabin, clearance, bodyH } = build3DCar(car.category, car.color);
  scene.add(group);

  let isInterior = false;
  let isDragging = false;
  let prevX = 0;

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      isInterior = btn.dataset.view === "interior";
      cabin.visible = !isInterior;
      if (isInterior) {
        group.rotation.y = 0;
        camera.position.set(-0.25, clearance + bodyH + 0.28, -0.36);
        camera.lookAt(1.2, clearance + bodyH + 0.12, 0);
      } else {
        camera.position.set(4.5, 2.2, 4.5);
        camera.lookAt(0, 0.55, 0);
      }
    });
  });

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
  container.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    prevX = e.clientX;
    if (isInterior) {
      camera.rotation.y -= dx * 0.006;
    } else {
      group.rotation.y += dx * 0.01;
    }
  });

  document.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      bodyMat.color.set(dot.dataset.color);
    });
  });

  function animate() {
    activeAnimationId = requestAnimationFrame(animate);
    if (!isDragging && !isInterior) group.rotation.y += 0.005;
    renderer.render(scene, camera);
  }
  animate();
}

function openModal(carId) {
  const car = cars.find((c) => c.id === Number(carId));
  if (!car) return;

  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);

  modalBody.innerHTML = `
    <div id="modal3DViewer" class="modal-viewer-wrap">
      <div class="view-toggle">
        <button class="view-btn active" data-view="exterior" type="button">3D Externo</button>
        <button class="view-btn" data-view="interior" type="button">3D Interno</button>
      </div>
      <span class="viewer-hint">Arraste para girar o modelo 3D</span>
    </div>
    <div class="modal-info">
      <div class="color-picker-bar">
        <span>Cor da pintura:</span>
        ${paintPalette
          .map(
            (hex) =>
              `<button class="color-dot ${hex === car.color ? "active" : ""}" style="background:${hex}" data-color="${hex}" aria-label="Cor ${hex}"></button>`
          )
          .join("")}
      </div>
      <div class="modal-top">
        <div>
          <div class="car-brand">${car.brand} • ${car.category} • ${car.year}</div>
          <h2 id="modalTitle" class="car-title" style="font-size: 1.5rem;">${car.model}</h2>
        </div>
        <div class="car-price" style="font-size: 1.35rem;">${car.price}</div>
      </div>
      <p class="modal-desc">${car.description}</p>
      <div class="modal-specs-grid">
        <div class="modal-spec-box"><span>Motor</span><strong>${car.engine}</strong></div>
        <div class="modal-spec-box"><span>Potência</span><strong>${car.power}</strong></div>
        <div class="modal-spec-box"><span>Torque</span><strong>${car.torque}</strong></div>
        <div class="modal-spec-box"><span>Câmbio</span><strong>${car.transmission}</strong></div>
        <div class="modal-spec-box"><span>0 a 100 km/h</span><strong>${car.acceleration}</strong></div>
        <div class="modal-spec-box"><span>Consumo / Autonomia</span><strong>${car.consumption}</strong></div>
        <div class="modal-spec-box"><span>Porta-malas</span><strong>${car.trunk}</strong></div>
      </div>
    </div>
  `;

  carModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  startInteractive3D(document.getElementById("modal3DViewer"), car);
}

function closeModal() {
  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);
  carModal.classList.add("hidden");
  document.body.style.overflow = "";
}

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCars();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderCars();
  });
});

clearFiltersBtn.addEventListener("click", () => {
  activeCategory = "Todos";
  searchTerm = "";
  searchInput.value = "";
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.category === "Todos"));
  renderCars();
});

carsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".car-card");
  if (card) openModal(card.dataset.id);
});

carsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".car-card");
    if (card) {
      e.preventDefault();
      openModal(card.dataset.id);
    }
  }
});

closeModalBtn.addEventListener("click", closeModal);
carModal.addEventListener("click", (e) => {
  if (e.target === carModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !carModal.classList.contains("hidden")) closeModal();
});

renderCars();

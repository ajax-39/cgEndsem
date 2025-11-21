// Main visualization logic and interactivity

// Update visualization for specific hour
function updateVisualization(hour) {
  // Remove existing city meshes
  cityMeshes.forEach((mesh) => {
    scene.remove(mesh);
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) mesh.material.dispose();
  });
  cityMeshes = [];

  // Remove existing city labels
  cityLabels.forEach((label) => {
    scene.remove(label);
    if (label.material) {
      if (label.material.map) label.material.map.dispose();
      label.material.dispose();
    }
  });
  cityLabels = [];

  // Remove existing particle systems
  particleSystems.forEach((particles) => {
    scene.remove(particles);
    if (particles.geometry) particles.geometry.dispose();
    if (particles.material) particles.material.dispose();
  });
  particleSystems = [];

  // Get data for current hour
  const citiesAtHour = getAllCitiesAtHour(hour);

  // Create 3D cylinders for each city
  citiesAtHour.forEach((cityData) => {
    createCityVisualization(cityData);
  });

  // Update time display
  document.getElementById("time-display").textContent = `${hour
    .toString()
    .padStart(2, "0")}:00`;
}

// Create 3D cylinder visualization for a city
function createCityVisualization(cityData) {
  const position = latLongTo3D(
    cityData.coordinates[0],
    cityData.coordinates[1]
  );

  // Calculate cylinder height based on AQI (scale: 0-500 AQI -> 0-40 units)
  const height = (cityData.aqi / 500) * 40;
  const radius = 0.8;

  // Create cylinder geometry
  const geometry = new THREE.CylinderGeometry(radius, radius, height, 32);

  // Create material with AQI color and Phong shading
  const material = new THREE.MeshPhongMaterial({
    color: cityData.color,
    emissive: cityData.color,
    emissiveIntensity: 0.2,
    shininess: 30,
    transparent: true,
    opacity: 0.9,
  });

  const cylinder = new THREE.Mesh(geometry, material);

  // Position cylinder (y = height/2 to sit on ground)
  cylinder.position.set(position.x, height / 2, position.z);
  cylinder.castShadow = true;
  cylinder.receiveShadow = true;

  // Store city data in mesh for interaction
  cylinder.userData = cityData;

  scene.add(cylinder);
  cityMeshes.push(cylinder);

  // Add city label (text sprite)
  const label = addCityLabel(cityData.name, position.x, height + 2, position.z);
  cityLabels.push(label);

  // Add particle effect for high pollution cities
  if (cityData.aqi > 200) {
    const particles = addPollutionParticles(
      position.x,
      height,
      position.z,
      cityData.aqi
    );
    particleSystems.push(particles);
  }
}

// Add text label for city
function addCityLabel(cityName, x, y, z) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = 512;
  canvas.height = 128;

  // Draw background with rounded rectangle
  context.fillStyle = "rgba(0, 0, 0, 0.75)";
  context.beginPath();
  context.roundRect(10, 10, 492, 108, 15);
  context.fill();

  // Draw border
  context.strokeStyle = "#667eea";
  context.lineWidth = 4;
  context.beginPath();
  context.roundRect(10, 10, 492, 108, 15);
  context.stroke();

  // Draw text
  context.fillStyle = "#ffffff";
  context.font = "Bold 42px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(cityName, 256, 64);

  // Create texture from canvas
  const texture = new THREE.CanvasTexture(canvas);
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.position.set(x, y, z);
  sprite.scale.set(10, 2.5, 1);
  sprite.renderOrder = 999; // Render on top

  scene.add(sprite);
  return sprite; // Return sprite so it can be tracked
}

// Add particle system for polluted cities
function addPollutionParticles(x, y, z, aqi) {
  const particleCount = Math.min(Math.floor(aqi / 10), 50);
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];

  for (let i = 0; i < particleCount; i++) {
    // Random position around city
    const px = x + (Math.random() - 0.5) * 4;
    const py = y + Math.random() * 10;
    const pz = z + (Math.random() - 0.5) * 4;
    positions.push(px, py, pz);

    // Particle color (grayish for pollution)
    colors.push(0.5, 0.5, 0.5);
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.3,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Animate particles (simple floating effect)
  animateParticles(particles);

  return particles; // Return particles so they can be tracked
}

// Animate particle system
function animateParticles(particles) {
  const positions = particles.geometry.attributes.position.array;
  let animationFrameId;

  function updateParticles() {
    // Check if particles still exist in scene
    if (!particles.parent) {
      cancelAnimationFrame(animationFrameId);
      return;
    }

    for (let i = 1; i < positions.length; i += 3) {
      positions[i] += 0.02; // Move up
      if (positions[i] > 50) positions[i] = 0; // Reset
    }
    particles.geometry.attributes.position.needsUpdate = true;
    animationFrameId = requestAnimationFrame(updateParticles);
  }

  updateParticles();
}

// Show city information panel
function showCityInfo(cityData) {
  const panel = document.getElementById("info-panel");
  panel.classList.remove("hidden");

  document.getElementById("city-name").textContent = cityData.name;
  document.getElementById("aqi-value").textContent = cityData.aqi;
  document.getElementById("aqi-category").textContent = cityData.category;
  document.getElementById("advice-text").textContent = cityData.advice;

  // Update pollutant grid
  const pollutantGrid = document.getElementById("pollutant-grid");
  pollutantGrid.innerHTML = "";

  const pollutants = [
    { name: "PM2.5", value: cityData.pollutants.pm25, unit: "µg/m³" },
    { name: "PM10", value: cityData.pollutants.pm10, unit: "µg/m³" },
    { name: "NO₂", value: cityData.pollutants.no2, unit: "ppb" },
    { name: "SO₂", value: cityData.pollutants.so2, unit: "ppb" },
    { name: "CO", value: cityData.pollutants.co, unit: "ppm" },
    { name: "O₃", value: cityData.pollutants.o3, unit: "ppb" },
  ];

  pollutants.forEach((p) => {
    const item = document.createElement("div");
    item.className = "pollutant-item";
    item.innerHTML = `
            <span class="pollutant-name">${p.name}</span>
            <span class="pollutant-value">${p.value}</span>
            <span class="pollutant-name">${p.unit}</span>
        `;
    pollutantGrid.appendChild(item);
  });

  // Update charts with selected city data
  updateChartsForCity(cityData.name);
}

// Close info panel
document.getElementById("close-info").addEventListener("click", () => {
  document.getElementById("info-panel").classList.add("hidden");
});

// Time slider control
document.getElementById("time-slider").addEventListener("input", (e) => {
  if (!isAnimating) {
    currentHour = parseInt(e.target.value);
    updateVisualization(currentHour);
  }
});

// Animation control
document.getElementById("animate-btn").addEventListener("click", () => {
  const btn = document.getElementById("animate-btn");

  if (!isAnimating) {
    isAnimating = true;
    btn.textContent = "⏸ Pause Animation";
    startAnimation();
  } else {
    isAnimating = false;
    btn.textContent = "▶ Play Animation";
    if (animationId) clearInterval(animationId);
  }
});

// Start time-lapse animation
function startAnimation() {
  animationId = setInterval(() => {
    currentHour = (currentHour + 1) % 24;
    document.getElementById("time-slider").value = currentHour;
    updateVisualization(currentHour);
  }, 500); // Update every 500ms
}

// Initialize when page loads
window.addEventListener("DOMContentLoaded", () => {
  startVisualization();
  initializeCharts();
});

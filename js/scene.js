// Three.js Scene Setup and 3D Graphics Configuration

let scene, camera, renderer, controls;
let cityMeshes = [];
let cityLabels = [];
let particleSystems = [];
let raycaster, mouse;
let currentHour = 12;
let isAnimating = false;
let animationId = null;

// Initialize Three.js scene
function initScene() {
  // Create scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf0f4f8);
  scene.fog = new THREE.Fog(0xf0f4f8, 50, 200);

  // Setup camera with perspective projection
  const container = document.getElementById("canvas-container");
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 50, 80);
  camera.lookAt(0, 0, 0);

  // Setup WebGL renderer
  const canvas = document.getElementById("threejs-canvas");
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Add orbit controls for camera manipulation
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 30;
  controls.maxDistance = 150;
  controls.maxPolarAngle = Math.PI / 2;

  // Setup raycaster for mouse interaction
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();

  // Add lighting
  setupLighting();

  // Add ground plane
  addGroundPlane();

  // Add India map outline
  addIndiaOutline();

  // Handle window resize
  window.addEventListener("resize", onWindowResize);

  // Handle mouse clicks
  canvas.addEventListener("click", onCanvasClick);

  // Hide loading indicator
  document.getElementById("loading").style.display = "none";
}

// Setup lighting system (Ambient + Directional + Point lights)
function setupLighting() {
  // Ambient light for base illumination
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  // Directional light (simulates sunlight)
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(50, 100, 50);
  directionalLight.castShadow = true;
  directionalLight.shadow.camera.left = -100;
  directionalLight.shadow.camera.right = 100;
  directionalLight.shadow.camera.top = 100;
  directionalLight.shadow.camera.bottom = -100;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  scene.add(directionalLight);

  // Hemisphere light for natural sky/ground lighting
  const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x8b7355, 0.4);
  scene.add(hemisphereLight);

  // Point lights at major pollution hotspots (added dynamically)
  const pointLight1 = new THREE.PointLight(0xff6b6b, 0.5, 50);
  pointLight1.position.set(0, 20, 0);
  scene.add(pointLight1);
}

// Add ground plane with grid
function addGroundPlane() {
  const groundGeometry = new THREE.PlaneGeometry(200, 200);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8f4f8,
    roughness: 0.8,
    metalness: 0.2,
  });
  const ground = new THREE.Mesh(groundGeometry, groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.5;
  ground.receiveShadow = true;
  scene.add(ground);

  // Add grid helper
  const gridHelper = new THREE.GridHelper(200, 40, 0xcccccc, 0xe0e0e0);
  gridHelper.position.y = -0.4;
  scene.add(gridHelper);
}

// Add India map outline (simplified representation)
function addIndiaOutline() {
  // Create a simplified India shape using lines
  const points = [];

  // Simplified India boundary coordinates (scaled and centered)
  const indiaOutline = [
    [-15, 0, 25],
    [-12, 0, 30],
    [-8, 0, 32],
    [-5, 0, 33],
    [0, 0, 35],
    [5, 0, 33],
    [10, 0, 30],
    [12, 0, 25],
    [15, 0, 20],
    [15, 0, 10],
    [12, 0, 0],
    [10, 0, -10],
    [5, 0, -20],
    [0, 0, -25],
    [-5, 0, -20],
    [-10, 0, -10],
    [-12, 0, 0],
    [-15, 0, 10],
    [-15, 0, 25],
  ];

  indiaOutline.forEach((coord) => {
    points.push(new THREE.Vector3(coord[0], coord[1], coord[2]));
  });

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: 0x667eea,
    linewidth: 2,
    transparent: true,
    opacity: 0.6,
  });
  const line = new THREE.Line(geometry, material);
  scene.add(line);
}

// Convert lat/long to 3D coordinates (simplified projection)
function latLongTo3D(lat, lon) {
  // India bounding box: lat 8-35, lon 68-97
  // Map to scene coordinates
  const x = ((lon - 82.5) / 14.5) * 30; // Center around 82.5°E
  const z = ((lat - 21.5) / 13.5) * 30; // Center around 21.5°N
  return { x, z };
}

// Handle window resize
function onWindowResize() {
  const container = document.getElementById("canvas-container");
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

// Handle canvas clicks for city selection
function onCanvasClick(event) {
  const canvas = document.getElementById("threejs-canvas");
  const rect = canvas.getBoundingClientRect();

  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cityMeshes);

  if (intersects.length > 0) {
    const selectedCity = intersects[0].object.userData;
    showCityInfo(selectedCity);
  }
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

// Start the scene
function startVisualization() {
  initScene();
  updateVisualization(currentHour);
  animate();
}

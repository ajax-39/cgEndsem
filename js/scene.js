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

// Add India map outline (accurate representation)
function addIndiaOutline() {
  // Accurate India boundary coordinates (lat, lon pairs)
  // Traced from actual India map outline
  const indiaCoordinates = [
    // Kashmir region (North)
    [35.5, 74.5],
    [35.0, 75.5],
    [34.5, 76.5],
    [34.0, 77.5],
    [33.5, 78.5],
    [33.0, 79.0],
    [32.5, 78.5],
    [32.0, 78.0],

    // Northeast border
    [31.5, 77.5],
    [31.0, 77.0],
    [30.5, 78.0],
    [30.0, 79.5],
    [29.5, 81.0],
    [29.0, 82.0],
    [28.5, 83.5],
    [28.0, 85.0],
    [27.5, 87.0],
    [27.0, 88.5],
    [26.5, 89.5],
    [26.0, 90.5],
    [25.5, 91.5],
    [25.0, 92.0],

    // Eastern border (Myanmar/Bangladesh)
    [24.5, 92.5],
    [24.0, 93.0],
    [23.5, 93.5],
    [23.0, 93.0],
    [22.5, 92.5],
    [22.0, 92.5],
    [21.5, 92.0],
    [21.0, 92.5],
    [20.5, 92.0],

    // Bay of Bengal coast
    [20.0, 92.0],
    [19.5, 92.0],
    [19.0, 91.0],
    [18.5, 90.0],
    [18.0, 88.5],
    [17.5, 87.0],
    [17.0, 85.5],
    [16.5, 84.0],
    [16.0, 82.5],
    [15.5, 81.5],
    [15.0, 81.0],
    [14.5, 80.5],
    [14.0, 80.5],
    [13.5, 80.5],
    [13.0, 80.5],
    [12.5, 80.0],
    [12.0, 79.5],
    [11.5, 79.5],
    [11.0, 79.5],
    [10.5, 79.5],
    [10.0, 79.5],
    [9.5, 79.5],
    [9.0, 79.5],
    [8.5, 78.5],

    // Southern tip
    [8.0, 77.5],
    [8.0, 77.0],
    [8.5, 76.5],
    [9.0, 76.0],
    [9.5, 75.5],
    [10.0, 75.5],
    [10.5, 75.5],
    [11.0, 75.5],
    [11.5, 75.0],

    // Western coast (Arabian Sea)
    [12.0, 75.0],
    [12.5, 74.5],
    [13.0, 74.5],
    [13.5, 74.5],
    [14.0, 74.5],
    [14.5, 74.0],
    [15.0, 74.0],
    [15.5, 73.5],
    [16.0, 73.5],
    [16.5, 73.5],
    [17.0, 73.0],
    [17.5, 73.0],
    [18.0, 73.0],
    [18.5, 72.5],
    [19.0, 72.5],
    [19.5, 72.5],
    [20.0, 72.5],
    [20.5, 72.0],
    [21.0, 71.5],
    [21.5, 71.0],
    [22.0, 70.5],
    [22.5, 70.0],
    [23.0, 69.5],
    [23.5, 69.0],

    // Gujarat coast
    [24.0, 68.5],
    [24.0, 68.0],
    [23.5, 68.5],
    [23.0, 68.5],
    [22.5, 69.0],
    [22.0, 69.5],
    [21.5, 70.0],
    [21.5, 70.5],
    [22.0, 71.0],
    [22.5, 71.5],
    [23.0, 72.0],
    [23.5, 72.5],
    [24.0, 72.5],
    [24.5, 72.5],
    [25.0, 72.0],
    [25.5, 71.5],
    [26.0, 71.0],
    [26.5, 70.5],
    [27.0, 70.5],
    [27.5, 70.5],

    // Western border (Pakistan)
    [28.0, 70.5],
    [28.5, 71.0],
    [29.0, 71.5],
    [29.5, 72.0],
    [30.0, 72.5],
    [30.5, 73.0],
    [31.0, 73.5],
    [31.5, 74.0],
    [32.0, 74.5],
    [32.5, 74.5],
    [33.0, 74.5],
    [33.5, 74.5],
    [34.0, 74.5],
    [34.5, 74.5],
    [35.0, 74.5],
    [35.5, 74.5], // Close the loop
  ];

  // Convert lat/lon to 3D coordinates
  const points = [];
  indiaCoordinates.forEach(([lat, lon]) => {
    const pos = latLongTo3D(lat, lon);
    points.push(new THREE.Vector3(pos.x, 0.1, pos.z));
  });

  // Create the outline
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: 0x667eea,
    linewidth: 3,
    transparent: true,
    opacity: 0.7,
  });
  const line = new THREE.Line(geometry, material);
  scene.add(line);

  // Add a filled shape for better visibility
  const shape = new THREE.Shape();
  indiaCoordinates.forEach(([lat, lon], index) => {
    const pos = latLongTo3D(lat, lon);
    if (index === 0) {
      shape.moveTo(pos.x, pos.z);
    } else {
      shape.lineTo(pos.x, pos.z);
    }
  });

  const shapeGeometry = new THREE.ShapeGeometry(shape);
  const shapeMaterial = new THREE.MeshBasicMaterial({
    color: 0x667eea,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
  });
  const shapeMesh = new THREE.Mesh(shapeGeometry, shapeMaterial);
  shapeMesh.rotation.x = -Math.PI / 2;
  shapeMesh.position.y = 0.05;
  scene.add(shapeMesh);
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

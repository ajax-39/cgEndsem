# Computer Graphics Techniques - Detailed Explanation

## Overview

This document provides an in-depth explanation of the computer graphics techniques implemented in the India Air Quality Index 3D Visualization project.

---

## 1. 3D Transformations

### Geometric Transformations

**Coordinate System Conversion**

```javascript
function latLongTo3D(lat, lon) {
  const x = ((lon - 82.5) / 14.5) * 30;
  const z = ((lat - 21.5) / 13.5) * 30;
  return { x, z };
}
```

- Converts geographic coordinates (latitude/longitude) to 3D Cartesian coordinates
- Maps India's bounding box (lat: 8-35°N, lon: 68-97°E) to scene space
- Centers the visualization around India's geographic center

**Scaling Transformation**

```javascript
const height = (cityData.aqi / 500) * 40;
```

- Linear scaling of AQI values (0-500) to visual height (0-40 units)
- Provides intuitive visual comparison of pollution levels
- Taller cylinders = worse air quality

**Translation**

```javascript
cylinder.position.set(position.x, height / 2, position.z);
```

- Positions cylinders at correct geographic locations
- Y-offset ensures cylinders sit on ground plane
- Creates spatial relationship between cities

### Camera Transformations

**Perspective Projection**

```javascript
camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
```

- 45° field of view for natural perspective
- Aspect ratio matches viewport
- Near/far clipping planes optimize rendering

**Orbital Controls**

- User can rotate camera around scene center
- Zoom in/out with mouse wheel
- Pan with right-click drag
- Damping creates smooth, natural motion

---

## 2. Color Mapping & Gradients

### AQI Color Scale

Standard EPA color coding system:

- **Green (#00e400)**: Good air quality (0-50)
- **Yellow (#ffff00)**: Moderate (51-100)
- **Orange (#ff7e00)**: Unhealthy for sensitive groups (101-150)
- **Red (#ff0000)**: Unhealthy (151-200)
- **Purple (#8f3f97)**: Very unhealthy (201-300)
- **Maroon (#7e0023)**: Hazardous (301+)

### Implementation

```javascript
const material = new THREE.MeshPhongMaterial({
  color: cityData.color,
  emissive: cityData.color,
  emissiveIntensity: 0.2,
});
```

- Base color represents AQI category
- Emissive property makes objects self-illuminating
- Creates visual hierarchy and immediate recognition

---

## 3. Lighting & Shading

### Lighting System

**Ambient Light**

```javascript
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
```

- Provides base illumination for all objects
- Ensures no object is completely dark
- 60% intensity for balanced lighting

**Directional Light**

```javascript
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(50, 100, 50);
directionalLight.castShadow = true;
```

- Simulates sunlight from specific direction
- Casts shadows for depth perception
- 80% intensity for strong highlights

**Hemisphere Light**

```javascript
const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x8b7355, 0.4);
```

- Sky color (light blue) from above
- Ground color (brown) from below
- Creates natural outdoor lighting

**Point Lights**

- Positioned at high-pollution cities
- Red-tinted light emphasizes danger
- Localized illumination creates focal points

### Phong Shading Model

```javascript
const material = new THREE.MeshPhongMaterial({
  shininess: 30,
  // ...
});
```

- Calculates lighting per-pixel for smooth surfaces
- Specular highlights show material properties
- Combines ambient, diffuse, and specular components
- Formula: I = Ia + Id + Is
  - Ia: Ambient reflection
  - Id: Diffuse reflection (Lambert's law)
  - Is: Specular reflection (Phong model)

### Shadow Mapping

```javascript
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
```

- 2048x2048 shadow map resolution
- PCF (Percentage Closer Filtering) for soft shadows
- Two-pass rendering: shadow map generation, then scene rendering
- Adds realism and depth perception

---

## 4. Particle Systems

### Pollution Particles

**Generation**

```javascript
for (let i = 0; i < particleCount; i++) {
  const px = x + (Math.random() - 0.5) * 4;
  const py = y + Math.random() * 10;
  const pz = z + (Math.random() - 0.5) * 4;
  positions.push(px, py, pz);
}
```

- Particle count proportional to AQI (up to 50 particles)
- Random distribution around city location
- Creates volumetric pollution effect

**Animation**

```javascript
positions[i] += 0.02; // Move up
if (positions[i] > 50) positions[i] = 0; // Reset
```

- Continuous upward motion simulates rising pollution
- Particles loop back to bottom when reaching top
- Creates perpetual animation effect

**Rendering**

```javascript
const material = new THREE.PointsMaterial({
  size: 0.3,
  transparent: true,
  opacity: 0.6,
  blending: THREE.AdditiveBlending,
});
```

- Additive blending creates glow effect
- Semi-transparent for layering
- Small size for subtle effect

---

## 5. Texture Mapping

### Canvas Textures for Labels

```javascript
const canvas = document.createElement("canvas");
const context = canvas.getContext("2d");
context.fillText(cityName, 128, 40);
const texture = new THREE.CanvasTexture(canvas);
```

- Dynamic texture generation from HTML5 canvas
- Text rendered to 2D canvas, then mapped to 3D sprite
- Allows custom fonts, colors, and styling

### Billboard Sprites

```javascript
const sprite = new THREE.Sprite(spriteMaterial);
```

- Always faces camera regardless of rotation
- Ensures text remains readable from any angle
- Common technique for labels and UI elements in 3D

---

## 6. Animation Techniques

### Keyframe Animation

```javascript
setInterval(() => {
  currentHour = (currentHour + 1) % 24;
  updateVisualization(currentHour);
}, 500);
```

- Time-lapse showing 24-hour pollution cycle
- 500ms intervals for smooth but visible changes
- Demonstrates temporal patterns in data

### Smooth Transitions

**Camera Damping**

```javascript
controls.enableDamping = true;
controls.dampingFactor = 0.05;
```

- Gradual deceleration of camera movement
- Creates natural, physics-based motion
- Improves user experience

**Easing Functions**

- Implicit in Three.js animation system
- Smooth interpolation between states
- Prevents jarring visual changes

---

## 7. Raycasting & Interaction

### Mouse Picking

```javascript
raycaster.setFromCamera(mouse, camera);
const intersects = raycaster.intersectObjects(cityMeshes);
```

- Converts 2D mouse coordinates to 3D ray
- Tests ray intersection with 3D objects
- Enables click detection on cylinders

**Process**:

1. Convert screen coordinates to normalized device coordinates (-1 to 1)
2. Create ray from camera through mouse position
3. Test ray against all city meshes
4. Return closest intersection

### Interactive Feedback

- Hover effects (can be added)
- Click shows detailed information panel
- Real-time chart updates
- Visual feedback for user actions

---

## 8. Rendering Techniques

### WebGL Rendering

```javascript
renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});
```

- Hardware-accelerated 3D graphics
- GPU-based rendering for performance
- Supports complex scenes with many objects

### Anti-aliasing

- MSAA (Multi-Sample Anti-Aliasing)
- Smooths jagged edges
- Improves visual quality

### Fog Effect

```javascript
scene.fog = new THREE.Fog(0xf0f4f8, 50, 200);
```

- Linear fog from distance 50 to 200 units
- Creates atmospheric depth
- Fades distant objects into background
- Enhances 3D perception

### Optimization Techniques

**Frustum Culling**

- Automatic in Three.js
- Only renders objects visible to camera
- Improves performance

**Level of Detail (LOD)**

- Could be implemented for more complex scenes
- Reduces geometry detail for distant objects

**Geometry Instancing**

- Could be used for repeated elements
- Reduces draw calls

---

## 9. Data Visualization Principles

### Visual Encoding

- **Height**: Quantitative data (AQI value)
- **Color**: Categorical data (AQI category)
- **Position**: Geographic location
- **Particles**: Emphasis for extreme values

### Perceptual Considerations

- Color scale follows universal standards
- Height differences are easily comparable
- Spatial layout matches mental map of India
- Multiple views (3D + 2D charts) for different insights

---

## 10. Performance Considerations

### Optimization Strategies

1. **Geometry Reuse**: Cylinder geometry shared where possible
2. **Texture Caching**: Canvas textures generated once
3. **Efficient Updates**: Only modified objects are updated
4. **Shadow Map Resolution**: Balanced quality vs performance
5. **Particle Count Limits**: Capped at 50 per city

### Frame Rate Management

- RequestAnimationFrame for smooth 60fps
- Damping reduces unnecessary updates
- Efficient raycasting (only on click, not every frame)

---

## Conclusion

This project demonstrates a comprehensive application of computer graphics techniques:

- **Transformations**: 2D→3D mapping, scaling, camera control
- **Rendering**: Lighting, shading, shadows, fog
- **Animation**: Particles, time-lapse, smooth transitions
- **Interaction**: Raycasting, dynamic updates
- **Optimization**: Performance-conscious implementation

The combination creates an engaging, informative visualization that makes complex environmental data accessible and actionable for diverse audiences.

# India Air Quality Index - 3D Visualization

An interactive 3D visualization of air quality data across 20 major Indian cities, demonstrating advanced computer graphics techniques and real-world social impact.

## 🎯 Project Overview

This project visualizes Air Quality Index (AQI) data for major Indian cities using 3D graphics and interactive charts. The visualization helps citizens, policymakers, and urban planners understand pollution patterns and make informed decisions about health and environmental policies.

## 📊 Dataset

**Source**: Hardcoded realistic AQI data based on typical pollution patterns in Indian cities

**Cities Covered** (20):

- Delhi, Mumbai, Kolkata, Chennai, Bangalore
- Hyderabad, Ahmedabad, Pune, Jaipur, Lucknow
- Kanpur, Nagpur, Indore, Patna, Bhopal
- Ludhiana, Agra, Varanasi, Srinagar, Guwahati

**Data Points**:

- AQI values for each hour (24-hour cycle)
- Pollutant levels: PM2.5, PM10, NO₂, SO₂, CO, O₃
- Geographic coordinates (latitude/longitude)

## 🎨 Computer Graphics Techniques Used

### 1. **3D Transformations**

- **Geometric Transformations**: Converting latitude/longitude coordinates to 3D Cartesian space
- **Scaling**: Cylinder heights proportional to AQI values (0-500 scale)
- **Translation**: Positioning city markers at correct geographic locations
- **Camera Transformations**: Orbital rotation, zoom, and pan controls

### 2. **Color Mapping & Gradients**

- **AQI Color Scale**: Standard EPA color coding
  - Green (0-50): Good
  - Yellow (51-100): Moderate
  - Orange (101-150): Unhealthy for Sensitive Groups
  - Red (151-200): Unhealthy
  - Purple (201-300): Very Unhealthy
  - Maroon (301+): Hazardous
- **Emissive Colors**: Self-illuminating materials for emphasis

### 3. **Lighting & Shading**

- **Ambient Lighting**: Base illumination (0.6 intensity)
- **Directional Light**: Simulates sunlight with shadow casting
- **Hemisphere Light**: Natural sky/ground color gradient
- **Point Lights**: Highlight pollution hotspots
- **Phong Shading**: Smooth surface rendering with specular highlights
- **Shadow Mapping**: Real-time shadow casting from 3D objects

### 4. **Particle Systems**

- **Pollution Particles**: Floating particles around high-AQI cities (>200)
- **Particle Count**: Proportional to pollution severity
- **Animation**: Continuous upward drift with alpha blending
- **Additive Blending**: Semi-transparent layering effect

### 5. **Texture Mapping**

- **Canvas Textures**: Dynamic text labels for city names
- **Sprite Billboarding**: Labels always face camera

### 6. **Animation Techniques**

- **Keyframe Animation**: Time-lapse showing 24-hour AQI changes
- **Smooth Transitions**: Easing functions for height/color changes
- **Camera Path**: Orbital controls with damping
- **Particle Animation**: Continuous floating motion

### 7. **Raycasting & Interaction**

- **Mouse Picking**: Click detection on 3D cylinders
- **Interactive UI**: City information panels on selection
- **Real-time Updates**: Dynamic chart updates based on selection

### 8. **Rendering Techniques**

- **WebGL Rendering**: Hardware-accelerated 3D graphics
- **Anti-aliasing**: Smooth edge rendering
- **Fog Effect**: Atmospheric depth perception
- **Shadow Mapping**: PCF soft shadows

## 🌍 Social Impact & Real-World Applications

### 1. **Daily Health Decisions** 🏃

Citizens can:

- Check real-time AQI before outdoor activities
- Plan exercise routines based on air quality
- Decide when to wear protective masks
- Schedule children's outdoor playtime safely

### 2. **Vulnerable Population Protection** 👶

- Parents can protect children from harmful exposure
- Elderly and asthma patients can avoid high-pollution periods
- Schools can adjust outdoor activity schedules
- Hospitals can prepare for pollution-related emergencies

### 3. **Urban Planning & Policy** 🏙️

City planners can:

- Identify pollution hotspots for targeted interventions
- Track effectiveness of pollution control measures
- Plan green spaces and traffic management
- Allocate resources for air quality monitoring

### 4. **Public Awareness** 📢

- Visual representation makes data accessible to everyone
- Color-coded system is intuitive and easy to understand
- Historical trends show pollution patterns
- Comparative data highlights regional differences

### 5. **Policy Making & Governance** 📊

Government can:

- Monitor compliance with air quality standards
- Measure impact of environmental policies
- Issue timely health advisories
- Support evidence-based decision making

### 6. **Research & Education** 🎓

- Students learn about environmental issues
- Researchers analyze pollution patterns
- Media can communicate data effectively
- NGOs can advocate for cleaner air

## 🚀 How to Run

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd air-quality-viz
   ```

2. **Open in browser**

   - Simply open `index.html` in a modern web browser
   - Or use a local server:

   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js
   npx http-server
   ```

3. **Interact with visualization**
   - Click and drag to rotate the 3D view
   - Scroll to zoom in/out
   - Click on city cylinders for detailed information
   - Use time slider to see hourly changes
   - Click "Play Animation" for automatic time-lapse

## 🛠️ Technologies Used

- **HTML5/CSS3**: Structure and styling
- **JavaScript (ES6+)**: Application logic
- **Three.js (r128)**: 3D rendering and WebGL
- **Chart.js (3.9.1)**: 2D data visualization
- **WebGL**: Hardware-accelerated graphics

## 📁 Project Structure

```
air-quality-viz/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Styling and layout
├── js/
│   ├── data.js            # Hardcoded AQI dataset
│   ├── scene.js           # Three.js scene setup
│   ├── visualization.js   # Main visualization logic
│   └── charts.js          # Chart.js 2D charts
└── README.md              # Documentation
```

## 🎓 Educational Value

This project demonstrates:

- Real-world application of computer graphics
- Data visualization best practices
- Interactive 3D web applications
- Environmental awareness through technology
- Integration of multiple graphics techniques

## 🔮 Future Enhancements

- Real-time API integration (OpenAQ, WAQI)
- More cities and regions
- Weather data correlation
- Predictive analytics
- Mobile responsive design
- VR/AR support
- Historical data comparison
- Export and sharing features

## 📝 License

This project is created for educational purposes.

## 👥 Author

Created as a demonstration of computer graphics techniques applied to socially relevant environmental data visualization.

---

**Note**: The AQI data used in this visualization is hardcoded and representative of typical pollution patterns in Indian cities. For real-time data, integrate with APIs like OpenAQ, WAQI, or CPCB.

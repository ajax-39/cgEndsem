# Quick Start Guide

## 🚀 Running the Project

### Option 1: Direct Browser Open (Simplest)

1. Navigate to the project folder
2. Double-click `index.html`
3. The visualization will open in your default browser

### Option 2: Local Server (Recommended)

**Using Python:**

```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

**Using Node.js:**

```bash
npx http-server

# Then open the URL shown in terminal
```

**Using VS Code:**

- Install "Live Server" extension
- Right-click `index.html`
- Select "Open with Live Server"

---

## 🎮 How to Use

### Basic Controls

- **Rotate**: Click and drag with left mouse button
- **Zoom**: Scroll mouse wheel
- **Pan**: Right-click and drag (or Ctrl + left-click)

### Interactive Features

1. **Time Control**

   - Use the slider to change time of day (0-23 hours)
   - Watch how pollution levels change throughout the day
   - Click "Play Animation" for automatic time-lapse

2. **City Information**

   - Click on any colored cylinder (city)
   - View detailed AQI and pollutant breakdown
   - See health advisory recommendations
   - Charts automatically update for selected city

3. **Visual Indicators**
   - **Height**: Taller = worse air quality
   - **Color**:
     - Green = Good
     - Yellow = Moderate
     - Orange = Unhealthy for sensitive groups
     - Red = Unhealthy
     - Purple = Very unhealthy
     - Maroon = Hazardous
   - **Particles**: Floating particles appear around highly polluted cities

---

## 📊 Understanding the Visualization

### 3D View

- Each cylinder represents a city
- Position matches geographic location in India
- Height shows AQI severity
- Color indicates health category

### Charts Section

**Trend Chart (Line)**

- Shows 24-hour AQI pattern for selected city
- Helps identify peak pollution times
- Default: Delhi data

**Comparison Chart (Bar)**

- Compares top 10 most polluted cities
- Sorted by AQI at noon (12:00)
- Color-coded by category

**Pollutant Breakdown (Radar)**

- Shows individual pollutant levels
- PM2.5, PM10, NO₂, SO₂, CO, O₃
- Updates when city is selected

---

## 🎯 What to Look For

### Patterns to Observe

1. **Geographic Patterns**

   - Northern cities (Delhi, Kanpur, Lucknow) typically have higher AQI
   - Coastal cities (Mumbai, Chennai) generally better
   - Hill stations (Srinagar) have cleanest air

2. **Temporal Patterns**

   - Morning rush hour (7-9 AM): AQI increases
   - Afternoon (12-3 PM): Often peaks
   - Late evening (8-10 PM): Another spike
   - Night (2-5 AM): Usually lowest

3. **Severity Indicators**
   - Cities with particles = AQI > 200 (very unhealthy)
   - Red/purple cylinders = immediate health concern
   - Green/yellow = safe for outdoor activities

---

## 🔧 Troubleshooting

### Visualization Not Loading

- Check browser console (F12) for errors
- Ensure internet connection (for CDN libraries)
- Try different browser (Chrome, Firefox, Edge recommended)
- Clear browser cache

### Performance Issues

- Close other browser tabs
- Reduce browser zoom level
- Update graphics drivers
- Try disabling browser extensions

### Controls Not Working

- Ensure JavaScript is enabled
- Check if mouse/trackpad is functioning
- Try refreshing the page (F5)

---

## 💡 Tips for Best Experience

1. **Start with Overview**

   - Begin with default zoomed-out view
   - Identify high-pollution regions (red/purple)
   - Notice geographic distribution

2. **Explore Individual Cities**

   - Click cities to see detailed data
   - Compare pollutant breakdowns
   - Read health advisories

3. **Watch Time-Lapse**

   - Click "Play Animation"
   - Observe how pollution evolves
   - Notice peak hours

4. **Compare Cities**
   - Select different cities
   - Watch charts update
   - Identify patterns

---

## 📱 Browser Compatibility

**Fully Supported:**

- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

**Requirements:**

- WebGL support
- JavaScript enabled
- Modern browser (2020+)

---

## 🎓 Educational Use

### For Students

- Observe real-world data visualization
- Learn about air pollution
- Understand computer graphics concepts
- Explore environmental science

### For Teachers

- Demonstrate data visualization
- Teach environmental awareness
- Show practical programming applications
- Discuss public health

### For Researchers

- Analyze pollution patterns
- Compare regional differences
- Study temporal variations
- Identify correlations

---

## 📞 Need Help?

If you encounter issues:

1. Check browser console for errors
2. Verify all files are present
3. Ensure internet connection for CDN libraries
4. Try a different browser

---

## 🎉 Enjoy Exploring!

This visualization makes complex environmental data accessible and actionable. Use it to:

- Make informed health decisions
- Understand pollution patterns
- Raise environmental awareness
- Support policy discussions

**Remember**: The data is hardcoded for demonstration. For real-time data, integrate with APIs like OpenAQ or WAQI.

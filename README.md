# Stylus Viewer - 3D Model Quaternion Rotation

A web-based 3D viewer for visualizing and manipulating a stylus model (Logitech MX Ink) using quaternion rotations. Built with Three.js, this interactive application allows you to control the orientation of a 3D model using quaternion components.

## Features

- **3D Model Visualization**: Displays a Logitech MX Ink stylus model in an interactive 3D environment
- **Quaternion Rotation Controls**: Real-time manipulation of the model's orientation using quaternion components (X, Y, Z, W)
- **Interactive Camera**: Orbit controls for viewing the model from any angle
- **Coordinate Axes**: Visual reference axes (RGB: X=Red, Y=Green, Z=Blue)
- **Quaternion Normalization**: Built-in normalization to ensure valid rotations
- **Magnitude Display**: Real-time feedback on quaternion magnitude

## Project Structure

```
stylus-viewer/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Styling for the viewer
├── js/
│   └── viewer.js          # Three.js application logic
└── model/
    └── logitech_mx_ink.glb # 3D model file
```

## How to Run

Since this project uses ES6 modules and loads external resources, it needs to be served through a web server (not opened directly as a file). Here are several methods:

### Method 1: Using Python (Recommended)

**Python 3.x:**
```bash
python -m http.server 8000
```

**Python 2.x:**
```bash
python -m SimpleHTTPServer 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Method 2: Using VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on [`index.html`](index.html:1)
3. Select "Open with Live Server"
4. The application will automatically open in your default browser

### Method 3: Using Node.js http-server

If you have Node.js installed:

```bash
npx http-server -p 8000
```

Then navigate to `http://localhost:8000` in your browser.


## Usage

1. **View the Model**: Use your mouse to orbit around the 3D model
   - Left-click and drag to rotate the camera
   - Right-click and drag to pan
   - Scroll to zoom in/out

2. **Adjust Quaternion Components**: Use the sliders in the control panel to modify:
   - **X Component**: Rotation around the X-axis
   - **Y Component**: Rotation around the Y-axis
   - **Z Component**: Rotation around the Z-axis
   - **W Component**: The scalar component of the quaternion

3. **Reset Rotation**: Click "Reset Rotation" to return to the default orientation (0, 0, 0, 1)

4. **Normalize Quaternion**: Click "Normalize Quaternion" to ensure the quaternion has a magnitude of 1 (required for proper rotation)

## Technical Details

- **Framework**: Three.js (v0.160.0)
- **3D Model Format**: GLTF/GLB
- **Rotation System**: Quaternions (4D complex numbers for 3D rotations)
- **Lighting**: Ambient, directional, and point lights for realistic rendering
- **Controls**: OrbitControls for camera manipulation

## Understanding Quaternions

Quaternions are represented as `(x, y, z, w)` where:
- `x, y, z` are the vector components
- `w` is the scalar component
- For valid rotations, the magnitude should equal 1: √(x² + y² + z² + w²) = 1

The identity quaternion (no rotation) is `(0, 0, 0, 1)`.

## Browser Compatibility

This application requires a modern browser with support for:
- ES6 Modules
- WebGL
- Import Maps

Recommended browsers: Chrome, Firefox, Edge, Safari (latest versions)

## License

This project is provided as-is for educational and demonstration purposes.

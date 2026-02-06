import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Scene setup
const canvas = document.getElementById('canvas3d');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xaaaaaa);

// Camera setup
const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
);
camera.position.set(0.3, 0.2, 0.5);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ 
    canvas: canvas,
    antialias: true 
});
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 0.2;
controls.maxDistance = 2;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight1.position.set(5, 5, 5);
directionalLight1.castShadow = true;
scene.add(directionalLight1);

const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
directionalLight2.position.set(-5, 3, -5);
scene.add(directionalLight2);

const pointLight = new THREE.PointLight(0xffffff, 0.5);
pointLight.position.set(0, 2, 0);
scene.add(pointLight);

// Create coordinate axes (RGB: X=Red, Y=Green, Z=Blue)
const axesGroup = new THREE.Group();

// X-axis (Red)
const xAxisGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.2, 0, 0)
]);
const xAxisMaterial = new THREE.LineBasicMaterial({ color: 0xff0000, linewidth: 3 });
const xAxis = new THREE.Line(xAxisGeometry, xAxisMaterial);
axesGroup.add(xAxis);

// X-axis arrow
const xArrowGeometry = new THREE.ConeGeometry(0.01, 0.03, 8);
const xArrowMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const xArrow = new THREE.Mesh(xArrowGeometry, xArrowMaterial);
xArrow.position.set(0.2, 0, 0);
xArrow.rotation.z = -Math.PI / 2;
axesGroup.add(xArrow);

// Y-axis (Green)
const yAxisGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.2, 0)
]);
const yAxisMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00, linewidth: 3 });
const yAxis = new THREE.Line(yAxisGeometry, yAxisMaterial);
axesGroup.add(yAxis);

// Y-axis arrow
const yArrowGeometry = new THREE.ConeGeometry(0.01, 0.03, 8);
const yArrowMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const yArrow = new THREE.Mesh(yArrowGeometry, yArrowMaterial);
yArrow.position.set(0, 0.2, 0);
axesGroup.add(yArrow);

// Z-axis (Blue)
const zAxisGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, 0.2)
]);
const zAxisMaterial = new THREE.LineBasicMaterial({ color: 0x0000ff, linewidth: 3 });
const zAxis = new THREE.Line(zAxisGeometry, zAxisMaterial);
axesGroup.add(zAxis);

// Z-axis arrow
const zArrowGeometry = new THREE.ConeGeometry(0.01, 0.03, 8);
const zArrowMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff });
const zArrow = new THREE.Mesh(zArrowGeometry, zArrowMaterial);
zArrow.position.set(0, 0, 0.2);
zArrow.rotation.x = Math.PI / 2;
axesGroup.add(zArrow);

scene.add(axesGroup);

// Load the 3D model
let modelObject = null;
const loader = new GLTFLoader();

loader.load(
    'model/logitech_mx_ink.glb',
    (gltf) => {
        modelObject = gltf.scene;
        
        // Enable shadows
        modelObject.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
        
        scene.add(modelObject);
        console.log('Model loaded successfully');
    },
    (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
    },
    (error) => {
        console.error('Error loading model:', error);
    }
);

// Quaternion controls
const quaternion = new THREE.Quaternion(0, 0, 0, 1);

const qxSlider = document.getElementById('qx');
const qySlider = document.getElementById('qy');
const qzSlider = document.getElementById('qz');
const qwSlider = document.getElementById('qw');

const qxValue = document.getElementById('qx-value');
const qyValue = document.getElementById('qy-value');
const qzValue = document.getElementById('qz-value');
const qwValue = document.getElementById('qw-value');

const magnitudeDisplay = document.getElementById('magnitude');
const resetBtn = document.getElementById('reset-btn');
const normalizeBtn = document.getElementById('normalize-btn');

// Update quaternion from sliders
function updateQuaternion() {
    quaternion.set(
        parseFloat(qxSlider.value),
        parseFloat(qySlider.value),
        parseFloat(qzSlider.value),
        parseFloat(qwSlider.value)
    );
    
    // Update display values
    qxValue.textContent = parseFloat(qxSlider.value).toFixed(2);
    qyValue.textContent = parseFloat(qySlider.value).toFixed(2);
    qzValue.textContent = parseFloat(qzSlider.value).toFixed(2);
    qwValue.textContent = parseFloat(qwSlider.value).toFixed(2);
    
    // Calculate and display magnitude
    const magnitude = Math.sqrt(
        quaternion.x * quaternion.x +
        quaternion.y * quaternion.y +
        quaternion.z * quaternion.z +
        quaternion.w * quaternion.w
    );
    magnitudeDisplay.textContent = magnitude.toFixed(4);
    
    // Apply rotation to model
    if (modelObject) {
        modelObject.quaternion.copy(quaternion);
    }
}

// Update sliders from quaternion
function updateSliders() {
    qxSlider.value = quaternion.x;
    qySlider.value = quaternion.y;
    qzSlider.value = quaternion.z;
    qwSlider.value = quaternion.w;
    updateQuaternion();
}

// Event listeners
qxSlider.addEventListener('input', updateQuaternion);
qySlider.addEventListener('input', updateQuaternion);
qzSlider.addEventListener('input', updateQuaternion);
qwSlider.addEventListener('input', updateQuaternion);

// Reset button
resetBtn.addEventListener('click', () => {
    quaternion.set(0, 0, 0, 1);
    updateSliders();
});

// Normalize button
normalizeBtn.addEventListener('click', () => {
    quaternion.normalize();
    updateSliders();
});

// Handle window resize
window.addEventListener('resize', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    controls.update();
    renderer.render(scene, camera);
}

animate();

// Initialize display
updateQuaternion();

import * as THREE from 'three';

// 1. Βασικό Setup: Σκηνή, Κάμερα, Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true }); // Το antialias κάνει τις άκρες πιο "λείες"

// Ενεργοποιούμε τις σκιές (το χρειαζόμαστε για την έκλειψη!)
renderer.shadowMap.enabled = true; 
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Πάμε την κάμερα λίγο πίσω για να βλέπουμε το κέντρο
camera.position.z = 20;

// 2. Το Animation Loop
function animate() {
    requestAnimationFrame(animate);
    
    // Εδώ θα μπαίνει η κίνηση των πλανητών αργότερα
    
    renderer.render(scene, camera);
}

// Ξεκινάμε τη λούπα
animate();
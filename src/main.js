import * as THREE from 'three';
import sun_skin from '../public/sun.jpg'
import stars2 from '../public/stars2.png';


//SCENE SETUP
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

//ENABLE THE SHADOWS
renderer.shadowMap.enabled = true; 
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//moving the camera to see the center
camera.position.z = 20;

//BACKGROUND STARS
const textureLoaderStars = new THREE.TextureLoader();
const cubeTextureLoader = new THREE.CubeTextureLoader();
scene.background = cubeTextureLoader.load([
    stars2,
    stars2,
    stars2,
    stars2,
    stars2,
    stars2
]);

//SUN CREATION
const sunGeometry = new THREE.SphereGeometry(7, 50, 50);
const textureLoaderSun = new THREE.TextureLoader();
const sunMaterial = new THREE.MeshBasicMaterial({map: textureLoaderSun.load(sun_skin)});
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);


//Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    //Planet movement
    
    renderer.render(scene, camera);
}

//Starting the loop
animate();
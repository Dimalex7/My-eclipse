import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

import sun_skin from '../public/sun.jpg';
import earth_skin from '../public/earth.jpg';
import stars2 from '../public/stars2.png';


//SCENE SETUP
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

//SCENE CONTROLLS
const orbit = new OrbitControls(camera, renderer.domElement);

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

//LIGHTNING
const pointLight = new THREE.PointLight('white', 500, 1000);
scene.add(pointLight);
pointLight.position.set(0, 0, 0);
pointLight.castShadow = true;


//EARTH CREATION
const earthOrbit = new THREE.Group(); //Orbit creation
scene.add(earthOrbit);

const earthGeometry = new THREE.SphereGeometry(3, 50, 50);
const textureLoaderEarth = new THREE.TextureLoader();
const earthMaterial = new THREE.MeshStandardMaterial({map: textureLoaderEarth.load(earth_skin)});
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
earth.position.x = 15;
earth.castShadow = true;
earth.receiveShadow = true;
earthOrbit.add(earth);


//Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    //Planet movement
    earthOrbit.rotation.y += 0.01;
    earth.rotation.y += 0.05;
    
    renderer.render(scene, camera);
}

//Starting the loop
animate();
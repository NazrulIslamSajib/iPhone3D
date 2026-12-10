import * as THREE from "three";
import GUI from "lil-gui";
import {  GLTFLoader, OrbitControls } from "three/examples/jsm/Addons.js";  

import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js"; 

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


/* loading */ 
/* loading manager */
const loaderEl = document.getElementById("loader");
const loaderText = document.getElementById("loader-text");
const loaderFill = document.getElementById("loader-fill");

const loadingManager = new THREE.LoadingManager();

loadingManager.onProgress = (url, loaded, total) => {
  const percent = Math.round((loaded / total) * 100);
  loaderText.textContent = `Loading... ${percent}%`;
  loaderFill.style.width = percent + "%";
};

loadingManager.onLoad = () => {
  loaderEl.classList.add("hidden");
};

loadingManager.onError = (url) => {
  console.error("Failed to load:", url);
  loaderText.textContent = "Error loading some files";
};

/* loading end*/ 
/**
 * Debug
 */  

const axesHelper = new THREE.AxesHelper(5); 

/*
const gui = new GUI();

const parameters = {
  dotsX: 2,
};
/*


/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();   
axesHelper.position.z=3;
///scene.add(axesHelper);

/* light */ 

const ambientLight = new THREE.AmbientLight(0xffffff, 2); 

scene.add(ambientLight);  
const directionalLight = new THREE.DirectionalLight(0xffffff,10);
scene.add(directionalLight);





const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
const loader = new GLTFLoader(loadingManager);    
loader.setDRACOLoader(dracoLoader);

let model = null; 
let screen = null;
let dots = null;
loader.load("iphone_17_pro-compressed.glb",(gltf)=>{
      

      model = gltf.scene;  
     //// console.log(model); 
      ///Object_23 Object_13

      dots=model.getObjectByName('Object_17');
      screen=model.getObjectByName('Object_4');
      console.log(screen);

      model.scale.set(8,8,8);
      scene.add(model);   
  ///   model.rotation.x=-Math.PI;

    gsap.to(dots.position, {
      x: -0.2, 
      scrollTrigger: {
        trigger: ".sound",
        start: "top top",
        end: "bottom center",
        scrub: 1,
        
      }
    }); 
     gsap.to(dots.rotation, {
      z:Math.PI,
      scrollTrigger: {
        trigger: ".sound",
        start: "top top",
        end: "bottom center",
        scrub: 1,
       
      }
    });
      gsap.to(model.rotation, {
          y:-3.1416, 
          scrollTrigger: {
            trigger: ".sound",
            start: "top top",
            end: "bottom center",
            scrub: 1,
          
          }
      });
      gsap.to(camera.position, {
          x: 1.5, 
          scrollTrigger: {
            trigger: ".sound",
            start: "top top",
            end: "bottom center",
            scrub: 1,
            
          }
      }); 

      gsap.to(screen.position,{
           x:-0.5,
           scrollTrigger: {
            trigger: ".sound",
            start: "top top",
            end: "bottom center",
            scrub: 1,
            
          }
      })

})








/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.z =5;  

camera.position.x=-.9;


scene.add(camera); 

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas, 
  alpha:true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); 
/*
const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true; 

///controls.autoRotate=true;

controls.dampingFactor = 0.05; 

*/






/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  ///controls.update(); 
  /*
   if(model){
         model.rotation.y=elapsedTime;
         
   }  
   /* 
   if(screen){
       screen.rotation.y=0;
   }
    */

  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();

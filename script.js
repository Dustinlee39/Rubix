import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.165/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.165/examples/jsm/controls/OrbitControls.js";
import { RubiksCube } from "./cube.js";

const canvas=document.getElementById("scene");

const scene=new THREE.Scene();

const camera=new THREE.PerspectiveCamera(
45,
window.innerWidth/window.innerHeight,
0.1,
100
);

camera.position.set(6,6,6);

const renderer=new THREE.WebGLRenderer({
canvas,
antialias:true
});

renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));

scene.add(new THREE.AmbientLight(0xffffff,1.8));

const light=new THREE.DirectionalLight(0xffffff,1.5);
light.position.set(10,12,8);
scene.add(light);

const controls=new OrbitControls(camera,renderer.domElement);

controls.enableDamping=true;
controls.enablePan=false;

const cube=new RubiksCube(scene);

document.getElementById("resetBtn").onclick=()=>{
cube.reset();
};

const helpPanel=document.getElementById("helpPanel");

document.getElementById("helpBtn").onclick=()=>{
helpPanel.classList.remove("hidden");
};

document.getElementById("closeHelp").onclick=()=>{
helpPanel.classList.add("hidden");
};

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;
camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth,window.innerHeight);

});

function animate(){

requestAnimationFrame(animate);

controls.update();

cube.update();

renderer.render(scene,camera);

}

animate();

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.165/build/three.module.js";

const COLORS={
white:"#ffffff",
yellow:"#ffd500",
red:"#b71234",
orange:"#ff5800",
blue:"#0046ad",
green:"#009b48",
black:"#111111"
};

const GAP=1.02;

export class RubiksCube{

constructor(scene){

this.scene=scene;

this.group=new THREE.Group();

this.scene.add(this.group);

this.cubies=[];

this.isTurning=false;

this.buildCube();

}

buildCube(){

const geometry=new THREE.BoxGeometry(0.98,0.98,0.98);

for(let x=-1;x<=1;x++){
for(let y=-1;y<=1;y++){
for(let z=-1;z<=1;z++){

const materials=[

new THREE.MeshStandardMaterial({
color:x===1?COLORS.red:COLORS.black
}),

new THREE.MeshStandardMaterial({
color:x===-1?COLORS.orange:COLORS.black
}),

new THREE.MeshStandardMaterial({
color:y===1?COLORS.white:COLORS.black
}),

new THREE.MeshStandardMaterial({
color:y===-1?COLORS.yellow:COLORS.black
}),

new THREE.MeshStandardMaterial({
color:z===1?COLORS.green:COLORS.black
}),

new THREE.MeshStandardMaterial({
color:z===-1?COLORS.blue:COLORS.black
})
];

const cubie=new THREE.Mesh(geometry,materials);

cubie.position.set(
x*GAP,
y*GAP,
z*GAP
);

this.group.add(cubie);

this.cubies.push(cubie);

}
}
}

}

reset(){

this.scene.remove(this.group);

this.group=new THREE.Group();

this.scene.add(this.group);

this.cubies=[];

this.buildCube();

}

update(){}

}

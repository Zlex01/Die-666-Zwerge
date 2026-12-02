
import * as THREE from 'three';
import { ARButton } from 'three/addons/webxr/ARButton.js';
import './style.css';

// SPIELEINSTELLUNGEN
const TOTAL_GNOMES = 666;
const MAX_ACTIVE = 5;
const SPAWN_INTERVAL = 3;
const ATTACK_SPEED = 0.4;

const MIN_SPAWN_INTERVAL = 1.5;
const MAX_ATTACK_SPEED_BONUS = 0.6;
const ATTACK_DISTANCE = 0.55;


let lives = 3;
let defeated = 0;
let spawned = 0;
let gameRunning = false;
let spawnTimer = 0;

let phaseTimer = 0;
let isWaveActive = false;

const NORMAL_DURATION = 20;
const WAVE_DURATION = 10;



function getDifficulty() {
  // Schwierigkeit steigt alle 25 besiegten Gnome
  const level = Math.floor(defeated / 10);

  return {
    level: level + 1,

    spawnInterval: Math.max(
      MIN_SPAWN_INTERVAL,
      SPAWN_INTERVAL - level * 0.25
    ),

    speedBonus: Math.min(
      MAX_ATTACK_SPEED_BONUS,
      level * 0.01
    )
  };
}

const enemies = [];
const explosions = [];

const heartsEl = document.getElementById('hearts');
const scoreEl = document.getElementById('score');
const difficultyEl = document.getElementById('difficulty');
const messageEl = document.getElementById('game-message');
const shootButton = document.getElementById('shoot');
const crosshair = document.getElementById('crosshair');
const damageFlash = document.getElementById('damage-flash');


function showDamageEffect() {
  damageFlash.classList.add('active');

  setTimeout(() => {
    if (gameRunning && lives > 0) {
      damageFlash.classList.remove('active');
    }
  }, 250);
}


// THREE.JS
const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 1.6, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, 2));

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(2, 5, 3);
scene.add(light);

// MATERIALIEN
const HAT_COLORS = [
  0x990000,
  0x2f80ed,
  0x27ae60,
  0xf2c94c,
  0x9b51e0,
  0xf2994a
];

const black = new THREE.MeshStandardMaterial({ color: 0x171717 });
const skin = new THREE.MeshStandardMaterial({ color: 0x9b6660 });
const beard = new THREE.MeshStandardMaterial({ color: 0x555555 });
const metal = new THREE.MeshStandardMaterial({ color: 0x666666 });
const flame = new THREE.MeshBasicMaterial({ color: 0xff4400 });
const eyes = new THREE.MeshBasicMaterial({
  color: 0xff2222,
  toneMapped: false
});

function part(group, geometry, material, x, y, z) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

// DÄMONISCHEN ZWERG ERSTELLEN
function createGnome() {
  const group = new THREE.Group();
  group.scale.setScalar(0.75);

  const hatColor = HAT_COLORS[
    Math.floor(Math.random() * HAT_COLORS.length)
  ];
  const hatMaterial = new THREE.MeshStandardMaterial({
    color: hatColor
  });
  group.userData.hatColor = hatColor;
  group.userData.hatMaterial = hatMaterial;

  part(group, new THREE.CylinderGeometry(.18, .23, .45, 10),
    black, 0, 0, 0);

  part(group, new THREE.SphereGeometry(.17, 12, 12),
    skin, 0, .34, 0);

  part(group, new THREE.ConeGeometry(.23, .5, 12),
    hatMaterial, 0, .73, 0);

  // Bart: Spitze zeigt nach unten

  // Großer Bart, der das untere Gesicht bedeckt
  const gnomeBeard = part(
  group,
  new THREE.ConeGeometry(0.12, 0.28, 12),
  beard,
  0, 0.2, 0.15
);


  // Leuchtende Augen
  part(group, new THREE.SphereGeometry(.035, 8, 8),
    eyes, -.07, .38, .15);

  part(group, new THREE.SphereGeometry(.035, 8, 8),
    eyes, .07, .38, .15);

  // Linker Arm
  const leftArm = part(
    group,
    new THREE.CylinderGeometry(0.055, 0.065, 0.32, 8),
    black,
    -0.25, 0.02, 0
  );

  leftArm.rotation.z = -0.5;

  // Rechter Arm
  const rightArm = part(
    group,
    new THREE.CylinderGeometry(0.055, 0.065, 0.32, 8),
    black,
    0.25, 0.02, 0
  );

  rightArm.rotation.z = 0.5;

  // Arme für spätere Animation speichern
  group.userData.leftArm = leftArm;
  group.userData.rightArm = rightArm;

  // Linkes Bein
  part(
    group,
    new THREE.CylinderGeometry(0.075, 0.09, 0.25, 8),
    black,
    -0.11, -0.32, 0
  );

  // Rechtes Bein
  part(
    group,
    new THREE.CylinderGeometry(0.075, 0.09, 0.25, 8),
    black,
    0.11, -0.32, 0
  );

  // Linker Schuh
  part(
    group,
    new THREE.BoxGeometry(0.16, 0.1, 0.25),
    black,
    -0.11, -0.48, 0.07
  );

  // Rechter Schuh
  part(
    group,
    new THREE.BoxGeometry(0.16, 0.1, 0.25),
    black,
    0.11, -0.48, 0.07
  );

  // Jetpack
  part(group, new THREE.BoxGeometry(.3, .35, .2),
    metal, 0, 0, -.24);


  // Jetpack-Flamme: orange außen
  const fire = part(
    group,
    new THREE.ConeGeometry(0.12, 0.45, 12),
    flame,
    0, -0.35, -0.24
  );

  fire.rotation.z = Math.PI;

  // Gelber Flammenkern
  const yellowFlame = new THREE.MeshBasicMaterial({
    color: 0xffdd00
  });

  const innerFire = part(
    group,
    new THREE.ConeGeometry(0.065, 0.3, 12),
    yellowFlame,
    0, -0.37, -0.24
  );

  innerFire.rotation.z = Math.PI;


  group.userData.fire = fire;
  group.userData.innerFire = innerFire;
  group.userData.speed =
    ATTACK_SPEED + Math.random() * .35;
  group.userData.phase = Math.random() * Math.PI * 2;

  return group;
}

// POSITION DES SPIELERS
const playerPosition = new THREE.Vector3();
const attackTarget = new THREE.Vector3();

function getPlayerPosition() {
  if (renderer.xr.isPresenting) {
    renderer.xr.getCamera().getWorldPosition(playerPosition);
  } else {
    camera.getWorldPosition(playerPosition);
  }
  return playerPosition;
}

// ANGRIFFSPUNKT: BEINHÖHE
function getAttackTarget() {
  getPlayerPosition();
  attackTarget.copy(playerPosition);
  attackTarget.y -= 1.1;
  return attackTarget;
}

// ZWERG SPAWNEN

function spawnGnome() {
  if (!gameRunning || spawned >= TOTAL_GNOMES) return;
  if (enemies.length >= MAX_ACTIVE) return;

  const gnome = createGnome();
  gnome.userData.spawnDelay = 1;

  // Position und Blickrichtung des Spielers
  const xrCamera = renderer.xr.isPresenting
    ? renderer.xr.getCamera()
    : camera;

  const playerPos = new THREE.Vector3();
  const forward = new THREE.Vector3();

  xrCamera.getWorldPosition(playerPos);
  xrCamera.getWorldDirection(forward);

  // Nur die horizontale Blickrichtung verwenden
  forward.y = 0;

  if (forward.lengthSq() < 0.001) {
    forward.set(0, 0, -1);
  }

  forward.normalize();

  // Zufällige Entfernung: 8 bis 11 Meter
  const distance = 8 + Math.random() * 3;

  // Zunächst nur vor dem Spieler:
  // maximal 45 Grad nach links oder rechts
  const angle = (Math.random() - 0.5) * Math.PI / 2;

  forward.applyAxisAngle(
    new THREE.Vector3(0, 1, 0),
    angle
  );

  // Position des Zwergs berechnen
  gnome.position.copy(playerPos);
  gnome.position.addScaledVector(forward, distance);

  // Etwa auf Kniehöhe erscheinen
  gnome.position.y = playerPos.y - 1.0;

  scene.add(gnome);
  enemies.push(gnome);

  spawned++;
}


// EXPLOSION

function explode(position) {
  const particleCount = 18;

  for (let i = 0; i < particleCount; i++) {

    // Zufällige Farbe: Rot, Orange oder Gelb
    const colors = [0xff2200, 0xff6600, 0xffcc00];

    const material = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      transparent: true,
      opacity: 1,
      depthWrite: false
    });

    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 6, 6),
      material
    );

    particle.position.copy(position);

    // Zufällige Flugrichtung
    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 3,
      (Math.random() - 0.5) * 3,
      (Math.random() - 0.5) * 3
    );

    scene.add(particle);

    explosions.push({
      mesh: particle,
      velocity: velocity,
      age: 0
    });
  }
}


function hitGnome(gnome) {
  if (gnome.userData.isHit) return;

  gnome.userData.isHit = true;

  // Ursprüngliche Materialien speichern
  const originalMaterials = [];

  gnome.traverse((object) => {
    if (object.isMesh) {
      originalMaterials.push({
        mesh: object,
        material: object.material
      });

      // Gnom leuchtet beim Treffer weiß
      object.material = new THREE.MeshBasicMaterial({
        color: 0xffffff
      });
    }
  });

  // Nach 100 Millisekunden explodieren
  setTimeout(() => {
    for (const item of originalMaterials) {
      item.mesh.material.dispose();
      item.mesh.material = item.material;
    }

    if (!enemies.includes(gnome)) return;

    removeGnome(gnome);

    defeated++;
    updateHUD();

    if (defeated >= TOTAL_GNOMES) {
      endGame(true);
    }
  }, 100);
}


function removeGnome(gnome) {
  const index = enemies.indexOf(gnome);
  if (index === -1) return;

  explode(gnome.position);
  scene.remove(gnome);
  enemies.splice(index, 1);
}

// HERZEN ANZEIGEN
function updateHUD() {
  heartsEl.textContent =
    '❤️ '.repeat(lives) + '🖤 '.repeat(3 - lives);

  scoreEl.textContent = defeated;
  difficultyEl.textContent = getDifficulty().level;
}

// SPIELENDE


function endGame(won) {
  gameRunning = false;
  shootButton.style.display = 'none';

  if (!won) {
    // Bildschirm dauerhaft rot halten
    damageFlash.classList.add('active');
    damageFlash.style.opacity = '1';
    damageFlash.style.background = 'rgba(255, 0, 0, 0.65)';
  }

  messageEl.textContent = won
    ? 'SIEG! ALLE 666 ZWERGE BESIEGT!'
    : 'GAME OVER! DIE ZWERGE HABEN GEWONNEN!';
}



// SPIEL STARTEN
function startGame() {
  damageFlash.classList.remove('active');
  damageFlash.style.opacity = '';
  damageFlash.style.background = '';
  for (const enemy of enemies) scene.remove(enemy);
  enemies.length = 0;

  for (const explosion of explosions) {
    scene.remove(explosion.mesh);
    explosion.mesh.material.dispose();
  }
  explosions.length = 0;

  lives = 3;
  defeated = 0;
  spawned = 0;
  spawnTimer = 0;
  phaseTimer = 0;
  isWaveActive = false;
  gameRunning = true;

  messageEl.textContent = '';
  updateHUD();

  shootButton.style.display = 'block';
  spawnGnome();
}

// SCHIESSEN

let audioContext;

function playShootSound() {
  if (!audioContext) {
    audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = 'sawtooth';

  // Frequenz fällt schnell ab: Laserschuss
  oscillator.frequency.setValueAtTime(
    700, audioContext.currentTime
  );

  oscillator.frequency.exponentialRampToValueAtTime(
    100, audioContext.currentTime + 0.15
  );

  gain.gain.setValueAtTime(
    0.12, audioContext.currentTime
  );

  gain.gain.exponentialRampToValueAtTime(
    0.001, audioContext.currentTime + 0.15
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.15);
}

function showShootEffect() {
  crosshair.classList.remove('shooting');

  // Animation bei jedem Schuss neu starten
  void crosshair.offsetWidth;

  crosshair.classList.add('shooting');

  setTimeout(() => {
    crosshair.classList.remove('shooting');
  }, 120);
}

const raycaster = new THREE.Raycaster();
const direction = new THREE.Vector3();
const origin = new THREE.Vector3();

function shoot() {
  if (!gameRunning) return;

    playShootSound();
    showShootEffect();

  if (renderer.xr.isPresenting) {
    const xrCamera = renderer.xr.getCamera();
    xrCamera.getWorldPosition(origin);
    xrCamera.getWorldDirection(direction);
    raycaster.set(origin, direction);
  } else {
    raycaster.setFromCamera(
      new THREE.Vector2(0, 0),
      camera
    );
  }

  for (const gnome of [...enemies]) {
    const hits = raycaster.intersectObjects(
      gnome.children, true
    );

    
if (hits.length > 0 && !gnome.userData.isHit) {
  hitGnome(gnome);
  break;
    }

  }
}

shootButton.addEventListener('click', shoot);

// WEBXR
document.body.appendChild(
  ARButton.createButton(renderer, {
    optionalFeatures: ['dom-overlay'],
    domOverlay: { root: document.body }
  })
);

renderer.xr.addEventListener('sessionstart', () => {
  scene.background = null;
  crosshair.style.display = 'block';
  startGame();
});


renderer.xr.addEventListener('sessionend', () => {
  gameRunning = false;
  shootButton.style.display = 'none';

  // Webseite nach dem Beenden von AR neu laden
  window.location.reload();
});

// ANIMATION
const clock = new THREE.Clock();


renderer.setAnimationLoop(() => {
  const delta = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;


  if (gameRunning) {
 
    spawnTimer += delta;
    phaseTimer += delta;

    // Wechsel zwischen normaler Phase und Angriffswelle
    if (!isWaveActive && phaseTimer >= NORMAL_DURATION) {
      isWaveActive = true;
      phaseTimer = 0;
      spawnTimer = 0;
      messageEl.textContent = '⚠️ ANGRIFFSWELLE!';
    }

    if (isWaveActive && phaseTimer >= WAVE_DURATION) {
      isWaveActive = false;
      phaseTimer = 0;
      spawnTimer = 0;
      messageEl.textContent = '';
    }

    const difficulty = getDifficulty();

    // In der Welle schneller spawnen
    const currentSpawnInterval = isWaveActive
      ? 0.8
      : Math.max(3, difficulty.spawnInterval);

    if (spawnTimer >= currentSpawnInterval) {
      spawnTimer = 0;
      spawnGnome();
    }


const target = getAttackTarget();
   
for (const gnome of [...enemies]) {
  if (gnome.userData.isHit) {
  continue;
  }
  // Zwerg wartet 2 Sekunden nach dem Spawnen
  if (gnome.userData.spawnDelay > 0) {
    gnome.userData.spawnDelay -= delta;
    continue;
  }

  // Danach fliegt er auf den Spieler zu
  const moveDirection = new THREE.Vector3()
    .subVectors(target, gnome.position);

  const distance = moveDirection.length();

  
if (distance < ATTACK_DISTANCE) {
  removeGnome(gnome);

  lives--;
  updateHUD();
  showDamageEffect();

  if (lives <= 0) {
    endGame(false);
  }

  continue;
}


      moveDirection.normalize();

      
      gnome.position.addScaledVector(
      moveDirection,
      (gnome.userData.speed + Math.min(0.25, difficulty.speedBonus)
  + (isWaveActive ? 0.5 : 0)) * delta
      );


      // Jetpack-Flugbewegung
      gnome.position.y +=
        Math.sin(time * 8 + gnome.userData.phase)
        * .003;

      // Zwerg schaut zum Spieler
      gnome.lookAt(
        target.x,
        gnome.position.y,
        target.z
      );

      
      // Orange Flamme flackert
      gnome.userData.fire.scale.y =
        1 + Math.sin(time * 20) * 0.3;

      // Gelber Flammenkern flackert versetzt
      gnome.userData.innerFire.scale.y =
        1 + Math.sin(time * 27 + 1) * 0.4;
        
      // Arme bewegen sich beim Fliegen
      gnome.userData.leftArm.rotation.z =
        -0.5 + Math.sin(time * 7 + gnome.userData.phase) * 0.2;

      gnome.userData.rightArm.rotation.z =
        0.5 - Math.sin(time * 7 + gnome.userData.phase) * 0.2;


    }

    // Sieg, wenn alle Gegner erledigt sind
    if (
      spawned === TOTAL_GNOMES &&
      enemies.length === 0 &&
      lives > 0
    ) {
      endGame(true);
    }
  }

  // Explosionen animieren
  
// Explosionen animieren
for (let i = explosions.length - 1; i >= 0; i--) {
  const effect = explosions[i];

  effect.age += delta;

  // Partikel bewegen
  effect.mesh.position.addScaledVector(
    effect.velocity,
    delta
  );

  // Schwerkraft
  effect.velocity.y -= 3 * delta;

  // Partikel verblassen
  effect.mesh.material.opacity =
    Math.max(0, 1 - effect.age * 2);

  // Nach 0,5 Sekunden entfernen
  if (effect.age >= 0.5) {
    scene.remove(effect.mesh);

    effect.mesh.geometry.dispose();
    effect.mesh.material.dispose();

    explosions.splice(i, 1);
  }
}


  renderer.render(scene, camera);
});

// Desktop-Test: Runde direkt starten
// Auf dem Smartphone beginnt sie erst mit START AR.
if (!navigator.xr) {
  startGame();
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});

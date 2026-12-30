import * as THREE from 'three';
import { GameTextures } from './textures';
import { AnimalKind, BirdSpecies, CaveBeastKind, CropStage, CropType, Faction, FISH_DEFS, GauntletsId, HouseFurnitureType, LivestockSpecies, NpcDef, PondFishSave, WeaponId } from './types';

export interface StickmanRig {
  group: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  armR: THREE.Group;
  armL: THREE.Group;
  legR: THREE.Group;
  legL: THREE.Group;
  shinR: THREE.Group;
  shinL: THREE.Group;
  cape: THREE.Mesh;
  shieldMesh: THREE.Mesh;
  weaponMeshes: Partial<Record<WeaponId, THREE.Group>>;
  helmetHorns?: THREE.Group;
  crown?: THREE.Group;
  shadow: THREE.Mesh;
  setWeapon: (w: WeaponId | 'none') => void;
  setShieldVisible: (v: boolean) => void;
  setGauntlets: (id: GauntletsId) => void;
  setHitFlash: (active: boolean) => void;
  setMountedPose: (mounted: boolean, anchorOffset?: boolean) => void;
}

export interface HorseRig {
  group: THREE.Group;
  body: THREE.Group;
  neck: THREE.Group;
  head?: THREE.Group;
  legFL: THREE.Group;
  legFR: THREE.Group;
  legBL: THREE.Group;
  legBR: THREE.Group;
  lowerFL?: THREE.Group;
  lowerFR?: THREE.Group;
  lowerBL?: THREE.Group;
  lowerBR?: THREE.Group;
  tail: THREE.Mesh;
  riderAnchor: THREE.Object3D;
  staticReins?: THREE.Mesh[];
  saddleFpvHidden?: THREE.Object3D[];
  pommel?: THREE.Object3D;
  pommelAnchor?: THREE.Object3D;
}

export function animateHorseGait(
  rig: HorseRig,
  phase: number,
  mode: 'idle' | 'walk' | 'trot' | 'gallop',
  elapsed: number,
  seed = 0,
): void {
  const baseBodyY = typeof rig.body.userData.baseBodyY === 'number' ? rig.body.userData.baseBodyY : 1.24;
  const baseHeadRotX = typeof rig.head?.userData.baseHeadRotX === 'number' ? rig.head.userData.baseHeadRotX : 0.66;
  const isOx = Boolean(rig.body.userData.isOx);

  if (mode === 'idle') {
    const breath = Math.sin(elapsed * (isOx ? 1.5 : 1.9) + seed);
    rig.body.position.y = baseBodyY + breath * 0.014;
    rig.body.rotation.x = 0;
    rig.body.rotation.z = 0;
    rig.neck.rotation.x = Math.sin(elapsed * (isOx ? 1.0 : 1.35) + seed) * (isOx ? 0.018 : 0.025);
    if (rig.head) rig.head.rotation.x = baseHeadRotX + Math.sin(elapsed * 1.1 + seed) * 0.02;
    rig.legFL.rotation.x = 0;
    rig.legFR.rotation.x = 0;
    rig.legBL.rotation.x = 0;
    rig.legBR.rotation.x = 0;
    if (rig.lowerFL) rig.lowerFL.rotation.x = 0;
    if (rig.lowerFR) rig.lowerFR.rotation.x = 0;
    if (rig.lowerBL) rig.lowerBL.rotation.x = 0;
    if (rig.lowerBR) rig.lowerBR.rotation.x = 0;
    rig.tail.rotation.x = 0.06;
    rig.tail.rotation.y = Math.sin(elapsed * 2.1 + seed) * 0.16;
    rig.tail.rotation.z = Math.sin(elapsed * 1.5 + seed) * 0.08;
    return;
  }

  if (mode === 'gallop') {
    // Authentic asymmetric 4-beat gallop (BL -> BR -> FL -> FR)
    // Remember horse faces +Z: negative leg rot.x = swing FORWARD, positive = push BACK.
    // Front knee (carpus) bends BACKWARD (+rot.x); hind hock (tarsus) bends FORWARD (-rot.x).
    const pBL = phase;
    const pBR = phase + 0.58;
    const pFL = phase + 2.55;
    const pFR = phase + 3.15;

    const swingAmpBack = 0.58;
    const swingAmpFront = 0.64;

    const flSwing = -Math.sin(pFL) * swingAmpFront;
    const frSwing = -Math.sin(pFR) * swingAmpFront;
    const blSwing = -Math.sin(pBL) * swingAmpBack;
    const brSwing = -Math.sin(pBR) * swingAmpBack;

    rig.legFL.rotation.x = flSwing - 0.08;
    rig.legFR.rotation.x = frSwing - 0.08;
    rig.legBL.rotation.x = blSwing + 0.1;
    rig.legBR.rotation.x = brSwing + 0.1;

    // Tuck lower legs naturally during airborne forward recovery phase
    if (rig.lowerFL) rig.lowerFL.rotation.x = Math.max(0, Math.cos(pFL)) * 0.88;
    if (rig.lowerFR) rig.lowerFR.rotation.x = Math.max(0, Math.cos(pFR)) * 0.88;
    if (rig.lowerBL) rig.lowerBL.rotation.x = -Math.max(0, Math.cos(pBL)) * 0.72;
    if (rig.lowerBR) rig.lowerBR.rotation.x = -Math.max(0, Math.cos(pBR)) * 0.72;

    // Smooth rocking-horse pitch + flowing suspension arc (no harsh abs(sin) bounce)
    rig.body.position.y = baseBodyY + 0.03 + Math.sin(phase + 0.45) * (isOx ? 0.045 : 0.095);
    rig.body.rotation.x = Math.cos(phase + 0.25) * (isOx ? 0.03 : 0.075);
    rig.body.rotation.z = Math.sin(phase * 0.5) * (isOx ? 0.026 : 0.014);

    // Neck stretches forward & counterbalances torso pitch rhythmically
    rig.neck.rotation.x = (isOx ? 0.06 : 0.16) + Math.cos(phase - 0.25) * (isOx ? 0.05 : 0.14);
    if (rig.head) rig.head.rotation.x = baseHeadRotX - 0.04 - Math.cos(phase - 0.25) * (isOx ? 0.03 : 0.07);

    // Tail streams back dynamically with the gallop speed
    rig.tail.rotation.x = (isOx ? 0.24 : 0.62) + Math.sin(phase * 2) * 0.07;
    rig.tail.rotation.y = Math.sin(elapsed * 5.2 + seed) * 0.12;
    rig.tail.rotation.z = Math.cos(elapsed * 4.4 + seed) * 0.06;
    return;
  }

  // Smooth diagonal 2-beat trot / 4-beat walk with articulated knee & hock flexion
  const isWalk = mode === 'walk';
  const amp = isOx ? (isWalk ? 0.22 : 0.28) : isWalk ? 0.30 : 0.44;
  const kneeAmp = isOx ? (isWalk ? 0.24 : 0.34) : isWalk ? 0.40 : 0.62;
  const hockAmp = isOx ? (isWalk ? 0.18 : 0.26) : isWalk ? 0.28 : 0.46;

  const pFL = phase;
  const pBR = phase + (isWalk ? 1.55 : 0.12);
  const pFR = phase + Math.PI;
  const pBL = phase + Math.PI + (isWalk ? 1.55 : 0.12);

  rig.legFL.rotation.x = -Math.sin(pFL) * amp;
  rig.legBR.rotation.x = -Math.sin(pBR) * amp;
  rig.legFR.rotation.x = -Math.sin(pFR) * amp;
  rig.legBL.rotation.x = -Math.sin(pBL) * amp;

  if (rig.lowerFL) rig.lowerFL.rotation.x = Math.max(0, Math.cos(pFL)) * kneeAmp;
  if (rig.lowerFR) rig.lowerFR.rotation.x = Math.max(0, Math.cos(pFR)) * kneeAmp;
  if (rig.lowerBL) rig.lowerBL.rotation.x = -Math.max(0, Math.cos(pBL)) * hockAmp;
  if (rig.lowerBR) rig.lowerBR.rotation.x = -Math.max(0, Math.cos(pBR)) * hockAmp;

  rig.body.position.y = baseBodyY + (isWalk ? Math.sin(phase * 2) * (isOx ? 0.014 : 0.018) : Math.sin(phase * 2) * (isOx ? 0.025 : 0.045) + (isOx ? 0.01 : 0.02));
  rig.body.rotation.x = Math.cos(phase * 2) * (isWalk ? 0.01 : 0.018);
  rig.body.rotation.z = Math.sin(phase) * (isOx ? 0.026 : isWalk ? 0.008 : 0.012);

  rig.neck.rotation.x = (isOx ? 0.02 : isWalk ? 0.04 : 0.08) + Math.sin(phase * 2 + 0.4) * (isOx ? 0.025 : isWalk ? 0.032 : 0.055);
  if (rig.head) rig.head.rotation.x = baseHeadRotX - Math.sin(phase * 2 + 0.4) * 0.02;

  rig.tail.rotation.x = isWalk ? 0.14 : isOx ? 0.2 : 0.34;
  rig.tail.rotation.y = Math.sin(elapsed * (isWalk ? 3.2 : 4.6) + seed) * 0.16;
  rig.tail.rotation.z = Math.sin(elapsed * 2.4 + seed) * 0.06;
}

export interface LongshipRig {
  group: THREE.Group;
  hullGroup: THREE.Group;
  sailMesh: THREE.Mesh;
  yardMesh: THREE.Mesh;
  oarsL: THREE.Group[];
  oarsR: THREE.Group[];
  shieldRack: THREE.Group;
  bannerFlag: THREE.Mesh;
  crewFigs: THREE.Group[];
  gangplank?: THREE.Group;
  setGangplankOpen?: (open: boolean) => void;
  updateShieldCount: (count: number) => void;
  updateCrewCount: (count: number) => void;
  updateShipUpgrades: (shipLevel: number, hullLv: number, cargoLv: number, sailLv: number, crewLv: number) => void;
}

export interface BannerRig {
  group: THREE.Group;
  flag: THREE.Mesh;
  setOwner: (owner: Faction) => void;
}

export interface FarmPlotRig {
  group: THREE.Group;
  soilMat: THREE.MeshStandardMaterial;
  sproutGroup: THREE.Group;
  readyGroups: Record<CropType, THREE.Group>;
  ring: THREE.Mesh;
  setStage: (stage: CropStage, progress: number, cropType?: CropType) => void;
}

export interface AnimalRig {
  group: THREE.Group;
  body: THREE.Group;
  legs: THREE.Group[];
  hpBar: THREE.Mesh;
  hpBarFill: THREE.Mesh;
  setHitFlash: (active: boolean) => void;
}

export const FACTION_COLORS: Record<Faction, { tunic: number; cape: number; flag: number }> = {
  player: { tunic: 0xb83227, cape: 0x8f2219, flag: 0xc2362a },
  raider: { tunic: 0x3b4147, cape: 0x262b30, flag: 0x2d3238 },
  kingdom: { tunic: 0x235278, cape: 0x193c58, flag: 0x21547c },
};

function makeMat(
  color: number,
  roughness: number,
  metalness = 0,
  extra?: Partial<THREE.MeshStandardMaterialParameters>,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    ...extra,
  });
}

const sharedMatCache = new Map<string, THREE.MeshStandardMaterial>();
function makeSharedMat(
  color: number,
  roughness: number,
  metalness = 0,
  flatShading = false,
  side: THREE.Side = THREE.FrontSide,
): THREE.MeshStandardMaterial {
  const key = `${color}_${roughness}_${metalness}_${flatShading ? 1 : 0}_${side}`;
  let mat = sharedMatCache.get(key);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading, side });
    mat.userData.shared = true;
    sharedMatCache.set(key, mat);
  }
  return mat;
}

const sharedBasicMatCache = new Map<string, THREE.MeshBasicMaterial>();
function makeSharedBasicMat(
  color: number,
  opacity = 1,
  side: THREE.Side = THREE.FrontSide,
): THREE.MeshBasicMaterial {
  const key = `${color}_${opacity}_${side}`;
  let mat = sharedBasicMatCache.get(key);
  if (!mat) {
    mat = new THREE.MeshBasicMaterial({
      color,
      side,
      transparent: opacity < 1,
      opacity,
    });
    mat.userData.shared = true;
    sharedBasicMatCache.set(key, mat);
  }
  return mat;
}

const sharedGeoCache = new Map<string, THREE.BufferGeometry>();
function sharedGeo<T extends THREE.BufferGeometry>(key: string, factory: () => T): T {
  let g = sharedGeoCache.get(key);
  if (!g) {
    g = factory();
    g.userData.shared = true;
    sharedGeoCache.set(key, g);
  }
  return g as T;
}

function buildWeaponMeshes(): Partial<Record<WeaponId, THREE.Group>> {
  const iron = makeMat(0xb8c2ca, 0.28, 0.88);
  const darkSteel = makeMat(0x6d7780, 0.34, 0.82);
  const wood = makeMat(0x7c4f2b, 0.82, 0.04);
  const gold = makeMat(0xdca83b, 0.25, 0.9);
  const stringMat = makeMat(0xe7dfc9, 0.9, 0);

  // Sword
  const sword = new THREE.Group();
  const sHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.24, 6), wood);
  sHilt.position.y = 0.08;
  const sGuard = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.08), gold);
  sGuard.position.y = 0.22;
  const sPommel = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), gold);
  sPommel.position.y = -0.05;
  const sBlade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.06, 0.03), iron);
  sBlade.position.y = 0.76;
  sBlade.castShadow = true;
  const sTip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 4), iron);
  sTip.rotation.y = Math.PI * 0.25;
  sTip.scale.set(1, 1, 0.45);
  sTip.position.y = 1.38;
  sword.add(sHilt, sGuard, sPommel, sBlade, sTip);
  sword.rotation.x = Math.PI * 0.44;
  sword.position.set(0, -0.48, 0.06);

  // Spear
  const spear = new THREE.Group();
  const spShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 2.5, 6), wood);
  spShaft.position.y = 0.55;
  spShaft.castShadow = true;
  const spRing = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.12, 6), gold);
  spRing.position.y = 1.72;
  const spHead = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.48, 4), iron);
  spHead.scale.set(1, 1, 0.42);
  spHead.position.y = 2.02;
  spear.add(spShaft, spRing, spHead);
  spear.rotation.x = Math.PI * 0.48;
  spear.position.set(0, -0.45, 0.08);

  // Dane Axe
  const axe = new THREE.Group();
  const aShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.054, 1.95, 6), wood);
  aShaft.position.y = 0.55;
  aShaft.castShadow = true;
  const aSocket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.11), darkSteel);
  aSocket.position.y = 1.35;
  const aBladeShape = new THREE.Shape();
  aBladeShape.moveTo(0, -0.1);
  aBladeShape.quadraticCurveTo(0.32, -0.16, 0.44, -0.34);
  aBladeShape.quadraticCurveTo(0.56, 0.04, 0.42, 0.34);
  aBladeShape.quadraticCurveTo(0.24, 0.16, 0, 0.12);
  aBladeShape.closePath();
  const aBladeGeo = new THREE.ExtrudeGeometry(aBladeShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 1,
  });
  const aBlade = new THREE.Mesh(aBladeGeo, iron);
  aBlade.position.set(0.03, 1.34, -0.022);
  aBlade.castShadow = true;
  axe.add(aShaft, aSocket, aBlade);
  axe.rotation.x = Math.PI * 0.42;
  axe.rotation.z = -0.08;
  axe.position.set(0, -0.45, 0.06);

  // Bow
  const bow = new THREE.Group();
  const bCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.68, -0.18),
    new THREE.Vector3(0, -0.32, 0.12),
    new THREE.Vector3(0, 0, 0.2),
    new THREE.Vector3(0, 0.32, 0.12),
    new THREE.Vector3(0, 0.68, -0.18),
  ]);
  const bLimb = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.042, 6, false), wood);
  const bString = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.34, 4), stringMat);
  bString.position.set(0, 0, -0.18);
  bow.add(bLimb, bString);
  bow.position.set(0, -0.32, 0.35);

  return { sword, spear, axe, bow };
}

export function buildStickmanWarrior(
  textures: GameTextures,
  options: {
    faction: Faction;
    helmet?: 'none' | 'cap' | 'steel' | 'horns' | 'crown';
    weapon?: WeaponId;
    hasShield?: boolean;
    scale?: number;
    isPlayer?: boolean;
    tunicOverride?: number;
    gauntlets?: GauntletsId;
  },
): StickmanRig {
  const {
    faction,
    helmet = 'steel',
    weapon = 'unarmed',
    hasShield = false,
    scale = 1,
    isPlayer = false,
    tunicOverride,
    gauntlets = 'none',
  } = options;
  const fCol = FACTION_COLORS[faction];

  const group = new THREE.Group();
  group.scale.setScalar(scale);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  const stickMat = makeMat(0x23262b, 0.72, 0.08);
  const headMat = makeMat(isPlayer ? 0xf2ede4 : 0xe8e0d0, 0.65, 0.02);
  const tunicMat = makeMat(tunicOverride ?? fCol.tunic, 0.82, 0.04);
  const capeMat = makeMat(fCol.cape, 0.85, 0.02, { side: THREE.DoubleSide });
  const steelMat = makeMat(0x9ca6b0, 0.3, 0.85);
  const goldMat = makeMat(0xe2b144, 0.25, 0.9);
  const leatherMat = makeMat(0x6c4829, 0.85, 0.05);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111317 });

  const body = new THREE.Group();
  body.position.y = 1.05;
  group.add(body);

  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.9, 8), stickMat);
  spine.position.y = 0.38;
  spine.castShadow = true;
  const tunic = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.31, 0.68, 8), tunicMat);
  tunic.position.y = 0.32;
  tunic.castShadow = true;
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.1, 8), leatherMat);
  belt.position.y = 0.14;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.06), goldMat);
  buckle.position.set(0, 0.14, 0.28);
  body.add(spine, tunic, belt, buckle);

  const capeGeo = new THREE.PlaneGeometry(0.56, 0.92, 1, 2);
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 0.24, -0.24);
  cape.rotation.x = 0.2;
  cape.visible = helmet !== 'none';
  cape.castShadow = true;
  body.add(cape);

  // Leather arrow quiver with fletched arrows on archers' backs
  if (weapon === 'bow') {
    const quiver = new THREE.Group();
    const qBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.56, 7), leatherMat);
    qBody.position.set(0, 0, 0);
    quiver.add(qBody);
    const fletchMat = makeMat(0xefe5cc, 0.85, 0);
    const shaftMat = makeMat(0x4b311b, 0.85, 0);
    for (const [ax, az] of [[-0.04, -0.02], [0.04, -0.02], [0, 0.04]]) {
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.34, 4), shaftMat);
      sh.position.set(ax, 0.34, az);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.1, 4), fletchMat);
      fl.position.set(ax, 0.5, az);
      quiver.add(sh, fl);
    }
    quiver.position.set(-0.14, 0.42, -0.32);
    quiver.rotation.z = -0.38;
    quiver.rotation.x = 0.14;
    body.add(quiver);
  }

  const head = new THREE.Group();
  head.position.set(0, 1.08, 0);
  body.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.29, 12, 10), headMat);
  skull.castShadow = true;
  head.add(skull);

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), eyeMat);
  eyeL.position.set(-0.095, 0.04, 0.255);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), eyeMat);
  eyeR.position.set(0.095, 0.04, 0.255);
  head.add(eyeL, eyeR);

  // Small shaggy Nordic hair/scruff for young farmer
  if (helmet === 'none') {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.305, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.5),
      makeMat(0x8a5628, 0.9, 0),
    );
    hair.position.set(0, 0.04, -0.02);
    head.add(hair);
  } else if (faction !== 'kingdom' || isPlayer) {
    const beardMat = makeMat(isPlayer ? 0x9b5a28 : 0x563922, 0.9, 0);
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.26, 6), beardMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, -0.18, 0.18);
    head.add(beard);
  }

  let helmetHorns: THREE.Group | undefined;
  let crown: THREE.Group | undefined;

  if (helmet === 'cap') {
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.31, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
      leatherMat,
    );
    cap.position.y = 0.04;
    head.add(cap);
  } else if (helmet === 'steel' || helmet === 'horns') {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.315, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.56),
      steelMat,
    );
    dome.position.y = 0.05;
    dome.castShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.035, 6, 12), isPlayer ? goldMat : steelMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04;
    const nasal = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.16, 0.06), steelMat);
    nasal.position.set(0, 0.04, 0.31);
    head.add(dome, rim, nasal);

    if (helmet === 'horns') {
      helmetHorns = new THREE.Group();
      const hornMat = makeMat(0xefe5cc, 0.55, 0.05);
      for (const side of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.34, 6), hornMat);
        horn.position.set(side * 0.33, 0.24, 0);
        horn.rotation.z = side * -0.95;
        helmetHorns.add(horn);
      }
      head.add(helmetHorns);
    }
  } else if (helmet === 'crown') {
    crown = new THREE.Group();
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.29, 0.14, 10), goldMat);
    band.position.y = 0.24;
    crown.add(band);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 4), goldMat);
      spike.position.set(Math.sin(a) * 0.26, 0.38, Math.cos(a) * 0.26);
      crown.add(spike);
    }
    head.add(crown);
  }

  const skinHandMat = makeMat(isPlayer ? 0xeedcc8 : 0xe4d5c0, 0.72, 0.0);
  const clothWrapMat = makeMat(0xdfd3b9, 0.88, 0.02);
  const hideBracerMat = makeMat(0x523119, 0.78, 0.06);
  const steelGauntMat = makeMat(0xb6c1cb, 0.28, 0.88);
  const gauntletLayers: Record<Exclude<GauntletsId, 'none'>, THREE.Group[]> = {
    cloth_wraps: [],
    hide_bracers: [],
    steel_gauntlets: [],
  };

  const attachStickmanHandGear = (arm: THREE.Group) => {
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 6), skinHandMat);
    fist.position.set(0, -0.52, 0.01);
    arm.add(fist);

    // Cloth wraps (cream linen bands on forearm & hand)
    const cg = new THREE.Group();
    const cwFore = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.072, 0.22, 8), clothWrapMat);
    cwFore.position.set(0, -0.34, 0);
    const cwTie = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.03, 8), leatherMat);
    cwTie.position.set(0, -0.43, 0);
    const cwHand = new THREE.Mesh(new THREE.SphereGeometry(0.092, 8, 6), clothWrapMat);
    cwHand.scale.set(1.04, 0.9, 1.06);
    cwHand.position.set(0, -0.52, 0.01);
    cg.add(cwFore, cwTie, cwHand);
    arm.add(cg);
    gauntletLayers.cloth_wraps.push(cg);

    // Studded hide bracers
    const hg = new THREE.Group();
    const hbFore = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.08, 0.26, 8), hideBracerMat);
    hbFore.position.set(0, -0.35, 0);
    const hbCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.096, 0.05, 8), leatherMat);
    hbCuff.position.set(0, -0.24, 0);
    const hbHand = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.145, 0.18), hideBracerMat);
    hbHand.position.set(0, -0.51, 0.015);
    const hbStud = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), goldMat);
    hbStud.position.set(0, -0.34, 0.088);
    hg.add(hbFore, hbCuff, hbHand, hbStud);
    arm.add(hg);
    gauntletLayers.hide_bracers.push(hg);

    // Steel war gauntlets
    const sg = new THREE.Group();
    const svFore = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.084, 0.27, 8), steelGauntMat);
    svFore.position.set(0, -0.35, 0);
    const svTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.102, 0.045, 8), goldMat);
    svTrim.position.set(0, -0.23, 0);
    const svWrist = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.055, 8), steelMat);
    svWrist.position.set(0, -0.46, 0);
    const svHand = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.155, 0.195), steelGauntMat);
    svHand.position.set(0, -0.52, 0.015);
    const svKnuckle = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.045, 0.07), goldMat);
    svKnuckle.position.set(0, -0.52, 0.098);
    sg.add(svFore, svTrim, svWrist, svHand, svKnuckle);
    arm.add(sg);
    gauntletLayers.steel_gauntlets.push(sg);
  };

  const applyStickmanGauntlets = (id: GauntletsId) => {
    for (const key of ['cloth_wraps', 'hide_bracers', 'steel_gauntlets'] as const) {
      const show = key === id;
      for (const g of gauntletLayers[key]) g.visible = show;
    }
  };

  const armR = new THREE.Group();
  armR.position.set(0.3, 0.64, 0);
  const armRMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.58, 6), stickMat);
  armRMesh.position.y = -0.25;
  armRMesh.castShadow = true;
  armR.add(armRMesh);
  attachStickmanHandGear(armR);
  body.add(armR);

  const armL = new THREE.Group();
  armL.position.set(-0.3, 0.64, 0);
  const armLMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.58, 6), stickMat);
  armLMesh.position.y = -0.25;
  armLMesh.castShadow = true;
  armL.add(armLMesh);
  attachStickmanHandGear(armL);
  body.add(armL);

  applyStickmanGauntlets(gauntlets);

  const shieldTex =
    faction === 'player'
      ? textures.shieldPlayer
      : faction === 'kingdom'
        ? textures.shieldKingdom
        : textures.shieldRaider;
  const shieldMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.06, 12),
    makeMat(0xffffff, 0.62, 0.15, { map: shieldTex }),
  );
  shieldMesh.rotation.x = Math.PI / 2;
  shieldMesh.position.set(-0.08, -0.34, 0.2);
  shieldMesh.castShadow = true;
  shieldMesh.visible = hasShield;
  armL.add(shieldMesh);

  const weaponMeshes = buildWeaponMeshes();
  (Object.keys(weaponMeshes) as WeaponId[]).forEach((k) => {
    const m = weaponMeshes[k];
    if (m) {
      m.visible = k === weapon;
      armR.add(m);
    }
  });

  const legR = new THREE.Group();
  legR.position.set(0.14, 0.02, 0);
  const thighRMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.062, 0.48, 7), stickMat);
  thighRMesh.position.y = -0.24;
  thighRMesh.castShadow = true;
  const kneeR = new THREE.Mesh(new THREE.SphereGeometry(0.062, 6, 6), stickMat);
  kneeR.position.y = -0.48;
  const shinR = new THREE.Group();
  shinR.position.set(0, -0.48, 0);
  const shinRMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.44, 7), stickMat);
  shinRMesh.position.y = -0.22;
  shinRMesh.castShadow = true;
  const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), leatherMat);
  bootR.position.set(0, -0.44, 0.05);
  shinR.add(shinRMesh, bootR);
  legR.add(thighRMesh, kneeR, shinR);
  body.add(legR);

  const legL = new THREE.Group();
  legL.position.set(-0.14, 0.02, 0);
  const thighLMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.062, 0.48, 7), stickMat);
  thighLMesh.position.y = -0.24;
  thighLMesh.castShadow = true;
  const kneeL = new THREE.Mesh(new THREE.SphereGeometry(0.062, 6, 6), stickMat);
  kneeL.position.y = -0.48;
  const shinL = new THREE.Group();
  shinL.position.set(0, -0.48, 0);
  const shinLMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.44, 7), stickMat);
  shinLMesh.position.y = -0.22;
  shinLMesh.castShadow = true;
  const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), leatherMat);
  bootL.position.set(0, -0.44, 0.05);
  shinL.add(shinLMesh, bootL);
  legL.add(thighLMesh, kneeL, shinL);
  body.add(legL);

  const baseTunicColor = new THREE.Color(tunicOverride ?? fCol.tunic);
  const flashColor = new THREE.Color(0xffffff);

  return {
    group,
    body,
    head,
    armR,
    armL,
    legR,
    legL,
    shinR,
    shinL,
    cape,
    shieldMesh,
    weaponMeshes,
    helmetHorns,
    crown,
    shadow,
    setWeapon(w) {
      (Object.keys(weaponMeshes) as WeaponId[]).forEach((k) => {
        const m = weaponMeshes[k];
        if (m) m.visible = w !== 'none' && w !== 'unarmed' && k === w;
      });
    },
    setShieldVisible(v) {
      shieldMesh.visible = v;
    },
    setGauntlets(id) {
      applyStickmanGauntlets(id);
    },
    setHitFlash(active) {
      tunicMat.emissive.copy(active ? flashColor : new THREE.Color(0x000000));
      tunicMat.emissiveIntensity = active ? 0.65 : 0;
      headMat.emissive.copy(active ? baseTunicColor : new THREE.Color(0x000000));
      headMat.emissiveIntensity = active ? 0.4 : 0;
    },
    setMountedPose(mounted, anchorOffset = true) {
      shadow.visible = !mounted;
      if (mounted) {
        // Seat the pelvis directly inside the saddle pocket with straddling thighs & bent knees in stirrups
        if (anchorOffset) group.position.set(0, -0.98 * scale, -0.02);
        body.position.y = 1.05;
        body.rotation.x = 0.07;
        legR.position.set(0.22, 0.02, 0.04);
        legR.rotation.set(-0.68, 0, 0.72);
        shinR.rotation.set(0.84, 0, -0.58);
        legL.position.set(-0.22, 0.02, 0.04);
        legL.rotation.set(-0.68, 0, -0.72);
        shinL.rotation.set(0.84, 0, 0.58);
        armL.rotation.set(-0.72, 0, 0.1);
        armR.rotation.set(-0.28, 0, 0);
        cape.rotation.x = 0.34;
      } else {
        body.position.y = 1.05;
        body.rotation.x = 0;
        legR.position.set(0.14, 0.02, 0);
        legR.rotation.set(0, 0, 0);
        shinR.rotation.set(0, 0, 0);
        legL.position.set(-0.14, 0.02, 0);
        legL.rotation.set(0, 0, 0);
        shinL.rotation.set(0, 0, 0);
      }
    },
  };
}

function buildDraftOx(textures: GameTextures, coatColor = 0x5c4330): HorseRig {
  const group = new THREE.Group();

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.0, 2.3),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  const baseCol = new THREE.Color(coatColor);
  const darkCol = baseCol.clone().multiplyScalar(0.68);
  const bellyCol = baseCol.clone().lerp(new THREE.Color(0xcab292), 0.22);

  const coat = makeMat(coatColor, 0.88, 0.02);
  const coatDark = makeMat(darkCol.getHex(), 0.9, 0.02);
  const coatBelly = makeMat(bellyCol.getHex(), 0.92, 0.0);
  const muzzleMat = makeMat(0xb88b7f, 0.65, 0.04);
  const nostrilMat = makeMat(0x2a1d1a, 0.55, 0.06);
  const hoofMat = makeMat(0x1f1916, 0.6, 0.08);
  const eyeMat = makeMat(0x121010, 0.2, 0.25);
  const hornBaseMat = makeMat(0xdfd3b4, 0.48, 0.06);
  const hornTipMat = makeMat(0x2d2520, 0.42, 0.1);
  const yokeWoodMat = makeMat(0x573a21, 0.9, 0.03);
  const iron = makeMat(0x4a5159, 0.42, 0.78);
  const tuftMat = makeMat(0x241913, 0.92, 0.0);

  // Shorter, heavier stance (body center 0.96 vs horse 1.24; hooves grounded at y=0)
  const body = new THREE.Group();
  body.position.y = 0.96;
  body.userData = { baseBodyY: 0.96, isOx: true };
  group.add(body);

  // Massive wide barrel torso (visibly fatter & broader than a horse)
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 0.98, 8, 14), coat);
  barrel.rotation.x = Math.PI / 2;
  barrel.scale.set(1.16, 1.0, 0.98);
  barrel.castShadow = true;
  barrel.receiveShadow = true;
  body.add(barrel);

  // Heavy deep-slung round belly
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.43, 0.88, 7, 12), coatBelly);
  belly.rotation.x = Math.PI / 2;
  belly.position.set(0, -0.2, 0);
  belly.scale.set(1.18, 1.0, 0.96);
  body.add(belly);

  // Broad muscular chest & thick shoulder mass
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), coat);
  chest.position.set(0, 0.02, 0.52);
  chest.scale.set(1.18, 1.02, 0.98);
  chest.castShadow = true;
  body.add(chest);

  // Iconic broad ox shoulder hump (muscular ridge behind the yoke)
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.44, 12, 10), coatDark);
  hump.position.set(0, 0.34, 0.42);
  hump.scale.set(1.15, 0.88, 1.08);
  hump.castShadow = true;
  body.add(hump);

  // Broad square hindquarters / heavy rump
  const rump = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), coat);
  rump.position.set(0, 0.04, -0.56);
  rump.scale.set(1.16, 0.98, 1.0);
  rump.castShadow = true;
  body.add(rump);

  // Heavy wooden draft yoke collar around the thick shoulders
  const yokeCollar = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.07, 8, 14), yokeWoodMat);
  yokeCollar.position.set(0, 0.14, 0.64);
  yokeCollar.rotation.y = Math.PI / 2;
  yokeCollar.scale.set(0.86, 1.04, 1.0);
  const yokeTopBeam = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.11, 0.15), yokeWoodMat);
  yokeTopBeam.position.set(0, 0.62, 0.64);
  const hitchRing = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 10), iron);
  hitchRing.position.set(0, 0.02, 1.18);
  body.add(yokeCollar, yokeTopBeam, hitchRing);

  // Short, massive, low horizontal bovine neck (NO tall arched horse neck or mane!)
  const neck = new THREE.Group();
  neck.position.set(0, 0.08, 0.78);
  body.add(neck);

  const neckMass = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.56, 10), coat);
  neckMass.rotation.x = Math.PI / 2 + 0.12;
  neckMass.position.set(0, 0.02, 0.24);
  neckMass.scale.set(1.18, 1.0, 0.95);
  neckMass.castShadow = true;
  neck.add(neckMass);

  // Loose hanging dewlap flap under throat & brisket
  const dewlap = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 5, 8), coatBelly);
  dewlap.rotation.x = Math.PI / 2 - 0.38;
  dewlap.position.set(0, -0.28, 0.16);
  dewlap.scale.set(0.55, 1.0, 1.25);
  neck.add(dewlap);

  // Broad, boxy, heavy-browed bovine head (kept low & forward)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.04, 0.52);
  headGroup.rotation.x = 0.24;
  headGroup.userData = { baseHeadRotX: 0.24 };
  neck.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.52), coat);
  cranium.position.set(0, 0.05, 0.04);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Broad rounded forehead boss with woolly poll tuft between the horns
  const brow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), coatDark);
  brow.position.set(0, 0.14, 0.1);
  brow.scale.set(1.06, 0.72, 0.96);
  const pollTuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), tuftMat);
  pollTuft.position.set(0, 0.31, 0.06);
  pollTuft.scale.set(1.45, 0.65, 1.1);
  headGroup.add(brow, pollTuft);

  // Wide blunt rectangular cattle snout & pink wet nose pad
  const jawBridge = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.32, 0.38), coat);
  jawBridge.position.set(0, -0.06, 0.32);
  const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.2), muzzleMat);
  muzzle.position.set(0, -0.09, 0.5);
  headGroup.add(jawBridge, muzzle);

  // Nostrils, dark eyes, wide sideways ears & thick curved bull horns
  for (const s of [-1, 1]) {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 5), nostrilMat);
    nostril.position.set(s * 0.1, -0.07, 0.6);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.046, 7, 6), eyeMat);
    eye.position.set(s * 0.26, 0.08, 0.22);

    // Wide thick sideways-drooping bovine ears
    const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.22, 4, 6), coatDark);
    ear.position.set(s * 0.39, 0.12, -0.02);
    ear.rotation.z = s * -1.28;
    ear.rotation.y = s * 0.25;
    ear.scale.set(1.0, 1.0, 0.58);

    // Bold sweeping bull horn (ivory base + dark charcoal curved tip)
    const hornCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.24, 0.24, 0.04),
      new THREE.Vector3(s * 0.52, 0.28, 0.12),
      new THREE.Vector3(s * 0.62, 0.44, 0.26),
    ]);
    const hornMain = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 8, 0.056, 7, false), hornBaseMat);
    hornMain.castShadow = true;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.22, 7), hornTipMat);
    tip.position.set(s * 0.64, 0.52, 0.32);
    tip.rotation.set(0.5, 0, s * -0.18);

    headGroup.add(nostril, eye, ear, hornMain, tip);
  }

  // Thin drooping bovine whip tail with dark bushy tassel (NOT a horse tail!)
  const tailGroup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.024, 0.72, 6),
    coatDark,
  );
  tailGroup.position.set(0, -0.22, -1.06);
  tailGroup.rotation.x = 0.08;
  const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 6), tuftMat);
  tassel.position.set(0, -0.4, 0);
  tassel.rotation.x = Math.PI;
  tailGroup.add(tassel);
  body.add(tailGroup);

  // Short, thick, heavy-boned ox legs (total drop = 0.96 -> hooves flush on ground y=0!)
  const makeOxLeg = (x: number, z: number, isBack: boolean) => {
    const leg = new THREE.Group();
    leg.position.set(x, -0.18, z);

    const upperBulb = new THREE.Mesh(
      new THREE.SphereGeometry(isBack ? 0.22 : 0.2, 9, 8),
      coat,
    );
    upperBulb.scale.set(0.95, 1.08, 1.08);
    upperBulb.position.set(0, -0.02, isBack ? -0.02 : 0.02);

    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(isBack ? 0.165 : 0.15, 0.115, 0.34, 8),
      coat,
    );
    upper.position.set(0, -0.17, 0);
    upper.castShadow = true;

    const lower = new THREE.Group();
    lower.position.set(0, -0.34, 0);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.108, 7, 6), coatDark);
    const shin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.095, 0.34, 8),
      coatDark,
    );
    shin.position.set(0, -0.17, 0);
    shin.castShadow = true;

    // Wide sturdy cloven bovine hoof
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.125, 0.12, 8), hoofMat);
    hoof.position.set(0, -0.38, 0.01);

    lower.add(knee, shin, hoof);
    leg.add(upperBulb, upper, lower);
    body.add(leg);
    return { leg, lower };
  };

  const fl = makeOxLeg(-0.39, 0.56, false);
  const fr = makeOxLeg(0.39, 0.56, false);
  const bl = makeOxLeg(-0.39, -0.56, true);
  const br = makeOxLeg(0.39, -0.56, true);

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(0, 0.56, -0.06);
  body.add(riderAnchor);

  return {
    group,
    body,
    neck,
    head: headGroup,
    legFL: fl.leg,
    legFR: fr.leg,
    legBL: bl.leg,
    legBR: br.leg,
    lowerFL: fl.lower,
    lowerFR: fr.lower,
    lowerBL: bl.lower,
    lowerBR: br.lower,
    tail: tailGroup,
    riderAnchor,
  };
}

export function buildHorse(
  textures: GameTextures,
  coatColor = 0x5f432c,
  options?: { isOx?: boolean; isWar?: boolean; isFoal?: boolean },
): HorseRig {
  const isOx = Boolean(options?.isOx);
  if (isOx) {
    return buildDraftOx(textures, coatColor);
  }
  const isFoal = Boolean(options?.isFoal);
  const isWar = Boolean(options?.isWar) && !isFoal;
  const group = new THREE.Group();

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 1.8),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  const baseCol = new THREE.Color(coatColor);
  const darkerCol = baseCol.clone().multiplyScalar(0.72);
  const bellyCol = baseCol.clone().lerp(new THREE.Color(0xcfb594), 0.2);

  const coat = makeMat(coatColor, 0.78, 0.03);
  const coatDark = makeMat(darkerCol.getHex(), 0.82, 0.02);
  const coatBelly = makeMat(bellyCol.getHex(), 0.86, 0.0);
  const muzzleMat = makeMat(0x2d241f, 0.68, 0.05);
  const mane = makeMat(coatColor === 0x7c8085 ? 0x3b3d42 : 0x221812, 0.88, 0.0);
  const hoofMat = makeMat(0x1f1a16, 0.52, 0.1);
  const eyeMat = makeMat(0x141212, 0.18, 0.25);
  const leatherMat = makeMat(0x5c2f1b, 0.68, 0.08);
  const saddleClothMat = makeMat(0xa83226, 0.84, 0.0);
  const gold = makeMat(0xd4a238, 0.28, 0.86);
  const iron = makeMat(0x88919a, 0.34, 0.82);

  const body = new THREE.Group();
  body.position.y = 1.24;
  group.add(body);

  // Sculpted rounded barrel torso (zero boxy cubes!)
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.39, 0.94, 8, 12), coat);
  barrel.rotation.x = Math.PI / 2;
  barrel.scale.set(0.95, 1.0, 1.06);
  barrel.castShadow = true;
  barrel.receiveShadow = true;
  body.add(barrel);

  // Slightly lighter contoured belly
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.78, 6, 10), coatBelly);
  belly.rotation.x = Math.PI / 2;
  belly.position.set(0, -0.14, 0);
  body.add(belly);

  // Muscular chest & shoulders
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.41, 12, 10), coat);
  chest.position.set(0, 0.05, 0.52);
  chest.scale.set(0.95, 1.06, 1.08);
  chest.castShadow = true;
  body.add(chest);

  // Rounded muscular hindquarters / rump
  const rump = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), coat);
  rump.position.set(0, 0.07, -0.56);
  rump.scale.set(0.96, 1.04, 1.12);
  rump.castShadow = true;
  body.add(rump);

  // Withers (shoulder ridge leading smoothly into the neck)
  const withers = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), coat);
  withers.position.set(0, 0.28, 0.42);
  withers.scale.set(0.92, 0.85, 1.25);
  body.add(withers);

  // Curved saddle cloth / blanket draped smoothly over top & both flanks (hidden for draft Ox & foals)
  const blanketMat = makeMat(isWar ? 0x2a3342 : 0xa83226, 0.84, isWar ? 0.12 : 0.0, { side: THREE.DoubleSide });
  const blanket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.422, 0.432, 0.88, 14, 1, true, -Math.PI * 0.56, Math.PI * 1.12),
    blanketMat,
  );
  // Rotate -90° around X so cylinder axis aligns with Z spine and +Z arc center points UP (+Y)
  blanket.rotation.x = -Math.PI / 2;
  blanket.position.set(0, 0.08, -0.04);
  blanket.scale.set(0.97, 1.0, 1.02);
  blanket.visible = !isOx && !isFoal;
  body.add(blanket);
  if (isFoal) {
    // Authentic baby horse (foal) proportions: shorter rounder torso, softer neck & longer spindly legs
    body.position.y = 1.08;
    barrel.scale.set(0.84, 0.86, 0.84);
    belly.scale.set(0.84, 0.84, 0.82);
    chest.scale.set(0.84, 0.90, 0.88);
    rump.scale.set(0.86, 0.90, 0.92);
    rump.position.z = -0.44;
    chest.position.z = 0.40;
    withers.scale.set(0.78, 0.72, 0.95);
    withers.position.z = 0.34;
  }

  if (isOx) {
    // Stockier ox frame & rustic timber/leather draft yoke collar
    body.scale.set(1.22, 1.02, 1.04);
    const yokeWoodMat = makeMat(0x5a3e24, 0.88, 0.04);
    const yokeCollar = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.055, 7, 14), yokeWoodMat);
    yokeCollar.position.set(0, 0.12, 0.56);
    yokeCollar.rotation.y = Math.PI * 0.5;
    yokeCollar.scale.set(0.92, 1.12, 1.0);
    body.add(yokeCollar);
    const yokeBeam = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.12), yokeWoodMat);
    yokeBeam.position.set(0, 0.46, 0.52);
    body.add(yokeBeam);
  } else if (isWar) {
    // Commanding iron chest barding trim for Warhorse
    const chestPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.43, 0.44, 0.34, 12, 1, true, -Math.PI * 0.42, Math.PI * 0.84),
      iron,
    );
    chestPlate.rotation.x = Math.PI / 2;
    chestPlate.position.set(0, 0.10, 0.54);
    body.add(chestPlate);
  }

  // Trim gold bands along saddle cloth edges
  const trimFront = new THREE.Mesh(
    new THREE.TorusGeometry(0.428, 0.02, 6, 14, Math.PI * 1.08),
    gold,
  );
  trimFront.position.set(0, 0.08, 0.4);
  trimFront.rotation.z = -Math.PI * 0.04;
  trimFront.scale.set(0.97, 1.02, 1.0);
  const trimBack = trimFront.clone();
  trimBack.position.z = -0.48;
  trimFront.visible = !isOx && !isFoal;
  trimBack.visible = !isOx && !isFoal;
  body.add(trimFront, trimBack);

  // Sculpted leather saddle seat with refined raised pommel horn & cantle (hidden on draft Ox & foals)
  const saddleSeat = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.34, 6, 10), leatherMat);
  saddleSeat.rotation.x = Math.PI / 2;
  saddleSeat.scale.set(1.45, 1.0, 0.52);
  saddleSeat.position.set(0, 0.43, -0.05);
  const pommel = new THREE.Group();
  pommel.position.set(0, 0.46, 0.25);
  const pommelArch = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.042, 7, 12, Math.PI), leatherMat);
  pommelArch.position.set(0, -0.02, 0);
  pommelArch.scale.set(1.18, 0.92, 0.82);
  const pommelCap = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), leatherMat);
  pommelCap.position.set(0, 0.095, 0.01);
  pommelCap.scale.set(1.22, 0.9, 0.85);
  const pommelTrim = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.01, 6, 10), gold);
  pommelTrim.rotation.x = Math.PI / 2;
  pommelTrim.position.set(0, 0.088, 0.01);
  pommel.add(pommelArch, pommelCap, pommelTrim);
  const cantle = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), leatherMat);
  cantle.scale.set(1.82, 1.05, 0.58);
  cantle.position.set(0, 0.53, -0.34);
  saddleSeat.visible = !isOx && !isFoal;
  pommel.visible = !isOx && !isFoal;
  cantle.visible = !isOx && !isFoal;
  const pommelAnchor = new THREE.Object3D();
  pommelAnchor.position.set(0, 0.09, 0.02);
  pommel.add(pommelAnchor);
  const saddleFpvHidden: THREE.Object3D[] = isOx || isFoal
    ? []
    : [saddleSeat, cantle, blanket, trimBack];
  body.add(saddleSeat, pommel, cantle);

  // Leather girth strap wrapping around the barrel
  const girth = new THREE.Mesh(new THREE.TorusGeometry(0.405, 0.028, 6, 18), leatherMat);
  girth.position.set(0, 0.01, 0.14);
  girth.scale.set(0.95, 1.0, 1.0);
  girth.visible = !isFoal;
  body.add(girth);

  // Stirrup leathers & iron stirrup loops hanging along both sides
  for (const s of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.52, 0.055), leatherMat);
    strap.position.set(s * 0.43, 0.12, -0.02);
    strap.rotation.z = s * -0.06;
    const stirrup = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.016, 5, 10), iron);
    stirrup.position.set(s * 0.45, -0.14, -0.02);
    stirrup.rotation.y = Math.PI / 2;
    strap.visible = !isFoal;
    stirrup.visible = !isFoal;
    body.add(strap, stirrup);
  }

  // Ornate brass breastplate wrapping around front (+Z) chest
  const breastStrap = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.024, 6, 14, Math.PI * 1.0), leatherMat);
  breastStrap.position.set(0, 0.08, 0.52);
  breastStrap.rotation.x = Math.PI / 2;
  const breastBoss = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 6), gold);
  breastBoss.position.set(0, 0.08, 0.94);
  breastStrap.visible = !isFoal;
  breastBoss.visible = !isFoal;
  body.add(breastStrap, breastBoss);

  // Sculpted arched neck pivot (resting rotation.x = 0 so animations stay natural!)
  const neck = new THREE.Group();
  neck.position.set(0, isFoal ? 0.20 : 0.24, isFoal ? 0.54 : 0.72);
  if (isFoal) neck.scale.set(0.84, 0.78, 0.84);
  body.add(neck);

  // Inner angled neck assembly
  const neckInner = new THREE.Group();
  neckInner.rotation.x = isFoal ? 0.56 : 0.48;
  neck.add(neckInner);

  const neckLower = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.32, 0.88, 10), coat);
  neckLower.position.set(0, 0.38, 0.0);
  neckLower.scale.set(0.84, 1.0, 1.15);
  neckLower.castShadow = true;
  neckInner.add(neckLower);

  const neckCrest = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.56, 5, 8), coat);
  neckCrest.position.set(0, 0.36, -0.13);
  neckCrest.scale.set(0.75, 1.0, 1.0);
  neckInner.add(neckCrest);

  // Flowing sculpted mane tufts along the neck crest (short bobbed fluffy crest on foals)
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const tuft = new THREE.Mesh(
      new THREE.CapsuleGeometry(isFoal ? 0.05 : 0.07 - t * 0.015, isFoal ? 0.08 : 0.16, 4, 6),
      mane,
    );
    tuft.position.set((i % 2 === 0 ? 0.025 : -0.02), 0.14 + t * 0.62, isFoal ? -0.20 : -0.24 - (1 - t) * 0.04);
    tuft.rotation.x = -0.28 + t * 0.12;
    tuft.rotation.z = (i % 2 === 0 ? 0.14 : -0.1);
    tuft.scale.set(0.65, 1.0, 1.15);
    neckInner.add(tuft);
  }

  // Sculpted equine head group at the tip of the neck (slightly larger expressive head on foals!)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.80, 0.06);
  headGroup.rotation.x = isFoal ? 0.58 : 0.66; // bends naturally downward from neck line
  headGroup.scale.set(isFoal ? 1.02 : 0.84, isFoal ? 1.04 : 0.85, isFoal ? 0.94 : 0.86);
  neckInner.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.245, 14, 12), coat);
  cranium.scale.set(0.98, 0.96, 1.18);
  cranium.castShadow = true;
  headGroup.add(cranium);

  const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.215, 12, 10), coat);
  cheek.position.set(0, -0.06, 0.05);
  cheek.scale.set(1.06, 0.96, 1.08);
  headGroup.add(cheek);

  // Smooth bridge/forehead connecting cranium into the snout
  const bridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.34, 6, 12), coat);
  bridge.rotation.x = Math.PI * 0.52;
  bridge.position.set(0, 0.01, 0.25);
  bridge.scale.set(1.06, 1.0, 0.88);
  headGroup.add(bridge);

  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.2, 0.48, 12), coat);
  snout.rotation.x = Math.PI * 0.52;
  snout.position.set(0, -0.03, 0.33);
  snout.scale.set(1.05, 1.0, 0.96);
  headGroup.add(snout);

  // Fuller lower jaw so profile looks grounded and natural
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8), coat);
  jaw.position.set(0, -0.1, 0.22);
  jaw.scale.set(0.98, 0.72, 1.45);
  headGroup.add(jaw);

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), muzzleMat);
  muzzle.position.set(0, -0.04, 0.55);
  muzzle.scale.set(1.08, 0.92, 1.04);
  headGroup.add(muzzle);

  // Subtle nostrils, glossy dark eyes & alert curved ears
  for (const s of [-1, 1]) {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.029, 7, 7), eyeMat);
    nostril.position.set(s * 0.072, -0.02, 0.67);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), eyeMat);
    eye.position.set(s * 0.195, 0.065, 0.12);
    const earOuter = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.24, 8), coat);
    earOuter.position.set(s * 0.132, 0.245, -0.06);
    earOuter.rotation.set(-0.32, 0, s * -0.18);
    const earTip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 6), coatDark);
    earTip.position.set(s * 0.146, 0.295, -0.08);
    earTip.rotation.set(-0.32, 0, s * -0.18);
    headGroup.add(nostril, eye, earOuter, earTip);
  }

  // Forelock tuft between ears (plus curved ivory horns for Ox or iron brow guard for Warhorse)
  const forelock = new THREE.Mesh(new THREE.ConeGeometry(0.078, 0.24, 8), mane);
  forelock.position.set(0, 0.19, 0.17);
  forelock.rotation.x = 0.88;
  headGroup.add(forelock);
  if (isOx) {
    const hornMat = makeMat(0xe6dcc8, 0.62, 0.05);
    for (const s of [-1, 1]) {
      const hornCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.14, 0.18, 0.02),
        new THREE.Vector3(s * 0.34, 0.24, 0.06),
        new THREE.Vector3(s * 0.42, 0.38, 0.18),
      ]);
      const horn = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 8, 0.042, 6, false), hornMat);
      const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.12, 6), makeMat(0x3a3028, 0.55, 0.08));
      hornTip.position.set(s * 0.43, 0.42, 0.21);
      hornTip.rotation.set(0.75, 0, s * -0.45);
      headGroup.add(horn, hornTip);
    }
  } else if (isWar) {
    const chanfron = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.42), iron);
    chanfron.position.set(0, 0.10, 0.22);
    chanfron.rotation.x = 0.16;
    headGroup.add(chanfron);
  }

  // Fitted leather bridle (hidden on young unbridled foals!)
  const noseband = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.02, 6, 14), leatherMat);
  noseband.position.set(0, -0.03, 0.42);
  noseband.scale.set(1.06, 0.96, 1.0);
  const headstall = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 6, 14), leatherMat);
  headstall.position.set(0, 0.02, -0.02);
  headstall.scale.set(1.02, 1.04, 1.0);
  noseband.visible = !isFoal;
  headstall.visible = !isFoal;
  headGroup.add(noseband, headstall);
  for (const s of [-1, 1]) {
    const bit = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.011, 5, 10), gold);
    bit.position.set(s * 0.168, -0.05, 0.48);
    bit.rotation.y = Math.PI / 2;
    const cheekStrap = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.03, 0.46), leatherMat);
    cheekStrap.position.set(s * 0.188, -0.01, 0.22);
    bit.visible = !isFoal;
    cheekStrap.visible = !isFoal;
    headGroup.add(bit, cheekStrap);
  }

  // Draped leather reins curving from neck sides smoothly back to rider hands
  const staticReins: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const reinCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.14, 0.44, 0.44),
      new THREE.Vector3(s * 0.24, 0.22, 0.12),
      new THREE.Vector3(s * 0.16, 0.18, -0.22),
    ]);
    const rein = new THREE.Mesh(new THREE.TubeGeometry(reinCurve, 8, 0.014, 4, false), leatherMat);
    rein.visible = !isFoal;
    neckInner.add(rein);
    staticReins.push(rein);
  }

  // Sculpted graceful flowing tail (short fluffy brush tail for foals!)
  const tailGroup = new THREE.Mesh(new THREE.SphereGeometry(isFoal ? 0.08 : 0.09, 7, 6), mane);
  tailGroup.position.set(0, isFoal ? 0.24 : 0.28, isFoal ? -0.76 : -0.94);
  if (isFoal) {
    const foalTail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 7), mane);
    foalTail.position.set(0, -0.20, -0.10);
    foalTail.rotation.x = Math.PI + 0.34;
    tailGroup.add(foalTail);
  } else {
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.0, 0.0),
      new THREE.Vector3(0, -0.14, -0.2),
      new THREE.Vector3(0, -0.48, -0.26),
      new THREE.Vector3(0, -0.84, -0.19),
    ]);
    const tailStrand = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 10, 0.088, 7, false), mane);
    const tailTip = new THREE.Mesh(new THREE.ConeGeometry(0.092, 0.28, 7), mane);
    tailTip.position.set(0, -0.94, -0.17);
    tailTip.rotation.x = Math.PI + 0.16;
    tailGroup.add(tailStrand, tailTip);
  }
  body.add(tailGroup);

  // Articulated tapered equine legs with shoulder/thigh bulbs, hinged knee/hock joints, fetlocks & hooves
  const makeLeg = (x: number, z: number, isBack: boolean) => {
    const leg = new THREE.Group();
    leg.position.set(x, -0.16, z);

    const muscle = new THREE.Mesh(
      new THREE.SphereGeometry(isBack ? 0.165 : 0.145, 9, 8),
      coat,
    );
    muscle.scale.set(0.78, 1.32, isBack ? 1.18 : 1.0);
    muscle.position.set(0, -0.06, isBack ? -0.03 : 0.02);

    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(isBack ? 0.115 : 0.1, 0.072, 0.52, 8),
      coat,
    );
    upper.position.set(0, -0.28, isBack ? -0.02 : 0.0);
    upper.rotation.x = isBack ? 0.12 : -0.04;
    upper.castShadow = true;

    // Articulated knee (front carpus) / hock (rear tarsus) pivot group
    const lower = new THREE.Group();
    lower.position.set(0, -0.54, isBack ? -0.05 : 0.01);

    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.074, 7, 6), coatDark);
    const cannon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.052, 0.48, 8),
      coatDark,
    );
    cannon.position.set(0, -0.24, isBack ? 0.02 : 0.01);
    cannon.rotation.x = isBack ? -0.08 : 0.04;

    const fetlock = new THREE.Mesh(new THREE.SphereGeometry(0.056, 6, 5), mane);
    fetlock.position.set(0, -0.45, isBack ? 0.04 : 0.02);

    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.078, 0.11, 8), hoofMat);
    hoof.position.set(0, -0.49, isBack ? 0.05 : 0.03);

    lower.add(joint, cannon, fetlock, hoof);
    leg.add(muscle, upper, lower);
    body.add(leg);
    return { leg, lower };
  };

  const fl = makeLeg(isFoal ? -0.20 : -0.24, isFoal ? 0.48 : 0.62, false);
  const fr = makeLeg(isFoal ? 0.20 : 0.24, isFoal ? 0.48 : 0.62, false);
  const bl = makeLeg(isFoal ? -0.21 : -0.25, isFoal ? -0.48 : -0.62, true);
  const br = makeLeg(isFoal ? 0.21 : 0.25, isFoal ? -0.48 : -0.62, true);
  if (isFoal) {
    // Classic slender, slightly leggy baby-horse silhouette
    for (const lg of [fl.leg, fr.leg, bl.leg, br.leg]) {
      lg.scale.set(0.76, 0.96, 0.76);
    }
    group.scale.setScalar(0.78);
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(0, 0.44, -0.06);
  body.add(riderAnchor);

  return {
    group,
    body,
    neck,
    head: headGroup,
    legFL: fl.leg,
    legFR: fr.leg,
    legBL: bl.leg,
    legBR: br.leg,
    lowerFL: fl.lower,
    lowerFR: fr.lower,
    lowerBL: bl.lower,
    lowerBR: br.lower,
    tail: tailGroup,
    riderAnchor,
    staticReins,
    saddleFpvHidden,
    pommel,
    pommelAnchor,
  };
}

export function buildLongship(
  textures: GameTextures,
  isPlayer: boolean,
  initialShields = 2,
): LongshipRig {
  const group = new THREE.Group();
  const hullGroup = new THREE.Group();
  group.add(hullGroup);

  const woodMat = makeMat(isPlayer ? 0x8b633c : 0x4b423c, 0.78, 0.04, { map: textures.wood });
  const oarWood = makeMat(0x9a6b3e, 0.72, 0.03);
  const oarBladeMat = makeMat(0x734d2b, 0.78, 0.03);
  const darkWood = makeMat(0x47311f, 0.85, 0.04);
  const wetWood = makeMat(0x2e2116, 0.52, 0.08);
  const goldMat = makeMat(0xdca93c, 0.28, 0.88);
  const ironMat = makeMat(0x3a4048, 0.42, 0.8);
  const brassMat = makeMat(0xc99636, 0.34, 0.82);
  const sailMat = makeMat(0xffffff, 0.82, 0.02, {
    map: isPlayer ? textures.sailPlayer : textures.sailRaider,
    side: THREE.DoubleSide,
    transparent: isPlayer,
    opacity: isPlayer ? 0.92 : 1.0,
  });

  // Smooth clinker-style Viking hull curve
  const lowerShape = new THREE.Shape();
  lowerShape.moveTo(0, 5.55);
  lowerShape.bezierCurveTo(1.3, 4.3, 2.28, 2.2, 2.32, 0);
  lowerShape.bezierCurveTo(2.26, -2.35, 1.4, -4.15, 0, -5.15);
  lowerShape.bezierCurveTo(-1.4, -4.15, -2.26, -2.35, -2.32, 0);
  lowerShape.bezierCurveTo(-2.28, 2.2, -1.3, 4.3, 0, 5.55);

  // Deep solid lower bilge/hull extending well below ocean troughs (-1.11 local) while keeping inner floor dry (+1.04)
  const hullGeo = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 1.75,
    bevelEnabled: true,
    bevelThickness: 0.2,
    bevelSize: 0.14,
    bevelSegments: 2,
  });
  hullGeo.rotateX(Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, woodMat);
  hull.position.y = 0.84;
  hull.castShadow = true;
  hull.receiveShadow = true;
  hullGroup.add(hull);

  // Dark wet waterline keel band around lower hull so the ship always feels grounded in the sea
  const keelBandGeo = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 0.55,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.16,
    bevelSegments: 1,
  });
  keelBandGeo.rotateX(Math.PI / 2);
  const keelBand = new THREE.Mesh(keelBandGeo, wetWood);
  keelBand.position.y = 0.22;
  hullGroup.add(keelBand);

  // Raised solid interior planked deck floor (top at y = 1.12 — ALWAYS strictly dry above ocean crests!)
  const deckGeo = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 0.2,
    bevelEnabled: false,
  });
  deckGeo.rotateX(Math.PI / 2);
  const deck = new THREE.Mesh(deckGeo, darkWood);
  deck.scale.set(0.87, 1.0, 0.9);
  deck.position.y = 1.08;
  deck.receiveShadow = true;
  hullGroup.add(deck);

  // Visible warm plank seam strips along the dry recessed deck floor
  const plankLight = makeMat(0x735032, 0.86, 0.02, { map: textures.wood });
  const plankAlt = makeMat(0x64452b, 0.88, 0.02, { map: textures.wood });
  for (let idx = 0, px = -1.45; px <= 1.46; px += 0.48, idx++) {
    const halfLen = Math.max(1.85, 4.35 - Math.abs(px) * 1.15);
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(0.41, 0.04, halfLen * 2),
      idx % 2 === 0 ? plankLight : plankAlt,
    );
    plank.position.set(px, 1.1, 0.15);
    plank.receiveShadow = true;
    hullGroup.add(plank);
  }

  // Hollowed curved raised gunwale side walls / bulwarks + inner oak ribs + outer clinker strakes
  const wallOuterPts: THREE.Vector2[] = [
    new THREE.Vector2(0, 5.45),
    new THREE.Vector2(1.44, 3.72),
    new THREE.Vector2(2.16, 1.65),
    new THREE.Vector2(2.26, 0.0),
    new THREE.Vector2(2.16, -1.7),
    new THREE.Vector2(1.54, -3.62),
    new THREE.Vector2(0, -5.05),
  ];
  const wallMat = makeMat(isPlayer ? 0x7c5532 : 0x413934, 0.8, 0.04, { map: textures.wood });
  const rimMat = makeMat(isPlayer ? 0x52361c : 0x2d2824, 0.78, 0.05);
  const ironStrapsTier1 = new THREE.Group();
  const ironStrapsTier2 = new THREE.Group();
  const ironStrapsTier3 = new THREE.Group();
  for (const side of [-1, 1]) {
    for (let i = 0; i < wallOuterPts.length - 1; i++) {
      const p0 = wallOuterPts[i];
      const p1 = wallOuterPts[i + 1];
      const x0 = p0.x * side;
      const z0 = p0.y;
      const x1 = p1.x * side;
      const z1 = p1.y;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 0.14;
      const ang = Math.atan2(x1 - x0, z1 - z0);
      const midX = (x0 + x1) * 0.5;
      const midZ = (z0 + z1) * 0.5;

      // Raised clinker bulwark wall rising cleanly from dry deck (0.98) to gunwale (1.96)
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.98, segLen), wallMat);
      wall.position.set(midX, 1.47, midZ);
      wall.rotation.y = ang;
      wall.castShadow = true;
      wall.receiveShadow = true;
      hullGroup.add(wall);

      // Subtle overlapping clinker strake molding on exterior hull
      const strake = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, segLen), rimMat);
      strake.position.set(midX, 1.24, midZ);
      strake.rotation.y = ang;
      hullGroup.add(strake);

      // Thick rounded timber cap rail along the top of the gunwale
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, segLen + 0.05), rimMat);
      cap.position.set(midX, 1.96, midZ);
      cap.rotation.y = ang;
      cap.castShadow = true;
      hullGroup.add(cap);

      // Inner structural oak frame ribs anchoring the bulwark solidly to the dry floor
      if (i > 0 && i < wallOuterPts.length - 1) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.88, 0.18), darkWood);
        rib.position.set(x0 - side * 0.18, 1.46, z0);
        hullGroup.add(rib);

        // Tier 1 hull reinforcement: vertical iron strapping brackets on hull ribs
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.86, 0.14), ironMat);
        strap.position.set(x0 + side * 0.03, 1.48, z0);
        strap.rotation.y = ang;
        ironStrapsTier1.add(strap);
      }

      // Tier 2 hull reinforcement: iron mid-rail armor plates
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.16, segLen * 0.94), ironMat);
      plate.position.set(midX, 1.56, midZ);
      plate.rotation.y = ang;
      ironStrapsTier2.add(plate);

      // Tier 3 hull reinforcement: gilded brass cap studs / iron ram trim
      const brassRail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, segLen * 0.96), brassMat);
      brassRail.position.set(midX, 1.98, midZ);
      brassRail.rotation.y = ang;
      ironStrapsTier3.add(brassRail);
    }
  }
  // Tier 3 bow ram plate
  const bowRam = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.35, 5), ironMat);
  bowRam.rotation.x = Math.PI / 2;
  bowRam.position.set(0, 0.86, 5.95);
  ironStrapsTier3.add(bowRam);
  ironStrapsTier1.visible = false;
  ironStrapsTier2.visible = false;
  ironStrapsTier3.visible = false;
  hullGroup.add(ironStrapsTier1, ironStrapsTier2, ironStrapsTier3);

  // Raised bow forecastle deck & stern helm platform
  const bowDeck = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.36, 1.75), plankLight);
  bowDeck.position.set(0, 1.24, 3.38);
  bowDeck.receiveShadow = true;
  const sternDeck = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.38, 1.62), plankLight);
  sternDeck.position.set(0, 1.25, -3.18);
  sternDeck.receiveShadow = true;
  hullGroup.add(bowDeck, sternDeck);

  // Starboard steering rudder (steerboard) mounted off the stern quarter
  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(1.74, 1.48, -3.28);
  const rudderBlade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 0.58), darkWood);
  rudderBlade.position.set(0.12, -0.82, -0.15);
  rudderBlade.rotation.x = 0.24;
  const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.25, 6), oarWood);
  tiller.rotation.z = Math.PI * 0.42;
  tiller.position.set(-0.52, 0.36, 0.12);
  rudderPivot.add(rudderBlade, tiller);
  hullGroup.add(rudderPivot);

  // Base cargo barrel, supply crate & coiled rope tucked naturally on the dry deck
  const barrelMat = makeMat(0x6e4829, 0.82, 0.05, { map: textures.wood });
  const crateMat = makeMat(0x88613a, 0.88, 0.02, { map: textures.wood });
  const ropeMat = makeMat(0xc4a168, 0.92, 0);
  const sackMat = makeMat(0xb69e74, 0.92, 0);

  const makeBarrel = (x: number, y: number, z: number) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.62, 9), barrelMat);
    const h1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 5, 10), ironMat);
    h1.rotation.x = Math.PI / 2;
    h1.position.y = 0.18;
    const h2 = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.024, 5, 10), ironMat);
    h2.rotation.x = Math.PI / 2;
    h2.position.y = -0.16;
    g.add(b, h1, h2);
    return g;
  };
  const makeCrate = (x: number, y: number, z: number, sx = 0.62, sy = 0.48, sz = 0.62, ry = 0) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), crateMat);
    c.position.set(x, y, z);
    c.rotation.y = ry;
    c.castShadow = true;
    return c;
  };

  hullGroup.add(makeBarrel(-0.84, 1.42, -1.65));
  hullGroup.add(makeCrate(0.84, 1.36, -1.7, 0.62, 0.48, 0.62, 0.18));
  const ropeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.065, 6, 12), ropeMat);
  ropeCoil.rotation.x = Math.PI / 2;
  ropeCoil.position.set(-0.56, 1.18, 2.52);
  const ropeCoil2 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.05, 6, 10), ropeMat);
  ropeCoil2.rotation.x = Math.PI / 2;
  ropeCoil2.position.set(-0.56, 1.26, 2.52);
  hullGroup.add(ropeCoil, ropeCoil2);

  // Cargo Hold Expansion visual tiers
  const cargoTier1 = new THREE.Group();
  cargoTier1.add(makeCrate(-0.78, 1.34, 1.18, 0.56, 0.44, 0.54, -0.14));
  cargoTier1.add(makeBarrel(0.76, 1.42, 1.18));
  const cargoTier2 = new THREE.Group();
  cargoTier2.add(makeCrate(0.82, 1.72, -1.68, 0.48, 0.38, 0.48, -0.25));
  const sack1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 7, 6), sackMat);
  sack1.scale.set(1.15, 0.82, 0.95);
  sack1.position.set(-0.22, 1.28, -2.52);
  cargoTier2.add(sack1);
  const cargoTier3 = new THREE.Group();
  cargoTier3.add(makeBarrel(-0.82, 1.42, 2.18));
  cargoTier3.add(makeCrate(0.68, 1.34, 2.38, 0.5, 0.4, 0.5, 0.22));
  const tarp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.72), makeMat(0x4b5c49, 0.95, 0));
  tarp.position.set(0.0, 1.46, -2.35);
  cargoTier3.add(tarp);
  cargoTier1.visible = false;
  cargoTier2.visible = false;
  cargoTier3.visible = false;
  hullGroup.add(cargoTier1, cargoTier2, cargoTier3);

  // Rowing benches/thwarts recessed inside the dry hull walls
  for (let z = -2.2; z <= 2.2; z += 1.46) {
    if (Math.abs(z - 0.2) < 0.35) continue; // keep center mast walkway clear
    const bench = new THREE.Mesh(new THREE.BoxGeometry(3.48 - Math.abs(z) * 0.28, 0.16, 0.44), oarWood);
    bench.position.set(0, 1.38, z);
    bench.castShadow = true;
    bench.receiveShadow = true;
    hullGroup.add(bench);
  }

  // Extra Crew Quarters aft canopy/bench lockers visible when crew upgrades are installed
  const crewUpgradeGroup = new THREE.Group();
  const aftLockerL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.95), darkWood);
  aftLockerL.position.set(-1.12, 1.62, -2.95);
  const aftLockerR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.95), darkWood);
  aftLockerR.position.set(1.12, 1.62, -2.95);
  crewUpgradeGroup.add(aftLockerL, aftLockerR);
  crewUpgradeGroup.visible = false;
  hullGroup.add(crewUpgradeGroup);

  // Sweeping dragon/serpent prow (+Z)
  const prowCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.2, 4.82),
    new THREE.Vector3(0, 2.45, 5.72),
    new THREE.Vector3(0, 3.88, 5.56),
    new THREE.Vector3(0, 4.42, 6.08),
  ]);
  const prow = new THREE.Mesh(new THREE.TubeGeometry(prowCurve, 14, 0.23, 7, false), darkWood);
  prow.castShadow = true;
  const dragonHead = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.98), isPlayer ? goldMat : darkWood);
  dragonHead.position.set(0, 4.42, 6.32);
  dragonHead.rotation.x = 0.14;
  const dragonJaw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.65), isPlayer ? brassMat : darkWood);
  dragonJaw.position.set(0, 4.18, 6.62);
  dragonJaw.rotation.x = 0.3;
  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.68, 4), isPlayer ? goldMat : makeMat(0x9b2d22, 0.5, 0.3));
  crest.position.set(0, 4.88, 6.02);
  crest.rotation.x = -0.3;
  // Extra gilded serpent horns revealed on higher ship classes (Longboat+)
  const prowHorns = new THREE.Group();
  const hornGeo = new THREE.ConeGeometry(0.08, 0.58, 5);
  const hornL = new THREE.Mesh(hornGeo, goldMat);
  hornL.position.set(-0.22, 4.78, 6.18);
  hornL.rotation.set(-0.55, 0, 0.35);
  const hornR = new THREE.Mesh(hornGeo, goldMat);
  hornR.position.set(0.22, 4.78, 6.18);
  hornR.rotation.set(-0.55, 0, -0.35);
  prowHorns.add(hornL, hornR);
  prowHorns.visible = false;
  hullGroup.add(prow, dragonHead, dragonJaw, crest, prowHorns);

  const sternCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.22, -4.52),
    new THREE.Vector3(0, 2.32, -5.32),
    new THREE.Vector3(0, 3.45, -4.85),
  ]);
  const stern = new THREE.Mesh(new THREE.TubeGeometry(sternCurve, 12, 0.19, 7, false), darkWood);
  const sternTail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.56, 4), isPlayer ? brassMat : darkWood);
  sternTail.position.set(0, 3.68, -4.74);
  sternTail.rotation.x = 0.45;
  hullGroup.add(stern, sternTail);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 6.9, 8), darkWood);
  mast.position.set(0, 4.5, 0.2);
  mast.castShadow = true;
  const mastCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.3, 8), rimMat);
  mastCollar.position.set(0, 1.25, 0.2);
  const yardMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 6.1, 6), darkWood);
  yardMesh.rotation.z = Math.PI / 2;
  yardMesh.position.set(0, 6.72, 0.32);
  const yardCaps = new THREE.Group();
  const capGeo = new THREE.SphereGeometry(0.14, 7, 7);
  const capL = new THREE.Mesh(capGeo, brassMat);
  capL.position.set(-3.08, 0, 0);
  const capR = new THREE.Mesh(capGeo, brassMat);
  capR.position.set(3.08, 0, 0);
  yardCaps.add(capL, capR);
  yardCaps.position.set(0, 6.72, 0.32);
  yardCaps.visible = false;
  hullGroup.add(mast, mastCollar, yardMesh, yardCaps);

  // Subtle taut rigging stays from mast top down to bow, stern & gunwales
  const stayMat = new THREE.LineBasicMaterial({ color: 0x3b2c1e, transparent: true, opacity: 0.72 });
  for (const [sx, sy, sz] of [
    [0, 1.94, 4.72],
    [0, 1.94, -4.32],
    [-2.1, 1.94, 0.2],
    [2.1, 1.94, 0.2],
  ]) {
    const stayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 7.18, 0.2),
      new THREE.Vector3(sx, sy, sz),
    ]);
    hullGroup.add(new THREE.Line(stayGeo, stayMat));
  }

  const sailGeo = new THREE.PlaneGeometry(5.6, 3.85, 8, 5);
  const posAttr = sailGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const billow = Math.cos((y / 3.85) * Math.PI) * 0.82 * (1 - Math.abs(x) / 6.2);
    posAttr.setZ(i, billow);
  }
  sailGeo.computeVertexNormals();
  const sailMesh = new THREE.Mesh(sailGeo, sailMat);
  sailMesh.position.set(0, 4.86, 0.42);
  sailMesh.castShadow = true;
  hullGroup.add(sailMesh);

  const bannerFlag = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 0.46),
    makeMat(isPlayer ? 0xc2362a : 0x2c3238, 0.78, 0, { side: THREE.DoubleSide }),
  );
  bannerFlag.position.set(0, 7.72, -0.45);
  bannerFlag.rotation.y = Math.PI / 2;
  hullGroup.add(bannerFlag);

  // Aligned wood-brown rowing oars anchored into raised oarlock sockets, reaching cleanly into the water
  const oarsL: THREE.Group[] = [];
  const oarsR: THREE.Group[] = [];
  const oarDirAngle = 2.08; // points shaft outward & downward at ~29° below horizontal
  for (let i = 0; i < 4; i++) {
    const z = 1.85 - i * 1.22;
    const gunwaleX = 2.14 - Math.abs(z) * 0.14;
    for (const side of [-1, 1]) {
      const socket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.26), darkWood);
      socket.position.set(side * (gunwaleX - 0.04), 1.98, z);
      hullGroup.add(socket);

      const pivot = new THREE.Group();
      pivot.position.set(side * (gunwaleX - 0.06), 1.9, z);
      pivot.userData.side = side;

      // Exact aligned shaft spanning from inboard rower grip (-0.56) past gunwale out to blade (+3.25)
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 4.35, 6), oarWood);
      shaft.rotation.z = side * -oarDirAngle;
      shaft.position.set(side * 1.2, -0.66, 0);
      shaft.castShadow = true;

      // Flat paddle blade aligned directly along the end of the shaft
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.05, 0.38), oarBladeMat);
      blade.rotation.z = side * -oarDirAngle;
      blade.position.set(side * 3.12, -1.72, 0);
      blade.castShadow = true;

      pivot.add(shaft, blade);
      hullGroup.add(pivot);
      if (side === -1) oarsL.push(pivot);
      else oarsR.push(pivot);
    }
  }

  // Visible crew figures on board (8 seated rowers + bow/stern guards + 2 extra flankers for crew upgrades)
  const crewFigs: THREE.Group[] = [];
  const crewSeats: [number, number, number, number][] = [
    [-1.12, 1.42, 1.85, 0.2],
    [1.12, 1.42, 1.85, -0.2],
    [-1.18, 1.42, 0.62, 0.15],
    [1.18, 1.42, 0.62, -0.15],
    [-1.18, 1.42, -0.6, 0.15],
    [1.18, 1.42, -0.6, -0.15],
    [-1.08, 1.42, -1.82, 0.2],
    [1.08, 1.42, -1.82, -0.2],
    [0.0, 1.42, 3.38, 0],     // Bow lookout
    [-0.55, 1.42, -3.18, 0],  // Stern guard
    [0.52, 1.42, -3.18, 0],   // Stern starboard guard (unlocked by Crew Quarters)
    [0.0, 1.42, 2.75, 0],     // Extra deck archer/guard
  ];
  const tunicPalette = isPlayer
    ? [0x2a5f8f, 0x3b6e9c, 0x1e4a73, 0x4f6d82, 0x8f3a2a]
    : [0x6e2323, 0x443232, 0x2f2f35];
  const tunicMats = tunicPalette.map((col) => makeMat(col, 0.8, 0.04));
  const skinMat = makeMat(0xe5c39e, 0.82, 0);
  const helmMat = makeMat(0x8e969e, 0.35, 0.78);
  const seatedTunicGeo = new THREE.CylinderGeometry(0.18, 0.23, 0.48, 7);
  const standingTunicGeo = new THREE.CylinderGeometry(0.18, 0.23, 0.68, 7);
  const crewHeadGeo = new THREE.SphereGeometry(0.17, 8, 8);
  const crewHelmGeo = new THREE.SphereGeometry(0.185, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const crewLegGeo = new THREE.CylinderGeometry(0.06, 0.055, 0.42, 6);
  const crewSpearGeo = new THREE.CylinderGeometry(0.024, 0.024, 1.95, 5);
  const crewArmGeo = new THREE.CylinderGeometry(0.048, 0.042, 0.52, 5);
  for (let i = 0; i < crewSeats.length; i++) {
    const [cx, cy, cz, ry] = crewSeats[i];
    const fig = new THREE.Group();
    fig.position.set(cx, cy, cz);
    fig.rotation.y = ry;
    const isStanding = i >= 8;

    const tunic = new THREE.Mesh(
      isStanding ? standingTunicGeo : seatedTunicGeo,
      tunicMats[i % tunicMats.length],
    );
    tunic.position.y = isStanding ? 0.72 : 0.36;
    const head = new THREE.Mesh(crewHeadGeo, skinMat);
    head.position.y = isStanding ? 1.24 : 0.78;
    const helm = new THREE.Mesh(crewHelmGeo, helmMat);
    helm.position.y = head.position.y + 0.02;
    fig.add(tunic, head, helm);

    if (isStanding) {
      const legL = new THREE.Mesh(crewLegGeo, darkWood);
      legL.position.set(-0.09, 0.21, 0);
      const legR = new THREE.Mesh(crewLegGeo, darkWood);
      legR.position.set(0.09, 0.21, 0);
      const spear = new THREE.Mesh(crewSpearGeo, oarWood);
      spear.position.set(0.26, 1.0, 0.06);
      spear.rotation.z = -0.08;
      fig.add(legL, legR, spear);
    } else {
      const armPivot = new THREE.Group();
      armPivot.position.set(cx < 0 ? -0.18 : 0.18, 0.52, 0.04);
      const arm = new THREE.Mesh(crewArmGeo, skinMat);
      arm.rotation.z = Math.PI * 0.4 * (cx < 0 ? 1 : -1);
      arm.position.set(cx < 0 ? -0.2 : 0.2, -0.05, 0.08);
      armPivot.add(arm);
      fig.add(armPivot);
      fig.userData.armPivot = armPivot;
    }

    fig.visible = i < Math.max(0, initialShields);
    hullGroup.add(fig);
    crewFigs.push(fig);
  }

  // Gunwale shield rack mounted cleanly on the raised outer side walls
  const shieldRack = new THREE.Group();
  const sTex = isPlayer ? textures.shieldPlayer : textures.shieldRaider;
  const sMat = makeMat(0xffffff, 0.6, 0.15, { map: sTex });
  for (let i = 0; i < 12; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const slot = Math.floor(i / 2);
    const z = 2.6 - slot * 1.04;
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 10), sMat);
    shield.rotation.z = Math.PI / 2;
    shield.position.set(side * (2.35 - Math.abs(z) * 0.1), 1.76, z);
    shield.visible = i < initialShields;
    shieldRack.add(shield);
  }
  hullGroup.add(shieldRack);

  // Articulated wooden landing gangplank (swings down onto harbour dock when a raider/player ship docks)
  const gangplank = new THREE.Group();
  gangplank.position.set(0, 1.38, 4.95);
  const plankDeck = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 4.2), darkWood);
  plankDeck.position.set(0, 0, 2.05);
  plankDeck.castShadow = true;
  plankDeck.receiveShadow = true;
  gangplank.add(plankDeck);
  for (const railX of [-0.72, 0.72]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.52, 4.2), woodMat);
    rail.position.set(railX, 0.26, 2.05);
    gangplank.add(rail);
  }
  for (let i = 0; i < 6; i++) {
    const cleat = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.06, 0.1), woodMat);
    cleat.position.set(0, 0.08, 0.45 + i * 0.65);
    gangplank.add(cleat);
  }
  gangplank.visible = false;
  hullGroup.add(gangplank);

  return {
    group,
    hullGroup,
    sailMesh,
    yardMesh,
    oarsL,
    oarsR,
    shieldRack,
    bannerFlag,
    crewFigs,
    gangplank,
    setGangplankOpen(open: boolean) {
      gangplank.visible = open;
      gangplank.rotation.x = open ? 0.24 : -0.9;
    },
    updateShieldCount(count: number) {
      const clamped = Math.max(0, Math.min(12, count));
      shieldRack.children.forEach((child, idx) => {
        child.visible = idx < clamped;
      });
    },
    updateCrewCount(count: number) {
      const clamped = Math.max(0, Math.min(crewFigs.length, count));
      crewFigs.forEach((fig, idx) => {
        fig.visible = idx < clamped;
      });
    },
    updateShipUpgrades(shipLevel: number, hullLv: number, cargoLv: number, sailLv: number, crewLv: number) {
      ironStrapsTier1.visible = hullLv >= 1;
      ironStrapsTier2.visible = hullLv >= 2;
      ironStrapsTier3.visible = hullLv >= 3;

      cargoTier1.visible = cargoLv >= 1;
      cargoTier2.visible = cargoLv >= 2;
      cargoTier3.visible = cargoLv >= 3;

      const sailWidthScale = 1 + sailLv * 0.07 + Math.max(0, shipLevel - 1) * 0.03;
      const sailHeightScale = 1 + sailLv * 0.05;
      sailMesh.scale.x = sailWidthScale;
      sailMesh.scale.y = sailHeightScale;
      yardMesh.scale.y = sailWidthScale;
      yardCaps.visible = sailLv >= 1 || shipLevel >= 2;
      yardCaps.position.x = 0;
      capL.position.x = -3.08 * sailWidthScale;
      capR.position.x = 3.08 * sailWidthScale;

      prowHorns.visible = shipLevel >= 2 || hullLv >= 2;
      crewUpgradeGroup.visible = crewLv >= 1;
    },
  };
}

export function buildFarmPlot(): FarmPlotRig {
  const group = new THREE.Group();
  const borderMat = makeMat(0x6e4b2a, 0.88, 0.02);
  const soilMat = makeMat(0x5c3e24, 0.95, 0.0);

  // Raised wooden garden frame
  const soil = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 2.4), soilMat);
  soil.position.y = 0.12;
  soil.receiveShadow = true;
  group.add(soil);

  const railN = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.34, 0.16), borderMat);
  railN.position.set(0, 0.17, -1.2);
  const railS = railN.clone();
  railS.position.z = 1.2;
  const railE = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 2.56), borderMat);
  railE.position.set(1.62, 0.17, 0);
  const railW = railE.clone();
  railW.position.x = -1.62;
  group.add(railN, railS, railE, railW);

  // Furrow ridges
  for (const fz of [-0.55, 0, 0.55]) {
    const furrow = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 0.22), soilMat);
    furrow.position.set(0, 0.26, fz);
    group.add(furrow);
  }

  // Green sprouts (planted/growing)
  const sproutGroup = new THREE.Group();
  const greenMat = makeMat(0x4b9a3c, 0.82, 0);
  for (let x = -1.0; x <= 1.0; x += 0.66) {
    for (let z = -0.55; z <= 0.55; z += 0.55) {
      const s = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 5), greenMat);
      s.position.set(x, 0.44, z);
      sproutGroup.add(s);
    }
  }
  sproutGroup.visible = false;
  group.add(sproutGroup);

  // Distinct ready crop meshes for all 5 varieties
  const readyGroups: Record<CropType, THREE.Group> = {
    wheat: new THREE.Group(),
    carrot: new THREE.Group(),
    barley: new THREE.Group(),
    tomato: new THREE.Group(),
    pumpkin: new THREE.Group(),
  };

  // Wheat: golden swaying sheaves
  const wheatMat = makeMat(0xe5b73a, 0.72, 0.05, { emissive: 0x3b2c04, emissiveIntensity: 0.2 });
  const leafMat = makeMat(0x528f34, 0.85, 0);
  for (let x = -1.0; x <= 1.0; x += 0.66) {
    for (let z = -0.55; z <= 0.55; z += 0.55) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.9, 5), leafMat);
      stalk.position.set(x, 0.66, z);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), wheatMat);
      head.position.set(x, 1.12, z);
      head.scale.set(0.95, 1.4, 0.95);
      readyGroups.wheat.add(stalk, head);
    }
  }

  // Carrots: feathery green fronds over bright orange poking roots
  const carrotMat = makeMat(0xe87b2b, 0.72, 0);
  const frondMat = makeMat(0x429137, 0.85, 0);
  for (let x = -1.0; x <= 1.0; x += 0.66) {
    for (let z = -0.55; z <= 0.55; z += 0.55) {
      const root = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 6), carrotMat);
      root.rotation.x = Math.PI;
      root.position.set(x, 0.34, z);
      for (const a of [0, 2.1, 4.2]) {
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 4), frondMat);
        frond.position.set(x + Math.cos(a) * 0.08, 0.56, z + Math.sin(a) * 0.08);
        frond.rotation.z = Math.cos(a) * 0.38;
        frond.rotation.x = Math.sin(a) * 0.38;
        readyGroups.carrot.add(frond);
      }
      readyGroups.carrot.add(root);
    }
  }

  // Barley: pale straw stalks with bearded nodding heads
  const barleyMat = makeMat(0xd9c77e, 0.75, 0.04);
  const barleyStemMat = makeMat(0x7a9945, 0.82, 0);
  for (let x = -1.0; x <= 1.0; x += 0.66) {
    for (let z = -0.55; z <= 0.55; z += 0.55) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.05, 5), barleyStemMat);
      stem.position.set(x, 0.72, z);
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.48, 5), barleyMat);
      ear.position.set(x + 0.08, 1.24, z);
      ear.rotation.z = -0.35;
      readyGroups.barley.add(stem, ear);
    }
  }

  // Tomatoes: staked leafy bushes dotted with red tomatoes
  const stakeMat = makeMat(0x7a5938, 0.9, 0);
  const bushMat = makeMat(0x366e2c, 0.84, 0);
  const tomatoMat = makeMat(0xd63b2f, 0.42, 0.05);
  for (let x = -0.95; x <= 0.95; x += 0.95) {
    for (let z = -0.5; z <= 0.5; z += 1.0) {
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.25, 5), stakeMat);
      stake.position.set(x, 0.82, z);
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), bushMat);
      bush.position.set(x, 0.78, z);
      readyGroups.tomato.add(stake, bush);
      for (const [ox, oy, oz] of [[0.24, 0.72, 0.18], [-0.22, 0.84, 0.16], [0.1, 0.96, -0.22], [-0.12, 0.62, -0.24]]) {
        const tom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), tomatoMat);
        tom.position.set(x + ox, oy, z + oz);
        readyGroups.tomato.add(tom);
      }
    }
  }

  // Pumpkins: broad vines and heavy ribbed orange gourds
  const pumpkinMat = makeMat(0xe06b1b, 0.62, 0.02);
  const vineLeafMat = makeMat(0x396b27, 0.88, 0);
  const stemPMat = makeMat(0x4d5928, 0.9, 0);
  for (const [px, pz, sc] of [[-0.85, -0.35, 1.0], [0.25, 0.35, 1.12], [0.95, -0.32, 0.9], [-0.45, 0.55, 0.78]]) {
    const gourd = new THREE.Mesh(new THREE.SphereGeometry(0.32 * sc, 8, 7), pumpkinMat);
    gourd.scale.set(1.22, 0.82, 1.18);
    gourd.position.set(px, 0.44 * sc, pz);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.2 * sc, 5), stemPMat);
    stem.position.set(px, 0.72 * sc, pz);
    stem.rotation.z = 0.25;
    const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24 * sc, 0), vineLeafMat);
    leaf.scale.set(1.3, 0.35, 1.2);
    leaf.position.set(px + 0.32, 0.31, pz + 0.16);
    readyGroups.pumpkin.add(gourd, stem, leaf);
  }

  for (const key of Object.keys(readyGroups) as CropType[]) {
    readyGroups[key].visible = false;
    group.add(readyGroups[key]);
  }

  const godSeedGroup = new THREE.Group();
  const godTrunkMat = makeMat(0x6e4f28, 0.78, 0.08);
  const godLeafMat = makeMat(0x34d399, 0.55, 0.15, { emissive: 0x0f766e, emissiveIntensity: 0.45 });
  const godFruitMat = makeMat(0xfbbf24, 0.25, 0.65, { emissive: 0xd97706, emissiveIntensity: 0.55 });
  const gStem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 1.35, 7), godTrunkMat);
  gStem.position.y = 0.85;
  const gCrown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), godLeafMat);
  gCrown.position.y = 1.65;
  gCrown.scale.set(1.15, 0.92, 1.15);
  godSeedGroup.add(gStem, gCrown);
  for (const [fx, fy, fz] of [[0.42, 1.55, 0.32], [-0.4, 1.72, 0.28], [0.1, 1.92, -0.35], [-0.28, 1.48, -0.36]]) {
    const gf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), godFruitMat);
    gf.position.set(fx, fy, fz);
    godSeedGroup.add(gf);
  }
  godSeedGroup.visible = false;
  group.add(godSeedGroup);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 2.02, 20),
    new THREE.MeshBasicMaterial({ color: 0xf4c44e, side: THREE.DoubleSide, transparent: true, opacity: 0.65 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  ring.visible = false;
  group.add(ring);

  return {
    group,
    soilMat,
    sproutGroup,
    readyGroups,
    ring,
    setStage(stage: CropStage, progress: number, cropType: CropType = 'wheat') {
      const isGod = (group.userData as { isGodSeed?: boolean }).isGodSeed === true;
      soilMat.color.setHex(
        isGod ? (stage === 'planted' ? 0x4b422d : 0x2d4a3a) : stage === 'watered' ? 0x382414 : stage === 'ready' ? 0x4b331c : 0x624227,
      );
      if (isGod) {
        sproutGroup.visible = stage !== 'ready';
        if (sproutGroup.visible) {
          const sc = 0.65 + progress * 1.15;
          sproutGroup.scale.set(1.1, sc, 1.1);
        }
        godSeedGroup.visible = stage === 'ready' || (stage === 'watered' && progress >= 0.45);
        godSeedGroup.scale.setScalar(stage === 'ready' ? 1.0 : 0.6 + progress * 0.4);
        for (const key of Object.keys(readyGroups) as CropType[]) {
          readyGroups[key].visible = false;
        }
        (ring.material as THREE.MeshBasicMaterial).color.setHex(0x34d399);
        ring.visible = stage === 'ready';
        return;
      }
      godSeedGroup.visible = false;
      (ring.material as THREE.MeshBasicMaterial).color.setHex(0xf4c44e);
      sproutGroup.visible = stage === 'planted' || stage === 'watered';
      if (sproutGroup.visible) {
        const sc = stage === 'planted' ? 0.55 : 0.65 + progress * 0.95;
        sproutGroup.scale.set(1, sc, 1);
      }
      for (const key of Object.keys(readyGroups) as CropType[]) {
        readyGroups[key].visible = stage === 'ready' && key === cropType;
      }
      ring.visible = stage === 'ready';
    },
  };
}

export interface HarvestBasketRig {
  group: THREE.Group;
  hitProxy: THREE.Mesh;
  setBuilt(built: boolean): void;
  setCount(count: number, max?: number): void;
}

export function buildHarvestBasket(textures: GameTextures, kind: 'crop' | 'egg'): HarvestBasketRig {
  const group = new THREE.Group();

  const wickerMat = makeMat(kind === 'egg' ? 0xb88b4e : 0x9b6d38, 0.92, 0.02, { map: textures.wood });
  const rimMat = makeMat(kind === 'egg' ? 0x8e6432 : 0x6f4820, 0.88, 0.04);
  const darkInnerMat = makeMat(0x4a3118, 0.96, 0.0);
  const strawMat = makeMat(0xe5c158, 0.94, 0.02);
  const strawDarkMat = makeMat(0xc89d3b, 0.94, 0.02);

  // Subtle woven base mat / plank collar so basket sits firmly grounded
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.12, 0.1, 14), makeMat(0x523b24, 0.92, 0.02));
  pad.position.y = 0.05;
  pad.receiveShadow = true;
  group.add(pad);

  // Main wide tapered woven basket body (slightly larger so clearly readable in yard!)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.68, 0.82, 14, 1, true), wickerMat);
  body.material.side = THREE.DoubleSide;
  body.position.y = 0.51;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Solid bottom floor inside basket
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.67, 14), darkInnerMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.14;
  group.add(floor);

  // Horizontal woven wicker bands & sturdy top rim
  for (const [y, r, thick] of [
    [0.24, 0.72, 0.042],
    [0.48, 0.8, 0.04],
    [0.72, 0.88, 0.04],
    [0.92, 0.93, 0.068],
  ] as [number, number, number][]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, thick, 6, 18), y > 0.85 ? rimMat : wickerMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = y;
    band.castShadow = y > 0.85;
    group.add(band);
  }

  // Twin curved carrying handles on opposite sides
  for (const side of [-1, 1]) {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 6, 10, Math.PI), rimMat);
    handle.position.set(side * 0.92, 0.92, 0);
    handle.rotation.z = side * -Math.PI / 2;
    handle.rotation.y = Math.PI / 2;
    handle.castShadow = true;
    group.add(handle);
  }

  // Fill contents group
  const fillGroup = new THREE.Group();
  group.add(fillGroup);
  const itemMeshes: THREE.Mesh[] = [];

  if (kind === 'egg') {
    // Lush golden straw bed inside the basket + crisp straw stalks spilling over rim
    const strawBed = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.68, 0.56, 12), strawMat);
    strawBed.position.y = 0.44;
    strawBed.receiveShadow = true;
    group.add(strawBed);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const stalk = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.032, 0.58 + (i % 3) * 0.14),
        i % 2 === 0 ? strawMat : strawDarkMat,
      );
      const rad = 0.48 + (i % 3) * 0.15;
      stalk.position.set(Math.cos(a) * rad, 0.72 + (i % 2) * 0.05, Math.sin(a) * rad);
      stalk.rotation.set((i % 3 - 1) * 0.25, a + 0.5, (i % 2 - 0.5) * 0.35);
      group.add(stalk);
    }
    // 20 low-poly cream/warm-brown eggs visually stacking as count grows 0..200
    const eggMatWhite = makeMat(0xf7f0df, 0.48, 0.04);
    const eggMatBrown = makeMat(0xdcb888, 0.52, 0.04);
    for (let i = 0; i < 20; i++) {
      const layer = i < 9 ? 0 : i < 16 ? 1 : 2;
      const idx = i < 9 ? i : i < 16 ? i - 9 : i - 16;
      const total = layer === 0 ? 9 : layer === 1 ? 7 : 4;
      const r = layer === 0 ? (idx === 0 ? 0 : 0.42) : layer === 1 ? 0.28 : 0.14;
      const a = layer === 0 && idx === 0 ? 0 : (idx / (layer === 0 ? total - 1 : total)) * Math.PI * 2 + layer * 0.6;
      const egg = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 7, 6),
        i % 3 === 0 ? eggMatBrown : eggMatWhite,
      );
      egg.scale.set(0.88, 1.18, 0.88);
      egg.position.set(Math.cos(a) * r, 0.8 + layer * 0.16, Math.sin(a) * r);
      egg.rotation.set((i % 3 - 1) * 0.45, a, (i % 2 - 0.5) * 0.4);
      egg.visible = false;
      egg.castShadow = true;
      fillGroup.add(egg);
      itemMeshes.push(egg);
    }
  } else {
    // Earthy crop bundle pile filling up with wheat/barley sheaves, turnips, carrots & pumpkins
    const bundlePalette = [0xd8b24c, 0xc98932, 0xe0702c, 0x8f56a0, 0x5ea142, 0xd9483b];
    for (let i = 0; i < 18; i++) {
      const layer = i < 8 ? 0 : i < 14 ? 1 : 2;
      const idx = i < 8 ? i : i < 14 ? i - 8 : i - 14;
      const total = layer === 0 ? 8 : layer === 1 ? 6 : 4;
      const r = layer === 0 ? (idx === 0 ? 0 : 0.46) : layer === 1 ? 0.34 : 0.18;
      const a = layer === 0 && idx === 0 ? 0 : (idx / (layer === 0 ? total - 1 : total)) * Math.PI * 2 + layer * 0.7;
      const color = bundlePalette[i % bundlePalette.length];
      const geo =
        i % 3 === 0
          ? new THREE.DodecahedronGeometry(0.24, 0)
          : new THREE.CylinderGeometry(0.18, 0.14, 0.36, 7);
      const crop = new THREE.Mesh(geo, makeMat(color, 0.84, 0.02));
      crop.position.set(Math.cos(a) * r, 0.58 + layer * 0.24, Math.sin(a) * r);
      crop.rotation.set(0.2 * (i % 3 - 1), a, 0.25 * (i % 2 - 0.5));
      crop.visible = false;
      crop.castShadow = true;
      fillGroup.add(crop);
      itemMeshes.push(crop);
    }
  }

  // Subtle glowing amber ground ring so players spot the basket clearly
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.18, 1.32, 24),
    new THREE.MeshBasicMaterial({
      color: kind === 'egg' ? 0xf2d16b : 0x76d66b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.42,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  group.add(ring);

  // Invisible hit proxy for tap/interact
  const hitProxy = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 1.7, 2.3),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitProxy.position.y = 0.85;
  group.add(hitProxy);

  return {
    group,
    hitProxy,
    setBuilt(built: boolean) {
      group.visible = built;
      hitProxy.visible = built;
    },
    setCount(count: number, max = 200) {
      const ratio = Math.max(0, Math.min(1, count / Math.max(1, max)));
      const showCount = count <= 0 ? 0 : Math.max(1, Math.ceil(ratio * itemMeshes.length));
      for (let i = 0; i < itemMeshes.length; i++) {
        itemMeshes[i].visible = i < showCount;
      }
      const rMat = ring.material as THREE.MeshBasicMaterial;
      rMat.color.setHex(count >= max ? 0xff7b3a : kind === 'egg' ? 0xf2d16b : 0x76d66b);
      rMat.opacity = count > 0 ? 0.58 : 0.28;
    },
  };
}

export function buildWell(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const stone = makeMat(0x889096, 0.88, 0.05, { map: textures.stone });
  const wood = makeMat(0x6b472a, 0.85, 0.03);
  const water = makeMat(0x2f7ea6, 0.22, 0.35);

  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.42, 1.05, 10), stone);
  ring.position.y = 0.52;
  ring.castShadow = true;
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.2, 10), water);
  pool.position.y = 0.98;
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 0.2), wood);
  postL.position.set(-1.12, 1.65, 0);
  const postR = postL.clone();
  postR.position.x = 1.12;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.25, 4), makeMat(0x8f7744, 0.9, 0));
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 3.2;
  roof.castShadow = true;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.35, 6), wood);
  bar.rotation.z = Math.PI / 2;
  bar.position.y = 2.15;
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.38, 8), wood);
  bucket.position.set(0, 1.45, 0);

  g.add(ring, pool, postL, postR, roof, bar, bucket);
  return g;
}

export function buildMarketStall(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x785332, 0.85, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x4b331e, 0.88, 0.02);
  const awning = makeMat(0xffffff, 0.85, 0, { map: textures.awning, side: THREE.DoubleSide });

  const counter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.15, 1.4), wood);
  counter.position.set(0, 0.58, 0);
  counter.castShadow = true;
  counter.receiveShadow = true;

  for (const sx of [-2.0, 2.0]) {
    for (const sz of [-0.55, 0.55]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.8, 0.18), darkWood);
      p.position.set(sx, 1.4, sz);
      g.add(p);
    }
  }

  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 2.3), awning);
  roof.position.set(0, 2.88, 0.12);
  roof.rotation.x = 0.22;
  roof.castShadow = true;

  // Produce crates on counter
  const goldCrate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.6), makeMat(0xe0b23c, 0.72, 0));
  goldCrate.position.set(-1.1, 1.35, 0);
  const meatCrate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.6), makeMat(0xb64a3e, 0.78, 0));
  meatCrate.position.set(0, 1.33, 0);
  const hideCrate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.34, 0.6), makeMat(0x8e6b4a, 0.88, 0));
  hideCrate.position.set(1.1, 1.32, 0);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.5, 2.8, 22),
    new THREE.MeshBasicMaterial({ color: 0xf4c44e, side: THREE.DoubleSide, transparent: true, opacity: 0.45 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.08, 1.2);

  g.add(counter, roof, goldCrate, meatCrate, hideCrate, ring);
  return g;
}

export function buildAnimal(textures: GameTextures, kind: AnimalKind): AnimalRig {
  const group = new THREE.Group();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(kind === 'bear' ? 2.8 : kind === 'deer' ? 2.4 : 2.0, kind === 'bear' ? 1.9 : kind === 'deer' ? 1.6 : 1.4),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: kind === 'bear' ? 0.56 : 0.48,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  const coatHex = kind === 'bear' ? 0x4b3322 : kind === 'boar' ? 0x523929 : kind === 'wolf' ? 0x676f78 : 0xa37448;
  const bellyHex = kind === 'bear' ? 0x6d4e35 : kind === 'boar' ? 0x3b2a1f : kind === 'wolf' ? 0xadb4ba : 0xdcc4a0;
  const bodyMat = makeMat(coatHex, 0.86, 0.02);
  const bellyMat = makeMat(bellyHex, 0.9, 0.0);
  const accentMat = makeMat(kind === 'boar' ? 0xf2ead6 : kind === 'bear' ? 0x261c15 : 0x2f251d, 0.55, 0.05);
  const noseMat = makeMat(0x1f1c1a, 0.4, 0.15);

  const body = new THREE.Group();
  const bodyY = kind === 'bear' ? 1.02 : kind === 'deer' ? 1.18 : kind === 'wolf' ? 0.9 : 0.72;
  body.position.y = bodyY;
  group.add(body);

  // Sculpted rounded torso (capsule + haunch/chest spheres — zero boxy cubes!)
  const torsoRadius = kind === 'bear' ? 0.54 : kind === 'deer' ? 0.36 : kind === 'wolf' ? 0.28 : 0.42;
  const torsoLen = kind === 'bear' ? 1.18 : kind === 'deer' ? 1.0 : kind === 'wolf' ? 0.92 : 0.72;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(torsoRadius, torsoLen, 6, 10), bodyMat);
  torso.rotation.x = Math.PI / 2;
  torso.scale.set(kind === 'bear' ? 1.12 : kind === 'boar' ? 1.08 : 0.92, 1.0, kind === 'boar' ? 0.95 : 1.08);
  torso.castShadow = true;
  body.add(torso);

  // Subtle underbelly tone
  const belly = new THREE.Mesh(
    new THREE.CapsuleGeometry(torsoRadius * 0.72, torsoLen * 0.8, 4, 8),
    bellyMat,
  );
  belly.rotation.x = Math.PI / 2;
  belly.position.set(0, -torsoRadius * 0.34, 0);
  body.add(belly);

  // Rounded chest / shoulder hump
  const chest = new THREE.Mesh(new THREE.SphereGeometry(torsoRadius * 1.06, 10, 8), bodyMat);
  chest.position.set(0, kind === 'bear' ? 0.16 : kind === 'boar' ? 0.1 : 0.06, torsoLen * 0.44);
  chest.scale.set(kind === 'bear' ? 1.05 : 0.95, kind === 'bear' ? 1.14 : kind === 'boar' ? 1.08 : 1.0, 0.96);
  chest.castShadow = true;
  body.add(chest);

  // Sculpted shoulder muscle contours & dorsal neck bridge
  for (const s of [-1, 1]) {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(torsoRadius * 0.56, 8, 7), bodyMat);
    sh.position.set(s * torsoRadius * 0.58, -0.02, torsoLen * 0.36);
    sh.scale.set(0.75, 1.1, 0.92);
    body.add(sh);
  }

  // Rounded rump
  const rump = new THREE.Mesh(new THREE.SphereGeometry(torsoRadius * 1.0, 10, 8), bodyMat);
  rump.position.set(0, 0.02, -torsoLen * 0.42);
  rump.scale.set(1.02, 1.04, 0.95);
  rump.castShadow = true;
  body.add(rump);

  // Sculpted neck, head, snout, eyes & species features
  const headGroup = new THREE.Group();
  if (kind === 'deer') {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.27, 0.82, 8), bodyMat);
    neck.position.set(0, 0.38, 0.68);
    neck.rotation.x = 0.32;
    neck.castShadow = true;
    body.add(neck);
    headGroup.position.set(0, 0.78, 0.92);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), bodyMat);
    skull.scale.set(0.88, 0.9, 1.15);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 8), bellyMat);
    snout.rotation.x = Math.PI * 0.56;
    snout.position.set(0, -0.05, 0.32);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), noseMat);
    nose.position.set(0, -0.06, 0.5);
    headGroup.add(skull, snout, nose);

    // Rounded leaf ears
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), bodyMat);
      ear.scale.set(0.55, 1.45, 0.75);
      ear.position.set(s * 0.22, 0.16, -0.04);
      ear.rotation.z = s * -0.58;
      headGroup.add(ear);
    }

    // Branching sculpted antlers
    for (const s of [-1, 1]) {
      const mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.1, 0.18, -0.04),
        new THREE.Vector3(s * 0.28, 0.48, -0.02),
        new THREE.Vector3(s * 0.4, 0.82, 0.14),
      ]);
      const mainAnt = new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 8, 0.035, 5, false), accentMat);
      const tineCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.26, 0.44, -0.01),
        new THREE.Vector3(s * 0.42, 0.62, -0.18),
      ]);
      const tine = new THREE.Mesh(new THREE.TubeGeometry(tineCurve, 5, 0.024, 5, false), accentMat);
      const tine2 = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.24, 5), accentMat);
      tine2.position.set(s * 0.3, 0.66, 0.16);
      tine2.rotation.x = 0.45;
      headGroup.add(mainAnt, tine, tine2);
    }

    // Cute white-tipped deer tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.14, 7, 7), accentMat);
    tail.scale.set(0.75, 1.15, 0.7);
    tail.position.set(0, 0.12, -0.78);
    body.add(tail);
  } else if (kind === 'boar') {
    headGroup.position.set(0, 0.08, 0.68);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), bodyMat);
    skull.scale.set(1.02, 0.9, 1.18);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.38, 8), bellyMat);
    snout.rotation.x = Math.PI * 0.5;
    snout.position.set(0, -0.06, 0.36);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 8), makeMat(0x7c5347, 0.75, 0));
    disc.rotation.x = Math.PI * 0.5;
    disc.position.set(0, -0.06, 0.55);
    headGroup.add(skull, snout, disc);

    // Ridge bristles along spine
    const ridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.85, 4, 6), bellyMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, 0.42, 0.02);
    body.add(ridge);

    // Curved ivory tusks
    for (const s of [-1, 1]) {
      const tuskCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.13, -0.1, 0.32),
        new THREE.Vector3(s * 0.25, -0.02, 0.46),
        new THREE.Vector3(s * 0.26, 0.14, 0.44),
      ]);
      const tusk = new THREE.Mesh(new THREE.TubeGeometry(tuskCurve, 6, 0.036, 5, false), accentMat);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 6), bodyMat);
      ear.position.set(s * 0.24, 0.26, -0.05);
      ear.rotation.z = s * -0.4;
      headGroup.add(tusk, ear);
    }
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 5), bellyMat);
    tail.position.set(0, 0.12, -0.72);
    tail.rotation.x = -0.8;
    body.add(tail);
  } else if (kind === 'bear') {
    // Sculpted Forest Brown Bear — thick shoulder hump, broad skull, round ears, tapered muzzle & claws
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), bodyMat);
    hump.position.set(0, 0.44, 0.42);
    hump.scale.set(1.06, 0.72, 1.02);
    hump.castShadow = true;
    body.add(hump);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.52, 9), bodyMat);
    neck.rotation.x = Math.PI * 0.38;
    neck.position.set(0, 0.24, 0.76);
    body.add(neck);

    headGroup.position.set(0, 0.34, 0.98);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), bodyMat);
    skull.scale.set(1.06, 0.94, 1.06);
    const muzzle = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.22, 5, 8), bellyMat);
    muzzle.rotation.x = Math.PI * 0.52;
    muzzle.position.set(0, -0.08, 0.32);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.085, 7, 6), noseMat);
    nose.position.set(0, -0.05, 0.52);
    headGroup.add(skull, muzzle, nose);

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.105, 7, 6), bodyMat);
      ear.scale.set(0.85, 0.95, 0.58);
      ear.position.set(s * 0.26, 0.28, -0.04);
      const innerEar = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), bellyMat);
      innerEar.position.set(s * 0.26, 0.28, 0.01);
      const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 6, 5),
        makeMat(0x2a180d, 0.2, 0.2),
      );
      eye.position.set(s * 0.14, 0.08, 0.28);
      const brow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), bodyMat);
      brow.position.set(s * 0.14, 0.15, 0.24);
      brow.scale.set(1.2, 0.65, 0.8);
      headGroup.add(ear, innerEar, eye, brow);
    }

    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.13, 6, 6), bodyMat);
    tail.position.set(0, 0.06, -0.92);
    body.add(tail);
  } else {
    // Sculpted Wolf
    const ruff = new THREE.Mesh(new THREE.SphereGeometry(0.31, 9, 8), bellyMat);
    ruff.position.set(0, 0.12, 0.54);
    ruff.scale.set(0.95, 0.92, 0.82);
    body.add(ruff);

    headGroup.position.set(0, 0.26, 0.78);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), bodyMat);
    skull.scale.set(0.96, 0.86, 1.08);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 8), bellyMat);
    snout.rotation.x = Math.PI * 0.52;
    snout.position.set(0, -0.04, 0.3);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), noseMat);
    nose.position.set(0, -0.04, 0.5);
    headGroup.add(skull, snout, nose);

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 6), bodyMat);
      ear.position.set(s * 0.15, 0.24, -0.02);
      ear.rotation.z = s * -0.15;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 5, 5), makeMat(0xf0b83e, 0.2, 0, { emissive: 0x996508, emissiveIntensity: 0.5 }));
      eye.position.set(s * 0.1, 0.06, 0.2);
      headGroup.add(ear, eye);
    }

    // Lush tapered bushy tail
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, -0.62),
      new THREE.Vector3(0, -0.08, -0.96),
      new THREE.Vector3(0, -0.18, -1.24),
    ]);
    const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 7, 0.11, 6, false), bodyMat);
    tail.scale.set(0.85, 0.85, 1.0);
    body.add(tail);
  }
  body.add(headGroup);

  // Tapered organic legs with rounded upper haunches & hooves/paws/claws
  const legs: THREE.Group[] = [];
  const legLen = kind === 'bear' ? 0.78 : kind === 'deer' ? 0.96 : kind === 'wolf' ? 0.72 : 0.52;
  const legOffsets: [number, number][] = [
    [-torsoRadius * 0.62, torsoLen * 0.44],
    [torsoRadius * 0.62, torsoLen * 0.44],
    [-torsoRadius * 0.62, -torsoLen * 0.42],
    [torsoRadius * 0.62, -torsoLen * 0.42],
  ];
  for (const [lx, lz] of legOffsets) {
    const leg = new THREE.Group();
    leg.position.set(lx, -0.14, lz);
    const thighR = kind === 'bear' ? 0.22 : kind === 'deer' ? 0.13 : 0.12;
    const thigh = new THREE.Mesh(new THREE.SphereGeometry(thighR, 7, 6), bodyMat);
    thigh.scale.set(0.88, 1.25, 1.04);
    thigh.position.y = -0.1;
    const shin = new THREE.Mesh(
      new THREE.CylinderGeometry(
        kind === 'bear' ? 0.155 : kind === 'deer' ? 0.075 : 0.082,
        kind === 'bear' ? 0.125 : 0.052,
        legLen,
        7,
      ),
      bodyMat,
    );
    shin.position.y = -legLen * 0.5;
    shin.castShadow = true;
    const hoof = new THREE.Mesh(
      new THREE.CylinderGeometry(
        kind === 'bear' ? 0.135 : 0.055,
        kind === 'bear' ? 0.15 : 0.068,
        kind === 'bear' ? 0.12 : 0.1,
        7,
      ),
      accentMat,
    );
    hoof.position.y = -legLen + 0.02;
    leg.add(thigh, shin, hoof);
    if (kind === 'bear') {
      for (const cOff of [-0.07, 0, 0.07]) {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.12, 4), makeMat(0xded5c5, 0.4, 0.1));
        claw.rotation.x = Math.PI * 0.48;
        claw.position.set(cOff, -legLen + 0.01, 0.15);
        leg.add(claw);
      }
    }
    body.add(leg);
    legs.push(leg);
  }

  const hpBar = new THREE.Mesh(
    new THREE.PlaneGeometry(kind === 'bear' ? 1.45 : 1.15, 0.14),
    new THREE.MeshBasicMaterial({ color: 0x16191e, side: THREE.DoubleSide }),
  );
  hpBar.position.set(0, bodyY + (kind === 'bear' ? 1.55 : kind === 'deer' ? 1.65 : 1.1), 0);
  const hpBarFill = new THREE.Mesh(
    new THREE.PlaneGeometry(kind === 'bear' ? 1.36 : 1.06, 0.085),
    new THREE.MeshBasicMaterial({ color: kind === 'wolf' || kind === 'bear' ? 0xe05544 : 0xdcb244, side: THREE.DoubleSide }),
  );
  hpBarFill.position.z = 0.01;
  hpBar.add(hpBarFill);
  hpBar.visible = false;
  group.add(hpBar);

  return {
    group,
    body,
    legs,
    hpBar,
    hpBarFill,
    setHitFlash(active: boolean) {
      bodyMat.emissive.setHex(active ? 0xffffff : 0x000000);
      bodyMat.emissiveIntensity = active ? 0.45 : 0;
    },
  };
}

export function buildMagicScrollMesh(): { group: THREE.Group; scroll: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const stoneMat = makeMat(0x525861, 0.92, 0.05);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.88, 1.05, 8), stoneMat);
  pedestal.position.y = 0.52;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.85, 0.06, 6, 20),
    makeMat(0x60a5fa, 0.2, 0.4, { emissive: 0x38bdf8, emissiveIntensity: 1.2 }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.48;
  group.add(ring);

  const scroll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.68, 10),
    makeMat(0xf5e8c8, 0.55, 0.08, { emissive: 0x818cf8, emissiveIntensity: 0.75 }),
  );
  scroll.rotation.z = 0.35;
  scroll.position.y = 1.52;
  scroll.castShadow = true;
  group.add(scroll);

  const capMat = makeMat(0xd4a23a, 0.25, 0.85);
  for (const s of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 10), capMat);
    cap.position.y = s * 0.36;
    scroll.add(cap);
  }

  return { group, scroll, ring };
}

export function buildStashChest(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 2.2),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.46,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  g.add(shadow);

  const wood = makeMat(0x704624, 0.78, 0.05, { map: textures.wood });
  const iron = makeMat(0x4f5961, 0.4, 0.8);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.05, 1.15), wood);
  box.position.y = 0.52;
  box.castShadow = true;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.92, 10, 1, false, 0, Math.PI), wood);
  lid.rotation.z = Math.PI / 2;
  lid.position.y = 1.02;
  const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.12, 1.22), iron);
  strapL.position.set(-0.62, 0.56, 0);
  const strapR = strapL.clone();
  strapR.position.x = 0.62;
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.16), makeMat(0xe0ae48, 0.3, 0.85));
  lock.position.set(0, 0.78, 0.6);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 1.66, 22),
    new THREE.MeshBasicMaterial({ color: 0x6dd18a, side: THREE.DoubleSide, transparent: true, opacity: 0.55 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;

  g.add(box, lid, strapL, strapR, lock, ring);
  return g;
}

export function buildGrassTuft(colorHex = 0x4d7434): THREE.Group {
  const g = new THREE.Group();
  const mat = makeSharedMat(colorHex, 0.92, 0);
  for (let i = 0; i < 3; i++) {
    const h = 0.42 + (i % 2) * 0.16;
    const blade = new THREE.Mesh(sharedGeo(`grass_blade_${i % 2}`, () => new THREE.ConeGeometry(0.11, h, 4)), mat);
    blade.position.set((i - 1) * 0.14, 0.2, (i % 2) * 0.1);
    blade.rotation.z = (i - 1) * 0.28;
    g.add(blade);
  }
  return g;
}

export function buildPebble(scale = 1): THREE.Mesh {
  const m = new THREE.Mesh(
    sharedGeo('pebble_base', () => new THREE.DodecahedronGeometry(0.32, 0)),
    makeSharedMat(0x889094, 0.9, 0.02, true),
  );
  m.scale.set(1.2 * scale, 0.58 * scale, 0.95 * scale);
  return m;
}

export function buildLonghouse(textures: GameTextures, owner: Faction): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x755234, 0.85, 0.04, { map: textures.wood });
  const thatch = makeMat(owner === 'kingdom' ? 0x5c6870 : 0x917843, 0.92, 0.02);
  const trim = makeMat(0x3f2b1c, 0.88, 0.05);
  const glow = new THREE.MeshBasicMaterial({ color: 0xffbe55 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.3, 8.8), wood);
  base.position.y = 1.15;
  base.castShadow = true;
  base.receiveShadow = true;

  const roofShape = new THREE.Shape();
  // Explicit CCW winding so outward face normals shade properly day & night
  roofShape.moveTo(-3.4, 0);
  roofShape.lineTo(3.4, 0);
  roofShape.lineTo(0, 2.8);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 9.8, bevelEnabled: false });
  roofGeo.translate(0, 0, -4.9);
  roofGeo.computeVertexNormals();
  const roof = new THREE.Mesh(roofGeo, thatch);
  roof.position.y = 2.15;
  roof.castShadow = true;
  roof.receiveShadow = true;

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 10.2), trim);
  ridge.position.y = 5.0;

  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.25), trim);
  doorFrame.position.set(0, 0.95, 4.42);
  const doorGlow = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.5, 0.14), glow);
  doorGlow.position.set(0, 0.82, 4.5);

  g.add(base, roof, ridge, doorFrame, doorGlow);
  return g;
}

export function buildWatchtower(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const stone = makeMat(0x889096, 0.85, 0.05, { map: textures.stone });
  const wood = makeMat(0x63442a, 0.86, 0.03, { map: textures.wood });
  const roofMat = makeMat(0x3a434a, 0.78, 0.12);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 2.15, 7.2, 8), stone);
  shaft.position.y = 3.6;
  shaft.castShadow = true;
  shaft.receiveShadow = true;

  const platform = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 4.4), wood);
  platform.position.y = 7.3;
  platform.castShadow = true;

  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.3, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 9.4;
  roof.castShadow = true;

  for (const sx of [-1.75, 1.75]) {
    for (const sz of [-1.75, 1.75]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.8, 0.24), wood);
      post.position.set(sx, 8.2, sz);
      g.add(post);
    }
  }
  g.add(shaft, platform, roof);
  return g;
}

export function buildTreasureChest(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  g.add(shadow);

  const wood = makeMat(0x6c4121, 0.75, 0.06);
  const gold = makeMat(0xf0bd45, 0.24, 0.92, { emissive: 0x6b4705, emissiveIntensity: 0.35 });

  const box = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.85, 0.95), wood);
  box.position.y = 0.425;
  box.castShadow = true;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 1.46, 8, 1, false, 0, Math.PI), wood);
  lid.rotation.z = Math.PI / 2;
  lid.position.y = 0.84;
  const bandL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 1.02), gold);
  bandL.position.set(-0.46, 0.46, 0);
  const bandR = bandL.clone();
  bandR.position.x = 0.46;
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.14), gold);
  lock.position.set(0, 0.68, 0.5);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.26, 20),
    new THREE.MeshBasicMaterial({ color: 0xf4c44e, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;

  g.add(box, lid, bandL, bandR, lock, ring);
  return g;
}

export function buildBannerPole(owner: Faction): BannerRig {
  const group = new THREE.Group();
  const poleMat = makeMat(0x5b3f28, 0.82, 0.08);
  const goldMat = makeMat(0xdca93b, 0.28, 0.88);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 8.2, 7), poleMat);
  pole.position.y = 4.1;
  pole.castShadow = true;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), goldMat);
  finial.position.y = 8.3;

  const flagMat = makeMat(FACTION_COLORS[owner].flag, 0.78, 0.02, { side: THREE.DoubleSide });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.8, 3, 1), flagMat);
  flag.position.set(1.65, 7.1, 0);
  flag.castShadow = true;

  const baseStone = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 0.5, 8), makeMat(0x6d757a, 0.88, 0.05));
  baseStone.position.y = 0.25;

  group.add(baseStone, pole, finial, flag);

  return {
    group,
    flag,
    setOwner(newOwner: Faction) {
      flagMat.color.setHex(FACTION_COLORS[newOwner].flag);
    },
  };
}

export function buildPineTree(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = makeSharedMat(0x5b3e28, 0.9, 0.02);
  const leafMat = makeSharedMat(0x2f5a30, 0.88, 0.02);
  const trunk = new THREE.Mesh(sharedGeo('pine_trunk', () => new THREE.CylinderGeometry(0.22, 0.34, 2.2, 6)), trunkMat);
  trunk.position.y = 1.1;
  trunk.castShadow = true;
  const c1 = new THREE.Mesh(sharedGeo('pine_c1', () => new THREE.ConeGeometry(2.1, 3.0, 7)), leafMat);
  c1.position.y = 2.9;
  c1.castShadow = true;
  const c2 = new THREE.Mesh(sharedGeo('pine_c2', () => new THREE.ConeGeometry(1.6, 2.6, 7)), leafMat);
  c2.position.y = 4.55;
  c2.castShadow = true;
  const c3 = new THREE.Mesh(sharedGeo('pine_c3', () => new THREE.ConeGeometry(1.0, 2.1, 7)), leafMat);
  c3.position.y = 6.0;
  c3.castShadow = true;
  g.add(trunk, c1, c2, c3);
  g.scale.setScalar(scale);
  return g;
}

export function buildDock(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x7c5938, 0.84, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x4f3824, 0.88, 0.02);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.36, 12.2), wood);
  deck.position.set(0, 1.05, 5.5);
  deck.castShadow = true;
  deck.receiveShadow = true;
  g.add(deck);

  for (const sx of [-1.95, 1.95]) {
    for (const sz of [1.2, 4.8, 8.4, 11.2]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.2, 6), darkWood);
      post.position.set(sx, 0.35, sz);
      post.castShadow = true;
      g.add(post);
    }
  }
  return g;
}

export interface HarborDockZoneRig {
  group: THREE.Group;
  ringMat: THREE.MeshBasicMaterial;
  fillMat: THREE.MeshBasicMaterial;
  buoys: THREE.Group[];
  beaconMats: THREE.MeshBasicMaterial[];
}

export function buildHarborDockZone(radius = 8.5): HarborDockZoneRig {
  const group = new THREE.Group();

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.85, radius, 40), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.22;
  group.add(ring);

  const innerGoldRing = new THREE.Mesh(
    new THREE.RingGeometry(radius - 1.35, radius - 1.05, 40),
    new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  innerGoldRing.rotation.x = -Math.PI / 2;
  innerGoldRing.position.y = 0.2;
  group.add(innerGoldRing);

  const fillMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const fill = new THREE.Mesh(new THREE.CircleGeometry(radius - 0.85, 32), fillMat);
  fill.rotation.x = -Math.PI / 2;
  fill.position.y = 0.16;
  group.add(fill);

  const woodMat = makeMat(0x6e4f32, 0.85, 0.04);
  const goldBandMat = makeMat(0xeab308, 0.35, 0.72);
  const buoys: THREE.Group[] = [];
  const beaconMats: THREE.MeshBasicMaterial[] = [];

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const b = new THREE.Group();
    b.position.set(Math.cos(a) * radius, 0.1, Math.sin(a) * radius);

    const floatBody = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.78, 8), woodMat);
    floatBody.position.y = 0.18;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.54, 0.16, 8), goldBandMat);
    band.position.y = 0.32;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.35, 6), woodMat);
    post.position.y = 1.05;

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), beaconMat);
    beacon.position.y = 1.82;

    b.add(floatBody, band, post, beacon);
    group.add(b);
    buoys.push(b);
    beaconMats.push(beaconMat);
  }

  return { group, ringMat, fillMat, buoys, beaconMats };
}

export function buildStoneWallSegment(textures: GameTextures, width = 7.5): THREE.Group {
  const g = new THREE.Group();
  const stone = makeMat(0x7a8288, 0.86, 0.05, { map: textures.stone });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(width, 2.4, 1.2), stone);
  wall.position.y = 1.2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  g.add(wall);
  const crenCount = Math.max(2, Math.floor(width / 1.8));
  for (let i = 0; i < crenCount; i++) {
    const x = -width / 2 + 0.9 + i * (width / crenCount);
    const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 1.26), stone);
    merlon.position.set(x, 2.75, 0);
    g.add(merlon);
  }
  return g;
}

// ---- FOREST UNDERGROWTH (bushes, moss boulders, fallen logs) ----
export function buildForestBush(scale = 1, hasBerries = false): THREE.Group {
  const g = new THREE.Group();
  const greens = [0x2e5b2c, 0x3b6d34, 0x264c26];
  const m1 = makeSharedMat(greens[Math.floor(Math.abs(scale * 10)) % greens.length], 0.9, 0.0);
  const m2 = makeSharedMat(0x45783a, 0.88, 0.0);
  const main = new THREE.Mesh(sharedGeo('bush_main', () => new THREE.DodecahedronGeometry(0.82, 1)), m1);
  main.scale.set(1.18, 0.78, 1.05);
  main.position.y = 0.48;
  main.castShadow = true;
  main.receiveShadow = true;
  const sideA = new THREE.Mesh(sharedGeo('bush_side_a', () => new THREE.DodecahedronGeometry(0.56, 0)), m2);
  sideA.position.set(0.58, 0.36, 0.25);
  sideA.castShadow = true;
  const sideB = new THREE.Mesh(sharedGeo('bush_side_b', () => new THREE.DodecahedronGeometry(0.5, 0)), m1);
  sideB.position.set(-0.52, 0.32, -0.22);
  g.add(main, sideA, sideB);
  if (hasBerries) {
    const berryMat = makeSharedMat(0xc43b31, 0.45, 0.05);
    const berryGeo = sharedGeo('bush_berry', () => new THREE.SphereGeometry(0.08, 6, 5));
    const coords: [number, number, number][] = [
      [0.3, 0.82, 0.48], [-0.28, 0.74, 0.42], [0.55, 0.56, 0.45], [-0.45, 0.5, 0.1], [0.05, 0.92, -0.2],
    ];
    for (const [bx, by, bz] of coords) {
      const b = new THREE.Mesh(berryGeo, berryMat);
      b.position.set(bx, by, bz);
      g.add(b);
    }
  }
  g.scale.setScalar(scale);
  return g;
}

export function buildForestRock(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const stone = makeSharedMat(0x6d7678, 0.9, 0.04, true);
  const moss = makeSharedMat(0x4c6e3d, 0.94, 0.0, true);
  const main = new THREE.Mesh(sharedGeo('frock_main', () => new THREE.DodecahedronGeometry(1.1, 0)), stone);
  main.scale.set(1.25, 0.76, 1.0);
  main.position.y = 0.5;
  main.castShadow = true;
  main.receiveShadow = true;
  const cap = new THREE.Mesh(sharedGeo('frock_cap', () => new THREE.DodecahedronGeometry(0.68, 0)), moss);
  cap.scale.set(1.3, 0.34, 1.1);
  cap.position.set(0.1, 0.96, -0.05);
  const chip = new THREE.Mesh(sharedGeo('frock_chip', () => new THREE.DodecahedronGeometry(0.45, 0)), stone);
  chip.position.set(0.95, 0.25, 0.45);
  g.add(main, cap, chip);
  g.scale.setScalar(scale);
  return g;
}

export function buildFallenLog(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const bark = makeSharedMat(0x523722, 0.92, 0.0);
  const inner = makeSharedMat(0x9a754a, 0.85, 0.0);
  const moss = makeSharedMat(0x446a34, 0.94, 0.0);
  const log = new THREE.Mesh(sharedGeo('flog_body', () => new THREE.CylinderGeometry(0.32, 0.36, 4.2, 7)), bark);
  log.rotation.z = Math.PI / 2;
  log.position.y = 0.26;
  log.castShadow = true;
  const endL = new THREE.Mesh(sharedGeo('flog_end_l', () => new THREE.CircleGeometry(0.31, 7)), inner);
  endL.rotation.y = -Math.PI / 2;
  endL.position.set(-2.11, 0.26, 0);
  const endR = new THREE.Mesh(sharedGeo('flog_end_r', () => new THREE.CircleGeometry(0.28, 7)), inner);
  endR.rotation.y = Math.PI / 2;
  endR.position.set(2.11, 0.26, 0);
  const patch = new THREE.Mesh(sharedGeo('flog_moss', () => new THREE.SphereGeometry(0.34, 6, 5)), moss);
  patch.scale.set(1.9, 0.36, 0.85);
  patch.position.set(0.25, 0.56, 0);
  g.add(log, endL, endR, patch);
  g.scale.setScalar(scale);
  return g;
}

// ---- WOODEN ANIMAL PEN & LIVESTOCK STALL ----
export interface AnimalPenRig {
  group: THREE.Group;
  setBuilt: (built: boolean) => void;
  setTier: (tier: number) => void;
}

export function buildAnimalPen(textures: GameTextures): AnimalPenRig {
  const group = new THREE.Group();
  const wood = makeMat(0x7c5432, 0.86, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x4b331d, 0.9, 0.02);
  const hayMat = makeMat(0xcbb05c, 0.92, 0.0);

  // Unbuilt blueprint outline (4 corner stakes + soft green-gold placement outline)
  const unbuiltGroup = new THREE.Group();
  const outlineMat = new THREE.MeshBasicMaterial({
    color: 0xe6c15a,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.45,
  });
  const halfW = 6.2;
  const halfD = 5.0;
  for (const [sx, sz] of [[-halfW, -halfD], [halfW, -halfD], [-halfW, halfD], [halfW, halfD]]) {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.0, 6), wood);
    stake.position.set(sx, 0.48, sz);
    unbuiltGroup.add(stake);
  }
  const topLine = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, 0.25), outlineMat);
  topLine.rotation.x = -Math.PI / 2;
  topLine.position.set(0, 0.12, -halfD);
  const botLine = topLine.clone();
  botLine.position.z = halfD;
  const leftLine = new THREE.Mesh(new THREE.PlaneGeometry(0.25, halfD * 2), outlineMat);
  leftLine.rotation.x = -Math.PI / 2;
  leftLine.position.set(-halfW, 0.12, 0);
  const rightLine = leftLine.clone();
  rightLine.position.x = halfW;
  unbuiltGroup.add(topLine, botLine, leftLine, rightLine);
  group.add(unbuiltGroup);

  // Built split-rail wooden fence enclosure with open front gate, hay trough & mud patch
  const builtGroup = new THREE.Group();

  const floorPad = new THREE.Mesh(
    new THREE.PlaneGeometry(halfW * 1.92, halfD * 1.88),
    makeMat(0x7c6945, 0.96, 0.0, { polygonOffset: true, polygonOffsetFactor: -1 }),
  );
  floorPad.rotation.x = -Math.PI / 2;
  floorPad.position.y = 0.06;
  floorPad.receiveShadow = true;
  builtGroup.add(floorPad);

  const addFenceEdge = (x1: number, z1: number, x2: number, z2: number, hasGate = false) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const posts = Math.max(2, Math.round(len / 3.0) + 1);
    for (let i = 0; i < posts; i++) {
      const t = i / (posts - 1);
      const px = x1 + (x2 - x1) * t;
      const pz = z1 + (z2 - z1) * t;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.55, 6), darkWood);
      post.position.set(px, 0.72, pz);
      post.castShadow = true;
      builtGroup.add(post);

      if (i < posts - 1) {
        if (hasGate && i === Math.floor((posts - 1) / 2)) continue; // Leave welcoming gate gap
        const nx = x1 + (x2 - x1) * ((i + 1) / (posts - 1));
        const nz = z1 + (z2 - z1) * ((i + 1) / (posts - 1));
        const segLen = Math.hypot(nx - px, nz - pz);
        const angle = Math.atan2(nx - px, nz - pz);
        for (const ry of [0.55, 1.08]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, segLen), wood);
          rail.position.set((px + nx) / 2, ry, (pz + nz) / 2);
          rail.rotation.y = angle;
          rail.castShadow = true;
          builtGroup.add(rail);
        }
      }
    }
  };

  addFenceEdge(-halfW, -halfD, halfW, -halfD);
  addFenceEdge(halfW, -halfD, halfW, halfD);
  addFenceEdge(halfW, halfD, -halfW, halfD, true);
  addFenceEdge(-halfW, halfD, -halfW, -halfD);

  // Hay feeder trough inside corner
  const trough = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.56, 0.9), darkWood);
  trough.position.set(-3.4, 0.28, -3.2);
  trough.castShadow = true;
  const hay = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.8, 4, 6), hayMat);
  hay.rotation.z = Math.PI / 2;
  hay.position.set(-3.4, 0.62, -3.2);
  // Water tub
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.62, 0.58, 9), darkWood);
  tub.position.set(3.8, 0.29, -3.0);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.12, 9), makeMat(0x3a8fb8, 0.25, 0.3));
  water.position.set(3.8, 0.54, -3.0);

  // Hay bale pile
  const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.1, 8), hayMat);
  bale.rotation.x = Math.PI / 2;
  bale.position.set(-4.2, 0.65, 2.2);
  bale.castShadow = true;

  builtGroup.add(trough, hay, tub, water, bale);

  // TIER 2: Braced double-rail reinforcement, iron corner brackets & second feed trough
  const tier2Group = new THREE.Group();
  const ironMat = makeMat(0x525a62, 0.42, 0.78);
  const stoneCapMat = makeMat(0x7c8287, 0.88, 0.05, { map: textures.stone, flatShading: true });
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xffaa33,
    emissiveIntensity: 1.6,
    roughness: 0.3,
  });
  for (const [cx, cz] of [[-halfW, -halfD], [halfW, -halfD], [-halfW, halfD], [halfW, halfD]]) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.36), ironMat);
    bracket.position.set(cx, 1.08, cz);
    tier2Group.add(bracket);
    const baseBrace = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.38), ironMat);
    baseBrace.position.set(cx, 0.55, cz);
    tier2Group.add(baseBrace);
  }
  const extraRailBack = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.11, 0.09), darkWood);
  extraRailBack.position.set(0, 1.38, -halfD);
  const extraRailL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, halfD * 2), darkWood);
  extraRailL.position.set(-halfW, 1.38, 0);
  const extraRailR = extraRailL.clone();
  extraRailR.position.x = halfW;
  const trough2 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.56, 0.88), darkWood);
  trough2.position.set(3.2, 0.28, 3.0);
  trough2.castShadow = true;
  const hay2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 1.65, 4, 6), hayMat);
  hay2.rotation.z = Math.PI / 2;
  hay2.position.set(3.2, 0.62, 3.0);
  tier2Group.add(extraRailBack, extraRailL, extraRailR, trough2, hay2);
  tier2Group.visible = false;
  builtGroup.add(tier2Group);

  // TIER 3: Covered timber lean-to shelter roof + stone corner caps + extra hay stack
  const tier3Group = new THREE.Group();
  const shelterRoofMat = makeMat(0x7c3b28, 0.85, 0.03);
  for (const [px, pz, h] of [[-5.6, -4.4, 2.75], [-1.0, -4.4, 2.75], [-5.6, -1.6, 2.15], [-1.0, -1.6, 2.15]]) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.22, h, 0.22), darkWood);
    sp.position.set(px, h / 2, pz);
    sp.castShadow = true;
    tier3Group.add(sp);
  }
  const shelterRoof = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.16, 3.5), shelterRoofMat);
  shelterRoof.position.set(-3.3, 2.52, -3.0);
  shelterRoof.rotation.x = 0.22;
  shelterRoof.castShadow = true;
  const shelterBeam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.18, 0.2), darkWood);
  shelterBeam.position.set(-3.3, 2.78, -4.4);
  tier3Group.add(shelterRoof, shelterBeam);
  for (const [cx, cz] of [[-halfW, -halfD], [halfW, -halfD], [-halfW, halfD], [halfW, halfD]]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.22, 6), stoneCapMat);
    cap.position.set(cx, 1.56, cz);
    tier3Group.add(cap);
  }
  const bale2 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.05, 8), hayMat);
  bale2.rotation.z = Math.PI / 2;
  bale2.position.set(-4.1, 0.62, -3.3);
  tier3Group.add(bale2);
  tier3Group.visible = false;
  builtGroup.add(tier3Group);

  // TIER 4: Fortified Jarl's gate arch, twin brass lanterns & expanded east hay canopy
  const tier4Group = new THREE.Group();
  const brassMat = makeMat(0xd4a43a, 0.28, 0.85);
  const archPostL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.1, 0.32), darkWood);
  archPostL.position.set(-1.6, 1.55, halfD);
  const archPostR = archPostL.clone();
  archPostR.position.x = 1.6;
  const archCross = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.28, 0.34), darkWood);
  archCross.position.set(0, 3.05, halfD);
  const archCrest = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 0.14), brassMat);
  archCrest.position.set(0, 3.3, halfD);
  for (const lx of [-1.6, 1.6]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.42), brassMat);
    cap.position.set(lx, 3.22, halfD);
    const lant = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), lanternGlowMat);
    lant.position.set(lx, 2.75, halfD + 0.3);
    tier4Group.add(cap, lant);
  }
  const eastRoof = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, 2.8), shelterRoofMat);
  eastRoof.position.set(4.1, 2.35, -3.0);
  eastRoof.rotation.x = 0.2;
  for (const [ex, ez] of [[2.6, -4.2], [5.6, -4.2], [2.6, -1.8], [5.6, -1.8]]) {
    const ep = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.3, 0.18), darkWood);
    ep.position.set(ex, 1.15, ez);
    tier4Group.add(ep);
  }
  tier4Group.add(archPostL, archPostR, archCross, archCrest, eastRoof);
  tier4Group.visible = false;
  builtGroup.add(tier4Group);

  group.add(builtGroup);

  return {
    group,
    setBuilt(built: boolean) {
      unbuiltGroup.visible = !built;
      builtGroup.visible = built;
    },
    setTier(tier: number) {
      tier2Group.visible = tier >= 2;
      tier3Group.visible = tier >= 3;
      tier4Group.visible = tier >= 4;
      const sc = tier >= 4 ? 1.1 : tier >= 3 ? 1.06 : tier >= 2 ? 1.03 : 1.0;
      builtGroup.scale.set(sc, 1, sc);
    },
  };
}

export function buildLivestockStall(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x785332, 0.85, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x4b331e, 0.88, 0.02);
  const cloth = makeMat(0x3a7043, 0.88, 0.0, { side: THREE.DoubleSide });

  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.08, 1.3), wood);
  counter.position.set(0, 0.54, 0);
  counter.castShadow = true;
  for (const sx of [-1.75, 1.75]) {
    for (const sz of [-0.5, 0.5]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.18), darkWood);
      p.position.set(sx, 1.38, sz);
      g.add(p);
    }
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.14, 2.2), cloth);
  roof.position.set(0, 2.82, 0.12);
  roof.rotation.x = 0.22;
  roof.castShadow = true;

  const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.85, 8), makeMat(0xcfb15b, 0.9, 0));
  bale.rotation.z = Math.PI / 2;
  bale.position.set(-1.1, 1.25, 0);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.3, 2.6, 22),
    new THREE.MeshBasicMaterial({ color: 0x6dd18a, side: THREE.DoubleSide, transparent: true, opacity: 0.48 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.08, 1.15);

  g.add(counter, roof, bale, ring);
  return g;
}

// ---- SCULPTED FARM LIVESTOCK (pig, goat, sheep, cow, guard dog) ----
export interface LivestockRig {
  group: THREE.Group;
  body: THREE.Group;
  legs: THREE.Group[];
  tail: THREE.Object3D;
}

export function buildLivestock(textures: GameTextures, species: LivestockSpecies): LivestockRig {
  const group = new THREE.Group();
  const shadowSize = species === 'cow' ? 3.1 : species === 'pig' ? 1.7 : 1.8;
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(shadowSize, shadowSize * 0.72),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.45,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  group.add(shadow);

  const body = new THREE.Group();
  const bodyY = species === 'cow' ? 1.12 : species === 'goat' ? 0.86 : species === 'sheep' ? 0.8 : species === 'dog' ? 0.78 : 0.62;
  body.position.y = bodyY;
  group.add(body);

  let tail: THREE.Object3D = new THREE.Object3D();
  const legs: THREE.Group[] = [];

  const addLeg = (x: number, z: number, rTop: number, rBot: number, len: number, mat: THREE.Material, hoofMat: THREE.Material) => {
    const leg = new THREE.Group();
    leg.position.set(x, -0.1, z);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 7), mat);
    shin.position.y = -len * 0.5;
    shin.castShadow = true;
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(rBot, rBot * 1.12, 0.09, 6), hoofMat);
    hoof.position.y = -len + 0.03;
    leg.add(shin, hoof);
    body.add(leg);
    legs.push(leg);
  };

  if (species === 'pig') {
    const pink = makeMat(0xe8a79c, 0.8, 0.0);
    const snoutMat = makeMat(0xd47d72, 0.75, 0.0);
    const hoofMat = makeMat(0x5b443e, 0.85, 0.0);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1b1918 });

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.62, 6, 10), pink);
    torso.rotation.x = Math.PI / 2;
    torso.scale.set(1.06, 1.0, 0.96);
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 10, 8), pink);
    head.position.set(0, 0.1, 0.56);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.22, 8), snoutMat);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, 0.04, 0.86);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), pink);
      ear.scale.set(0.55, 1.15, 0.9);
      ear.position.set(s * 0.22, 0.3, 0.48);
      ear.rotation.z = s * -0.65;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 5, 5), eyeMat);
      eye.position.set(s * 0.13, 0.18, 0.79);
      body.add(ear, eye);
    }
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, -0.58),
      new THREE.Vector3(0.08, 0.2, -0.72),
      new THREE.Vector3(-0.04, 0.28, -0.68),
    ]);
    tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 6, 0.035, 5, false), pink);
    body.add(torso, head, snout, tail);
    addLeg(-0.22, 0.3, 0.095, 0.072, 0.48, pink, hoofMat);
    addLeg(0.22, 0.3, 0.095, 0.072, 0.48, pink, hoofMat);
    addLeg(-0.22, -0.3, 0.095, 0.072, 0.48, pink, hoofMat);
    addLeg(0.22, -0.3, 0.095, 0.072, 0.48, pink, hoofMat);
  } else if (species === 'sheep') {
    const wool = makeMat(0xf0ece0, 0.95, 0.0);
    const face = makeMat(0x3a3632, 0.85, 0.0);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.39, 0.56, 6, 10), wool);
    torso.rotation.x = Math.PI / 2;
    torso.castShadow = true;
    body.add(torso);
    // Fluffy wool puff clusters
    const puffs: [number, number, number, number][] = [
      [0.24, 0.18, 0.12, 0.28], [-0.24, 0.16, 0.1, 0.27], [0, 0.28, -0.1, 0.3],
      [0.22, 0.12, -0.26, 0.26], [-0.22, 0.12, -0.24, 0.25], [0, 0.22, 0.28, 0.26],
    ];
    for (const [px, py, pz, r] of puffs) {
      const p = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), wool);
      p.position.set(px, py, pz);
      body.add(p);
    }
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 9, 8), face);
    head.scale.set(0.88, 0.9, 1.25);
    head.position.set(0, 0.2, 0.64);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), face);
      ear.scale.set(1.2, 0.45, 0.7);
      ear.position.set(s * 0.22, 0.22, 0.54);
      body.add(ear);
    }
    tail = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), wool);
    tail.position.set(0, 0.1, -0.62);
    body.add(head, tail);
    addLeg(-0.22, 0.32, 0.075, 0.055, 0.64, face, face);
    addLeg(0.22, 0.32, 0.075, 0.055, 0.64, face, face);
    addLeg(-0.22, -0.32, 0.075, 0.055, 0.64, face, face);
    addLeg(0.22, -0.32, 0.075, 0.055, 0.64, face, face);
  } else if (species === 'goat') {
    const coat = makeMat(0xcbbda5, 0.88, 0.0);
    const dark = makeMat(0x564638, 0.84, 0.0);
    const hornMat = makeMat(0x705c44, 0.6, 0.05);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.29, 0.68, 6, 10), coat);
    torso.rotation.x = Math.PI / 2;
    torso.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.48, 7), coat);
    neck.position.set(0, 0.28, 0.44);
    neck.rotation.x = 0.36;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 9, 8), coat);
    head.scale.set(0.84, 0.85, 1.32);
    head.position.set(0, 0.46, 0.64);
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 5), dark);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 0.26, 0.72);
    for (const s of [-1, 1]) {
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.08, 0.58, 0.56),
        new THREE.Vector3(s * 0.14, 0.78, 0.42),
        new THREE.Vector3(s * 0.16, 0.82, 0.24),
      ]);
      const horn = new THREE.Mesh(new THREE.TubeGeometry(hCurve, 6, 0.032, 5, false), hornMat);
      body.add(horn);
    }
    tail = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 5), dark);
    tail.position.set(0, 0.18, -0.58);
    tail.rotation.x = -0.6;
    body.add(torso, neck, head, beard, tail);
    addLeg(-0.18, 0.34, 0.072, 0.052, 0.72, coat, dark);
    addLeg(0.18, 0.34, 0.072, 0.052, 0.72, coat, dark);
    addLeg(-0.18, -0.34, 0.072, 0.052, 0.72, coat, dark);
    addLeg(0.18, -0.34, 0.072, 0.052, 0.72, coat, dark);
  } else if (species === 'cow') {
    const cream = makeMat(0xebe3d2, 0.84, 0.0);
    const brown = makeMat(0x704528, 0.84, 0.0);
    const muzzle = makeMat(0xdca99e, 0.78, 0.0);
    const hornMat = makeMat(0xf0e6cc, 0.5, 0.05);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 0.92, 6, 10), cream);
    torso.rotation.x = Math.PI / 2;
    torso.castShadow = true;
    const spot1 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 7), brown);
    spot1.scale.set(1.05, 0.72, 0.95);
    spot1.position.set(0.24, 0.18, 0.14);
    const spot2 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 7), brown);
    spot2.scale.set(0.95, 0.72, 1.0);
    spot2.position.set(-0.26, 0.1, -0.25);
    const udder = new THREE.Mesh(new THREE.SphereGeometry(0.19, 7, 6), muzzle);
    udder.position.set(0, -0.44, -0.28);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 10, 8), brown);
    head.scale.set(0.92, 0.88, 1.24);
    head.position.set(0, 0.24, 0.86);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x161412 });
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.24), muzzle);
    snout.position.set(0, 0.12, 1.18);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 5), eyeMat);
      eye.position.set(s * 0.19, 0.3, 1.06);
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.18, 4, 5), brown);
      ear.position.set(s * 0.32, 0.32, 0.78);
      ear.rotation.z = s * -1.25;
      const hCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.2, 0.44, 0.8),
        new THREE.Vector3(s * 0.34, 0.5, 0.86),
        new THREE.Vector3(s * 0.38, 0.62, 0.94),
      ]);
      const horn = new THREE.Mesh(new THREE.TubeGeometry(hCurve, 6, 0.042, 6, false), hornMat);
      body.add(eye, ear, horn);
    }
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.18, -0.82),
      new THREE.Vector3(0, -0.18, -0.98),
      new THREE.Vector3(0, -0.48, -0.95),
    ]);
    tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 6, 0.04, 5, false), brown);
    body.add(torso, spot1, spot2, udder, head, snout, tail);
    addLeg(-0.3, 0.46, 0.11, 0.082, 0.92, cream, brown);
    addLeg(0.3, 0.46, 0.11, 0.082, 0.92, cream, brown);
    addLeg(-0.3, -0.46, 0.11, 0.082, 0.92, cream, brown);
    addLeg(0.3, -0.46, 0.11, 0.082, 0.92, cream, brown);
    // Noticeably larger imposing adult Nordic cow with hooves kept planted at y = 0
    group.scale.setScalar(1.32);
  } else {
    // Guard Dog (alert Nordic hound with red leather collar)
    const fur = makeMat(0x9c6538, 0.82, 0.0);
    const cream = makeMat(0xe6d4b5, 0.86, 0.0);
    const collar = makeMat(0xc43528, 0.55, 0.2);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.64, 6, 10), fur);
    torso.rotation.x = Math.PI / 2;
    torso.castShadow = true;
    const ruff = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.055, 6, 10), collar);
    ruff.rotation.x = Math.PI * 0.42;
    ruff.position.set(0, 0.14, 0.44);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 9, 8), fur);
    head.position.set(0, 0.26, 0.56);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 7), cream);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, 0.2, 0.78);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 5, 5), makeMat(0x1b1918, 0.3, 0.2));
    nose.position.set(0, 0.2, 0.95);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 5), fur);
      ear.position.set(s * 0.14, 0.46, 0.5);
      body.add(ear);
    }
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, -0.52),
      new THREE.Vector3(0, 0.36, -0.7),
      new THREE.Vector3(0, 0.54, -0.58),
    ]);
    tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 6, 0.072, 5, false), cream);
    body.add(torso, ruff, head, snout, nose, tail);
    addLeg(-0.15, 0.32, 0.07, 0.05, 0.62, fur, cream);
    addLeg(0.15, 0.32, 0.07, 0.05, 0.62, fur, cream);
    addLeg(-0.15, -0.32, 0.07, 0.05, 0.62, fur, cream);
    addLeg(0.15, -0.32, 0.07, 0.05, 0.62, fur, cream);
  }

  return { group, body, legs, tail };
}

// ---- REUSABLE PROCEDURAL FIRE GLOW & MULTI-TONGUE FLAME CLUSTER ----
let cachedFireGlowTex: THREE.CanvasTexture | null = null;
function getFireGlowTexture(): THREE.CanvasTexture {
  if (cachedFireGlowTex) return cachedFireGlowTex;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, 'rgba(255, 250, 200, 1.0)');
    grad.addColorStop(0.28, 'rgba(255, 185, 55, 0.85)');
    grad.addColorStop(0.58, 'rgba(255, 92, 16, 0.36)');
    grad.addColorStop(1.0, 'rgba(255, 40, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedFireGlowTex = tex;
  return tex;
}

export interface EntityFlameRig {
  group: THREE.Group;
  core: THREE.Mesh;
  tongues: THREE.Mesh[];
  glow: THREE.Sprite;
  light?: THREE.PointLight;
  setVisible: (visible: boolean) => void;
  animate: (time: number, intensityScale?: number) => void;
}

export function buildEntityFlameGroup(
  scale = 1,
  withLight = false,
  palette?: { outer: number; mid: number; core: number; glow: number },
): EntityFlameRig {
  const group = new THREE.Group();
  const cOuter = palette?.outer ?? 0xff4500;
  const cMid = palette?.mid ?? 0xff8f1a;
  const cCore = palette?.core ?? 0xfff3b0;
  const cGlow = palette?.glow ?? 0xffaa44;
  const baseMatOuter = new THREE.MeshBasicMaterial({
    color: cOuter,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const baseMatMid = new THREE.MeshBasicMaterial({
    color: cMid,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const coreMat = new THREE.MeshBasicMaterial({
    color: cCore,
    transparent: true,
    opacity: 0.98,
    depthWrite: false,
  });

  // Main central glowing core tongue
  const core = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.36 * scale, 7), coreMat);
  core.position.set(0, 0.16 * scale, 0);
  group.add(core);

  // Layered flickering flame tongues fanning gently outward
  const tongues: THREE.Mesh[] = [];
  const tongueConfigs: Array<{ r: number; h: number; x: number; z: number; rx: number; rz: number; mid: boolean }> = [
    { r: 0.19, h: 0.56, x: 0, z: 0, rx: 0.04, rz: -0.03, mid: true },
    { r: 0.15, h: 0.48, x: 0.08, z: 0.04, rx: 0.18, rz: -0.22, mid: false },
    { r: 0.14, h: 0.44, x: -0.09, z: 0.03, rx: -0.14, rz: 0.24, mid: false },
    { r: 0.13, h: 0.42, x: 0.02, z: -0.09, rx: -0.22, rz: 0.08, mid: true },
    { r: 0.12, h: 0.38, x: -0.03, z: 0.09, rx: 0.22, rz: -0.1, mid: false },
  ];
  for (const cfg of tongueConfigs) {
    const mesh = new THREE.Mesh(
      new THREE.ConeGeometry(cfg.r * scale, cfg.h * scale, 6),
      cfg.mid ? baseMatMid : baseMatOuter,
    );
    mesh.position.set(cfg.x * scale, (cfg.h * 0.46) * scale, cfg.z * scale);
    mesh.rotation.set(cfg.rx, Math.random() * Math.PI * 2, cfg.rz);
    mesh.userData = {
      baseRx: cfg.rx,
      baseRz: cfg.rz,
      baseY: mesh.position.y,
      phase: Math.random() * Math.PI * 2,
    };
    group.add(mesh);
    tongues.push(mesh);
  }

  // Soft radial additive glow halo so fire/elemental aura reads unmistakably in daylight and night
  const glowMat = new THREE.SpriteMaterial({
    map: getFireGlowTexture(),
    color: cGlow,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.set(0.95 * scale, 1.15 * scale, 1);
  glow.position.set(0, 0.24 * scale, 0);
  group.add(glow);

  let light: THREE.PointLight | undefined;
  if (withLight) {
    light = new THREE.PointLight(cGlow, 0, 12 * Math.max(0.8, scale), 1.4);
    light.position.set(0, 0.36 * scale, 0);
    group.add(light);
  }

  return {
    group,
    core,
    tongues,
    glow,
    light,
    setVisible(visible: boolean) {
      group.visible = visible;
      if (light && !visible) light.intensity = 0;
    },
    animate(time: number, intensityScale = 1.0) {
      const f = Math.sin(time * 14.5) * 0.14 + Math.cos(time * 23.0) * 0.08;
      const coreScale = Math.max(0.6, (0.94 + f) * intensityScale);
      core.scale.set(coreScale, Math.max(0.65, (1.0 + f * 1.4) * intensityScale), coreScale);
      for (let i = 0; i < tongues.length; i++) {
        const tm = tongues[i];
        const ph = (tm.userData.phase as number) ?? i;
        const w = Math.sin(time * (11.5 + i * 2.1) + ph);
        const hW = Math.cos(time * (16.0 + i * 1.7) + ph * 1.3);
        tm.scale.set(
          (0.9 + w * 0.16) * intensityScale,
          (0.88 + hW * 0.26) * intensityScale,
          (0.9 - w * 0.14) * intensityScale,
        );
        tm.rotation.x = (tm.userData.baseRx as number) + w * 0.14;
        tm.rotation.z = (tm.userData.baseRz as number) + hW * 0.16;
      }
      const gScale = (0.92 + f * 0.9) * intensityScale;
      glow.scale.set(0.95 * scale * gScale, 1.15 * scale * (0.95 + f * 1.2) * intensityScale, 1);
      glowMat.opacity = Math.min(0.96, Math.max(0.45, 0.72 + f * 0.6));
      if (light) {
        light.intensity = (3.4 + f * 2.4) * intensityScale;
      }
    },
  };
}

// ---- PROCEDURAL FPV ATTACK TRAIL TEXTURES (zero external assets) ----
function createSlashArcTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Tapered glowing crescent slash ribbon (bright white-hot leading edge, warm smear tail)
  for (let x = 0; x < w; x++) {
    const u = x / (w - 1); // 0 = tail, 1 = leading edge
    const tailFade = Math.pow(u, 1.85);
    const tipFade = Math.min(1, (1 - u) * 7.5);
    const alphaX = tailFade * tipFade;
    const thickness = Math.sin(u * Math.PI * 0.92) * 0.96 + 0.04;
    const centerY = h * 0.52;
    const halfH = (h * 0.44) * thickness;
    const grad = ctx.createLinearGradient(0, centerY - halfH, 0, centerY + halfH);
    grad.addColorStop(0, `rgba(255, 224, 150, 0)`);
    grad.addColorStop(0.28, `rgba(255, 212, 128, ${alphaX * 0.48})`);
    grad.addColorStop(0.62, `rgba(255, 240, 198, ${alphaX * 0.92})`);
    grad.addColorStop(0.84, `rgba(255, 255, 255, ${alphaX})`);
    grad.addColorStop(1, `rgba(255, 255, 255, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(x, centerY - halfH, 1.5, halfH * 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createFlameArcTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  for (let x = 0; x < w; x++) {
    const u = x / (w - 1);
    const tailFade = Math.pow(u, 1.25);
    const tipFade = Math.min(1, (1 - u) * 5.2);
    const alphaX = tailFade * tipFade;
    const flutter = 0.85 + Math.sin(u * 28) * 0.14 + Math.cos(u * 45) * 0.08;
    const halfH = h * 0.46 * Math.sin(u * Math.PI * 0.95) * flutter;
    const centerY = h * 0.5;
    const grad = ctx.createLinearGradient(0, centerY - halfH, 0, centerY + halfH);
    grad.addColorStop(0, 'rgba(255, 68, 0, 0)');
    grad.addColorStop(0.25, `rgba(255, 92, 16, ${alphaX * 0.72})`);
    grad.addColorStop(0.58, `rgba(255, 178, 42, ${alphaX * 0.95})`);
    grad.addColorStop(0.8, `rgba(255, 248, 190, ${alphaX})`);
    grad.addColorStop(1, 'rgba(255, 120, 20, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, centerY - halfH, 1.5, halfH * 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPolarArcGeometry(
  innerR: number,
  outerR: number,
  thetaStart: number,
  thetaLength: number,
  segments = 28,
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const ang = thetaStart + u * thetaLength;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    // Subtle outer curvature taper toward the tail/tip for a razor-sharp crescent feel
    const widthScale = Math.sin(Math.pow(u, 0.72) * Math.PI);
    const rIn = innerR + (outerR - innerR) * (1 - widthScale) * 0.28;
    const rOut = outerR - (outerR - innerR) * (1 - widthScale) * 0.14;

    const vi = i * 2;
    positions[vi * 3 + 0] = c * rIn;
    positions[vi * 3 + 1] = s * rIn;
    positions[vi * 3 + 2] = 0;
    uvs[vi * 2 + 0] = u;
    uvs[vi * 2 + 1] = 0;

    positions[(vi + 1) * 3 + 0] = c * rOut;
    positions[(vi + 1) * 3 + 1] = s * rOut;
    positions[(vi + 1) * 3 + 2] = Math.sin(u * Math.PI) * 0.08;
    uvs[(vi + 1) * 2 + 0] = u;
    uvs[(vi + 1) * 2 + 1] = 1;

    if (i < segments) {
      indices.push(vi, vi + 1, vi + 2, vi + 1, vi + 3, vi + 2);
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createThrustStreakTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Longitudinal kinetic speed streaks around perimeter
  for (let i = 0; i < 14; i++) {
    const x = (i + 0.5) * (w / 14);
    const width = i % 3 === 0 ? 5.5 : 2.8;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.18, 'rgba(220,245,255,0.92)');
    grad.addColorStop(0.52, 'rgba(180,232,255,0.52)');
    grad.addColorStop(1, 'rgba(150,210,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - width * 0.5, i % 2 === 0 ? 0 : 18, width, h - (i % 2 === 0 ? 0 : 18));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

// ---- FIRST-PERSON VIEWMODEL HANDS (Unified Hands + Visible Gauntlets + Sculpted Weapons) ----
export interface FpvHandsRig {
  group: THREE.Group;
  rightHand: THREE.Group;
  leftHand: THREE.Group;
  shield: THREE.Mesh;
  swordGroup: THREE.Group;
  swordLowerGripAnchor: THREE.Object3D;
  bowGroup: THREE.Group;
  bowUpperLimb: THREE.Group;
  bowLowerLimb: THREE.Group;
  bowStringTop: THREE.Mesh;
  bowStringBot: THREE.Mesh;
  bowNockBead: THREE.Mesh;
  bowArrow: THREE.Group;
  bowArrowFlame: EntityFlameRig;
  bowGripHand: THREE.Group;
  bowDrawHand: THREE.Group;
  slashTrail: THREE.Group;
  slashTrailMat: THREE.MeshBasicMaterial;
  slashGlowMat: THREE.MeshBasicMaterial;
  thrustTrail: THREE.Group;
  thrustTrailMat: THREE.MeshBasicMaterial;
  thrustRing: THREE.Mesh;
  thrustRingMat: THREE.MeshBasicMaterial;
  thrustGleam: THREE.Mesh;
  thrustGleamMat: THREE.MeshBasicMaterial;
  torchTrail: THREE.Mesh;
  torchTrailMat: THREE.MeshBasicMaterial;
  reinsGroup: THREE.Group;
  reinL: THREE.Mesh;
  reinR: THREE.Mesh;
  setWeapon: (w: WeaponId) => void;
  setShieldOnBack: (onBack: boolean) => void;
  setGauntlets: (id: GauntletsId) => void;
  setDrivingReins: (driving: boolean) => void;
  setHandCurl: (leftCurl: number, rightCurl: number, spread?: number) => void;
  updateBowRig: (drawPct: number, twangZ: number, limbFlexOverride?: number) => void;
  updateBowDrawArm: (handPos: THREE.Vector3) => void;
}

export function buildFpvHands(textures: GameTextures): FpvHandsRig {
  const group = new THREE.Group();
  const skinMat = makeMat(0xd2a984, 0.72, 0.0);
  const skinShadeMat = makeMat(0xb78b67, 0.78, 0.0);
  const knuckleMat = makeMat(0xc39470, 0.74, 0.0);
  const nailMat = makeMat(0xe8d4c3, 0.42, 0.02);
  const sleeveMat = makeMat(0x8e2b22, 0.86, 0.02);
  const sleeveTrimMat = makeMat(0x5e1b16, 0.88, 0.02);
  const clothWrapMat = makeMat(0xe2d6be, 0.9, 0.02);
  const hideBracerMat = makeMat(0x55331a, 0.78, 0.06);
  const leatherMat = makeMat(0x3a2414, 0.84, 0.04);
  const steelGauntMat = makeMat(0xbac6d0, 0.24, 0.9);
  const iron = makeMat(0xc4cfd8, 0.22, 0.92);
  const darkSteel = makeMat(0x505a63, 0.36, 0.84);
  const wood = makeMat(0x7c4f2b, 0.8, 0.04);
  const bowWood = makeMat(0x8e592d, 0.74, 0.05);
  const riserWood = makeMat(0x593418, 0.8, 0.04);
  const hornMat = makeMat(0xe6dcc5, 0.56, 0.08);
  const gold = makeMat(0xe2b144, 0.22, 0.92);

  // Track gauntlet layer groups across ALL 4 hands (main L/R + bow grip/draw)
  const gauntletLayers: Record<Exclude<GauntletsId, 'none'>, THREE.Group[]> = {
    cloth_wraps: [],
    hide_bracers: [],
    steel_gauntlets: [],
  };
  const bareForearmMeshes: THREE.Object3D[] = [];

  // Reusable math helpers for segment orientation
  const _upY = new THREE.Vector3(0, 1, 0);
  const _segDir = new THREE.Vector3();
  const _quat = new THREE.Quaternion();
  const positionSegment = (obj: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => {
    _segDir.subVectors(b, a);
    const len = Math.max(0.001, _segDir.length());
    obj.position.addVectors(a, b).multiplyScalar(0.5);
    obj.scale.set(1, len, 1);
    _segDir.divideScalar(len);
    _quat.setFromUnitVectors(_upY, _segDir);
    obj.quaternion.copy(_quat);
  };

  interface FingerJointRig {
    prox: THREE.Group;
    mid: THREE.Group;
    dist: THREE.Group;
    baseSplay: number;
    lengthScale: number;
  }
  interface HandFingerRig {
    fingers: FingerJointRig[];
    thumbBase: THREE.Group;
    thumbDist: THREE.Group;
    side: 1 | -1;
    applyCurl: (curl: number, spread?: number) => void;
  }

  const createFingerRig = (
    x: number,
    y: number,
    z: number,
    lenScale: number,
    radScale: number,
    baseSplay: number,
  ): { root: THREE.Group; rig: FingerJointRig } => {
    const r0 = 0.0086 * radScale;
    const r1 = 0.0074 * radScale;
    const r2 = 0.0063 * radScale;
    const l1 = 0.031 * lenScale;
    const l2 = 0.022 * lenScale;
    const l3 = 0.017 * lenScale;

    const prox = new THREE.Group();
    prox.position.set(x, y, z);
    prox.rotation.y = baseSplay;

    // Knuckle bump
    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.12, 7, 6), knuckleMat);
    knuckle.scale.set(1.0, 0.88, 1.05);
    prox.add(knuckle);

    // Proximal phalanx pointing forward (-Z)
    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, l1, 7), skinMat);
    seg1.rotation.x = Math.PI / 2;
    seg1.position.set(0, 0, -l1 * 0.5);
    prox.add(seg1);

    // Middle phalanx pivot
    const mid = new THREE.Group();
    mid.position.set(0, 0, -l1);
    const pip = new THREE.Mesh(new THREE.SphereGeometry(r1 * 1.06, 6, 5), knuckleMat);
    mid.add(pip);
    const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, l2, 7), skinMat);
    seg2.rotation.x = Math.PI / 2;
    seg2.position.set(0, 0, -l2 * 0.5);
    mid.add(seg2);

    // Distal phalanx pivot + rounded fingertip + subtle fingernail
    const dist = new THREE.Group();
    dist.position.set(0, 0, -l2);
    const dip = new THREE.Mesh(new THREE.SphereGeometry(r2 * 1.03, 6, 5), skinShadeMat);
    dist.add(dip);
    const seg3 = new THREE.Mesh(new THREE.CylinderGeometry(r2 * 0.82, r2, l3, 7), skinMat);
    seg3.rotation.x = Math.PI / 2;
    seg3.position.set(0, 0, -l3 * 0.5);
    dist.add(seg3);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(r2 * 0.82, 6, 5), skinShadeMat);
    tip.position.set(0, 0, -l3);
    dist.add(tip);
    const nail = new THREE.Mesh(new THREE.BoxGeometry(r2 * 1.15, 0.0022, l3 * 0.58), nailMat);
    nail.position.set(0, r2 * 0.72, -l3 * 0.58);
    dist.add(nail);

    mid.add(dist);
    prox.add(mid);
    return { root: prox, rig: { prox, mid, dist, baseSplay, lengthScale: lenScale } };
  };

  const handFingerRigs: { left: HandFingerRig | null; right: HandFingerRig | null; grip: HandFingerRig | null; draw: HandFingerRig | null } = {
    left: null,
    right: null,
    grip: null,
    draw: null,
  };

  // Unified sculpted 5-finger hand + gauntlet layer builder used identically by sword, shield, spear, axe, unarmed, AND bow hands!
  const attachUnifiedHandGear = (
    parent: THREE.Group,
    handPos: THREE.Vector3,
    side: 1 | -1,
    scale = 1.0,
    slot?: 'left' | 'right' | 'grip' | 'draw',
  ) => {
    const handRoot = new THREE.Group();
    handRoot.position.copy(handPos);
    handRoot.scale.setScalar(scale);

    // Sculpted flattened anatomical palm (tapered wrist -> wider knuckle arch)
    const palmMain = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.024, 0.068), skinMat);
    palmMain.position.set(0, -0.001, -0.002);
    const palmPad = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), skinShadeMat);
    palmPad.scale.set(1.06, 0.42, 1.02);
    palmPad.position.set(0, -0.007, 0.004);
    const wristBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.030, 0.034, 8), skinMat);
    wristBridge.rotation.x = Math.PI / 2;
    wristBridge.scale.set(1.12, 1.0, 0.72);
    wristBridge.position.set(0, -0.002, 0.038);
    // Subtle dorsal tendon/metacarpal ridge
    const dorsalArch = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.011, 0.056), knuckleMat);
    dorsalArch.position.set(0, 0.0085, -0.004);
    // Thenar pad (muscle at base of thumb on medial side)
    const thenar = new THREE.Mesh(new THREE.SphereGeometry(0.019, 7, 6), skinShadeMat);
    thenar.scale.set(0.86, 0.72, 1.32);
    thenar.position.set(-side * 0.024, -0.008, 0.014);
    handRoot.add(palmMain, palmPad, wristBridge, dorsalArch, thenar);

    // 4 anatomically graduated articulated fingers (index on medial side -side, pinky on outer side +side)
    const fingerSpecs = [
      { x: -side * 0.0245, z: -0.034, len: 0.96, rad: 0.98, splay: side * 0.075 },  // index
      { x: -side * 0.0082, z: -0.037, len: 1.08, rad: 1.02, splay: side * 0.018 },  // middle
      { x: side * 0.0086,  z: -0.035, len: 1.00, rad: 0.96, splay: -side * 0.038 }, // ring
      { x: side * 0.0242,  z: -0.031, len: 0.80, rad: 0.82, splay: -side * 0.11 },  // pinky
    ];
    const fingers: FingerJointRig[] = [];
    for (const fs of fingerSpecs) {
      const f = createFingerRig(fs.x, 0.001, fs.z, fs.len, fs.rad, fs.splay);
      handRoot.add(f.root);
      fingers.push(f.rig);
    }

    // Opposable articulated thumb seated diagonally on the medial palm edge (never sticking straight sideways!)
    const thumbBase = new THREE.Group();
    thumbBase.position.set(-side * 0.031, -0.004, 0.012);
    const tMeta = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0108, 0.028, 7), skinMat);
    tMeta.rotation.x = Math.PI / 2;
    tMeta.position.set(0, 0, -0.014);
    const tJoint = new THREE.Mesh(new THREE.SphereGeometry(0.0092, 6, 5), knuckleMat);
    tJoint.position.set(0, 0, -0.028);
    thumbBase.add(tMeta, tJoint);

    const thumbDist = new THREE.Group();
    thumbDist.position.set(0, 0, -0.028);
    const tSeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0086, 0.023, 7), skinMat);
    tSeg2.rotation.x = Math.PI / 2;
    tSeg2.position.set(0, 0, -0.0115);
    const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.0072, 6, 5), skinShadeMat);
    tTip.position.set(0, 0, -0.023);
    const tNail = new THREE.Mesh(new THREE.BoxGeometry(0.0082, 0.0022, 0.010), nailMat);
    tNail.position.set(0, 0.0062, -0.015);
    thumbDist.add(tSeg2, tTip, tNail);
    thumbBase.add(thumbDist);
    handRoot.add(thumbBase);

    const applyCurl = (rawCurl: number, spread = 0) => {
      const c = Math.max(0, Math.min(1, rawCurl));
      for (let i = 0; i < fingers.length; i++) {
        const f = fingers[i];
        const stagger = i * 0.055 * (1 - c * 0.55); // natural cascading curl on relaxed hand
        const fc = Math.max(0, Math.min(1.06, c + stagger));
        f.prox.rotation.x = -(0.14 + fc * 1.18);
        f.mid.rotation.x = -(0.18 + fc * 1.28);
        f.dist.rotation.x = -(0.12 + fc * 0.92);
        f.prox.rotation.y = f.baseSplay * (1 + spread * 0.8 - c * 0.55);
      }
      // Thumb angles forward & slightly inward when relaxed, tucks snugly across fingers in a fist
      thumbBase.rotation.set(
        -(0.12 + c * 0.36),
        side * (0.38 - c * 0.62),
        side * (0.18 + c * 0.34),
      );
      thumbDist.rotation.x = -(0.16 + c * 0.82);
    };
    applyCurl(0.42);
    if (slot) {
      handFingerRigs[slot] = { fingers, thumbBase, thumbDist, side, applyCurl };
    }

    // Cloth Wraps (fingerless linen grip wraps around palm & wrist so fingers remain visibly articulated)
    const cg = new THREE.Group();
    const cwPalm = new THREE.Mesh(new THREE.BoxGeometry(0.073, 0.029, 0.056), clothWrapMat);
    cwPalm.position.set(0, 0, 0.002);
    const cwTie = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.006, 6, 10), leatherMat);
    cwTie.scale.set(1.08, 0.78, 1.0);
    cwTie.position.set(0, 0, 0.035);
    cg.add(cwPalm, cwTie);
    handRoot.add(cg);
    gauntletLayers.cloth_wraps.push(cg);

    // Studded Hide Bracers (fingerless dorsal leather guard + cuff with gold studs)
    const hg = new THREE.Group();
    const hhBack = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.019, 0.064), hideBracerMat);
    hhBack.position.set(0, 0.011, 0.0);
    const hhCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.034, 0.032, 9), leatherMat);
    hhCuff.rotation.x = Math.PI / 2;
    hhCuff.scale.set(1.12, 1.0, 0.78);
    hhCuff.position.set(0, 0, 0.036);
    for (const sx of [-0.022, 0, 0.022]) {
      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 6, 5), gold);
      stud.position.set(sx, 0.022, -0.022);
      hg.add(stud);
    }
    hg.add(hhBack, hhCuff);
    handRoot.add(hg);
    gauntletLayers.hide_bracers.push(hg);

    // Steel War Gauntlets (articulated dorsal plate + gold knuckle crest + finger lames)
    const sg = new THREE.Group();
    const shPlate = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.022, 0.068), steelGauntMat);
    shPlate.position.set(0, 0.012, -0.002);
    const shKnuckle = new THREE.Mesh(new THREE.BoxGeometry(0.080, 0.016, 0.020), gold);
    shKnuckle.position.set(0, 0.014, -0.034);
    const shCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 0.038, 10), steelGauntMat);
    shCuff.rotation.x = Math.PI / 2;
    shCuff.scale.set(1.12, 1.0, 0.80);
    shCuff.position.set(0, 0, 0.039);
    const shThumbPlate = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.014, 0.034), steelGauntMat);
    shThumbPlate.position.set(-side * 0.036, 0.006, 0.002);
    shThumbPlate.rotation.y = side * 0.34;
    sg.add(shPlate, shKnuckle, shCuff, shThumbPlate);
    handRoot.add(sg);
    gauntletLayers.steel_gauntlets.push(sg);

    parent.add(handRoot);
    return handRoot;
  };

  // Shared sleeker tapered forearm/vambrace geometries so ALL 4 arms look athletic and proportional!
  const foreSegGeo = new THREE.CylinderGeometry(0.038, 0.029, 1, 10);
  const sleeveSegGeo = new THREE.CylinderGeometry(0.052, 0.044, 1, 10);
  const cuffRingGeo = new THREE.CylinderGeometry(0.046, 0.043, 0.024, 10);
  const vambraceGeo = new THREE.CylinderGeometry(0.044, 0.034, 1, 10);
  const elbowJointGeo = new THREE.SphereGeometry(0.042, 8, 7);
  const wristJointGeo = new THREE.SphereGeometry(0.028, 8, 7);

  const attachForearmGear = (parent: THREE.Group, wrist: THREE.Vector3, elbow: THREE.Vector3, radiusScale = 1.0) => {
    // Bare skin forearm (shown when gauntlets === 'none')
    const bareFore = new THREE.Mesh(foreSegGeo, skinMat);
    positionSegment(bareFore, wrist, elbow);
    bareFore.scale.x *= radiusScale;
    bareFore.scale.z *= radiusScale;
    parent.add(bareFore);
    bareForearmMeshes.push(bareFore);

    // Cloth wraps forearm
    const cwG = new THREE.Group();
    const cwBase = new THREE.Mesh(foreSegGeo, clothWrapMat);
    positionSegment(cwBase, wrist, elbow);
    cwBase.scale.x *= radiusScale * 1.04;
    cwBase.scale.z *= radiusScale * 1.04;
    const cwMid = new THREE.Mesh(cuffRingGeo, leatherMat);
    cwMid.position.addVectors(wrist, elbow).multiplyScalar(0.5);
    cwMid.quaternion.copy(cwBase.quaternion);
    cwMid.scale.setScalar(radiusScale);
    cwG.add(cwBase, cwMid);
    parent.add(cwG);
    gauntletLayers.cloth_wraps.push(cwG);

    // Hide bracer forearm
    const hbG = new THREE.Group();
    const hbBase = new THREE.Mesh(vambraceGeo, hideBracerMat);
    positionSegment(hbBase, wrist, elbow);
    hbBase.scale.x *= radiusScale;
    hbBase.scale.z *= radiusScale;
    const hbCuffTop = new THREE.Mesh(cuffRingGeo, leatherMat);
    hbCuffTop.position.copy(elbow);
    hbCuffTop.quaternion.copy(hbBase.quaternion);
    hbCuffTop.scale.setScalar(radiusScale * 1.08);
    hbG.add(hbBase, hbCuffTop);
    parent.add(hbG);
    gauntletLayers.hide_bracers.push(hbG);

    // Steel vambrace forearm
    const svG = new THREE.Group();
    const svBase = new THREE.Mesh(vambraceGeo, steelGauntMat);
    positionSegment(svBase, wrist, elbow);
    svBase.scale.x *= radiusScale * 1.06;
    svBase.scale.z *= radiusScale * 1.06;
    const svTrim = new THREE.Mesh(cuffRingGeo, gold);
    svTrim.position.copy(elbow);
    svTrim.quaternion.copy(svBase.quaternion);
    svTrim.scale.setScalar(radiusScale * 1.12);
    const svWristBand = new THREE.Mesh(cuffRingGeo, darkSteel);
    svWristBand.position.copy(wrist);
    svWristBand.quaternion.copy(svBase.quaternion);
    svWristBand.scale.setScalar(radiusScale * 0.94);
    svG.add(svBase, svTrim, svWristBand);
    parent.add(svG);
    gauntletLayers.steel_gauntlets.push(svG);

    return { bareFore, cwG, hbG, svG };
  };

  // Build standard right/left weapon hands using the EXACT unified geometry
  const weaponHandRoots: { left?: THREE.Group; right?: THREE.Group } = {};
  const makeUnifiedWeaponArm = (side: 1 | -1) => {
    const hand = new THREE.Group();
    const handPos = new THREE.Vector3(0, 0.012, -0.02);
    const wristPos = new THREE.Vector3(0, -0.008, 0.045);
    const elbowPos = new THREE.Vector3(side * 0.068, -0.088, 0.225);
    const shoulderPos = new THREE.Vector3(side * 0.24, -0.30, 0.64);

    const hRoot = attachUnifiedHandGear(hand, handPos, side, 1.0, side === 1 ? 'right' : 'left');
    if (side === 1) weaponHandRoots.right = hRoot;
    else weaponHandRoots.left = hRoot;
    const wristJ = new THREE.Mesh(wristJointGeo, skinMat);
    wristJ.scale.set(1.06, 0.74, 1.0);
    wristJ.position.copy(wristPos);
    attachForearmGear(hand, wristPos, elbowPos, 1.0);
    const cuff = new THREE.Mesh(cuffRingGeo, sleeveTrimMat);
    cuff.position.copy(elbowPos);
    const elbowJ = new THREE.Mesh(elbowJointGeo, sleeveMat);
    elbowJ.position.copy(elbowPos);
    const sleeve = new THREE.Mesh(sleeveSegGeo, sleeveMat);
    positionSegment(sleeve, elbowPos, shoulderPos);
    cuff.quaternion.copy(sleeve.quaternion);
    hand.add(wristJ, cuff, elbowJ, sleeve);
    hand.position.set(side * 0.36, -0.32, -0.58);
    return hand;
  };

  const rightHand = makeUnifiedWeaponArm(1);
  const leftHand = makeUnifiedWeaponArm(-1);

  // Shield on left forearm (angled ~14° inward, tilted naturally, inner grip bar so hand sits cleanly behind face)
  const shield = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16),
    makeMat(0xffffff, 0.58, 0.16, { map: textures.shieldPlayer }),
  );
  const shieldGripBar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.16), leatherMat);
  shieldGripBar.rotation.x = Math.PI / 2;
  shieldGripBar.position.set(0, 0.036, 0);
  const shieldStrap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.016, 0.036), leatherMat);
  shieldStrap.position.set(0, 0.026, 0.055);
  shield.add(shieldGripBar, shieldStrap);
  shield.rotation.set(Math.PI / 2, 0.26, -0.18);
  shield.position.set(-0.048, 0.044, -0.148);
  shield.scale.setScalar(0.82);
  leftHand.add(shield);

  // Weapon meshes positioned cleanly pointing forward-up in FPV
  const fpvWeapons: Partial<Record<WeaponId, THREE.Group>> = {};

  // Sculpted Viking Sword (extended bastard hilt cleanly seated in palm socket for both 1H & 2H grips)
  const sword = new THREE.Group();
  const sPommel = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.042, 0.042), gold);
  sPommel.position.y = -0.205;
  const sPommelCap = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), gold);
  sPommelCap.scale.set(1.3, 0.72, 0.85);
  sPommelCap.position.y = -0.228;
  const sHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.027, 0.34, 8), leatherMat);
  sHilt.position.y = -0.032;
  for (const ry of [-0.145, -0.095, -0.045, 0.005, 0.055, 0.098]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0045, 5, 10), wood);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = ry;
    sword.add(rib);
  }
  const swordLowerGripAnchor = new THREE.Object3D();
  swordLowerGripAnchor.position.set(0, -0.135, 0);
  sword.add(swordLowerGripAnchor);
  // Curved Viking crossguard
  const sGuardShape = new THREE.Shape();
  sGuardShape.moveTo(-0.135, 0.022);
  sGuardShape.quadraticCurveTo(0, -0.018, 0.135, 0.022);
  sGuardShape.lineTo(0.135, -0.02);
  sGuardShape.quadraticCurveTo(0, -0.048, -0.135, -0.02);
  sGuardShape.closePath();
  const sGuard = new THREE.Mesh(
    new THREE.ExtrudeGeometry(sGuardShape, { depth: 0.044, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 1 }),
    gold,
  );
  sGuard.position.set(0, 0.135, -0.022);
  // Extruded tapered diamond blade + recessed central fuller groove (+~2 inches extended reach in FPV)
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(-0.042, 0);
  bladeShape.lineTo(0.042, 0);
  bladeShape.lineTo(0.028, 0.65);
  bladeShape.lineTo(0, 0.80);
  bladeShape.lineTo(-0.028, 0.65);
  bladeShape.closePath();
  const sBlade = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bladeShape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 1 }),
    iron,
  );
  sBlade.position.set(0, 0.155, -0.006);
  const sFuller = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.49, 0.04), darkSteel);
  sFuller.position.set(0, 0.42, 0);
  const sEdgeGloss = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.61, 0.03), makeMat(0xf0f7ff, 0.12, 0.98, { emissive: 0x3b4858, emissiveIntensity: 0.28 }));
  sEdgeGloss.position.set(-0.036, 0.475, 0);
  sword.add(sPommel, sPommelCap, sHilt, sGuard, sBlade, sFuller, sEdgeGloss);
  sword.scale.setScalar(0.74);
  sword.rotation.set(-0.18, 0.08, 0.04);
  sword.position.set(-0.018, -0.006, -0.040);
  fpvWeapons.sword = sword;

  // Sculpted Viking Leaf-Blade Spear (ash shaft, leather wrap, butt cap, gold-collared socket, ridged leaf blade)
  const spear = new THREE.Group();
  const spButt = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 7), darkSteel);
  spButt.rotation.x = Math.PI;
  spButt.position.y = -0.62;
  const spShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.88, 9), wood);
  spShaft.position.y = 0.34;
  const spGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.34, 9), leatherMat);
  spGrip.position.y = 0.02;
  const spSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.028, 0.22, 8), darkSteel);
  spSocket.position.y = 1.24;
  const spRingBot = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.007, 6, 10), gold);
  spRingBot.rotation.x = Math.PI / 2;
  spRingBot.position.y = 1.15;
  const spRingTop = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.008, 6, 10), gold);
  spRingTop.rotation.x = Math.PI / 2;
  spRingTop.position.y = 1.33;
  // Twin side wings (authentic Norse winged spear lugs)
  const spWings = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.026, 0.026), darkSteel);
  spWings.position.y = 1.29;
  // Sculpted leaf-shaped spearhead + gleaming center ridge
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.088, 0.12, 0.064, 0.25);
  leafShape.lineTo(0, 0.44);
  leafShape.lineTo(-0.064, 0.25);
  leafShape.quadraticCurveTo(-0.088, 0.12, 0, 0);
  const spHead = new THREE.Mesh(
    new THREE.ExtrudeGeometry(leafShape, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.006, bevelSegments: 1 }),
    iron,
  );
  spHead.position.set(0, 1.33, -0.005);
  const spRidge = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.4, 4), makeMat(0xeef6ff, 0.14, 0.96, { emissive: 0x384654, emissiveIntensity: 0.25 }));
  spRidge.position.set(0, 1.54, 0);
  spRidge.scale.set(0.85, 1, 1.65);
  spear.add(spButt, spShaft, spGrip, spSocket, spRingBot, spRingTop, spWings, spHead, spRidge);
  spear.rotation.set(-1.18, 0.08, 0.1);
  spear.position.set(-0.01, 0.01, 0.22);
  fpvWeapons.spear = spear;

  // Dane Axe (shortened handle, scaled-down head, edge angled naturally forward-outward in FPV)
  const axe = new THREE.Group();
  const aShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.78, 7), wood);
  aShaft.position.y = 0.16;
  const aHead = new THREE.Group();
  aHead.position.set(0, 0.49, 0);
  aHead.scale.setScalar(0.82);
  const aSocket = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.135, 0.064), darkSteel);
  const aBladeShape = new THREE.Shape();
  aBladeShape.moveTo(0, -0.07);
  aBladeShape.quadraticCurveTo(0.20, -0.12, 0.27, -0.22);
  aBladeShape.quadraticCurveTo(0.34, 0.02, 0.25, 0.21);
  aBladeShape.quadraticCurveTo(0.15, 0.10, 0, 0.08);
  aBladeShape.closePath();
  const aBlade = new THREE.Mesh(
    new THREE.ExtrudeGeometry(aBladeShape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005, bevelSegments: 1 }),
    iron,
  );
  aBlade.position.set(0.014, 0, -0.011);
  aHead.add(aSocket, aBlade);
  aHead.rotation.y = Math.PI * 0.40; // Cutting edge angled forward (-Z) and slightly outward (+X)
  axe.add(aShaft, aHead);
  axe.scale.setScalar(0.80);
  axe.rotation.set(-0.22, 0.10, -0.08);
  axe.position.set(0.01, -0.02, -0.04);
  fpvWeapons.axe = axe;

  // Standalone sculpted Viking Recurve Bow Rig (framed cleanly in FPV on portrait & landscape)
  const bow = new THREE.Group();

  const riserCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.095, -0.044),
    new THREE.Vector3(0, -0.035, -0.058),
    new THREE.Vector3(0, 0.035, -0.058),
    new THREE.Vector3(0, 0.095, -0.044),
  ]);
  const riser = new THREE.Mesh(new THREE.TubeGeometry(riserCurve, 10, 0.024, 8, false), riserWood);
  const gripWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.0265, 0.0265, 0.115, 8), leatherMat);
  gripWrap.position.set(0, -0.018, -0.058);
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.0275, 0.0275, 0.014, 8), gold);
  topRing.position.set(0, 0.048, -0.054);
  const botRing = new THREE.Mesh(new THREE.CylinderGeometry(0.0275, 0.0275, 0.014, 8), gold);
  botRing.position.set(0, -0.076, -0.050);
  const arrowShelf = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.01, 0.04), hornMat);
  arrowShelf.position.set(-0.022, 0.014, -0.055);
  bow.add(riser, gripWrap, topRing, botRing, arrowShelf);

  const upperPivot = new THREE.Vector3(0, 0.088, -0.044);
  const bowUpperLimb = new THREE.Group();
  bowUpperLimb.position.copy(upperPivot);
  const uCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.09, 0.024),
    new THREE.Vector3(0, 0.185, 0.072),
    new THREE.Vector3(0, 0.238, 0.098),
    new THREE.Vector3(0, 0.270, 0.084),
  ]);
  const uLimbMesh = new THREE.Mesh(new THREE.TubeGeometry(uCurve, 14, 0.0185, 7, false), bowWood);
  const uWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.0215, 0.0215, 0.028, 7), leatherMat);
  uWrap.position.set(0, 0.028, 0.006);
  uWrap.rotation.x = 0.22;
  const uTipLocal = new THREE.Vector3(0, 0.262, 0.092);
  const uTipCap = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.052, 6), hornMat);
  uTipCap.position.set(0, 0.274, 0.084);
  uTipCap.rotation.x = -0.35;
  bowUpperLimb.add(uLimbMesh, uWrap, uTipCap);
  bow.add(bowUpperLimb);

  const lowerPivot = new THREE.Vector3(0, -0.088, -0.044);
  const bowLowerLimb = new THREE.Group();
  bowLowerLimb.position.copy(lowerPivot);
  const lCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, -0.09, 0.024),
    new THREE.Vector3(0, -0.185, 0.072),
    new THREE.Vector3(0, -0.238, 0.098),
    new THREE.Vector3(0, -0.270, 0.084),
  ]);
  const lLimbMesh = new THREE.Mesh(new THREE.TubeGeometry(lCurve, 14, 0.0185, 7, false), bowWood);
  const lWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.0215, 0.0215, 0.028, 7), leatherMat);
  lWrap.position.set(0, -0.028, 0.006);
  lWrap.rotation.x = -0.22;
  const lTipLocal = new THREE.Vector3(0, -0.262, 0.092);
  const lTipCap = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.052, 6), hornMat);
  lTipCap.position.set(0, -0.274, 0.084);
  lTipCap.rotation.x = Math.PI + 0.35;
  bowLowerLimb.add(lLimbMesh, lWrap, lTipCap);
  bow.add(bowLowerLimb);

  const stringMat = makeMat(0xf4ecda, 0.65, 0.04, { emissive: 0x3b3426, emissiveIntensity: 0.2 });
  const strSegGeo = new THREE.CylinderGeometry(0.0046, 0.0046, 1, 6);
  const bowStringTop = new THREE.Mesh(strSegGeo, stringMat);
  const bowStringBot = new THREE.Mesh(strSegGeo, stringMat);
  const bowNockBead = new THREE.Mesh(
    new THREE.SphereGeometry(0.0095, 6, 5),
    makeMat(0xb63f2c, 0.72, 0.05),
  );
  bow.add(bowStringTop, bowStringBot, bowNockBead);

  const bowArrow = new THREE.Group();
  const arrowShaftMat = makeMat(0xc89a64, 0.76, 0.03);
  const aShaftBow = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0078, 0.56, 6), arrowShaftMat);
  aShaftBow.rotation.x = Math.PI / 2;
  aShaftBow.position.set(0, 0, -0.28);
  const aNock = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.006, 0.022, 5), hornMat);
  aNock.rotation.x = Math.PI / 2;
  aNock.position.set(0, 0, 0.002);
  const aCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.0085, 0.03, 6), darkSteel);
  aCollar.rotation.x = Math.PI / 2;
  aCollar.position.set(0, 0, -0.545);
  const aTipBow = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.088, 4), iron);
  aTipBow.rotation.x = -Math.PI / 2;
  aTipBow.rotation.z = Math.PI * 0.25;
  aTipBow.scale.set(1, 1, 0.36);
  aTipBow.position.set(0, 0, -0.595);
  const fletchCream = makeMat(0xf4efe4, 0.85, 0);
  const fletchRed = makeMat(0xc53c2c, 0.82, 0);
  for (let i = 0; i < 3; i++) {
    const vane = new THREE.Mesh(
      new THREE.BoxGeometry(0.0032, 0.026, 0.095),
      i === 0 ? fletchRed : fletchCream,
    );
    const ang = (i * Math.PI * 2) / 3;
    vane.position.set(Math.sin(ang) * 0.014, Math.cos(ang) * 0.014, -0.068);
    vane.rotation.z = -ang;
    bowArrow.add(vane);
  }
  const fWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 6), leatherMat);
  fWrap.rotation.x = Math.PI / 2;
  fWrap.position.set(0, 0, -0.118);
  const bowArrowFlame = buildEntityFlameGroup(0.32, false);
  bowArrowFlame.group.position.set(0, 0, -0.585);
  bowArrowFlame.setVisible(false);
  bowArrow.add(aShaftBow, aNock, aCollar, aTipBow, fWrap, bowArrowFlame.group);
  bow.add(bowArrow);

  // Reusable scratch vectors for zero-allocation dynamic string & connected arm updates
  const _tipTop = new THREE.Vector3();
  const _tipBot = new THREE.Vector3();
  const _nock = new THREE.Vector3();
  const _wrist = new THREE.Vector3();
  const _elbow = new THREE.Vector3();
  const _shoulder = new THREE.Vector3();
  const _defaultDrawHand = new THREE.Vector3();

  // Connected Left Arm (Bow-Holding Arm): matches unified hand proportions and anchors solidly past bottom-left edge!
  const bowGripHand = new THREE.Group();
  const bgHandPos = new THREE.Vector3(0.0, -0.020, -0.056);
  const bgWristPos = new THREE.Vector3(-0.016, -0.044, 0.006);
  const bgElbowPos = new THREE.Vector3(-0.135, -0.165, 0.205);
  const bgShoulderPos = new THREE.Vector3(-0.36, -0.49, 0.72);

  attachUnifiedHandGear(bowGripHand, bgHandPos, -1, 0.94, 'grip');
  const bgWristJoint = new THREE.Mesh(wristJointGeo, skinMat);
  bgWristJoint.position.copy(bgWristPos);
  bgWristJoint.scale.setScalar(0.94);
  attachForearmGear(bowGripHand, bgWristPos, bgElbowPos, 0.94);
  const bgCuff = new THREE.Mesh(cuffRingGeo, sleeveTrimMat);
  bgCuff.position.copy(bgElbowPos);
  bgCuff.scale.setScalar(0.94);
  const bgElbowJoint = new THREE.Mesh(elbowJointGeo, sleeveMat);
  bgElbowJoint.position.copy(bgElbowPos);
  bgElbowJoint.scale.setScalar(0.94);
  const bgSleeve = new THREE.Mesh(sleeveSegGeo, sleeveMat);
  positionSegment(bgSleeve, bgElbowPos, bgShoulderPos);
  bgSleeve.scale.x *= 0.94;
  bgSleeve.scale.z *= 0.94;
  bgCuff.quaternion.copy(bgSleeve.quaternion);
  bowGripHand.add(bgWristJoint, bgCuff, bgElbowJoint, bgSleeve);
  bow.add(bowGripHand);

  // Connected Right Arm (Draw/String Arm): matches unified hand proportions and anchors solidly past bottom-right edge!
  const bowDrawHand = new THREE.Group();
  const bdHandRoot = attachUnifiedHandGear(bowDrawHand, new THREE.Vector3(), 1, 0.92, 'draw');
  const bdWristJoint = new THREE.Mesh(wristJointGeo, skinMat);
  bdWristJoint.scale.setScalar(0.92);
  const bdFore = attachForearmGear(bowDrawHand, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.11, -0.125, 0.235), 0.92);
  const bdCuff = new THREE.Mesh(cuffRingGeo, sleeveTrimMat);
  bdCuff.scale.setScalar(0.92);
  const bdElbowJoint = new THREE.Mesh(elbowJointGeo, sleeveMat);
  bdElbowJoint.scale.setScalar(0.92);
  const bdSleeve = new THREE.Mesh(sleeveSegGeo, sleeveMat);
  bowDrawHand.add(bdWristJoint, bdCuff, bdElbowJoint, bdSleeve);
  bow.add(bowDrawHand);

  const updateBowDrawArm = (handPos: THREE.Vector3) => {
    bdHandRoot.position.copy(handPos);
    _wrist.set(handPos.x + 0.014, handPos.y - 0.016, handPos.z + 0.056);
    _elbow.set(handPos.x + 0.11, handPos.y - 0.125, handPos.z + 0.235);
    _shoulder.set(handPos.x + 0.30, handPos.y - 0.48, handPos.z + 0.70);

    bdWristJoint.position.copy(_wrist);
    positionSegment(bdFore.bareFore, _wrist, _elbow);
    bdFore.bareFore.scale.x *= 0.92;
    bdFore.bareFore.scale.z *= 0.92;

    // Position the forearm gauntlet layer segments so they always hug the dynamically bent draw arm
    const updateLayerForearm = (grp: THREE.Group, thickness: number, addTopCuff: boolean, addWristBand: boolean) => {
      const base = grp.children[0];
      if (base) {
        positionSegment(base, _wrist, _elbow);
        base.scale.x *= thickness;
        base.scale.z *= thickness;
      }
      if (grp.children[1]) {
        if (addTopCuff) {
          grp.children[1].position.copy(_elbow);
        } else {
          grp.children[1].position.addVectors(_wrist, _elbow).multiplyScalar(0.5);
        }
        grp.children[1].quaternion.copy(base.quaternion);
      }
      if (addWristBand && grp.children[2]) {
        grp.children[2].position.copy(_wrist);
        grp.children[2].quaternion.copy(base.quaternion);
      }
    };
    updateLayerForearm(bdFore.cwG, 0.92 * 1.04, false, false);
    updateLayerForearm(bdFore.hbG, 0.92, true, false);
    updateLayerForearm(bdFore.svG, 0.92 * 1.06, true, true);

    bdElbowJoint.position.copy(_elbow);
    positionSegment(bdSleeve, _elbow, _shoulder);
    bdSleeve.scale.x *= 0.92;
    bdSleeve.scale.z *= 0.92;
    bdCuff.position.copy(_elbow);
    bdCuff.quaternion.copy(bdSleeve.quaternion);
  };

  const applyFpvGauntlets = (id: GauntletsId) => {
    const bare = id === 'none';
    for (const m of bareForearmMeshes) m.visible = bare;
    for (const key of ['cloth_wraps', 'hide_bracers', 'steel_gauntlets'] as const) {
      const show = key === id;
      for (const g of gauntletLayers[key]) g.visible = show;
    }
  };
  applyFpvGauntlets('none');

  const updateBowRig = (drawPct: number, twangZ: number, limbFlexOverride?: number) => {
    const draw = Math.max(0, Math.min(1, drawPct));
    const flexAmt = limbFlexOverride !== undefined ? limbFlexOverride : draw;
    const flexRad = flexAmt * 0.255;

    bowUpperLimb.rotation.x = flexRad;
    bowLowerLimb.rotation.x = -flexRad;

    const c = Math.cos(flexRad);
    const s = Math.sin(flexRad);
    _tipTop.set(
      upperPivot.x,
      upperPivot.y + uTipLocal.y * c - uTipLocal.z * s,
      upperPivot.z + uTipLocal.y * s + uTipLocal.z * c,
    );
    _tipBot.set(
      lowerPivot.x,
      lowerPivot.y + lTipLocal.y * c + lTipLocal.z * s,
      lowerPivot.z - lTipLocal.y * s + lTipLocal.z * c,
    );

    const restZ = (_tipTop.z + _tipBot.z) * 0.5;
    const nockY = 0.014;
    const nockZ = restZ + draw * 0.245 + twangZ;
    _nock.set(0, nockY, nockZ);

    positionSegment(bowStringTop, _tipTop, _nock);
    positionSegment(bowStringBot, _tipBot, _nock);
    bowNockBead.position.copy(_nock);

    bowArrow.position.set(-0.008 * (1 - draw * 0.4), nockY, nockZ);
    bowArrow.rotation.set(0, -0.022, 0);

    _defaultDrawHand.set(0.018, nockY - 0.004, nockZ + 0.016);
    updateBowDrawArm(_defaultDrawHand);
  };

  updateBowRig(0, 0, 0);
  bow.visible = false;

  (Object.keys(fpvWeapons) as WeaponId[]).forEach((k) => {
    const m = fpvWeapons[k];
    if (!m) return;
    rightHand.add(m);
    m.visible = false;
  });

  // ---- UPGRADED PROCEDURAL COMBAT ATTACK VFX ----
  const slashTex = createSlashArcTexture();
  const slashTrail = new THREE.Group();
  const slashGeo = createPolarArcGeometry(0.42, 0.88, -1.12, 2.24, 30);
  const slashTrailMat = new THREE.MeshBasicMaterial({
    map: slashTex,
    color: 0xfff0c8,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const slashCoreMesh = new THREE.Mesh(slashGeo, slashTrailMat);
  const slashGlowGeo = createPolarArcGeometry(0.30, 0.98, -1.04, 2.08, 30);
  const slashGlowMat = new THREE.MeshBasicMaterial({
    map: slashTex,
    color: 0xffb347,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const slashGlowMesh = new THREE.Mesh(slashGlowGeo, slashGlowMat);
  slashGlowMesh.position.z = -0.022;
  slashTrail.add(slashGlowMesh, slashCoreMesh);
  slashTrail.position.set(0.02, -0.03, -0.82);
  slashTrail.visible = false;

  // Multi-layered Spear Thrust VFX (fluted wind streaks + expanding shockwave ring + gleaming tip star)
  const streakTex = createThrustStreakTexture();
  const thrustTrail = new THREE.Group();
  const thrustConeGeo = new THREE.CylinderGeometry(0.018, 0.165, 1.08, 14, 1, true);
  thrustConeGeo.rotateX(-Math.PI / 2);
  const thrustTrailMat = new THREE.MeshBasicMaterial({
    map: streakTex,
    color: 0xdaf4ff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const thrustStreakMesh = new THREE.Mesh(thrustConeGeo, thrustTrailMat);
  const thrustInnerGeo = new THREE.CylinderGeometry(0.008, 0.068, 0.88, 10, 1, true);
  thrustInnerGeo.rotateX(-Math.PI / 2);
  const thrustInnerMesh = new THREE.Mesh(thrustInnerGeo, thrustTrailMat);
  thrustInnerMesh.position.z = -0.14;

  const thrustRingMat = new THREE.MeshBasicMaterial({
    color: 0xe6f8ff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const thrustRing = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.115, 18), thrustRingMat);
  thrustRing.position.z = -0.12;

  const thrustGleamMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const thrustGleam = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), thrustGleamMat);
  thrustGleam.rotation.z = Math.PI * 0.25;
  thrustGleam.position.z = -0.56;

  thrustTrail.add(thrustStreakMesh, thrustInnerMesh, thrustRing, thrustGleam);
  thrustTrail.position.set(0.08, -0.05, -0.96);
  thrustTrail.visible = false;

  // Blazing Flame Torch Swing Crescent Trail
  const flameArcTex = createFlameArcTexture();
  const torchTrailMat = new THREE.MeshBasicMaterial({
    map: flameArcTex,
    color: 0xffb347,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const torchTrail = new THREE.Mesh(
    createPolarArcGeometry(0.30, 0.84, -1.08, 2.16, 28),
    torchTrailMat,
  );
  torchTrail.position.set(-0.04, -0.04, -0.82);
  torchTrail.visible = false;

  // Visible symmetric leather wagon reins matching natural single-mount riding posture
  const leatherReinMat = makeMat(0x4a2e19, 0.78, 0.08);
  const reinsGroup = new THREE.Group();
  const reinCurveL = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, -0.26, -0.50),
    new THREE.Vector3(-0.18, -0.34, -0.92),
    new THREE.Vector3(-0.14, -0.42, -1.55),
    new THREE.Vector3(-0.10, -0.36, -2.35),
  ]);
  const reinCurveR = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, -0.26, -0.50),
    new THREE.Vector3(0.18, -0.34, -0.92),
    new THREE.Vector3(0.14, -0.42, -1.55),
    new THREE.Vector3(0.10, -0.36, -2.35),
  ]);
  const reinL = new THREE.Mesh(new THREE.TubeGeometry(reinCurveL, 14, 0.014, 6, false), leatherReinMat);
  const reinR = new THREE.Mesh(new THREE.TubeGeometry(reinCurveR, 14, 0.014, 6, false), leatherReinMat);
  const brassCross = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.022, 0.022), gold);
  brassCross.position.set(0, -0.38, -2.18);
  reinL.visible = true;
  reinR.visible = true;
  brassCross.visible = true;
  reinsGroup.add(reinL, reinR, brassCross);
  reinsGroup.visible = false;

  group.add(leftHand, rightHand, bow, slashTrail, thrustTrail, torchTrail, reinsGroup);
  group.visible = false;

  let shieldOnBackState = false;
  return {
    group,
    rightHand,
    leftHand,
    shield,
    swordGroup: sword,
    swordLowerGripAnchor,
    bowGroup: bow,
    bowUpperLimb,
    bowLowerLimb,
    bowStringTop,
    bowStringBot,
    bowNockBead,
    bowArrow,
    bowArrowFlame,
    bowGripHand,
    bowDrawHand,
    slashTrail,
    slashTrailMat,
    slashGlowMat,
    thrustTrail,
    thrustTrailMat,
    thrustRing,
    thrustRingMat,
    thrustGleam,
    thrustGleamMat,
    torchTrail,
    torchTrailMat,
    reinsGroup,
    reinL,
    reinR,
    updateBowRig,
    updateBowDrawArm,
    setGauntlets: applyFpvGauntlets,
    setHandCurl(leftCurl: number, rightCurl: number, spread = 0) {
      handFingerRigs.left?.applyCurl(leftCurl, spread);
      handFingerRigs.right?.applyCurl(rightCurl, spread);
    },
    setShieldOnBack(onBack: boolean) {
      shieldOnBackState = onBack;
      shield.visible = !onBack && !reinsGroup.visible && Boolean(fpvWeapons.sword?.visible);
      // Rotate left hand sideways around the lower sword hilt in 2H stance; keep flat/behind strap for shield!
      if (weaponHandRoots.left) {
        if (onBack && fpvWeapons.sword?.visible) {
          weaponHandRoots.left.rotation.set(-0.18, 0.08, 1.32);
        } else {
          weaponHandRoots.left.rotation.set(0, 0, 0);
        }
      }
    },
    setWeapon(w: WeaponId) {
      const isBow = w === 'bow';
      (Object.keys(fpvWeapons) as WeaponId[]).forEach((k) => {
        const m = fpvWeapons[k];
        if (m) m.visible = k === w;
      });
      bow.visible = isBow;
      leftHand.visible = w === 'sword' || w === 'unarmed';
      rightHand.visible = !isBow;
      shield.visible = w === 'sword' && !shieldOnBackState;
      // Rotate right weapon hand sideways so fingers wrap cleanly around sword/axe/spear hilt
      if (weaponHandRoots.right) {
        if (w === 'sword') {
          weaponHandRoots.right.rotation.set(-0.18, 0.08, -1.32);
        } else if (w === 'axe') {
          weaponHandRoots.right.rotation.set(-0.14, 0.06, -1.18);
        } else {
          weaponHandRoots.right.rotation.set(0, 0, 0);
        }
      }
      if (weaponHandRoots.left) {
        if (w === 'sword' && shieldOnBackState) {
          weaponHandRoots.left.rotation.set(-0.18, 0.08, 1.32);
        } else {
          weaponHandRoots.left.rotation.set(0, 0, 0);
        }
      }
      if (w === 'unarmed') {
        handFingerRigs.left?.applyCurl(0.38);
        handFingerRigs.right?.applyCurl(0.38);
      } else {
        handFingerRigs.left?.applyCurl(0.92);
        handFingerRigs.right?.applyCurl(0.98);
      }
      handFingerRigs.grip?.applyCurl(0.95);
      handFingerRigs.draw?.applyCurl(0.76);
    },
    setDrivingReins(driving: boolean) {
      // Match wagon driving to the clean horse-riding hands rig (live dynamic reins connect directly to the hands)
      reinsGroup.visible = false;
      if (driving) {
        (Object.keys(fpvWeapons) as WeaponId[]).forEach((k) => {
          const m = fpvWeapons[k];
          if (m) m.visible = false;
        });
        bow.visible = false;
        leftHand.visible = true;
        rightHand.visible = true;
        shield.visible = false;
        slashTrail.visible = false;
        thrustTrail.visible = false;
        torchTrail.visible = false;
      }
    },
  };
}

// ---- BLACKSMITH COMPOUND (Grand Stone & Timber Forge Hall, Anvil, Bellows, Grindstone, Animated Smiths) ----
export interface BlacksmithCompoundRig {
  group: THREE.Group;
  emberMesh: THREE.Mesh;
  flameMesh: THREE.Mesh;
  hearthLight: THREE.PointLight;
  ownedBanner: THREE.Mesh;
  setOwned(owned: boolean): void;
  update(elapsed: number, dt: number): void;
}

export function buildBlacksmithCompound(textures: GameTextures): BlacksmithCompoundRig {
  const group = new THREE.Group();

  const stoneMat = makeMat(0x6e7173, 0.92, 0.04, { map: textures.stone });
  const darkStone = makeMat(0x45484a, 0.95, 0.05);
  const woodMat = makeMat(0x6b4a2b, 0.86, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x3a2615, 0.9, 0.02);
  const ironMat = makeMat(0x484e57, 0.42, 0.86);
  const brightSteel = makeMat(0xa8b2be, 0.24, 0.94);
  const roofMat = makeMat(0x35251a, 0.88, 0.04, { map: textures.wood });
  const leatherMat = makeMat(0x5d3920, 0.86, 0.04);
  const coalMat = makeMat(0x1f2124, 0.96, 0.06);

  // Enlarged raised stone courtyard pad (15.6 x 12.0)
  const pad = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.3, 12.0), stoneMat);
  pad.position.set(0, 0.15, 0);
  pad.receiveShadow = true;
  pad.castShadow = true;
  group.add(pad);

  // Front stone threshold steps leading onto pad
  const frontStep = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.16, 1.35), darkStone);
  frontStep.position.set(0, 0.08, 6.55);
  frontStep.receiveShadow = true;
  group.add(frontStep);

  // Heavy low stone half-walls along back and sides (front wide open toward road!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14.8, 2.35, 0.65), stoneMat);
  backWall.position.set(0, 1.47, -5.45);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.9, 10.6), stoneMat);
  sideWallL.position.set(-7.15, 1.25, -0.35);
  sideWallL.castShadow = true;
  sideWallL.receiveShadow = true;
  const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.9, 10.6), stoneMat);
  sideWallR.position.set(7.15, 1.25, -0.35);
  sideWallR.castShadow = true;
  sideWallR.receiveShadow = true;
  // Upper timber wall cladding along back
  const backTimber = new THREE.Mesh(new THREE.BoxGeometry(14.6, 2.6, 0.45), woodMat);
  backTimber.position.set(0, 3.9, -5.45);
  backTimber.castShadow = true;
  group.add(backWall, sideWallL, sideWallR, backTimber);

  // Massive corner & mid timber posts holding the tall forge hall roof
  const postXs = [-7.1, -2.4, 2.4, 7.1];
  for (const px of postXs) {
    const backPost = new THREE.Mesh(new THREE.BoxGeometry(0.46, 5.2, 0.46), darkWood);
    backPost.position.set(px, 2.85, -5.35);
    backPost.castShadow = true;
    group.add(backPost);
    if (px === -7.1 || px === 7.1 || px === 2.4) {
      const frontPost = new THREE.Mesh(new THREE.BoxGeometry(0.48, 5.0, 0.48), darkWood);
      frontPost.position.set(px, 2.75, 5.25);
      frontPost.castShadow = true;
      group.add(frontPost);
    }
  }
  // Overhead front & side tie-beams + decorative angled knee braces
  const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.46, 0.46), darkWood);
  frontBeam.position.set(0, 5.05, 5.25);
  frontBeam.castShadow = true;
  const sideBeamL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 11.2), darkWood);
  sideBeamL.position.set(-7.1, 5.05, 0);
  const sideBeamR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 11.2), darkWood);
  sideBeamR.position.set(7.1, 5.05, 0);
  group.add(frontBeam, sideBeamL, sideBeamR);

  for (const bx of [-6.35, 6.35]) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.5, 0.24), darkWood);
    brace.position.set(bx, 4.55, 5.25);
    brace.rotation.z = bx < 0 ? -0.78 : 0.78;
    group.add(brace);
  }

  // Tall pitched shingled gable roof (open wide front gable showing glowing forge!)
  const roofA = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.34, 7.1), roofMat);
  roofA.position.set(0, 6.08, -2.95);
  roofA.rotation.x = -0.36;
  roofA.castShadow = true;
  const roofB = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.34, 7.1), roofMat);
  roofB.position.set(0, 6.08, 2.95);
  roofB.rotation.x = 0.36;
  roofB.castShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.42, 0.52), darkWood);
  ridge.position.set(0, 7.28, 0);
  ridge.castShadow = true;
  // Smoke louver ridge cap
  const louverBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.72, 2.2), darkWood);
  louverBase.position.set(1.2, 7.35, 0);
  const louverCap = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.22, 2.8), roofMat);
  louverCap.position.set(1.2, 7.82, 0);
  // Decorative crossed Nordic gable horns at front & back
  const finialMat = makeMat(0x5a3e24, 0.85, 0.08);
  for (const fx of [-8.25, 8.25]) {
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.22), finialMat);
    f1.position.set(fx, 7.55, 0.22);
    f1.rotation.x = 0.55;
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.22), finialMat);
    f2.position.set(fx, 7.55, -0.22);
    f2.rotation.x = -0.55;
    group.add(f1, f2);
  }
  group.add(roofA, roofB, ridge, louverBase, louverCap);

  // Hanging iron bracket & painted Anvil Signboard on front-left post facing road
  const signBracket = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.1), ironMat);
  signBracket.position.set(-7.1, 3.85, 6.0);
  signBracket.rotation.y = Math.PI / 2;
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 1.35), makeMat(0x52341c, 0.88, 0.04));
  signBoard.position.set(-7.1, 3.25, 6.15);
  const signAnvilIcon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.72), brightSteel);
  signAnvilIcon.position.set(-7.1, 3.22, 6.15);
  group.add(signBracket, signBoard, signAnvilIcon);

  // Two warm iron lanterns hanging from the front eave
  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffd078,
    emissive: 0xff8c28,
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });
  for (const lx of [-4.7, 4.7]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 5), ironMat);
    chain.position.set(lx, 4.55, 5.25);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.42), ironMat);
    frame.position.set(lx, 4.02, 5.25);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.32), lanternGlassMat);
    glass.position.set(lx, 4.02, 5.25);
    group.add(chain, frame, glass);
  }

  // ---- DOUBLE-WIDE STONE FORGE HEARTH & SOARING CHIMNEY (back-left) ----
  const forgeBase = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.65, 3.15), stoneMat);
  forgeBase.position.set(-3.8, 1.12, -3.35);
  forgeBase.castShadow = true;
  forgeBase.receiveShadow = true;
  const forgeLip = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.24, 3.35), darkStone);
  forgeLip.position.set(-3.8, 1.98, -3.35);
  const forgeBack = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.2, 0.8), darkStone);
  forgeBack.position.set(-3.8, 2.95, -4.45);
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 2.45, 2.85, 4), darkStone);
  hood.rotation.y = Math.PI / 4;
  hood.position.set(-3.8, 4.45, -3.35);
  hood.castShadow = true;
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.85, 4.6, 1.85), stoneMat);
  chimney.position.set(-3.8, 7.6, -3.35);
  chimney.castShadow = true;
  const chimneyRim = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.32, 2.15), darkStone);
  chimneyRim.position.set(-3.8, 9.9, -3.35);
  group.add(forgeBase, forgeLip, forgeBack, hood, chimney, chimneyRim);

  // Glowing coal bed & multi-tongue flickering forge flames
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff5e14,
    emissive: 0xff3f00,
    emissiveIntensity: 2.0,
    roughness: 0.72,
  });
  const emberMesh = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.3, 1.65), emberMat);
  emberMesh.position.set(-3.8, 2.12, -3.15);
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0xff7b1c,
    transparent: true,
    opacity: 0.88,
  });
  const flameInnerMat = new THREE.MeshBasicMaterial({
    color: 0xffdf68,
    transparent: true,
    opacity: 0.94,
  });
  const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.65, 6), flameOuterMat);
  flameMesh.position.set(-3.8, 2.82, -3.15);
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.15, 6), flameInnerMat);
  flameInner.position.set(-3.8, 2.66, -3.12);
  const flameSideL = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.05, 5), flameOuterMat);
  flameSideL.position.set(-4.55, 2.6, -3.05);
  const flameSideR = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.1, 5), flameOuterMat);
  flameSideR.position.set(-3.05, 2.62, -3.05);
  const hearthLight = new THREE.PointLight(0xff8c3a, 10, 22, 1.5);
  hearthLight.position.set(-3.3, 3.05, -2.1);
  group.add(emberMesh, flameMesh, flameInner, flameSideL, flameSideR, hearthLight);

  // ---- GIANT LEATHER & OAK BELLOWS (beside hearth, nozzle aimed -X into hearth, animated!) ----
  const bellowsGroup = new THREE.Group();
  bellowsGroup.position.set(-0.2, 1.75, -3.25);
  bellowsGroup.rotation.y = -Math.PI / 2;
  const bStandL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 0.18), darkWood);
  bStandL.position.set(-0.45, -0.82, -0.15);
  const bStandR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 0.18), darkWood);
  bStandR.position.set(0.45, -0.82, -0.15);
  const bBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 1.75), woodMat);
  bBase.position.set(0, 0, -0.1);
  const bNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.72, 6), ironMat);
  bNozzle.rotation.x = Math.PI / 2;
  bNozzle.position.set(0, 0.12, 1.02);
  const bTopPivot = new THREE.Group();
  bTopPivot.position.set(0, 0.12, 0.72);
  const bTopBoard = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.11, 1.68), woodMat);
  bTopBoard.position.set(0, 0.22, -0.82);
  const bBag = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 1.38), leatherMat);
  bBag.position.set(0, 0.04, -0.78);
  const bHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.85, 6), darkWood);
  bHandle.rotation.x = Math.PI / 2;
  bHandle.position.set(0, 0.25, -1.9);
  bTopPivot.add(bTopBoard, bBag, bHandle);
  bellowsGroup.add(bStandL, bStandR, bBase, bNozzle, bTopPivot);
  group.add(bellowsGroup);

  // ---- PRIMARY HEAVY OAK STUMP, HORNED ANVIL & GLOWING BLADE (front center-left) ----
  const anvilX = -0.35;
  const anvilZ = 1.0;
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.82, 0.92, 10), darkWood);
  stump.position.set(anvilX, 0.74, anvilZ);
  stump.castShadow = true;
  const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.26, 0.56), ironMat);
  anvilBase.position.set(anvilX, 1.3, anvilZ);
  const anvilBody = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.42, 0.46), brightSteel);
  anvilBody.position.set(anvilX, 1.6, anvilZ);
  anvilBody.castShadow = true;
  const anvilHorn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.68, 7), brightSteel);
  anvilHorn.rotation.z = -Math.PI / 2;
  anvilHorn.position.set(anvilX + 0.92, 1.6, anvilZ);
  const hotBladeMat = new THREE.MeshStandardMaterial({
    color: 0xff6e1e,
    emissive: 0xff4500,
    emissiveIntensity: 2.1,
    roughness: 0.35,
    metalness: 0.55,
  });
  const hotBlade = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.16), hotBladeMat);
  hotBlade.position.set(anvilX + 0.06, 1.84, anvilZ);
  group.add(stump, anvilBase, anvilBody, anvilHorn, hotBlade);

  // ---- BIG QUENCH TROUGH & WATER BARREL (between hearth & anvil) ----
  const trough = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.95, 1.15), woodMat);
  trough.position.set(-3.15, 0.76, 1.25);
  trough.castShadow = true;
  const troughWater = new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 0.92),
    new THREE.MeshStandardMaterial({ color: 0x3582ae, roughness: 0.12, metalness: 0.3 }),
  );
  troughWater.rotation.x = -Math.PI / 2;
  troughWater.position.set(-3.15, 1.25, 1.25);
  const qBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.5, 1.06, 10), woodMat);
  qBarrel.position.set(-5.05, 0.82, 1.1);
  qBarrel.castShadow = true;
  const qHoopA = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.04, 6, 12), ironMat);
  qHoopA.rotation.x = Math.PI / 2;
  qHoopA.position.set(-5.05, 1.12, 1.1);
  const qHoopB = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.04, 6, 12), ironMat);
  qHoopB.rotation.x = Math.PI / 2;
  qHoopB.position.set(-5.05, 0.55, 1.1);
  const qWater = new THREE.Mesh(
    new THREE.CircleGeometry(0.49, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b86b2, roughness: 0.12, metalness: 0.25 }),
  );
  qWater.rotation.x = -Math.PI / 2;
  qWater.position.set(-5.05, 1.36, 1.1);
  group.add(trough, troughWater, qBarrel, qHoopA, qHoopB, qWater);

  // ---- SECOND ANVIL & SPINNING GRINDSTONE (right side of hall) ----
  const grindGroup = new THREE.Group();
  grindGroup.position.set(4.15, 0.3, 1.15);
  const gFrameL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.25, 0.92), darkWood);
  gFrameL.position.set(-0.28, 0.62, 0);
  const gFrameR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.25, 0.92), darkWood);
  gFrameR.position.set(0.28, 0.62, 0);
  const gCross = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.8), woodMat);
  gCross.position.set(0, 0.35, 0);
  const grindWheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 0.24, 16),
    makeMat(0x88867f, 0.96, 0.02, { map: textures.stone }),
  );
  grindWheel.rotation.z = Math.PI / 2;
  grindWheel.position.set(0, 1.05, 0);
  grindWheel.castShadow = true;
  const gAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.98, 6), ironMat);
  gAxle.rotation.z = Math.PI / 2;
  gAxle.position.set(0, 1.05, 0);
  grindGroup.add(gFrameL, gFrameR, gCross, grindWheel, gAxle);
  group.add(grindGroup);

  // ---- EXPANDED WEAPON, SHIELD & INGOT DISPLAY RACK (back-right) ----
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 1.3), darkWood);
  rackBase.position.set(4.0, 0.44, -4.15);
  const rackBar = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 0.22), woodMat);
  rackBar.position.set(4.0, 2.05, -4.55);
  for (const sx of [2.0, 6.0]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.35, 0.2), darkWood);
    leg.position.set(sx, 1.35, -4.55);
    group.add(leg);
  }
  const rackSwordsX = [2.45, 2.9, 3.35];
  for (const sx of rackSwordsX) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.55, 0.04), brightSteel);
    sw.position.set(sx, 1.48, -4.35);
    const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.08), ironMat);
    hilt.position.set(sx, 0.95, -4.35);
    group.add(sw, hilt);
  }
  const dSpear = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.95, 5), woodMat);
  dSpear.position.set(4.1, 1.9, -4.35);
  const dSpearTip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.42, 4), brightSteel);
  dSpearTip.position.set(4.1, 3.55, -4.35);
  const dAxeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.1, 6), woodMat);
  dAxeHandle.position.set(4.95, 1.55, -4.35);
  const dAxeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.06), ironMat);
  dAxeBlade.position.set(5.18, 2.32, -4.35);
  const shieldColors = [0xa63a2a, 0x2a547a, 0xc29332];
  shieldColors.forEach((sc, i) => {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.09, 12), makeMat(sc, 0.65, 0.15));
    sh.rotation.x = Math.PI / 2;
    sh.position.set(2.85 + i * 1.35, 3.35, -5.12);
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), ironMat);
    boss.position.set(2.85 + i * 1.35, 3.35, -5.06);
    group.add(sh, boss);
  });
  group.add(rackBase, rackBar, dSpear, dSpearTip, dAxeHandle, dAxeBlade);

  // Stacked Iron Ingots & Heavy Coal Bunker (side props)
  const ingotMat = makeMat(0x8893a0, 0.34, 0.88);
  for (let i = 0; i < 6; i++) {
    const ingot = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.28), ingotMat);
    const row = Math.floor(i / 3);
    const col = i % 3;
    ingot.position.set(2.2 + col * 0.48 - row * 0.1, 0.4 + row * 0.2, 3.55 + (col % 2) * 0.18);
    ingot.rotation.y = (i * 0.14) - 0.2;
    group.add(ingot);
  }
  const coalBin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.95, 1.45), darkWood);
  coalBin.position.set(-5.8, 0.72, -1.25);
  const coalMound = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.52, 1.2), coalMat);
  coalMound.position.set(-5.8, 1.25, -1.25);
  group.add(coalBin, coalMound);

  // Large pile of split timber fuel logs on side
  for (let i = 0; i < 6; i++) {
    const layer = i < 3 ? 0 : i < 5 ? 1 : 2;
    const idx = i < 3 ? i : i < 5 ? i - 3 : 0;
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.9, 6), woodMat);
    log.rotation.z = Math.PI / 2;
    log.position.set(-5.65, 0.52 + layer * 0.35, 3.25 + idx * 0.46 + layer * 0.23);
    group.add(log);
  }

  // ---- THREE LIVE ANIMATED BLACKSMITH WORKERS ----
  // 1) Master Blacksmith swinging heavy forging hammer onto the glowing blade at the main anvil
  const masterSmith = buildStickmanWarrior(textures, {
    faction: 'kingdom',
    helmet: 'none',
    weapon: 'unarmed',
    hasShield: false,
    scale: 1.06,
    tunicOverride: 0x3b2a1c,
  });
  masterSmith.group.position.set(anvilX, 0.3, anvilZ - 0.98);
  masterSmith.group.rotation.y = 0; // faces +Z straight across anvil toward the road
  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(0, -0.52, 0);
  const hShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.92, 6), woodMat);
  hShaft.position.set(0, 0, 0.36);
  hShaft.rotation.x = Math.PI / 2;
  const hHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.42), ironMat);
  hHead.position.set(0, 0, 0.78);
  hammerGroup.add(hShaft, hHead);
  masterSmith.armR.add(hammerGroup);
  // Tongs in left hand holding the glowing blade
  const tongs = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.85), ironMat);
  tongs.position.set(0, -0.52, 0.36);
  masterSmith.armL.add(tongs);
  group.add(masterSmith.group);

  // 2) Fire-Stoker Apprentice working the hearth bellows & poking the glowing coals
  const stoker = buildStickmanWarrior(textures, {
    faction: 'kingdom',
    helmet: 'cap',
    weapon: 'unarmed',
    hasShield: false,
    scale: 0.98,
    tunicOverride: 0x5c3622,
  });
  stoker.group.position.set(-0.45, 0.3, -1.9);
  stoker.group.rotation.y = -Math.PI * 0.72; // facing the stone hearth fire & bellows
  const pokerGroup = new THREE.Group();
  pokerGroup.position.set(0, -0.52, 0);
  const pokerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.85, 5), ironMat);
  pokerRod.rotation.x = Math.PI / 2;
  pokerRod.position.set(0, 0, 0.88);
  const pokerTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 6, 5),
    new THREE.MeshBasicMaterial({ color: 0xff7b1c }),
  );
  pokerTip.position.set(0, 0, 1.78);
  pokerGroup.add(pokerRod, pokerTip);
  stoker.armR.add(pokerGroup);
  group.add(stoker.group);

  // 3) Journeyman sharpening a blade at the right-side spinning grindstone
  const grinder = buildStickmanWarrior(textures, {
    faction: 'kingdom',
    helmet: 'none',
    weapon: 'unarmed',
    hasShield: false,
    scale: 1.0,
    tunicOverride: 0x3b444f,
  });
  grinder.group.position.set(4.15, 0.3, 0.15);
  grinder.group.rotation.y = 0; // faces +Z straight into grindstone wheel
  const grindBlade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.92), brightSteel);
  grindBlade.position.set(0, -0.52, 0.42);
  grinder.armR.add(grindBlade);
  group.add(grinder.group);

  // ---- ANVIL SPARKS, HEARTH EMBERS, CHIMNEY SMOKE & QUENCH STEAM ----
  interface ForgeParticle {
    mesh: THREE.Mesh;
    vx: number;
    vy: number;
    vz: number;
    life: number;
    maxLife: number;
  }
  const sparkGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
  const sparkMatHot = new THREE.MeshBasicMaterial({ color: 0xffdc5e });
  const sparkMatMid = new THREE.MeshBasicMaterial({ color: 0xff7b1c });
  const anvilSparks: ForgeParticle[] = [];
  for (let i = 0; i < 16; i++) {
    const sm = new THREE.Mesh(sparkGeo, i % 2 === 0 ? sparkMatHot : sparkMatMid);
    sm.visible = false;
    group.add(sm);
    anvilSparks.push({ mesh: sm, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.45 });
  }

  const emberSparks: ForgeParticle[] = [];
  for (let i = 0; i < 10; i++) {
    const em = new THREE.Mesh(sparkGeo, i % 2 === 0 ? sparkMatMid : sparkMatHot);
    em.position.set(-3.8 + (Math.random() - 0.5) * 2.2, 2.2 + Math.random() * 1.4, -3.15 + (Math.random() - 0.5) * 0.9);
    group.add(em);
    emberSparks.push({
      mesh: em,
      vx: (Math.random() - 0.5) * 0.5,
      vy: 1.3 + Math.random() * 1.4,
      vz: (Math.random() - 0.5) * 0.4,
      life: Math.random() * 1.2,
      maxLife: 1.1 + Math.random() * 0.8,
    });
  }

  // Rising chimney smoke puffs
  const smokeGeo = new THREE.DodecahedronGeometry(0.55, 0);
  const smokePuffs: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; phase: number; speed: number; driftX: number; driftZ: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x3b3d42, transparent: true, opacity: 0.42 });
    const m = new THREE.Mesh(smokeGeo, mat);
    m.position.set(-3.8, 10.1 + i * 0.95, -3.35);
    group.add(m);
    smokePuffs.push({
      mesh: m,
      mat,
      phase: i / 8,
      speed: 0.24 + (i % 3) * 0.03,
      driftX: 0.65 + (i % 2) * 0.3,
      driftZ: -0.35 + ((i * 7) % 5) * 0.14,
    });
  }

  // Subtle quench trough steam puffs
  const steamGeo = new THREE.DodecahedronGeometry(0.28, 0);
  const steamPuffs: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; phase: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xe6edf2, transparent: true, opacity: 0.28 });
    const m = new THREE.Mesh(steamGeo, mat);
    m.position.set(-3.15 + (i - 1.5) * 0.32, 1.4, 1.25);
    group.add(m);
    steamPuffs.push({ mesh: m, mat, phase: i / 4 });
  }

  // Grindstone spark dots
  const grindSparks: ForgeParticle[] = [];
  for (let i = 0; i < 6; i++) {
    const gm = new THREE.Mesh(sparkGeo, sparkMatHot);
    gm.visible = false;
    group.add(gm);
    grindSparks.push({ mesh: gm, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.32 });
  }

  // Ownership crest banner hanging prominently on the front beam
  const ownedBanner = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 2.2, 0.08),
    makeMat(0xd6a034, 0.55, 0.25),
  );
  ownedBanner.position.set(7.1, 3.6, 5.56);
  ownedBanner.visible = false;
  group.add(ownedBanner);

  // Subtle glowing amber interaction ring across the wide open courtyard apron
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(5.6, 6.2, 32),
    new THREE.MeshBasicMaterial({ color: 0xf09234, side: THREE.DoubleSide, transparent: true, opacity: 0.42 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.34, 2.6);
  group.add(ring);

  let prevStrikeIdx = -1;
  let grindSparkTimer = 0;

  return {
    group,
    emberMesh,
    flameMesh,
    hearthLight,
    ownedBanner,
    setOwned(owned: boolean) {
      ownedBanner.visible = owned;
    },
    update(elapsed: number, dt: number) {
      // 1) Fire stoking cycle (bellows pump + poker jab flare up the forge flames!)
      const stokeCycle = elapsed * 0.85;
      const isPoking = Math.sin(stokeCycle * 0.7) > 0;
      const bellowsPump = Math.max(0, Math.sin(elapsed * 2.5));
      bTopPivot.rotation.x = isPoking ? 0.06 : -0.05 - bellowsPump * 0.34;
      const fireSurge = 1 + bellowsPump * (isPoking ? 0.16 : 0.42);
      const flick = 0.9 + Math.sin(elapsed * 11.5) * 0.14 + Math.cos(elapsed * 17.3) * 0.08;
      const fScaleY = flick * fireSurge;
      flameMesh.scale.set(0.95 + Math.sin(elapsed * 8.2) * 0.1, fScaleY, 0.95 + Math.cos(elapsed * 9.4) * 0.08);
      flameInner.scale.set(0.9 + Math.cos(elapsed * 14) * 0.09, fScaleY * 0.95, 0.9);
      flameSideL.scale.setScalar(0.85 + Math.sin(elapsed * 10.7 + 1.2) * 0.15);
      flameSideR.scale.setScalar(0.88 + Math.cos(elapsed * 12.1 + 2.4) * 0.15);
      emberMat.emissiveIntensity = 1.65 + (fireSurge - 1) * 2.4 + Math.sin(elapsed * 7.2) * 0.25;

      // Apprentice stoker animation (right arm pokes hearth coals, left arm works bellows handle)
      if (isPoking) {
        const thrust = Math.sin(elapsed * 4.4);
        stoker.armR.rotation.x = -1.35 + thrust * 0.28;
        stoker.armR.rotation.z = -0.1;
        stoker.armL.rotation.x = -0.85 + Math.sin(elapsed * 2.2) * 0.14;
        stoker.body.rotation.x = 0.14 + thrust * 0.08;
      } else {
        stoker.armR.rotation.x = -0.78 + Math.sin(elapsed * 1.4) * 0.06;
        stoker.armL.rotation.x = -1.2 + bellowsPump * 0.55;
        stoker.body.rotation.x = 0.1 + bellowsPump * 0.12;
      }
      stoker.head.rotation.x = 0.12 + Math.sin(elapsed * 2.1) * 0.05;

      // 2) Master Blacksmith hammering anvil on crisp rhythmic 1.15s strike cycle
      const strikePeriod = 1.15;
      const strikeIdx = Math.floor(elapsed / strikePeriod);
      const phase = (elapsed % strikePeriod) / strikePeriod;
      let hammerPitch = -1.1;
      let bodyPitch = 0.05;
      if (phase < 0.42) {
        // Slow dramatic wind-up overhead
        const t = phase / 0.42;
        hammerPitch = -0.95 - t * 1.85;
        bodyPitch = -0.06 - t * 0.12;
      } else if (phase < 0.54) {
        // Fast downward slam onto glowing blade!
        const t = (phase - 0.42) / 0.12;
        hammerPitch = -2.8 + t * t * 1.95;
        bodyPitch = -0.18 + t * 0.36;
      } else {
        // Impact bounce & hold
        const t = (phase - 0.54) / 0.46;
        hammerPitch = -0.85 - Math.sin(t * Math.PI) * 0.28;
        bodyPitch = 0.18 * (1 - t);
      }
      masterSmith.armR.rotation.x = hammerPitch;
      masterSmith.armL.rotation.x = -1.08 + Math.sin(elapsed * 2.5) * 0.04;
      masterSmith.body.rotation.x = bodyPitch;
      masterSmith.head.rotation.x = 0.18 + bodyPitch * 0.35;

      // Trigger bright radial anvil sparks burst on impact!
      if (phase >= 0.53 && strikeIdx !== prevStrikeIdx) {
        prevStrikeIdx = strikeIdx;
        hotBladeMat.emissiveIntensity = 3.6;
        for (let i = 0; i < anvilSparks.length; i++) {
          const sp = anvilSparks[i];
          const a = (i / anvilSparks.length) * Math.PI * 2 + Math.random() * 0.45;
          const spd = 2.0 + Math.random() * 3.4;
          sp.mesh.position.set(anvilX + 0.06, 1.9, anvilZ);
          sp.vx = Math.cos(a) * spd;
          sp.vy = 2.2 + Math.random() * 2.8;
          sp.vz = Math.sin(a) * spd;
          sp.life = 0.36 + Math.random() * 0.24;
          sp.maxLife = sp.life;
          sp.mesh.visible = true;
        }
      }
      hotBladeMat.emissiveIntensity = Math.max(1.5, hotBladeMat.emissiveIntensity - dt * 2.8);

      for (let i = 0; i < anvilSparks.length; i++) {
        const sp = anvilSparks[i];
        if (sp.life <= 0) continue;
        sp.life -= dt;
        if (sp.life <= 0) {
          sp.mesh.visible = false;
          continue;
        }
        sp.vy -= 9.8 * dt;
        sp.mesh.position.x += sp.vx * dt;
        sp.mesh.position.y += sp.vy * dt;
        sp.mesh.position.z += sp.vz * dt;
        sp.mesh.scale.setScalar(0.5 + (sp.life / sp.maxLife) * 0.9);
      }

      // 3) Journeyman sharpening at spinning grindstone
      grindWheel.rotation.x += dt * 4.4;
      grinder.armR.rotation.x = -1.25 + Math.sin(elapsed * 5.2) * 0.07;
      grinder.armL.rotation.x = -1.18 + Math.cos(elapsed * 5.2) * 0.07;
      grinder.body.rotation.x = 0.14 + Math.sin(elapsed * 2.6) * 0.04;
      grindSparkTimer -= dt;
      if (grindSparkTimer <= 0) {
        grindSparkTimer = 0.12;
        const gs = grindSparks.find((p) => p.life <= 0);
        if (gs) {
          gs.mesh.position.set(4.15 + (Math.random() - 0.5) * 0.12, 1.85, 0.98);
          gs.vx = (Math.random() - 0.5) * 1.1;
          gs.vy = 0.6 + Math.random() * 1.3;
          gs.vz = -1.4 - Math.random() * 1.2;
          gs.life = 0.28 + Math.random() * 0.14;
          gs.maxLife = gs.life;
          gs.mesh.visible = true;
        }
      }
      for (let i = 0; i < grindSparks.length; i++) {
        const gs = grindSparks[i];
        if (gs.life <= 0) continue;
        gs.life -= dt;
        if (gs.life <= 0) {
          gs.mesh.visible = false;
          continue;
        }
        gs.vy -= 7.5 * dt;
        gs.mesh.position.x += gs.vx * dt;
        gs.mesh.position.y += gs.vy * dt;
        gs.mesh.position.z += gs.vz * dt;
      }

      // 4) Rising hearth fire embers
      for (let i = 0; i < emberSparks.length; i++) {
        const em = emberSparks[i];
        em.life += dt;
        em.mesh.position.x += (em.vx + Math.sin(elapsed * 5 + i) * 0.35) * dt;
        em.mesh.position.y += em.vy * (isPoking ? 1.1 : 1.4) * dt;
        em.mesh.position.z += em.vz * dt;
        const t = em.life / em.maxLife;
        em.mesh.scale.setScalar(Math.max(0.15, (1 - t) * 1.05));
        if (em.life >= em.maxLife) {
          em.life = 0;
          em.mesh.position.set(-3.8 + (Math.random() - 0.5) * 2.3, 2.25, -3.15 + (Math.random() - 0.5) * 0.9);
        }
      }

      // 5) Rising chimney smoke plume
      for (let i = 0; i < smokePuffs.length; i++) {
        const p = smokePuffs[i];
        p.phase = (p.phase + dt * p.speed) % 1;
        const t = p.phase;
        p.mesh.position.set(
          -3.8 + t * t * p.driftX * 3.4 + Math.sin(elapsed * 1.4 + i) * 0.25,
          10.1 + t * 8.2,
          -3.35 + t * p.driftZ * 3.2,
        );
        p.mesh.scale.setScalar(0.65 + t * 2.35);
        p.mat.opacity = Math.sin(t * Math.PI) * 0.44;
      }

      // 6) Quench trough subtle rising steam wisps
      for (let i = 0; i < steamPuffs.length; i++) {
        const s = steamPuffs[i];
        s.phase = (s.phase + dt * 0.48) % 1;
        const t = s.phase;
        s.mesh.position.set(-3.15 + (i - 1.5) * 0.36 + Math.sin(elapsed * 2 + i) * 0.14, 1.35 + t * 1.6, 1.25);
        s.mesh.scale.setScalar(0.45 + t * 1.15);
        s.mat.opacity = Math.sin(t * Math.PI) * 0.26;
      }
    },
  };
}

// ---- MINEABLE IRON ORE / SCRAP NODE ----
export function buildOreNode(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const rockMat = makeMat(0x5a5f66, 0.9, 0.08, { map: textures.stone });
  const oreMat = makeMat(0xaeb9c8, 0.26, 0.88);
  const glintMat = makeMat(0xcfa05a, 0.32, 0.78);

  const main = new THREE.Mesh(new THREE.DodecahedronGeometry(1.18, 0), rockMat);
  main.scale.set(1.18, 0.92, 0.98);
  main.position.y = 0.72;
  main.castShadow = true;
  main.receiveShadow = true;

  const side = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 0), rockMat);
  side.position.set(0.88, 0.42, 0.34);
  side.castShadow = true;

  const veinCoords: [number, number, number, number][] = [
    [-0.3, 1.25, 0.48, 0.28],
    [0.42, 1.0, -0.42, 0.26],
    [0.12, 0.65, 0.88, 0.24],
    [0.92, 0.68, 0.28, 0.22],
  ];
  veinCoords.forEach(([x, y, z, r], idx) => {
    const v = new THREE.Mesh(
      new THREE.OctahedronGeometry(r, 0),
      idx === 1 ? glintMat : oreMat,
    );
    v.position.set(x, y, z);
    v.rotation.set(idx * 0.8, idx * 1.1, 0.3);
    g.add(v);
  });

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.45, 1.66, 20),
    new THREE.MeshBasicMaterial({ color: 0xaac4de, side: THREE.DoubleSide, transparent: true, opacity: 0.42 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;

  g.add(main, side, ring);
  return g;
}

// ---- WOODPILE / TIMBER CHOPPING STATION ----
export function buildWoodpile(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const barkMat = makeMat(0x5b3f27, 0.9, 0.02, { map: textures.wood });
  const cutMat = makeMat(0xc7a36f, 0.82, 0.0);
  const ironMat = makeMat(0x636b75, 0.38, 0.82);

  const offsets: [number, number, number][] = [
    [-0.35, 0.22, 0],
    [0.05, 0.22, 0],
    [0.45, 0.22, 0],
    [-0.15, 0.56, 0],
    [0.25, 0.56, 0],
    [0.05, 0.88, 0],
  ];
  for (const [x, y, z] of offsets) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 1.45, 7), barkMat);
    log.rotation.x = Math.PI / 2;
    log.position.set(x, y, z);
    log.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.18, 7), cutMat);
    cap.position.set(x, y, z + 0.73);
    g.add(log, cap);
  }

  // Chopping stump + embedded hatchet
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.62, 8), barkMat);
  stump.position.set(1.05, 0.31, 0.32);
  stump.castShadow = true;
  const stumpTop = new THREE.Mesh(new THREE.CircleGeometry(0.35, 8), cutMat);
  stumpTop.rotation.x = -Math.PI / 2;
  stumpTop.position.set(1.05, 0.63, 0.32);
  const axeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.65, 5), cutMat);
  axeHandle.position.set(1.16, 0.86, 0.32);
  axeHandle.rotation.z = -0.58;
  const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.05), ironMat);
  axeHead.position.set(1.0, 0.7, 0.32);
  axeHead.rotation.z = -0.58;

  g.add(stump, stumpTop, axeHandle, axeHead);
  return g;
}

// ---- NAMED VILLAGE NPCs & OPTIONAL REQUEST MARKER ----
export interface NpcRig {
  group: THREE.Group;
  questMarker: THREE.Group;
  levelSprite?: THREE.Sprite;
  body: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  cloak: THREE.Mesh;
  setWalkAnim(moving: boolean, phase: number, speedMult?: number): void;
  setHasRequest(has: boolean): void;
}

export function buildNpcCharacter(def: Omit<NpcDef, 'id' | 'level'> & { id: string; level?: number }): NpcRig {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const isFemale = def.gender === 'female';
  const isChild = Boolean(def.isChild);

  const skinMat = makeSharedMat(0xe5c39c, 0.72, 0.02);
  const tunicMat = makeSharedMat(def.tunicColor, 0.85, 0.02);
  const cloakMat = makeSharedMat(def.cloakColor, 0.88, 0.0, false, THREE.DoubleSide);
  const bootMat = makeSharedMat(0x3a2a1d, 0.9, 0.04);
  const defaultHair =
    def.hairColor !== undefined
      ? def.hairColor
      : def.id === 'halvor'
        ? 0xd8d2c6
        : def.id === 'freya' || def.id === 'ingrid'
          ? 0xc28a38
          : def.id === 'astrid' || def.id === 'yrsa'
            ? 0x8f4627
            : def.id === 'maren' || def.id === 'sigrid'
              ? 0x6b4728
              : 0x4b3424;
  const hairMat = makeSharedMat(defaultHair, 0.85, 0.02);

  // Feet / Legs pivoted at the hips for natural walking stride
  const legGeo = sharedGeo('npc_leg', () => new THREE.CylinderGeometry(0.085, 0.075, 0.78, 7));
  const legSpread = isFemale ? 0.11 : 0.14;
  const legL = new THREE.Group();
  legL.position.set(-legSpread, 0.78, 0);
  const legLMesh = new THREE.Mesh(legGeo, bootMat);
  legLMesh.position.y = -0.39;
  legLMesh.castShadow = true;
  legL.add(legLMesh);

  const legR = new THREE.Group();
  legR.position.set(legSpread, 0.78, 0);
  const legRMesh = new THREE.Mesh(legGeo, bootMat);
  legRMesh.position.y = -0.39;
  legRMesh.castShadow = true;
  legR.add(legRMesh);
  body.add(legL, legR);

  // Torso (slimmer bodice + flared ankle-length Norse apron-gown for women!)
  let gownSkirt: THREE.Mesh | null = null;
  let torso: THREE.Mesh;
  if (isFemale) {
    torso = new THREE.Mesh(
      sharedGeo('npc_female_bodice', () => new THREE.CylinderGeometry(0.21, 0.25, 0.62, 8)),
      tunicMat,
    );
    torso.position.y = 1.2;
    torso.castShadow = true;

    // Long flared Viking gown skirt covering down to ankles
    gownSkirt = new THREE.Mesh(
      sharedGeo('npc_female_skirt', () => new THREE.CylinderGeometry(0.24, 0.44, 0.86, 10)),
      tunicMat,
    );
    gownSkirt.position.y = 0.52;
    gownSkirt.castShadow = true;

    // Contrasting woven Norse pinafore apron panel over front & subtle hem trim
    const apronFront = new THREE.Mesh(
      sharedGeo('npc_female_apron', () => new THREE.CylinderGeometry(0.248, 0.415, 0.76, 8, 1, false, -0.78, 1.56)),
      cloakMat,
    );
    apronFront.position.set(0, 0.56, 0.018);

    const apronTrimMat = makeSharedMat(0xc99c3c, 0.45, 0.48);
    const hemTrim = new THREE.Mesh(
      sharedGeo('npc_female_hem', () => new THREE.TorusGeometry(0.425, 0.022, 5, 16)),
      apronTrimMat,
    );
    hemTrim.rotation.x = Math.PI / 2;
    hemTrim.position.y = 0.14;

    const waistSash = new THREE.Mesh(
      sharedGeo('npc_female_sash', () => new THREE.CylinderGeometry(0.252, 0.262, 0.085, 10)),
      cloakMat,
    );
    waistSash.position.y = 0.92;

    // Traditional paired oval bronze tortoise brooches fastening the apron straps
    const broochGeo = sharedGeo('npc_female_brooch', () => new THREE.SphereGeometry(0.042, 6, 5));
    const broochL = new THREE.Mesh(broochGeo, apronTrimMat);
    broochL.position.set(-0.11, 1.38, 0.195);
    const broochR = new THREE.Mesh(broochGeo, apronTrimMat);
    broochR.position.set(0.11, 1.38, 0.195);

    body.add(gownSkirt, apronFront, hemTrim, waistSash, broochL, broochR);
  } else {
    torso = new THREE.Mesh(
      sharedGeo('npc_torso', () => new THREE.CylinderGeometry(0.28, 0.33, 0.76, 8)),
      tunicMat,
    );
    torso.position.y = 1.12;
    torso.castShadow = true;
  }

  // Cloak / shawl draped down back
  const cloak = new THREE.Mesh(
    isFemale
      ? sharedGeo('npc_female_shawl', () => new THREE.BoxGeometry(0.44, 0.62, 0.08))
      : sharedGeo('npc_cloak', () => new THREE.BoxGeometry(0.54, 0.86, 0.09)),
    cloakMat,
  );
  cloak.position.set(0, isFemale ? 1.2 : 1.05, isFemale ? -0.21 : -0.24);
  cloak.rotation.x = 0.08;

  // Arms + hands pivoted at shoulders for natural counter-swing
  const armGeo = isFemale
    ? sharedGeo('npc_female_arm', () => new THREE.CylinderGeometry(0.056, 0.048, 0.58, 6))
    : sharedGeo('npc_arm', () => new THREE.CylinderGeometry(0.07, 0.06, 0.62, 6));
  const handGeo = sharedGeo('npc_hand', () => new THREE.SphereGeometry(isFemale ? 0.056 : 0.065, 6, 5));
  const shoulderX = isFemale ? 0.27 : 0.34;
  const shoulderY = isFemale ? 1.43 : 1.42;

  const armL = new THREE.Group();
  armL.position.set(-shoulderX, shoulderY, 0.02);
  armL.rotation.z = isFemale ? 0.18 : 0.14;
  const armLMesh = new THREE.Mesh(armGeo, tunicMat);
  armLMesh.position.y = -0.29;
  const handL = new THREE.Mesh(handGeo, skinMat);
  handL.position.set(0, -0.58, 0.03);
  armL.add(armLMesh, handL);

  const armR = new THREE.Group();
  armR.position.set(shoulderX, shoulderY, 0.02);
  armR.rotation.z = isFemale ? -0.18 : -0.14;
  const armRMesh = new THREE.Mesh(armGeo, tunicMat);
  armRMesh.position.y = -0.29;
  const handR = new THREE.Mesh(handGeo, skinMat);
  handR.position.set(0, -0.58, 0.03);
  armR.add(armRMesh, handR);
  body.add(armL, armR);

  // Head & expressive eyes/hair/braids/beard
  const head = new THREE.Mesh(sharedGeo('npc_head', () => new THREE.SphereGeometry(0.22, 10, 8)), skinMat);
  head.position.set(0, 1.72, 0);
  head.castShadow = true;
  if (isChild) head.scale.setScalar(1.12);

  const hairCap = new THREE.Mesh(
    sharedGeo('npc_hair', () => new THREE.SphereGeometry(0.23, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55)),
    hairMat,
  );
  hairCap.position.set(0, 1.75, -0.02);
  if (isChild) hairCap.scale.setScalar(1.12);

  const eyeMat = makeSharedBasicMat(0x1a1e24);
  const eyeGeo = sharedGeo('npc_eye', () => new THREE.SphereGeometry(0.025, 5, 4));
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.075, 1.73, isChild ? 0.21 : 0.19);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.075, 1.73, isChild ? 0.21 : 0.19);
  body.add(torso, cloak, head, hairCap, eyeL, eyeR);

  if (isFemale) {
    // Draped hair down back & side braids + woven Norse headband
    const backHair = new THREE.Mesh(
      sharedGeo('npc_female_hair_back', () => new THREE.CylinderGeometry(0.14, 0.11, 0.42, 7)),
      hairMat,
    );
    backHair.position.set(0, 1.54, -0.17);
    backHair.rotation.x = 0.16;

    const braidGeo = sharedGeo('npc_female_braid', () => new THREE.CylinderGeometry(0.042, 0.028, 0.34, 6));
    const braidL = new THREE.Mesh(braidGeo, hairMat);
    braidL.position.set(-0.14, 1.52, 0.06);
    const braidR = new THREE.Mesh(braidGeo, hairMat);
    braidR.position.set(0.14, 1.52, 0.06);

    const headband = new THREE.Mesh(
      sharedGeo('npc_female_band', () => new THREE.TorusGeometry(0.218, 0.026, 5, 14)),
      cloakMat,
    );
    headband.rotation.x = Math.PI * 0.48;
    headband.position.set(0, 1.81, 0.0);
    if (isChild) headband.scale.setScalar(1.12);

    body.add(backHair, braidL, braidR, headband);
  }

  const shouldHaveBeard =
    !isFemale &&
    !isChild &&
    (def.hasBeard === true ||
      def.id === 'halvor' ||
      def.id === 'torvald' ||
      def.id === 'orik' ||
      def.id === 'captain_olaf' ||
      def.id === 'leif' ||
      def.id === 'bram' ||
      def.id === 'ragnar' ||
      def.id === 'keld' ||
      def.id === 'thormod');
  if (shouldHaveBeard) {
    const beard = new THREE.Mesh(sharedGeo('npc_beard', () => new THREE.ConeGeometry(0.16, 0.28, 7)), hairMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 1.54, 0.12);
    body.add(beard);
  }

  if (def.isWealthy) {
    // Rich gold belt & shoulder brooch distinguishing Earl, Town Merchant, and rich farmers
    const goldMat = makeSharedMat(0xe5b842, 0.28, 0.82);
    const belt = new THREE.Mesh(sharedGeo('npc_belt', () => new THREE.CylinderGeometry(0.305, 0.315, 0.09, 10)), goldMat);
    belt.position.y = 0.88;
    const brooch = new THREE.Mesh(sharedGeo('npc_brooch', () => new THREE.SphereGeometry(0.055, 7, 6)), goldMat);
    brooch.position.set(0.12, 1.4, 0.25);
    body.add(belt, brooch);
  }
  if (def.id === 'captain_olaf') {
    // Distinct commander helm with gold-trimmed crimson crest so Olaf never blends into guards
    const helmMat = makeSharedMat(0x9aa4b0, 0.34, 0.82);
    const goldMat = makeSharedMat(0xdcb44c, 0.32, 0.8);
    const crestMat = makeSharedMat(0xb82e24, 0.78, 0.08);
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.245, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.56), helmMat);
    helm.position.set(0, 1.76, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 6, 14), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 1.76, 0);
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.42), crestMat);
    crest.position.set(0, 2.04, -0.02);
    body.add(helm, rim, crest);
    body.scale.setScalar(1.08);
  }
  if (def.isTraveling) {
    // Merchant's tall gold-trimmed traveler hat
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.06, 10), cloakMat);
    brim.position.set(0, 1.9, 0);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.28, 8), tunicMat);
    top.position.set(0, 2.04, 0);
    body.add(brim, top);
  }
  if (isChild) {
    body.scale.setScalar(isFemale ? 0.62 : 0.66);
  }

  // Subtle floor ring marking NPC conversation spot (omitted for ambient family villagers & kids)
  const ringKey = def.id === 'captain_olaf' ? 'npc_ring_capt' : 'npc_ring_std';
  const ring = new THREE.Mesh(
    sharedGeo(ringKey, () => new THREE.RingGeometry(def.id === 'captain_olaf' ? 0.72 : 0.65, def.id === 'captain_olaf' ? 0.96 : 0.78, 20)),
    makeSharedBasicMat(
      def.isTraveling ? 0x2ec4b6 : def.id === 'captain_olaf' ? 0xffd24c : def.isWealthy ? 0xf5c542 : 0xf2d16b,
      def.id === 'captain_olaf' ? 0.72 : def.isWealthy ? 0.62 : 0.42,
      THREE.DoubleSide,
    ),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  ring.visible = !def.hideRing;
  group.add(ring);

  // Floating golden "!" marker ONLY visible when NPC has an occasional special request
  const questMarker = new THREE.Group();
  const markMat = makeSharedBasicMat(0xffd147);
  const bar = new THREE.Mesh(sharedGeo('npc_qbar', () => new THREE.BoxGeometry(0.11, 0.36, 0.11)), markMat);
  bar.position.y = 0.22;
  const dot = new THREE.Mesh(sharedGeo('npc_qdot', () => new THREE.BoxGeometry(0.11, 0.11, 0.11)), markMat);
  dot.position.y = -0.06;
  questMarker.add(bar, dot);
  questMarker.position.set(0, 2.55, 0);
  questMarker.visible = false;
  group.add(questMarker);

  let levelSprite: THREE.Sprite | undefined;
  if (typeof def.level === 'number' && def.level > 0 && !isChild) {
    levelSprite = createLevelLabelSprite(def.level, '#f8fafc', def.name);
    levelSprite.position.set(0, def.id === 'captain_olaf' || def.id === 'earl_hakon' ? 2.75 : 2.52, 0);
    levelSprite.scale.set(def.id === 'captain_olaf' || def.id === 'earl_hakon' ? 3.55 : 2.85, 0.72, 1);
    group.add(levelSprite);
  }

  return {
    group,
    questMarker,
    levelSprite,
    body,
    legL,
    legR,
    armL,
    armR,
    cloak,
    setWalkAnim(moving: boolean, phase: number, speedMult = 1.0) {
      if (moving) {
        const t = phase * (isChild ? 8.2 : 6.4) * speedMult;
        const stride = Math.sin(t);
        const legAmp = isFemale ? 0.34 : 0.52;
        legL.rotation.x = stride * legAmp;
        legR.rotation.x = -stride * legAmp;
        armL.rotation.x = -stride * 0.42;
        armR.rotation.x = stride * 0.42;
        body.position.y = Math.abs(Math.sin(t)) * (isChild ? 0.075 : 0.055);
        body.rotation.z = stride * 0.032;
        cloak.rotation.x = 0.14 + Math.abs(Math.cos(t)) * 0.07;
        if (gownSkirt) {
          gownSkirt.rotation.x = stride * 0.04;
          gownSkirt.rotation.z = stride * 0.03;
        }
      } else {
        // Relax limbs smoothly back to idle stance with subtle breathing bob
        legL.rotation.x *= 0.8;
        legR.rotation.x *= 0.8;
        armL.rotation.x *= 0.8;
        armR.rotation.x *= 0.8;
        body.rotation.z *= 0.8;
        if (gownSkirt) {
          gownSkirt.rotation.x *= 0.8;
          gownSkirt.rotation.z *= 0.8;
        }
        cloak.rotation.x = 0.08 + (cloak.rotation.x - 0.08) * 0.8;
        body.position.y = Math.sin(phase * 1.9) * 0.015;
      }
    },
    setHasRequest(has: boolean) {
      questMarker.visible = has;
    },
  };
}

// ---- TRAVELING MERCHANT WAGON CART ----
export function buildTravelingMerchantCart(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x6e4b2a, 0.86, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x3f2a18, 0.9, 0.02);
  const canvasTeal = makeMat(0x1f7a7a, 0.82, 0.0, { side: THREE.DoubleSide });
  const canvasGold = makeMat(0xdca032, 0.78, 0.04, { side: THREE.DoubleSide });

  const bed = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 2.0), wood);
  bed.position.y = 0.92;
  bed.castShadow = true;
  g.add(bed);

  for (const wx of [-1.2, 1.2]) {
    for (const wz of [-1.06, 1.06]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.085, 6, 12), darkWood);
      wheel.position.set(wx, 0.62, wz);
      g.add(wheel);
    }
  }
  for (const px of [-1.55, 1.55]) {
    for (const pz of [-0.9, 0.9]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.75, 0.14), darkWood);
      post.position.set(px, 1.85, pz);
      g.add(post);
    }
  }
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.12, 2.4), canvasTeal);
  awning.position.set(0, 2.75, 0);
  awning.castShadow = true;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(3.74, 0.18, 0.25), canvasGold);
  trim.position.set(0, 2.66, 1.15);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 0.78), wood);
  crate.position.set(-0.7, 1.4, 0.1);
  const bannerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.2, 6), darkWood);
  bannerPole.position.set(1.75, 2.1, 1.05);
  const banner = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.35, 0.75), canvasGold);
  banner.position.set(1.75, 3.65, 1.42);
  g.add(awning, trim, crate, bannerPole, banner);
  return g;
}

// ---- MANUAL ANIMAL WATER & FEED TROUGHS (visual empty/full levels + upgradeable barrels!) ----
export interface AnimalTroughsRig {
  group: THREE.Group;
  waterTroughHit: THREE.Mesh;
  feedTroughHit: THREE.Mesh;
  setTier(tier: number): void;
  setLevels(waterPct: number, feedPct: number, maxCapacity?: number): void;
}

export function buildAnimalTroughs(textures: GameTextures): AnimalTroughsRig {
  const group = new THREE.Group();
  const wood = makeMat(0x6b4b2d, 0.88, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x3e2a17, 0.9, 0.02);
  const ironHoop = makeMat(0x2e3238, 0.45, 0.72);
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x38a3d1, roughness: 0.14, metalness: 0.22 });
  const grainMat = makeMat(0xdcb44a, 0.92, 0.0);

  const makeSupplyBarrel = (isWater: boolean) => {
    const bg = new THREE.Group();
    const stave = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.92, 10), wood);
    stave.position.y = 0.46;
    stave.castShadow = true;
    const hLow = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.39, 0.06, 10), ironHoop);
    hLow.position.y = 0.24;
    const hHigh = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.42, 0.06, 10), ironHoop);
    hHigh.position.y = 0.74;
    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.06, 10),
      isWater ? waterMat : grainMat,
    );
    topCap.position.y = 0.86;
    bg.add(stave, hLow, hHigh, topCap);
    return bg;
  };

  // Water Trough (left)
  const wBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.56, 0.95), wood);
  wBox.position.set(-1.7, 0.28, 0);
  wBox.castShadow = true;
  const wRim = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.1, 0.72), darkWood);
  wRim.position.set(-1.7, 0.54, 0);
  const waterSurface = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.66), waterMat);
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.set(-1.7, 0.58, 0);
  const waterBarrel = makeSupplyBarrel(true);
  waterBarrel.position.set(-3.35, 0, 0);
  const waterTroughHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 1.45, 1.45),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  waterTroughHit.position.set(-2.15, 0.72, 0);

  // Feed / Grain Trough (right)
  const fBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.56, 0.95), wood);
  fBox.position.set(1.7, 0.28, 0);
  fBox.castShadow = true;
  const grainMesh = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.36, 0.68), grainMat);
  grainMesh.position.set(1.7, 0.5, 0);
  const feedBarrel = makeSupplyBarrel(false);
  feedBarrel.position.set(3.35, 0, 0);
  const feedTroughHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 1.45, 1.45),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  feedTroughHit.position.set(2.15, 0.72, 0);

  group.add(wBox, wRim, waterSurface, waterBarrel, waterTroughHit, fBox, grainMesh, feedBarrel, feedTroughHit);

  return {
    group,
    waterTroughHit,
    feedTroughHit,
    setTier(tier: number) {
      const bScale = tier >= 4 ? 1.56 : tier === 3 ? 1.28 : tier === 2 ? 1.02 : 0.76;
      waterBarrel.scale.set(bScale, bScale, bScale);
      feedBarrel.scale.set(bScale, bScale, bScale);
      waterBarrel.position.x = -3.05 - (bScale - 0.76) * 0.48;
      feedBarrel.position.x = 3.05 + (bScale - 0.76) * 0.48;
    },
    setLevels(waterPct: number, feedPct: number, maxCapacity = 100) {
      const denom = Math.max(100, maxCapacity);
      const wn = Math.max(0, Math.min(1, waterPct / denom));
      waterSurface.visible = waterPct > 1.5;
      waterSurface.position.y = 0.24 + wn * 0.36;
      const fn = Math.max(0, Math.min(1, feedPct / denom));
      grainMesh.visible = feedPct > 1.5;
      grainMesh.scale.y = Math.max(0.15, fn);
      grainMesh.position.y = 0.32 + fn * 0.2;
    },
  };
}

// ---- BUTCHER STORE (Distinct Red-Striped Meat Shop & Chopping Block) ----
export function buildButcherStore(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x785332, 0.86, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x422a18, 0.9, 0.02);
  const crimson = makeMat(0x8e2420, 0.84, 0.02, { side: THREE.DoubleSide });
  const cream = makeMat(0xebe2d0, 0.88, 0.0, { side: THREE.DoubleSide });
  const stone = makeMat(0x6b6f75, 0.9, 0.05, { map: textures.stone });
  const meatMat = makeMat(0xb8463a, 0.62, 0.06);
  const boneMat = makeMat(0xeae2d2, 0.8, 0.0);
  const steelMat = makeMat(0xbec6cf, 0.25, 0.88);

  // Raised flagstone plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.26, 3.6), stone);
  base.position.y = 0.13;
  base.receiveShadow = true;
  g.add(base);

  // Back timber wall & counter
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.9, 0.24), darkWood);
  backWall.position.set(0, 1.55, -1.35);
  backWall.castShadow = true;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.05, 1.05), wood);
  counter.position.set(0, 0.72, 0.45);
  counter.castShadow = true;
  g.add(backWall, counter);

  // Corner support posts
  for (const sx of [-2.4, 2.4]) {
    for (const sz of [-1.25, 1.25]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.15, 0.22), darkWood);
      post.position.set(sx, 1.65, sz);
      post.castShadow = true;
      g.add(post);
    }
  }

  // Striped red & cream overhanging butcher awning
  for (let i = 0; i < 6; i++) {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.12, 3.55),
      i % 2 === 0 ? crimson : cream,
    );
    stripe.position.set(-2.3 + i * 0.92, 3.22, 0.12);
    stripe.rotation.x = 0.2;
    stripe.castShadow = true;
    g.add(stripe);
  }

  // Hanging crossbeam with cured hams & sausage links
  const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.4, 6), steelMat);
  rackBar.rotation.z = Math.PI / 2;
  rackBar.position.set(0, 2.55, -0.55);
  g.add(rackBar);
  for (const hx of [-1.5, -0.5, 0.55, 1.45]) {
    const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 5), steelMat);
    hook.position.set(hx, 2.38, -0.55);
    const ham = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.45, 4, 6), meatMat);
    ham.position.set(hx, 1.92, -0.55);
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 6), boneMat);
    bone.position.set(hx, 2.26, -0.55);
    g.add(hook, ham, bone);
  }

  // Heavy round oak chopping block & embedded steel cleaver
  const block = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.52, 0.92, 10), wood);
  block.position.set(-1.35, 0.68, 1.0);
  block.castShadow = true;
  const cleaverBlade = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.04), steelMat);
  cleaverBlade.position.set(-1.35, 1.24, 1.0);
  cleaverBlade.rotation.z = -0.3;
  const cleaverHandle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.06), darkWood);
  cleaverHandle.position.set(-1.08, 1.32, 1.0);
  cleaverHandle.rotation.z = -0.3;
  g.add(block, cleaverBlade, cleaverHandle);

  // Salting barrel & display slab with fresh cuts
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.9, 10), wood);
  barrel.position.set(1.85, 0.66, 0.98);
  barrel.castShadow = true;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 0.62), boneMat);
  slab.position.set(0.35, 1.29, 0.45);
  const roast = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 4, 6), meatMat);
  roast.rotation.z = Math.PI / 2;
  roast.position.set(0.35, 1.44, 0.45);
  g.add(barrel, slab, roast);

  // Butcher signboard hanging above awning edge
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.52, 0.1), crimson);
  sign.position.set(0, 3.68, 1.35);
  const signTrim = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.6, 0.07), darkWood);
  signTrim.position.set(0, 3.68, 1.32);
  g.add(signTrim, sign);

  return g;
}

// ---- FISH POND (Sculpted Sunken Basin, Pier, Reeds, Lilies & Species Fish) ----
export interface FishPondRig {
  group: THREE.Group;
  fishGroups: {
    group: THREE.Group;
    bodyMat: THREE.MeshStandardMaterial;
    finMat: THREE.MeshStandardMaterial;
    tail: THREE.Mesh;
  }[];
  ripples: THREE.Mesh[];
  setBuilt(built: boolean): void;
  setTier(tier: number): void;
  setPondFish(list: PondFishSave[]): void;
}

export function buildFishPond(textures: GameTextures): FishPondRig {
  const group = new THREE.Group();
  const unbuiltGroup = new THREE.Group();
  const builtGroup = new THREE.Group();

  // Unbuilt blueprint outline with wooden corner stakes & rope markers
  const stakeMat = makeMat(0x7c5833, 0.88, 0.02);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.95, 6), stakeMat);
    s.position.set(Math.cos(a) * 4.2, 0.45, Math.sin(a) * 3.3);
    unbuiltGroup.add(s);
  }
  const outlineRing = new THREE.Mesh(
    new THREE.RingGeometry(3.55, 3.9, 28),
    new THREE.MeshBasicMaterial({ color: 0x5db6db, side: THREE.DoubleSide, transparent: true, opacity: 0.5 }),
  );
  outlineRing.scale.set(1.12, 0.88, 1);
  outlineRing.rotation.x = -Math.PI / 2;
  outlineRing.position.y = 0.09;
  unbuiltGroup.add(outlineRing);

  // BUILT SCULPTED NORDIC POND
  const bankMat = makeMat(0x6b5a3e, 0.94, 0.0, { flatShading: true });
  const mudMat = makeMat(0x283a3c, 0.96, 0.0);
  const rockMat = makeMat(0x6c747a, 0.88, 0.06, { map: textures.stone, flatShading: true });
  const mossMat = makeMat(0x4d733f, 0.94, 0.0, { flatShading: true });
  const woodMat = makeMat(0x7b5633, 0.85, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x4a311c, 0.9, 0.02);
  const reedMat = makeMat(0x4f783f, 0.88, 0.0);
  const cattailMat = makeMat(0x4d3121, 0.94, 0.0);

  // Raised mossy earthen rim enclosing the pond naturally on the hillside
  const rim = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.65, 7, 28), bankMat);
  rim.scale.set(1.12, 0.88, 0.58);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.14;
  rim.receiveShadow = true;
  builtGroup.add(rim);

  // Dark deep pond floor underneath translucent water
  const pondBed = new THREE.Mesh(new THREE.CircleGeometry(4.3, 28), mudMat);
  pondBed.scale.set(1.12, 0.88, 1);
  pondBed.rotation.x = -Math.PI / 2;
  pondBed.position.y = 0.06;
  builtGroup.add(pondBed);

  // Deep center water layer
  const deepWater = new THREE.Mesh(
    new THREE.CircleGeometry(2.65, 24),
    new THREE.MeshStandardMaterial({
      color: 0x164c66,
      roughness: 0.16,
      metalness: 0.25,
      transparent: true,
      opacity: 0.88,
    }),
  );
  deepWater.scale.set(1.12, 0.88, 1);
  deepWater.rotation.x = -Math.PI / 2;
  deepWater.position.y = 0.25;
  builtGroup.add(deepWater);

  // Translucent shallow turquoise rim water (lets you see swimming species clearly!)
  const waterSurface = new THREE.Mesh(
    new THREE.CircleGeometry(4.2, 28),
    new THREE.MeshStandardMaterial({
      color: 0x3596b8,
      roughness: 0.12,
      metalness: 0.28,
      transparent: true,
      opacity: 0.58,
    }),
  );
  waterSurface.scale.set(1.12, 0.88, 1);
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.y = 0.31;
  builtGroup.add(waterSurface);

  // Soft animated ripple rings on surface
  const ripples: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.55, 20),
      new THREE.MeshBasicMaterial({ color: 0xc2ecfa, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }),
    );
    r.rotation.x = -Math.PI / 2;
    r.position.set(i === 0 ? -1.1 : i === 1 ? 1.4 : 0.2, 0.33, i === 0 ? -0.5 : i === 1 ? 0.6 : 1.0);
    builtGroup.add(r);
    ripples.push(r);
  }

  // Varied shoreline boulders + mossy caps (natural organic cluster, gap at front pier)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    if (a > 1.2 && a < 1.95) continue; // leave clear opening for wooden pier!
    const rx = Math.cos(a) * (4.65 + (i % 3) * 0.18);
    const rz = Math.sin(a) * (3.7 + (i % 2) * 0.18);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48 + (i % 4) * 0.14, 0), rockMat);
    rock.scale.set(1.25, 0.58 + (i % 2) * 0.18, 0.95);
    rock.position.set(rx, 0.26, rz);
    rock.rotation.set(i * 0.3, a, i * 0.1);
    rock.castShadow = true;
    builtGroup.add(rock);
    if (i % 3 === 0) {
      const cap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), mossMat);
      cap.scale.set(1.2, 0.35, 1.0);
      cap.position.set(rx, 0.56, rz);
      builtGroup.add(cap);
    }
  }

  // Weathered wooden fishing/feeding pier jutting from south bank over water
  const pier = new THREE.Group();
  for (let p = 0; p < 5; p++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 0.42), woodMat);
    plank.position.set(0, 0.58, 4.35 - p * 0.48);
    plank.castShadow = true;
    plank.receiveShadow = true;
    pier.add(plank);
  }
  for (const px of [-0.78, 0.78]) {
    for (const pz of [2.5, 4.3]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, pz < 3 ? 1.15 : 0.85, 6), darkWood);
      post.position.set(px, pz < 3 ? 0.45 : 0.35, pz);
      post.castShadow = true;
      pier.add(post);
    }
  }
  // Feed bucket sitting right on the pier corner
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 8), darkWood);
  bucket.position.set(0.62, 0.8, 3.4);
  builtGroup.add(pier, bucket);

  // Mossy fallen driftwood log on the west bank
  const log = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.8, 7), darkWood);
  log.rotation.z = Math.PI / 2;
  log.rotation.y = 0.65;
  log.position.set(-4.1, 0.34, -1.7);
  log.castShadow = true;
  builtGroup.add(log);

  // Clusters of swaying reeds / cattails on north & east edges
  const reedAngles = [-2.5, -2.25, -2.0, -0.7, -0.45, -0.25, 0.35, 0.58, 2.4, 2.65];
  reedAngles.forEach((ra, idx) => {
    const baseX = Math.cos(ra) * 4.25;
    const baseZ = Math.sin(ra) * 3.3;
    for (let s = 0; s < 3; s++) {
      const h = 1.05 + ((idx + s) % 3) * 0.32;
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, h, 5), reedMat);
      stalk.position.set(baseX + (s - 1) * 0.18, h * 0.48 + 0.1, baseZ + (s % 2) * 0.16);
      stalk.rotation.z = (s - 1) * 0.08;
      builtGroup.add(stalk);
      if (s === 1) {
        const top = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 3, 5), cattailMat);
        top.position.set(stalk.position.x, h * 0.85 + 0.1, stalk.position.z);
        builtGroup.add(top);
      }
    }
  });

  // Water lily pads with small cream/pink blossoms
  const lilyMat = makeMat(0x3f8446, 0.78, 0.02);
  const blossomMat = makeMat(0xf7d6dc, 0.7, 0.0);
  for (const [lx, lz, hasFlower] of [
    [-2.0, 0.9, true],
    [2.1, -1.1, false],
    [1.6, 1.4, true],
    [-1.4, -1.5, false],
  ] as [number, number, boolean][]) {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.42, 10, 0.25, Math.PI * 1.85), lilyMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(lx, 0.325, lz);
    builtGroup.add(pad);
    if (hasFlower) {
      const flower = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), blossomMat);
      flower.scale.set(1.2, 0.55, 1.2);
      flower.position.set(lx + 0.06, 0.38, lz);
      builtGroup.add(flower);
    }
  }

  // Sculpted fish meshes (body + dorsal fin + tail fin + eyes) colored per species!
  const fishGroups: FishPondRig['fishGroups'] = [];
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111518 });
  for (let i = 0; i < 24; i++) {
    const fg = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x6ea8a1, roughness: 0.38, metalness: 0.25 });
    const finMat = new THREE.MeshStandardMaterial({ color: 0xd69f6a, roughness: 0.5, metalness: 0.1, side: THREE.DoubleSide });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), bodyMat);
    body.scale.set(0.62, 0.85, 2.05);
    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 4), finMat);
    dorsal.scale.set(0.28, 1.0, 1.4);
    dorsal.position.set(0, 0.17, -0.02);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.26, 4), finMat);
    tail.scale.set(0.25, 1.0, 1.0);
    tail.rotation.x = Math.PI / 2;
    tail.position.set(0, 0, -0.36);
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.028, 5, 4), eyeMat);
    eyeL.position.set(-0.075, 0.04, 0.21);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.075;

    fg.add(body, dorsal, tail, eyeL, eyeR);
    fg.position.y = 0.22;
    fg.visible = false;
    builtGroup.add(fg);
    fishGroups.push({ group: fg, bodyMat, finMat, tail });
  }

  // TIER 2: Stone-lined pond bank ring & wider planked timber dock
  const pondTier2 = new THREE.Group();
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    if (a > 1.15 && a < 2.0) continue;
    const stone = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.36, 0.56), rockMat);
    stone.position.set(Math.cos(a) * 4.75, 0.32, Math.sin(a) * 3.72);
    stone.rotation.y = -a + Math.PI / 2;
    stone.castShadow = true;
    pondTier2.add(stone);
  }
  const sideWingL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.1, 2.15), woodMat);
  sideWingL.position.set(-1.18, 0.58, 3.4);
  const sideWingR = sideWingL.clone();
  sideWingR.position.x = 1.18;
  pondTier2.add(sideWingL, sideWingR);
  pondTier2.visible = false;
  builtGroup.add(pondTier2);

  // TIER 3: Dock railing posts, hanging lantern & fish storage barrel
  const pondTier3 = new THREE.Group();
  const pondLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xffaa33,
    emissiveIntensity: 1.6,
    roughness: 0.3,
  });
  for (const px of [-1.42, 1.42]) {
    const rPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.65, 6), darkWood);
    rPost.position.set(px, 0.85, 2.55);
    rPost.castShadow = true;
    pondTier3.add(rPost);
    const railSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.85), woodMat);
    railSide.position.set(px, 1.25, 3.45);
    pondTier3.add(railSide);
  }
  const lanternPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.6, 6), darkWood);
  lanternPole.position.set(1.42, 1.35, 2.55);
  const lanternArm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.08), darkWood);
  lanternArm.position.set(1.15, 2.58, 2.55);
  const lanternGlobe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), pondLanternMat);
  lanternGlobe.position.set(0.92, 2.34, 2.55);
  const fishBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.29, 0.62, 9), darkWood);
  fishBarrel.position.set(-1.12, 0.9, 2.95);
  pondTier3.add(lanternPole, lanternArm, lanternGlobe, fishBarrel);
  pondTier3.visible = false;
  builtGroup.add(pondTier3);

  // TIER 4: Grand Nordic fishery arch, twin pier lanterns & extra stone coping
  const pondTier4 = new THREE.Group();
  const copedRing = new THREE.Mesh(new THREE.TorusGeometry(4.65, 0.22, 6, 28), rockMat);
  copedRing.scale.set(1.12, 0.88, 0.8);
  copedRing.rotation.x = Math.PI / 2;
  copedRing.position.y = 0.44;
  const dockArchTop = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.2, 0.22), darkWood);
  dockArchTop.position.set(0, 2.62, 2.55);
  const poleL4 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.62, 6), darkWood);
  poleL4.position.set(-1.42, 1.35, 2.55);
  const lanternGlobeL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), pondLanternMat);
  lanternGlobeL.position.set(-0.92, 2.34, 2.55);
  const brassBadge = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.2, 0.1), makeMat(0xd4a43a, 0.26, 0.88));
  brassBadge.position.set(0, 2.75, 2.55);
  pondTier4.add(copedRing, dockArchTop, poleL4, lanternGlobeL, brassBadge);
  pondTier4.visible = false;
  builtGroup.add(pondTier4);

  // Fish feed barrel that grows visibly bigger with upgrades (up to 500%)
  const pondFeedBarrel = new THREE.Group();
  const pfStave = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.35, 0.88, 10), makeMat(0x6b4b2d, 0.88, 0.02, { map: textures.wood }));
  pfStave.position.y = 0.44;
  pfStave.castShadow = true;
  const pfHoop = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.4, 0.06, 10), makeMat(0x2e3238, 0.45, 0.72));
  pfHoop.position.y = 0.68;
  const pfTop = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 10), makeMat(0xdcb44a, 0.9, 0));
  pfTop.position.y = 0.84;
  pondFeedBarrel.add(pfStave, pfHoop, pfTop);
  pondFeedBarrel.position.set(2.3, 0, 2.55);
  builtGroup.add(pondFeedBarrel);

  group.add(unbuiltGroup, builtGroup);
  builtGroup.visible = false;

  return {
    group,
    fishGroups,
    ripples,
    setBuilt(built: boolean) {
      unbuiltGroup.visible = !built;
      builtGroup.visible = built;
    },
    setTier(tier: number) {
      pondTier2.visible = tier >= 2;
      pondTier3.visible = tier >= 3;
      pondTier4.visible = tier >= 4;
      const sc = tier >= 4 ? 1.14 : tier >= 3 ? 1.09 : tier >= 2 ? 1.04 : 1.0;
      builtGroup.scale.set(sc, 1, sc);
      const bScale = tier >= 4 ? 1.56 : tier === 3 ? 1.28 : tier === 2 ? 1.02 : 0.76;
      pondFeedBarrel.scale.set(bScale, bScale, bScale);
    },
    setPondFish(list: PondFishSave[]) {
      fishGroups.forEach((f, idx) => {
        const pf = list[idx];
        if (!pf) {
          f.group.visible = false;
          return;
        }
        const def = FISH_DEFS[pf.species] ?? FISH_DEFS.trout;
        f.group.visible = true;
        f.bodyMat.color.setHex(def.bodyColor);
        f.finMat.color.setHex(def.finColor);
        const growthScale = pf.stage === 'grown' ? 1.05 : 0.42 + pf.progress * 0.56;
        f.group.scale.setScalar(growthScale * def.scaleMult);
      });
    },
  };
}

// ---- COZY ENTERABLE PLAYER HOUSE INTERIOR (Isolated Room at y: 80) ----
export interface HouseInteriorRig {
  group: THREE.Group;
  exitDoorHit: THREE.Mesh;
  sleepMatHit: THREE.Mesh;
  hearthFlame: THREE.Mesh;
  furnitureGroup: THREE.Group;
}

export function buildHouseInterior(textures: GameTextures): HouseInteriorRig {
  const group = new THREE.Group();
  const floorMat = makeMat(0x7a5432, 0.84, 0.02, { map: textures.wood });
  const wallMat = makeMat(0x5c3e26, 0.88, 0.02, { map: textures.wood });
  const beamMat = makeMat(0x3a2616, 0.9, 0.02);
  const stoneMat = makeMat(0x636669, 0.92, 0.04, { map: textures.stone });

  // Cozy floor (12 x 10 units)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, 10), floorMat);
  floor.position.y = -0.15;
  floor.receiveShadow = true;
  group.add(floor);

  // Walls (4 sides, height 4.4)
  const backW = new THREE.Mesh(new THREE.BoxGeometry(12.4, 4.4, 0.3), wallMat);
  backW.position.set(0, 2.2, -5.0);
  const frontW = new THREE.Mesh(new THREE.BoxGeometry(12.4, 4.4, 0.3), wallMat);
  frontW.position.set(0, 2.2, 5.0);
  const leftW = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.4, 10.4), wallMat);
  leftW.position.set(-6.0, 2.2, 0);
  const rightW = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.4, 10.4), wallMat);
  rightW.position.set(6.0, 2.2, 0);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.3, 10.6), beamMat);
  ceiling.position.y = 4.45;
  group.add(backW, frontW, leftW, rightW, ceiling);

  // Timber ceiling rafters
  for (const rz of [-3.2, 0, 3.2]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(12.1, 0.32, 0.32), beamMat);
    beam.position.set(0, 4.18, rz);
    group.add(beam);
  }

  // Exit Door (south wall, z = +4.82)
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.9, 0.22), beamMat);
  doorFrame.position.set(0, 1.45, 4.82);
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.65, 0.14), makeMat(0x8a5e34, 0.78, 0.04, { map: textures.wood }));
  doorLeaf.position.set(0, 1.33, 4.78);
  const doorHandle = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), makeMat(0xd9b04c, 0.3, 0.85));
  doorHandle.position.set(0.48, 1.25, 4.68);
  const exitDoorHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 3.0, 0.8),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  exitDoorHit.position.set(0, 1.5, 4.6);
  group.add(doorFrame, doorLeaf, doorHandle, exitDoorHit);

  // Stone Fireplace / Hearth (north wall center)
  const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.5, 1.2), stoneMat);
  hearth.position.set(0, 1.25, -4.35);
  const firePit = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 0.75), makeMat(0x1f1916, 0.96, 0));
  firePit.position.set(0, 0.65, -4.0);
  const hearthFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.95, 6),
    new THREE.MeshBasicMaterial({ color: 0xffa62b, transparent: true, opacity: 0.92 }),
  );
  hearthFlame.position.set(0, 0.72, -3.95);
  group.add(hearth, firePit, hearthFlame);

  // Glowing daylight window panes on east & west walls
  const winMat = new THREE.MeshBasicMaterial({ color: 0xdff0ff, transparent: true, opacity: 0.88 });
  for (const wx of [-5.82, 5.82]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 1.8), winMat);
    win.position.set(wx, 2.35, -0.5);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 2.0), beamMat);
    frame.position.set(wx, 2.35, -0.5);
    group.add(frame, win);
  }

  // Warm interior point light from hearth + soft overhead fill
  const hearthLight = new THREE.PointLight(0xffb45c, 26, 18, 1.5);
  hearthLight.position.set(0, 1.9, -3.0);
  const ceilLight = new THREE.PointLight(0xfff0d4, 14, 20, 1.3);
  ceilLight.position.set(0, 3.8, 0.5);
  group.add(hearthLight, ceilLight);

  // Starter woven straw sleeping mat + rolled wool blanket (east corner, opposite chest)
  const matGroup = new THREE.Group();
  matGroup.position.set(3.2, 0, -2.2);
  const strawMat = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.14, 2.55),
    makeMat(0xc9ad68, 0.96, 0.0),
  );
  strawMat.position.y = 0.07;
  strawMat.receiveShadow = true;
  const matTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 0.07, 2.68),
    makeMat(0x7a572c, 0.94, 0.02),
  );
  matTrim.position.y = 0.035;
  const pillowRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 1.25, 7),
    makeMat(0xd9ccb0, 0.9, 0.02),
  );
  pillowRoll.rotation.z = Math.PI * 0.5;
  pillowRoll.position.set(0, 0.24, -0.92);
  const blanket = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.12, 1.55),
    makeMat(0x6b2f28, 0.92, 0.02),
  );
  blanket.position.set(0, 0.18, 0.36);
  const sleepMatHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.2, 2.8),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  sleepMatHit.position.set(0, 0.55, 0);
  matGroup.add(matTrim, strawMat, pillowRoll, blanket, sleepMatHit);
  group.add(matGroup);

  const furnitureGroup = new THREE.Group();
  group.add(furnitureGroup);

  return { group, exitDoorHit, sleepMatHit, hearthFlame, furnitureGroup };
}

export function buildHouseFurnitureMesh(textures: GameTextures, type: HouseFurnitureType): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x7c5432, 0.82, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x472f1c, 0.88, 0.02);
  const iron = makeMat(0x4a5058, 0.36, 0.85);
  const cloth = makeMat(0x9c3d2d, 0.88, 0.0);

  if (type === 'chest') {
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.72, 0.82), wood);
    box.position.y = 0.36;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.24, 0.86), darkWood);
    lid.position.y = 0.84;
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.08), makeMat(0xdcb04c, 0.3, 0.85));
    clasp.position.set(0, 0.72, 0.43);
    g.add(box, lid, clasp);
  } else if (type === 'bed') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.46, 2.55), darkWood);
    frame.position.y = 0.28;
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.24, 2.38), makeMat(0xe6dfd0, 0.9, 0));
    mattress.position.y = 0.56;
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.16, 1.55), cloth);
    blanket.position.set(0, 0.68, 0.36);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.22, 0.52), makeMat(0xf4eee0, 0.9, 0));
    pillow.position.set(0, 0.74, -0.82);
    const headBoard = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.1, 0.16), darkWood);
    headBoard.position.set(0, 0.65, -1.26);
    g.add(frame, mattress, blanket, pillow, headBoard);
  } else if (type === 'table') {
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.15), wood);
    top.position.y = 0.88;
    for (const lx of [-0.95, 0.95]) {
      for (const lz of [-0.46, 0.46]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.86, 0.12), darkWood);
        leg.position.set(lx, 0.43, lz);
        g.add(leg);
      }
    }
    g.add(top);
  } else if (type === 'chair') {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 0.62), wood);
    seat.position.y = 0.52;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.09), darkWood);
    back.position.set(0, 0.86, -0.26);
    for (const lx of [-0.24, 0.24]) {
      for (const lz of [-0.24, 0.24]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), darkWood);
        leg.position.set(lx, 0.25, lz);
        g.add(leg);
      }
    }
    g.add(seat, back);
  } else if (type === 'weapon_rack') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 0.65), darkWood);
    base.position.y = 0.08;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.14), wood);
    bar.position.set(0, 1.35, -0.18);
    for (const sx of [-0.82, 0.82]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.12), darkWood);
      post.position.set(sx, 0.86, -0.18);
      g.add(post);
    }
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.25, 0.04), makeMat(0xb6c0cc, 0.25, 0.9));
    sw.position.set(-0.4, 0.92, -0.06);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.85, 5), wood);
    sp.position.set(0.18, 1.05, -0.06);
    const ax = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.06), iron);
    ax.position.set(0.55, 1.25, -0.06);
    g.add(base, bar, sw, sp, ax);
  } else if (type === 'rug') {
    const outer = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 2.2), cloth);
    outer.position.y = 0.02;
    const inner = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 1.6), makeMat(0xdca23a, 0.9, 0));
    inner.position.y = 0.025;
    g.add(outer, inner);
  } else if (type === 'shield_wall') {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.09, 14), cloth);
    sh.rotation.x = Math.PI / 2;
    sh.position.y = 1.9;
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), iron);
    boss.position.set(0, 1.9, 0.06);
    g.add(sh, boss);
  } else if (type === 'lantern') {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 1.35, 6), iron);
    stand.position.y = 0.68;
    const globe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.28), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    globe.position.y = 1.48;
    const light = new THREE.PointLight(0xffcb66, 12, 10, 1.5);
    light.position.y = 1.52;
    g.add(stand, globe, light);
  } else if (type === 'hearth_pot') {
    const tripod = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 0.62, 10), iron);
    tripod.position.y = 0.36;
    const soup = new THREE.Mesh(new THREE.CircleGeometry(0.4, 10), makeMat(0x9a5b2c, 0.35, 0.05));
    soup.rotation.x = -Math.PI / 2;
    soup.position.y = 0.68;
    g.add(tripod, soup);
  } else if (type === 'amber_brazier') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 0.62, 8), makeMat(0x8c6d3f, 0.42, 0.68));
    base.position.y = 0.31;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.28, 0.3, 8), makeMat(0xb08642, 0.38, 0.72));
    bowl.position.y = 0.72;
    const amber = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.32, 0),
      new THREE.MeshBasicMaterial({ color: 0xffb347 }),
    );
    amber.position.y = 0.96;
    const light = new THREE.PointLight(0xffa73b, 15, 11, 1.5);
    light.position.y = 1.25;
    g.add(base, bowl, amber, light);
  }
  return g;
}

// =====================================================================
// CHICKEN COOP, POULTRY BIRDS, WAGON, STABLE, TAVERN, HOUSES & TORCHES
// =====================================================================

export interface ChickenCoopRig {
  group: THREE.Group;
  builtGroup: THREE.Group;
  outlineGroup: THREE.Group;
  waterMesh: THREE.Mesh;
  feedMesh: THREE.Mesh;
  eggMeshes: THREE.Mesh[];
  waterHit: THREE.Mesh;
  feedHit: THREE.Mesh;
  eggsHit: THREE.Mesh;
  setBuilt: (built: boolean) => void;
  setTier: (tier: number) => void;
  setState: (waterPct: number, feedPct: number, eggs: number, maxCapacity?: number) => void;
}

export function buildChickenCoop(textures: GameTextures): ChickenCoopRig {
  const group = new THREE.Group();
  const builtGroup = new THREE.Group();
  const outlineGroup = new THREE.Group();

  const postMat = makeMat(0x6b4b2d, 0.9, 0.02, { map: textures.wood });
  const roofMat = makeMat(0x8a3a2a, 0.85, 0.02);
  const strawMat = makeMat(0xcfb162, 0.95, 0);
  const waterMat = makeMat(0x3ba0d4, 0.2, 0.15, { transparent: true, opacity: 0.88 });
  const feedMat = makeMat(0xd4a442, 0.9, 0);
  const eggMat = makeMat(0xf7efe1, 0.45, 0.04);

  // Unbuilt outline stakes
  for (const [cx, cz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.95, 5), postMat);
    stake.position.set(cx, 0.46, cz);
    outlineGroup.add(stake);
  }
  const outlineRing = new THREE.Mesh(
    new THREE.RingGeometry(4.0, 4.35, 16),
    new THREE.MeshBasicMaterial({ color: 0xe3b85b, transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
  );
  outlineRing.rotation.x = -Math.PI / 2;
  outlineRing.position.y = 0.08;
  outlineGroup.add(outlineRing);

  // Straw yard ground
  const floor = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.08, 6.2), makeMat(0x7c6942, 0.95, 0));
  floor.position.y = 0.04;
  floor.receiveShadow = true;
  builtGroup.add(floor);

  // Low chicken-wire style timber fence
  for (const fx of [-4, 4]) {
    for (let fz = -3; fz <= 3; fz += 1.5) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.05, 0.16), postMat);
      p.position.set(fx, 0.52, fz);
      builtGroup.add(p);
    }
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 6.1), postMat);
    r1.position.set(fx, 0.42, 0);
    const r2 = r1.clone();
    r2.position.y = 0.88;
    builtGroup.add(r1, r2);
  }
  for (const fz of [-3, 3]) {
    for (let fx = -2.5; fx <= 2.5; fx += 2.5) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.05, 0.16), postMat);
      p.position.set(fx, 0.52, fz);
      builtGroup.add(p);
    }
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.12, 0.1), postMat);
    r1.position.set(0, 0.42, fz);
    const r2 = r1.clone();
    r2.position.y = 0.88;
    builtGroup.add(r1, r2);
  }

  // Cute A-frame Coop House inside back-left corner (properly outward-pitched roof!)
  const house = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 2.2), postMat);
  house.position.set(-2.3, 1.0, -1.65);
  house.castShadow = true;
  const coopAngle = 0.62;
  const coopRun = 0.825 * Math.cos(coopAngle);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.18, 1.75), roofMat);
  roofL.position.set(-2.3, 2.38, -1.65 - coopRun);
  roofL.rotation.x = -coopAngle;
  roofL.castShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.18, 1.75), roofMat);
  roofR.position.set(-2.3, 2.38, -1.65 + coopRun);
  roofR.rotation.x = coopAngle;
  const coopRidge = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.18, 0.2), postMat);
  coopRidge.position.set(-2.3, 2.86, -1.65);
  const coopGableShape = new THREE.Shape();
  coopGableShape.moveTo(-1.12, 0);
  coopGableShape.lineTo(1.12, 0);
  coopGableShape.lineTo(0, 0.96);
  coopGableShape.closePath();
  const coopGableGeo = new THREE.ExtrudeGeometry(coopGableShape, { depth: 2.74, bevelEnabled: false });
  coopGableGeo.rotateY(Math.PI / 2);
  coopGableGeo.translate(-1.37, 0, 0);
  coopGableGeo.computeVertexNormals();
  const coopGable = new THREE.Mesh(coopGableGeo, postMat);
  coopGable.position.set(-2.3, 1.92, -1.65);
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 1.5), postMat);
  ramp.position.set(-2.3, 0.42, -0.1);
  ramp.rotation.x = 0.46;
  builtGroup.add(house, coopGable, roofL, roofR, coopRidge, ramp);

  // Straw Nesting Box with visible eggs
  const nest = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.42, 1.2), postMat);
  nest.position.set(1.6, 0.25, -2.0);
  const straw = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.18, 0.96), strawMat);
  straw.position.set(1.6, 0.46, -2.0);
  builtGroup.add(nest, straw);

  const eggMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 20; i++) {
    const egg = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), eggMat);
    egg.scale.set(0.85, 1.18, 0.85);
    const inWing = i >= 10;
    const localIdx = inWing ? i - 10 : i;
    const col = localIdx % 5;
    const row = Math.floor(localIdx / 5);
    egg.position.set(0.82 + col * 0.39, inWing ? 1.08 : 0.6, -2.18 + row * 0.34);
    egg.visible = false;
    builtGroup.add(egg);
    eggMeshes.push(egg);
  }

  // Water Dish & Seed Feeder along front rail
  const waterBox = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.72), postMat);
  waterBox.position.set(-1.3, 0.22, 2.35);
  const waterMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.52), waterMat);
  waterMesh.position.set(-1.3, 0.38, 2.35);

  const feedBox = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.72), postMat);
  feedBox.position.set(1.3, 0.22, 2.35);
  const feedMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.52), feedMat);
  feedMesh.position.set(1.3, 0.39, 2.35);
  const hoopMat = makeMat(0x2e3238, 0.45, 0.72);
  const makeCoopBarrel = (isWater: boolean) => {
    const bg = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.33, 0.86, 10), postMat);
    body.position.y = 0.43;
    body.castShadow = true;
    const hoop = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.38, 0.06, 10), hoopMat);
    hoop.position.y = 0.66;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.06, 10), isWater ? waterMat : feedMat);
    cap.position.y = 0.82;
    bg.add(body, hoop, cap);
    return bg;
  };
  const coopWaterBarrel = makeCoopBarrel(true);
  coopWaterBarrel.position.set(-2.9, 0, 2.35);
  const coopFeedBarrel = makeCoopBarrel(false);
  coopFeedBarrel.position.set(2.9, 0, 2.35);
  builtGroup.add(waterBox, waterMesh, feedBox, feedMesh, coopWaterBarrel, coopFeedBarrel);

  // TIER 2: Upper nesting box rack + covered nesting awning + second feed trough
  const coopTier2 = new THREE.Group();
  const nestUpper = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.42, 1.15), postMat);
  nestUpper.position.set(1.6, 0.74, -2.0);
  const strawUpper = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 0.92), strawMat);
  strawUpper.position.set(1.6, 0.96, -2.0);
  const nestRoof = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 1.55), roofMat);
  nestRoof.position.set(1.6, 1.55, -2.0);
  nestRoof.rotation.x = 0.28;
  nestRoof.castShadow = true;
  for (const nx of [0.35, 2.85]) {
    const np = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 0.14), postMat);
    np.position.set(nx, 0.75, -2.55);
    coopTier2.add(np);
  }
  coopTier2.add(nestUpper, strawUpper, nestRoof);
  coopTier2.visible = false;
  builtGroup.add(coopTier2);

  // TIER 3: Expanded roofed poultry barn wing with ridge cupola
  const coopTier3 = new THREE.Group();
  const barnWing = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.85, 2.15), postMat);
  barnWing.position.set(2.45, 0.95, 0.6);
  barnWing.castShadow = true;
  const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.16, 2.6), roofMat);
  wingRoof.position.set(2.45, 2.02, 0.6);
  wingRoof.rotation.z = -0.18;
  wingRoof.castShadow = true;
  const cupola = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.65), postMat);
  cupola.position.set(-2.3, 3.05, -1.65);
  const cupolaCap = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.45, 4), roofMat);
  cupolaCap.rotation.y = Math.PI / 4;
  cupolaCap.position.set(-2.3, 3.55, -1.65);
  coopTier3.add(barnWing, wingRoof, cupola, cupolaCap);
  coopTier3.visible = false;
  builtGroup.add(coopTier3);

  // TIER 4: Covered pergola aviary run roof, stone corner plinths & hanging lanterns
  const coopTier4 = new THREE.Group();
  const stonePlinthMat = makeMat(0x7c8287, 0.88, 0.05, { map: textures.stone });
  const coopLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xffaa33,
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });
  for (const [cx, cz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) {
    const tp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.65, 0.22), postMat);
    tp.position.set(cx, 1.32, cz);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.42), stonePlinthMat);
    plinth.position.set(cx, 0.14, cz);
    coopTier4.add(tp, plinth);
  }
  const pergolaBeamL = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.16, 0.18), postMat);
  pergolaBeamL.position.set(0, 2.65, 3);
  const pergolaBeamR = pergolaBeamL.clone();
  pergolaBeamR.position.z = -3;
  coopTier4.add(pergolaBeamL, pergolaBeamR);
  for (let gx = -3.2; gx <= 3.2; gx += 1.6) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 6.2), postMat);
    slat.position.set(gx, 2.74, 0);
    coopTier4.add(slat);
  }
  const coopLantern = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), coopLanternMat);
  coopLantern.position.set(0, 2.42, 3.0);
  coopTier4.add(coopLantern);
  coopTier4.visible = false;
  builtGroup.add(coopTier4);

  // Hitboxes
  const waterHit = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
  waterHit.position.set(-1.3, 0.7, 2.35);
  const feedHit = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
  feedHit.position.set(1.3, 0.7, 2.35);
  const eggsHit = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.5, 1.8), new THREE.MeshBasicMaterial({ visible: false }));
  eggsHit.position.set(1.6, 0.75, -2.0);
  builtGroup.add(waterHit, feedHit, eggsHit);

  group.add(builtGroup, outlineGroup);

  return {
    group,
    builtGroup,
    outlineGroup,
    waterMesh,
    feedMesh,
    eggMeshes,
    waterHit,
    feedHit,
    eggsHit,
    setBuilt(built: boolean) {
      builtGroup.visible = built;
      outlineGroup.visible = !built;
    },
    setTier(tier: number) {
      coopTier2.visible = tier >= 2;
      coopTier3.visible = tier >= 3;
      coopTier4.visible = tier >= 4;
      const sc = tier >= 4 ? 1.12 : tier >= 3 ? 1.08 : tier >= 2 ? 1.04 : 1.0;
      builtGroup.scale.set(sc, 1, sc);
      const bScale = tier >= 4 ? 1.56 : tier === 3 ? 1.28 : tier === 2 ? 1.02 : 0.76;
      coopWaterBarrel.scale.set(bScale, bScale, bScale);
      coopFeedBarrel.scale.set(bScale, bScale, bScale);
    },
    setState(waterPct: number, feedPct: number, eggs: number, maxCapacity = 100) {
      const denom = Math.max(100, maxCapacity);
      waterMesh.visible = waterPct > 2;
      waterMesh.position.y = 0.16 + Math.max(0.05, Math.min(1, waterPct / denom)) * 0.23;
      feedMesh.visible = feedPct > 2;
      feedMesh.position.y = 0.16 + Math.max(0.05, Math.min(1, feedPct / denom)) * 0.24;
      eggMeshes.forEach((em, idx) => {
        em.visible = idx < eggs;
      });
    },
  };
}

export interface DogKennelRig {
  group: THREE.Group;
  builtGroup: THREE.Group;
  outlineGroup: THREE.Group;
  stallLocalOffsets: [number, number][];
  setBuilt: (built: boolean) => void;
}

export function buildDogKennel(textures: GameTextures): DogKennelRig {
  const group = new THREE.Group();
  const builtGroup = new THREE.Group();
  const outlineGroup = new THREE.Group();

  const timberMat = makeMat(0x6c4c2e, 0.88, 0.02, { map: textures.wood });
  const darkTimberMat = makeMat(0x4a341f, 0.9, 0.02, { map: textures.wood });
  const roofMat = makeMat(0x523626, 0.86, 0.03, { map: textures.wood });
  const ironMat = makeMat(0x3a4048, 0.42, 0.78);
  const strawMat = makeMat(0xd4b663, 0.96, 0);
  const bowlMat = makeMat(0x7c5b3e, 0.72, 0.05);
  const waterMat = makeMat(0x3aa0d8, 0.18, 0.12, { transparent: true, opacity: 0.86 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xff9f2e,
    emissiveIntensity: 1.45,
    roughness: 0.35,
  });

  // Unbuilt outline stakes + amber ground guide
  for (const [cx, cz] of [[-4.4, -1.9], [4.4, -1.9], [-4.4, 1.9], [4.4, 1.9]]) {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.0, 5), timberMat);
    stake.position.set(cx, 0.48, cz);
    outlineGroup.add(stake);
  }
  const outlineFrame = new THREE.Mesh(
    new THREE.RingGeometry(3.8, 4.15, 4),
    new THREE.MeshBasicMaterial({ color: 0xe3b85b, transparent: true, opacity: 0.48, side: THREE.DoubleSide }),
  );
  outlineFrame.rotation.x = -Math.PI / 2;
  outlineFrame.rotation.z = Math.PI / 4;
  outlineFrame.scale.set(1.55, 0.72, 1);
  outlineFrame.position.y = 0.08;
  outlineGroup.add(outlineFrame);

  // Raised wooden kennel floor (8.8m wide x 3.8m deep)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.12, 3.8), darkTimberMat);
  deck.position.y = 0.06;
  deck.receiveShadow = true;
  builtGroup.add(deck);

  // Back solid timber wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(8.8, 2.05, 0.18), timberMat);
  backWall.position.set(0, 1.12, -1.82);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  builtGroup.add(backWall);

  // 5 Vertical partition walls creating 4 distinct dog cages (each 2.15m wide)
  const divXs = [-4.3, -2.15, 0, 2.15, 4.3];
  for (const dx of divXs) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 3.64), timberMat);
    wall.position.set(dx, 1.12, -0.02);
    wall.castShadow = true;
    wall.receiveShadow = true;
    builtGroup.add(wall);
    const frontPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.25, 0.18), darkTimberMat);
    frontPost.position.set(dx, 1.22, 1.8);
    frontPost.castShadow = true;
    builtGroup.add(frontPost);
  }

  // Sloped overhanging roof + ridge beam
  const roof = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.18, 4.6), roofMat);
  roof.position.set(0, 2.38, 0.05);
  roof.rotation.x = 0.14;
  roof.castShadow = true;
  roof.receiveShadow = true;
  builtGroup.add(roof);

  const frontHeader = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.18, 0.18), darkTimberMat);
  frontHeader.position.set(0, 2.06, 1.8);
  builtGroup.add(frontHeader);

  // 4 cage interiors: iron side bars with open doorway center, straw bedding, food/water bowl
  const stallCenters = [-3.22, -1.08, 1.08, 3.22];
  const stallLocalOffsets: [number, number][] = [];
  for (const sx of stallCenters) {
    stallLocalOffsets.push([sx, -0.15]);

    // Left & right iron cage bars leaving ~1.05m open center door so dogs walk in/out naturally
    for (const side of [-1, 1]) {
      for (const barOff of [0.58, 0.78, 0.94]) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.92, 6), ironMat);
        bar.position.set(sx + side * barOff, 1.06, 1.8);
        builtGroup.add(bar);
      }
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.06), ironMat);
      rail.position.set(sx + side * 0.76, 1.38, 1.8);
      const railLow = rail.clone();
      railLow.position.y = 0.42;
      builtGroup.add(rail, railLow);
    }

    // Small arch trim above cage doorway
    const doorLint = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.1, 0.14), darkTimberMat);
    doorLint.position.set(sx, 1.62, 1.8);
    builtGroup.add(doorLint);

    // Warm straw sleeping mat near back of cage
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.1, 1.25), darkTimberMat);
    bedFrame.position.set(sx, 0.16, -0.78);
    const straw = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 1.1), strawMat);
    straw.position.set(sx, 0.22, -0.78);
    straw.receiveShadow = true;
    builtGroup.add(bedFrame, straw);

    // Water & food bowl beside doorway
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.14, 9), bowlMat);
    bowl.position.set(sx + 0.62, 0.18, 0.98);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 8), waterMat);
    water.position.set(sx + 0.62, 0.23, 0.98);
    builtGroup.add(bowl, water);
  }

  // Warm kennel lantern hung center front
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), lanternMat);
  lantern.position.set(0, 1.82, 2.02);
  builtGroup.add(lantern);

  group.add(builtGroup, outlineGroup);
  return {
    group,
    builtGroup,
    outlineGroup,
    stallLocalOffsets,
    setBuilt(built: boolean) {
      builtGroup.visible = built;
      outlineGroup.visible = !built;
    },
  };
}

export function buildBirdMesh(species: BirdSpecies): THREE.Group {
  const g = new THREE.Group();
  const isTurkey = species === 'turkey';
  const bodyColor = isTurkey ? 0x5c3c28 : 0xf4efe4;
  const bodyMat = makeMat(bodyColor, 0.85, 0);
  const combMat = makeMat(0xc93228, 0.55, 0);
  const beakMat = makeMat(0xe89a28, 0.55, 0.04);

  const legHeight = isTurkey ? 0.38 : 0.28;
  const hipY = legHeight + 0.02;
  const bodyY = isTurkey ? 0.62 : 0.44;
  const legSpread = isTurkey ? 0.14 : 0.1;

  // Articulated legs (feathered thigh cuff + sturdy shank + splayed 3-toed feet)
  const legs: THREE.Group[] = [];
  for (const lx of [-legSpread, legSpread]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(lx, hipY, 0);

    const thigh = new THREE.Mesh(
      new THREE.CylinderGeometry(isTurkey ? 0.088 : 0.068, isTurkey ? 0.052 : 0.04, isTurkey ? 0.14 : 0.11, 6),
      bodyMat,
    );
    thigh.position.y = -0.02;
    thigh.castShadow = true;

    const shank = new THREE.Mesh(
      new THREE.CylinderGeometry(isTurkey ? 0.044 : 0.036, isTurkey ? 0.038 : 0.031, legHeight, 6),
      beakMat,
    );
    shank.position.y = -legHeight * 0.5;
    shank.castShadow = true;

    // 3 forward splayed toes + rear heel spur
    const toeLen = isTurkey ? 0.16 : 0.12;
    const toeW = isTurkey ? 0.032 : 0.026;
    const toeH = 0.024;
    for (const [ang, len] of [
      [0, toeLen],
      [0.48, toeLen * 0.86],
      [-0.48, toeLen * 0.86],
      [Math.PI, toeLen * 0.5],
    ] as [number, number][]) {
      const toe = new THREE.Mesh(new THREE.BoxGeometry(toeW, toeH, len), beakMat);
      toe.position.set(Math.sin(ang) * len * 0.45, -legHeight + toeH * 0.5 - 0.005, Math.cos(ang) * len * 0.45);
      toe.rotation.y = ang;
      legPivot.add(toe);
    }

    legPivot.add(thigh, shank);
    g.add(legPivot);
    legs.push(legPivot);
  }
  g.userData.legs = legs;

  const body = new THREE.Mesh(new THREE.SphereGeometry(isTurkey ? 0.34 : 0.24, 9, 8), bodyMat);
  body.scale.set(0.95, 0.88, 1.25);
  body.position.y = bodyY;
  body.castShadow = true;

  // Sculpted side wings
  const wingMat = makeMat(isTurkey ? 0x4b2f1f : 0xe9e1d0, 0.86, 0);
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(isTurkey ? 0.18 : 0.13, 6, 6), wingMat);
    wing.scale.set(0.36, 0.72, 1.35);
    wing.position.set(s * (isTurkey ? 0.29 : 0.21), bodyY + 0.02, -0.02);
    wing.rotation.z = s * -0.18;
    wing.castShadow = true;
    g.add(wing);
  }

  const head = new THREE.Mesh(new THREE.SphereGeometry(isTurkey ? 0.16 : 0.14, 7, 6), makeMat(isTurkey ? 0x6b2f2a : bodyColor, 0.8, 0));
  head.position.set(0, bodyY + (isTurkey ? 0.38 : 0.28), isTurkey ? 0.24 : 0.18);
  head.castShadow = true;

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, bodyY + (isTurkey ? 0.35 : 0.26), isTurkey ? 0.42 : 0.34);

  const comb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.14), combMat);
  comb.position.set(0, bodyY + (isTurkey ? 0.48 : 0.43), isTurkey ? 0.24 : 0.19);

  // Tail (fanned for turkey!)
  const tail = isTurkey
    ? new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.14, 0.1, 7), makeMat(0x70492e, 0.9, 0))
    : new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 5), makeMat(0xebe4d4, 0.88, 0));
  if (isTurkey) {
    tail.rotation.x = Math.PI / 2.6;
    tail.position.set(0, bodyY + 0.2, -0.4);
  } else {
    tail.rotation.x = -0.5;
    tail.position.set(0, bodyY + 0.1, -0.28);
  }

  g.add(body, head, beak, comb, tail);
  return g;
}

export interface WagonRig {
  group: THREE.Group;
  wheels: THREE.Mesh[];
  cargoSacks: THREE.Mesh[];
  animalDots: THREE.Mesh[];
  setState: (tier: number, cargoRatio: number, animalCount: number) => void;
}

export function buildWagonRig(textures: GameTextures): WagonRig {
  const group = new THREE.Group();
  const wood = makeMat(0x704c2c, 0.88, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x472f1c, 0.9, 0.02);
  const iron = makeMat(0x3a4048, 0.45, 0.78);
  const sackMat = makeMat(0xc8b282, 0.92, 0);

  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 3.3), wood);
  bed.position.y = 0.92;
  bed.castShadow = true;
  bed.receiveShadow = true;

  // Slatted timber sides
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 3.25), wood);
  sideL.position.set(-1.02, 1.42, 0);
  const sideR = sideL.clone();
  sideR.position.x = 1.02;
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.14), darkWood);
  frontRail.position.set(0, 1.42, 1.58);
  const backRail = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 0.14), darkWood);
  backRail.position.set(0, 1.32, -1.58);
  // Elevated driver's seat bench & footrest at front of wagon (FPV driving view!)
  const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.18, 0.56), darkWood);
  driverSeat.position.set(0, 1.88, 1.15);
  driverSeat.castShadow = true;
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.42, 0.12), darkWood);
  seatBack.position.set(0, 2.12, 0.88);
  const footBoard = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.1, 0.46), wood);
  footBoard.position.set(0, 1.24, 1.82);
  footBoard.rotation.x = -0.22;
  // Hitch shafts extending forward to horse harness
  const shaftL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 2.55), darkWood);
  shaftL.position.set(-0.56, 1.06, 2.82);
  const shaftR = shaftL.clone();
  shaftR.position.x = 0.56;
  const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 0.12), iron);
  yokeBar.position.set(0, 1.06, 3.85);
  group.add(bed, sideL, sideR, frontRail, backRail, driverSeat, seatBack, footBoard, shaftL, shaftR, yokeBar);

  // Wheels
  const wheels: THREE.Mesh[] = [];
  const wheelGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.18, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-1.18, -0.7], [1.18, -0.7], [-1.18, 0.9], [1.18, 0.9]]) {
    const w = new THREE.Mesh(wheelGeo, darkWood);
    w.position.set(wx, 0.68, wz);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 6), iron);
    hub.rotation.z = Math.PI / 2;
    w.add(hub);
    w.castShadow = true;
    group.add(w);
    wheels.push(w);
  }

  // Visual cargo sacks inside wagon bed
  const cargoSacks: THREE.Mesh[] = [];
  for (const [sx, sz] of [[-0.48, 0.75], [0.46, 0.68], [-0.42, -0.2], [0.42, -0.25]]) {
    const sack = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), sackMat);
    sack.scale.set(1.1, 0.75, 1.25);
    sack.position.set(sx, 1.26, sz);
    sack.visible = false;
    group.add(sack);
    cargoSacks.push(sack);
  }

  // Visual livestock markers inside wagon when hauling animals
  const animalDots: THREE.Mesh[] = [];
  const penDotMat = makeMat(0xe8a898, 0.85, 0);
  for (const [ax, az] of [[-0.46, 0.4], [0.46, 0.4], [-0.46, -0.7], [0.46, -0.7]]) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.56, 0.78), penDotMat);
    box.position.set(ax, 1.32, az);
    box.visible = false;
    group.add(box);
    animalDots.push(box);
  }

  return {
    group,
    wheels,
    cargoSacks,
    animalDots,
    setState(tier: number, cargoRatio: number, animalCount: number) {
      group.visible = tier > 0;
      if (tier === 0) return;
      const sc = tier >= 2 ? 1.16 : 0.96;
      group.scale.setScalar(sc);
      const visibleSacks = Math.min(cargoSacks.length, Math.ceil(cargoRatio * cargoSacks.length));
      cargoSacks.forEach((s, i) => { s.visible = i < visibleSacks && i >= animalCount; });
      // Real 3D livestock meshes ride inside the wagon bed; keep legacy marker boxes hidden.
      animalDots.forEach((d) => { d.visible = false; });
    },
  };
}

/**
 * Wide 6-wheel open-rail cattle transport flatbed built specifically to haul 4 big cows
 * clearly visible in a 3x2 grid behind the driver seat, pulled by a 2x2 team of 4 draft oxen.
 */
export function buildCattleWagonRig(textures: GameTextures): WagonRig {
  const group = new THREE.Group();
  const wood = makeMat(0x7a5432, 0.88, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x472f1c, 0.9, 0.02);
  const iron = makeMat(0x3a4048, 0.45, 0.78);
  const ropeMat = makeMat(0x9a8055, 0.9, 0.0);

  // Heavy wide timber flatbed: 5.0m wide x 6.5m long, deck top surface at y = 1.12m
  const bed = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.22, 6.5), wood);
  bed.position.set(0, 1.01, 0);
  bed.castShadow = true;
  bed.receiveShadow = true;
  group.add(bed);

  // Under-bed longitudinal frame beams & cross-axles
  for (const bx of [-1.85, 0, 1.85]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 6.8), darkWood);
    beam.position.set(bx, 0.82, 0.1);
    group.add(beam);
  }
  for (const az of [-2.15, 0.25, 2.65]) {
    const axle = new THREE.Mesh(new THREE.BoxGeometry(5.55, 0.18, 0.18), darkWood);
    axle.position.set(0, 0.74, az);
    group.add(axle);
  }

  // Open low-slat cattle rails so all 4 cows (bodies, legs, spots & heads) stay clearly visible!
  const postXs = [-2.42, 2.42];
  const sidePostZs = [-3.16, -1.58, 0, 1.58, 3.16];
  for (const px of postXs) {
    for (const pz of sidePostZs) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.04, 0.14), darkWood);
      post.position.set(px, 1.62, pz);
      post.castShadow = true;
      group.add(post);
    }
    // Two slim horizontal side rails with generous open gaps between them
    for (const ry of [1.54, 2.02]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 6.46), wood);
      rail.position.set(px, ry, 0);
      group.add(rail);
    }
  }
  // Low open rear tailgate slats & front headboard slats
  for (const ez of [-3.16, 3.16]) {
    for (const mx of [-0.95, 0.95]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.96, 0.12), darkWood);
      post.position.set(mx, 1.58, ez);
      group.add(post);
    }
    for (const ry of [1.52, 1.98]) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.11, 0.08), wood);
      slat.position.set(0, ry, ez);
      group.add(slat);
    }
  }

  // Front driver's bench mounted forward of the cargo bed (low rim so it never blocks the cows!)
  const driverDeck = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.14, 1.15), darkWood);
  driverDeck.position.set(0, 1.02, 3.82);
  const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.54), darkWood);
  driverSeat.position.set(0, 1.88, 3.65);
  driverSeat.castShadow = true;
  const seatLip = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.08), wood);
  seatLip.position.set(0, 2.02, 3.4);
  for (const sx of [-1.05, 1.05]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.12), darkWood);
    leg.position.set(sx, 1.44, 3.65);
    group.add(leg);
  }
  const footBoard = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.48), wood);
  footBoard.position.set(0, 1.24, 4.28);
  footBoard.rotation.x = -0.22;
  group.add(driverDeck, driverSeat, seatLip, footBoard);

  // Heavy draft tongue + twin double-yoke beams aligned precisely with the 4-ox 2x2 team
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 6.2), darkWood);
  tongue.position.set(0, 0.92, 6.35);
  group.add(tongue);
  for (const [yz, span] of [[6.22, 2.95], [9.12, 2.95]] as [number, number][]) {
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(span, 0.15, 0.16), darkWood);
    yoke.position.set(0, 1.56, yz);
    group.add(yoke);
    for (const sx of [-1.14, 1.14]) {
      const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 10), iron);
      collarRing.position.set(sx, 1.44, yz);
      group.add(collarRing);
    }
  }
  // Leather/rope draft traces linking wagon front to rear ox yoke & onward to lead ox yoke
  for (const sx of [-1.14, 1.14]) {
    const traceRear = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 3.15), ropeMat);
    traceRear.position.set(sx * 0.96, 1.0, 4.72);
    const traceFront = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 2.95), ropeMat);
    traceFront.position.set(sx, 1.06, 7.62);
    group.add(traceRear, traceFront);
  }

  // 6 heavy spoked iron-rimmed wheels (3 axles supporting the massive cattle bed)
  const wheels: THREE.Mesh[] = [];
  const wheelOuterGeo = new THREE.TorusGeometry(0.68, 0.085, 8, 18);
  wheelOuterGeo.rotateY(Math.PI / 2);
  const wheelRimGeo = new THREE.TorusGeometry(0.755, 0.026, 6, 18);
  wheelRimGeo.rotateY(Math.PI / 2);
  for (const [wx, wz] of [
    [-2.68, -2.15], [2.68, -2.15],
    [-2.68, 0.25], [2.68, 0.25],
    [-2.68, 2.65], [2.68, 2.65],
  ]) {
    const wheelGroup = new THREE.Mesh(wheelOuterGeo, darkWood);
    wheelGroup.position.set(wx, 0.76, wz);
    wheelGroup.castShadow = true;
    const tire = new THREE.Mesh(wheelRimGeo, iron);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 8), iron);
    hub.rotation.z = Math.PI / 2;
    wheelGroup.add(tire, hub);
    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.34, 0.09), darkWood);
      spoke.rotation.x = (s * Math.PI) / 4;
      wheelGroup.add(spoke);
    }
    group.add(wheelGroup);
    wheels.push(wheelGroup);
  }

  return {
    group,
    wheels,
    cargoSacks: [],
    animalDots: [],
    setState() {},
  };
}

/**
 * Single-ox ale delivery wagon loaded with 4 large iron-hooped oak barrels
 * collected from Orik at the Docks for Maren's Tavern.
 */
export function buildAleWagonRig(textures: GameTextures): { group: THREE.Group; wheels: THREE.Mesh[]; ox: HorseRig } {
  const group = new THREE.Group();
  const wood = makeMat(0x744f2e, 0.88, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x452d1a, 0.9, 0.02);
  const iron = makeMat(0x3a4048, 0.45, 0.78);
  const barrelWood = makeMat(0x8a5b32, 0.82, 0.04, { map: textures.wood });

  // Open timber flatbed (2.4m wide x 3.6m long, deck top y = 1.02m)
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.2, 3.6), wood);
  bed.position.set(0, 0.92, 0);
  bed.castShadow = true;
  bed.receiveShadow = true;
  group.add(bed);

  // Low open corner posts & slim side rails so all 4 barrels read unmistakably
  for (const px of [-1.14, 1.14]) {
    for (const pz of [-1.7, 0, 1.7]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.12), darkWood);
      post.position.set(px, 1.4, pz);
      group.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 3.48), wood);
    rail.position.set(px, 1.62, 0);
    group.add(rail);
  }
  const backRail = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.1, 0.08), wood);
  backRail.position.set(0, 1.56, -1.7);
  group.add(backRail);

  // Elevated front driver's seat plank
  const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 0.5), darkWood);
  driverSeat.position.set(0, 1.74, 1.52);
  driverSeat.castShadow = true;
  const footBoard = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.09, 0.44), wood);
  footBoard.position.set(0, 1.18, 2.04);
  footBoard.rotation.x = -0.22;
  group.add(driverSeat, footBoard);

  // 4 large iron-hooped oak ale barrels arranged cleanly in a 2x2 layout behind the seat
  const barrelSpots: [number, number][] = [
    [-0.56, -0.92], [0.56, -0.92],
    [-0.56, 0.28], [0.56, 0.28],
  ];
  for (const [bx, bz] of barrelSpots) {
    const barrel = new THREE.Group();
    barrel.position.set(bx, 1.52, bz);
    const cask = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 1.0, 12), barrelWood);
    cask.castShadow = true;
    const bulge = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.48, 12), barrelWood);
    bulge.castShadow = true;
    barrel.add(cask, bulge);
    for (const hy of [-0.34, 0, 0.34]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(hy === 0 ? 0.456 : 0.415, 0.022, 6, 14), iron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = hy;
      barrel.add(hoop);
    }
    group.add(barrel);
  }

  // Twin timber pulling shafts fitted around 1 stocky draft ox
  for (const sx of [-0.68, 0.68]) {
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 3.05), darkWood);
    shaft.position.set(sx, 1.04, 3.2);
    group.add(shaft);
  }
  const frontYoke = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 0.12), darkWood);
  frontYoke.position.set(0, 1.56, 4.18);
  group.add(frontYoke);

  // 1 shorter, stocky horned Draft Ox harnessed out front
  const ox = buildDraftOx(textures, 0x5c4636);
  ox.group.position.set(0, 0, 3.6);
  group.add(ox.group);

  // 4 spoked iron-rimmed wheels
  const wheels: THREE.Mesh[] = [];
  const wheelOuterGeo = new THREE.TorusGeometry(0.62, 0.075, 8, 16);
  wheelOuterGeo.rotateY(Math.PI / 2);
  const wheelRimGeo = new THREE.TorusGeometry(0.69, 0.022, 6, 16);
  wheelRimGeo.rotateY(Math.PI / 2);
  for (const [wx, wz] of [[-1.34, -0.95], [1.34, -0.95], [-1.34, 1.0], [1.34, 1.0]]) {
    const w = new THREE.Mesh(wheelOuterGeo, darkWood);
    w.position.set(wx, 0.7, wz);
    w.castShadow = true;
    const tire = new THREE.Mesh(wheelRimGeo, iron);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 7), iron);
    hub.rotation.z = Math.PI / 2;
    w.add(tire, hub);
    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.22, 0.08), darkWood);
      spoke.rotation.x = (s * Math.PI) / 4;
      w.add(spoke);
    }
    group.add(w);
    wheels.push(w);
  }

  return { group, wheels, ox };
}

export interface LitBuildingResult {
  group: THREE.Group;
  windowMats: THREE.MeshStandardMaterial[];
  lanternLights: THREE.PointLight[];
}

export function buildStableBuilding(textures: GameTextures): LitBuildingResult {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];
  const lanternLights: THREE.PointLight[] = [];

  const stone = makeMat(0x69645b, 0.95, 0.02);
  const wood = makeMat(0x6e4b2b, 0.88, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x402a18, 0.9, 0.02);
  const roofMat = makeMat(0x5b422a, 0.86, 0.03);
  const hayMat = makeMat(0xd9b85b, 0.95, 0);
  const metal = makeMat(0x5b6066, 0.42, 0.78);
  const winMat = makeMat(0x3a3228, 0.25, 0.05, { emissive: 0xffa638, emissiveIntensity: 0.15 });
  windowMats.push(winMat);

  // Expanded raised stone foundation (16.0 x 10.6)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.48, 10.6), stone);
  plinth.position.y = 0.24;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Front timber porch deck extending toward the courtyard
  const porchDeck = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.22, 2.8), darkWood);
  porchDeck.position.set(0, 0.34, 4.1);
  porchDeck.receiveShadow = true;
  group.add(porchDeck);

  // Main expanded Horse Dealer Lodge body
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14.8, 4.4, 0.46), wood);
  backWall.position.set(0, 2.68, -3.95);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.46, 4.4, 7.6), wood);
  sideL.position.set(-7.17, 2.68, -0.35);
  sideL.castShadow = true;
  const sideR = sideL.clone();
  sideR.position.x = 7.17;

  // Front wall split around wide double trading doors
  const frontL = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.4, 0.44), wood);
  frontL.position.set(-4.6, 2.68, 3.22);
  frontL.castShadow = true;
  const frontR = frontL.clone();
  frontR.position.x = 4.6;
  const frontHeader = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.35, 0.46), wood);
  frontHeader.position.set(0, 4.2, 3.22);

  // Recessed double timber barn doors with iron strap hinges
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.95, 0.16), darkWood);
  doorL.position.set(-0.92, 1.95, 3.16);
  const doorR = doorL.clone();
  doorR.position.x = 0.92;
  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.24, 0.56), darkWood);
  doorTrim.position.set(0, 3.48, 3.24);
  for (const hx of [-1.25, 1.25]) {
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.08), metal);
    hinge.position.set(hx, 2.5, 3.28);
    group.add(hinge);
  }
  group.add(backWall, sideL, sideR, frontL, frontR, frontHeader, doorL, doorR, doorTrim);

  // Glowing timber-framed windows on front & sides
  const winPositions: [number, number, number, number][] = [
    [-4.6, 2.75, 3.46, 0],
    [4.6, 2.75, 3.46, 0],
    [-7.42, 2.75, -0.35, Math.PI * 0.5],
    [7.42, 2.75, -0.35, Math.PI * 0.5],
  ];
  for (const [wx, wy, wz, wry] of winPositions) {
    const wFrame = new THREE.Group();
    const pane = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.2, 0.08), winMat);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.16, 0.16), darkWood);
    frameTop.position.y = 0.64;
    const frameBot = frameTop.clone();
    frameBot.position.y = -0.64;
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.24, 0.12), darkWood);
    wFrame.add(pane, frameTop, frameBot, mullionV);
    wFrame.position.set(wx, wy, wz);
    wFrame.rotation.y = wry;
    group.add(wFrame);
  }

  // Covered front porch posts & beam
  for (const px of [-6.9, -2.8, 2.8, 6.9]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.34, 3.9, 0.34), darkWood);
    post.position.set(px, 2.38, 5.15);
    post.castShadow = true;
    group.add(post);
  }
  const porchBeam = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.32, 0.36), darkWood);
  porchBeam.position.set(0, 4.35, 5.15);
  group.add(porchBeam);

  // Steep grand gabled roof with hayloft overhang
  const stableAngle = 0.48;
  const halfSlope = 3.25;
  const stableRun = halfSlope * Math.cos(stableAngle);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.32, halfSlope * 2), roofMat);
  roofL.position.set(0, 6.18, -stableRun + 0.1);
  roofL.rotation.x = -stableAngle;
  roofL.castShadow = true;
  roofL.receiveShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.32, halfSlope * 2 + 0.8), roofMat);
  roofR.position.set(0, 6.08, stableRun + 0.25);
  roofR.rotation.x = stableAngle;
  roofR.castShadow = true;
  roofR.receiveShadow = true;
  const stableRidge = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.32, 0.42), darkWood);
  stableRidge.position.set(0, 7.62, 0.05);

  const sGableShape = new THREE.Shape();
  sGableShape.moveTo(-4.15, 0);
  sGableShape.lineTo(4.15, 0);
  sGableShape.lineTo(0, 2.75);
  sGableShape.closePath();
  const sGableGeo = new THREE.ExtrudeGeometry(sGableShape, { depth: 14.8, bevelEnabled: false });
  sGableGeo.rotateY(Math.PI / 2);
  sGableGeo.translate(-7.4, 0, 0);
  sGableGeo.computeVertexNormals();
  const sGable = new THREE.Mesh(sGableGeo, wood);
  sGable.position.set(0, 4.82, -0.35);
  group.add(sGable, roofL, roofR, stableRidge);

  // Decorative wagon-wheel & golden horseshoe signboard above the entrance
  const wheelSign = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.12, 6, 14), darkWood);
  wheelSign.position.set(0, 4.9, 3.6);
  const horseshoe = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.08, 6, 10, Math.PI * 1.4),
    makeMat(0xc9963b, 0.42, 0.72),
  );
  horseshoe.rotation.z = -Math.PI * 1.2;
  horseshoe.position.set(0, 4.9, 3.72);
  group.add(wheelSign, horseshoe);

  // Stone chimney rising on rear roof slope
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 1.1), stone);
  chimney.position.set(-4.6, 6.9, -2.5);
  chimney.castShadow = true;
  group.add(chimney);

  // Hay bales, feed barrels, and tack crates along the porch
  for (const [hx, hz] of [[-5.6, 4.2], [-4.4, 4.35], [5.4, 4.2]]) {
    const bale = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.85), hayMat);
    bale.position.set(hx, 0.82, hz);
    bale.castShadow = true;
    group.add(bale);
  }
  for (const bx of [3.8, 4.65]) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.32, 0.92, 8), darkWood);
    barrel.position.set(bx, 0.88, 4.35);
    barrel.castShadow = true;
    group.add(barrel);
  }

  // Dual hanging porch lanterns
  const lanMat = makeMat(0xffd27a, 0.3, 0, { emissive: 0xff9b33, emissiveIntensity: 0.25 });
  for (const lx of [-2.8, 2.8]) {
    const lan = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.36), lanMat);
    lan.position.set(lx, 3.6, 5.15);
    const light = new THREE.PointLight(0xffb85c, 0, 15, 1.4);
    light.position.set(lx, 3.6, 5.55);
    group.add(lan, light);
    lanternLights.push(light);
  }
  windowMats.push(lanMat);

  return { group, windowMats, lanternLights };
}

export function buildTavernBuilding(textures: GameTextures): LitBuildingResult {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];
  const lanternLights: THREE.PointLight[] = [];

  const stone = makeMat(0x6e6a64, 0.94, 0.03);
  const wood = makeMat(0x633f24, 0.88, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x3a2415, 0.9, 0.02);
  const roofMat = makeMat(0x7d2f22, 0.82, 0.04);
  const winMat = makeMat(0x3a3228, 0.25, 0.05, { emissive: 0xffa638, emissiveIntensity: 0.0 });
  windowMats.push(winMat);

  // Raised stone foundation
  const base = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.7, 9.8), stone);
  base.position.y = 0.35;
  base.receiveShadow = true;
  group.add(base);

  // Grand Timber Hall Body
  const hall = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.6, 8.2), wood);
  hall.position.y = 3.0;
  hall.castShadow = true;
  hall.receiveShadow = true;
  group.add(hall);

  // Steep Norse pitched roof (properly facing outward/downward!) + enclosed gable ends
  const tavernAngle = 0.66;
  const tavernRun = 2.45;
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.38, 6.25), roofMat);
  roofL.position.set(0, 7.05, -tavernRun);
  roofL.rotation.x = -tavernAngle;
  roofL.castShadow = true;
  roofL.receiveShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.38, 6.25), roofMat);
  roofR.position.set(0, 7.05, tavernRun);
  roofR.rotation.x = tavernAngle;
  roofR.castShadow = true;
  roofR.receiveShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.35, 0.42), darkWood);
  ridge.position.y = 8.95;
  const tGableShape = new THREE.Shape();
  tGableShape.moveTo(-4.15, 0);
  tGableShape.lineTo(4.15, 0);
  tGableShape.lineTo(0, 3.65);
  tGableShape.closePath();
  const tGableGeo = new THREE.ExtrudeGeometry(tGableShape, { depth: 12.16, bevelEnabled: false });
  tGableGeo.rotateY(Math.PI / 2);
  tGableGeo.translate(-6.08, 0, 0);
  tGableGeo.computeVertexNormals();
  const tGable = new THREE.Mesh(tGableGeo, wood);
  tGable.position.y = 5.26;
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, 1.5), stone);
  chimney.position.set(-4.2, 8.5, -1.8);
  group.add(tGable, roofL, roofR, ridge, chimney);

  // Heavy double oak door & glowing windows on all sides
  const door = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.9, 0.28), darkWood);
  door.position.set(0, 2.15, 4.18);
  group.add(door);

  for (const wx of [-4.0, -2.2, 2.2, 4.0]) {
    const wf = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.25, 0.16), winMat);
    wf.position.set(wx, 3.2, 4.15);
    const wb = wf.clone();
    wb.position.z = -4.15;
    group.add(wf, wb);
  }
  for (const wz of [-1.8, 1.8]) {
    const wsL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.25, 1.15), winMat);
    wsL.position.set(-6.14, 3.2, wz);
    const wsR = wsL.clone();
    wsR.position.x = 6.14;
    group.add(wsL, wsR);
  }

  // Hanging Mead Tankard Signboard
  const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.6), darkWood);
  signPost.position.set(1.8, 4.2, 4.9);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.12), makeMat(0xc9963b, 0.6, 0.15));
  signBoard.position.set(1.8, 3.65, 5.4);
  group.add(signPost, signBoard);

  // Entrance Warm Lanterns + Hearth Glow PointLight
  for (const lx of [-1.75, 1.75]) {
    const lan = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.32), winMat);
    lan.position.set(lx, 3.1, 4.48);
    group.add(lan);
  }
  const frontLight = new THREE.PointLight(0xffb454, 0, 22, 1.4);
  frontLight.position.set(0, 3.4, 5.8);
  group.add(frontLight);
  lanternLights.push(frontLight);

  // Outdoor trestle bench & ale barrels
  const bench = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.52, 0.72), darkWood);
  bench.position.set(-4.2, 0.56, 5.2);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.95, 10), wood);
  barrel.position.set(4.5, 0.78, 5.0);
  const barrel2 = barrel.clone();
  barrel2.position.set(5.45, 0.78, 4.9);
  group.add(bench, barrel, barrel2);

  return { group, windowMats, lanternLights };
}

export function buildHuntersCabin(textures: GameTextures): LitBuildingResult {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];
  const lanternLights: THREE.PointLight[] = [];

  const logMat = makeMat(0x5c3f26, 0.92, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x3a2718, 0.9, 0.02);
  const stoneMat = makeMat(0x6e6a62, 0.95, 0.02, { map: textures.stone });
  const roofMat = makeMat(0x344732, 0.9, 0.02); // mossy forest-slate timber roof
  const hideMatA = makeMat(0x8c6239, 0.9, 0.0);
  const hideMatB = makeMat(0x5e432c, 0.92, 0.0);
  const antlerMat = makeMat(0xd9ccb2, 0.72, 0.02);
  const winMat = makeMat(0x3d3020, 0.3, 0.05, { emissive: 0xffa438, emissiveIntensity: 0.45 });
  windowMats.push(winMat);

  // Raised stone foundation plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.48, 6.4), stoneMat);
  plinth.position.y = 0.24;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // Main log cabin body
  const walls = new THREE.Mesh(new THREE.BoxGeometry(7.9, 3.1, 5.7), logMat);
  walls.position.set(0, 1.98, 0);
  walls.castShadow = true;
  walls.receiveShadow = true;
  group.add(walls);

  // Corner notched log pillars
  for (const cx of [-3.98, 3.98]) {
    for (const cz of [-2.88, 2.88]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 3.3, 7), darkWood);
      post.position.set(cx, 2.02, cz);
      post.castShadow = true;
      group.add(post);
    }
  }

  // Pitched Nordic roof (two angled slabs + ridge beam)
  for (const side of [-1, 1]) {
    const slope = new THREE.Mesh(new THREE.BoxGeometry(9.1, 0.28, 4.15), roofMat);
    slope.position.set(0, 4.25, side * 1.65);
    slope.rotation.x = side * 0.56;
    slope.castShadow = true;
    slope.receiveShadow = true;
    group.add(slope);
  }
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(9.35, 0.32, 0.36), darkWood);
  ridge.position.set(0, 5.32, 0);
  ridge.castShadow = true;
  group.add(ridge);

  // Stone chimney on rear-west corner
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.05, 5.8, 1.05), stoneMat);
  chimney.position.set(-2.6, 3.1, -1.9);
  chimney.castShadow = true;
  group.add(chimney);

  // Front doorway facing SOUTH (+Z) directly toward the barracks back gate!
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.35, 0.28), darkWood);
  doorFrame.position.set(0, 1.62, 2.86);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.1, 0.22), makeMat(0x4b311c, 0.88, 0.04));
  door.position.set(0, 1.5, 2.94);
  const porchAwning = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.18, 1.55), roofMat);
  porchAwning.position.set(0, 3.02, 3.55);
  porchAwning.rotation.x = 0.28;
  porchAwning.castShadow = true;
  for (const px of [-1.25, 1.25]) {
    const pp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 0.18), darkWood);
    pp.position.set(px, 1.65, 4.1);
    pp.castShadow = true;
    group.add(pp);
  }
  const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.26, 1.2), stoneMat);
  step.position.set(0, 0.13, 3.55);
  step.receiveShadow = true;
  group.add(doorFrame, door, porchAwning, step);

  // Trophy deer antlers mounted above the cabin door
  for (const side of [-1, 1]) {
    const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, 0.92, 5), antlerMat);
    mainBeam.position.set(side * 0.44, 2.92, 3.02);
    mainBeam.rotation.z = side * -0.95;
    mainBeam.rotation.x = 0.2;
    const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.036, 0.44, 5), antlerMat);
    tine.position.set(side * 0.56, 3.16, 3.08);
    tine.rotation.z = side * -0.3;
    group.add(mainBeam, tine);
  }

  // Glowing front & side windows
  for (const wx of [-2.45, 2.45]) {
    const wFrame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.04, 0.18), darkWood);
    wFrame.position.set(wx, 2.02, 2.86);
    const wPane = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.78, 0.12), winMat);
    wPane.position.set(wx, 2.02, 2.92);
    group.add(wFrame, wPane);
  }

  // Porch warm lantern
  const porchLantern = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.34, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffc46b }),
  );
  porchLantern.position.set(1.1, 2.48, 3.92);
  group.add(porchLantern);
  const pLight = new THREE.PointLight(0xffaa44, 1.2, 16, 1.5);
  pLight.position.set(1.1, 2.45, 4.1);
  group.add(pLight);
  lanternLights.push(pLight);

  // West side timber pelt-drying rack with stretched animal hides
  const rackX = -5.6;
  for (const rz of [-1.25, 1.25]) {
    const rp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.15, 0.16), darkWood);
    rp.position.set(rackX, 1.05, rz);
    rp.castShadow = true;
    group.add(rp);
  }
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.8), darkWood);
  topBar.position.set(rackX, 2.02, 0);
  const pelt1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.25, 0.88), hideMatA);
  pelt1.position.set(rackX, 1.32, -0.58);
  pelt1.castShadow = true;
  const pelt2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.78), hideMatB);
  pelt2.position.set(rackX, 1.36, 0.56);
  pelt2.castShadow = true;
  group.add(topBar, pelt1, pelt2);

  // East side chopping stump & stacked firewood
  const woodX = 5.35;
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.72, 7), logMat);
  stump.position.set(woodX, 0.36, 1.4);
  stump.castShadow = true;
  group.add(stump);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4 - row; col++) {
      const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 6), logMat);
      fl.rotation.z = Math.PI * 0.5;
      fl.position.set(woodX, 0.16 + row * 0.24, -1.2 + col * 0.29 + row * 0.14);
      fl.castShadow = true;
      group.add(fl);
    }
  }

  // Barrel with spare arrows/bow by front corner
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.86, 8), darkWood);
  barrel.position.set(-2.3, 0.43, 3.85);
  barrel.castShadow = true;
  group.add(barrel);
  for (const ax of [-0.08, 0.04, 0.11]) {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.65, 4), antlerMat);
    sh.position.set(-2.3 + ax, 0.96, 3.85 + ax * 0.5);
    sh.rotation.z = ax * 1.4;
    group.add(sh);
  }

  // Warm hunter campfire ring + glowing embers + log bench out front (+Z = 5.8)
  const fireX = 1.6;
  const fireZ = 5.9;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), stoneMat);
    st.position.set(fireX + Math.cos(ang) * 0.58, 0.12, fireZ + Math.sin(ang) * 0.58);
    group.add(st);
  }
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.85, 6),
    new THREE.MeshBasicMaterial({ color: 0xff8c2b }),
  );
  flame.position.set(fireX, 0.42, fireZ);
  group.add(flame);
  const bench = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.36, 0.48), logMat);
  bench.position.set(fireX, 0.22, fireZ + 1.35);
  bench.castShadow = true;
  group.add(bench);

  return { group, windowMats, lanternLights };
}

export function buildVillagerHouse(textures: GameTextures, roofColor = 0x5c4a38): LitBuildingResult {
  const group = new THREE.Group();
  const windowMats: THREE.MeshStandardMaterial[] = [];
  const lanternLights: THREE.PointLight[] = [];

  const wood = makeMat(0x745537, 0.9, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x47321f, 0.9, 0.02);
  const stone = makeMat(0x757068, 0.95, 0);
  const roofMat = makeMat(roofColor, 0.88, 0.02);
  const winMat = makeMat(0x3a3228, 0.3, 0.05, { emissive: 0xffa83c, emissiveIntensity: 0.0 });
  windowMats.push(winMat);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.42, 5.6), stone);
  plinth.position.y = 0.21;
  plinth.receiveShadow = true;

  // Hollow walk-in interior floor & cozy furnishings (no door slab!)
  const floorMat = makeMat(0x5b4028, 0.92, 0.02, { map: textures.wood });
  const interiorFloor = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.08, 4.6), floorMat);
  interiorFloor.position.set(0, 0.43, 0);
  interiorFloor.receiveShadow = true;

  const rug = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 1.8), makeMat(0x7c3128, 0.95, 0.0));
  rug.position.set(0, 0.48, 0.2);
  rug.receiveShadow = true;

  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.95), darkWood);
  tableTop.position.set(1.2, 1.18, -0.75);
  tableTop.castShadow = true;
  const tableLegL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.72), darkWood);
  tableLegL.position.set(0.55, 0.8, -0.75);
  const tableLegR = tableLegL.clone();
  tableLegR.position.x = 1.85;

  const bench = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.42), wood);
  bench.position.set(1.2, 0.82, -0.05);

  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.4, 2.0), darkWood);
  bedFrame.position.set(-1.9, 0.64, -1.0);
  const bedBlanket = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.16, 1.45), makeMat(0x475e78, 0.92, 0.0));
  bedBlanket.position.set(-1.9, 0.88, -0.78);

  // Warm interior hearth glow (emissive ember stone, zero extra PointLight cost)
  const hearth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.75, 0.9), stone);
  hearth.position.set(-2.1, 0.78, 0.9);
  const embers = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.5), makeMat(0x3a2016, 0.6, 0, { emissive: 0xff7a28, emissiveIntensity: 0.9 }));
  embers.position.set(-1.85, 0.78, 0.9);

  // Hollow walls with open front walk-in doorway (1.7m wide x 2.35m tall)
  const wallH = 3.2;
  const wallT = 0.28;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.2, wallH, wallT), wood);
  backWall.position.set(0, 2.02, -2.36);
  backWall.castShadow = true;
  backWall.receiveShadow = true;

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, 5.0), wood);
  leftWall.position.set(-2.96, 2.02, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, 5.0), wood);
  rightWall.position.set(2.96, 2.02, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;

  const frontWallL = new THREE.Mesh(new THREE.BoxGeometry(2.25, wallH, wallT), wood);
  frontWallL.position.set(-1.975, 2.02, 2.36);
  frontWallL.castShadow = true;
  frontWallL.receiveShadow = true;

  const frontWallR = new THREE.Mesh(new THREE.BoxGeometry(2.25, wallH, wallT), wood);
  frontWallR.position.set(1.975, 2.02, 2.36);
  frontWallR.castShadow = true;
  frontWallR.receiveShadow = true;

  const doorLintel = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.85, wallT), wood);
  doorLintel.position.set(0, 3.195, 2.36);
  doorLintel.castShadow = true;

  // Open timber doorway framing posts (inviting walk-in threshold, NO door slab)
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.38, 0.36), darkWood);
  frameL.position.set(-0.88, 1.61, 2.36);
  const frameR = frameL.clone();
  frameR.position.x = 0.88;
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.16, 0.38), darkWood);
  frameTop.position.set(0, 2.8, 2.36);

  const vhAngle = 0.6;
  const vhRun = 1.48;
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.26, 3.7), roofMat);
  roofL.position.set(0, 4.48, -vhRun);
  roofL.rotation.x = -vhAngle;
  roofL.castShadow = true;
  roofL.receiveShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.26, 3.7), roofMat);
  roofR.position.set(0, 4.48, vhRun);
  roofR.rotation.x = vhAngle;
  roofR.castShadow = true;
  roofR.receiveShadow = true;
  const vhRidge = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.24, 0.28), darkWood);
  vhRidge.position.y = 5.5;
  const vhGableShape = new THREE.Shape();
  vhGableShape.moveTo(-2.52, 0);
  vhGableShape.lineTo(2.52, 0);
  vhGableShape.lineTo(0, 1.9);
  vhGableShape.closePath();
  const vhGableGeo = new THREE.ExtrudeGeometry(vhGableShape, { depth: 6.16, bevelEnabled: false });
  vhGableGeo.rotateY(Math.PI / 2);
  vhGableGeo.translate(-3.08, 0, 0);
  vhGableGeo.computeVertexNormals();
  const vhGable = new THREE.Mesh(vhGableGeo, wood);
  vhGable.position.y = 3.58;
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.9), stone);
  chimney.position.set(-2.0, 4.9, -1.0);
  const winF = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.14), winMat);
  winF.position.set(1.92, 2.35, 2.52);
  const winFL = winF.clone();
  winFL.position.x = -1.92;
  const lan = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.24), winMat);
  lan.position.set(1.02, 2.35, 2.72);
  group.add(
    plinth,
    interiorFloor,
    rug,
    tableTop,
    tableLegL,
    tableLegR,
    bench,
    bedFrame,
    bedBlanket,
    hearth,
    embers,
    backWall,
    leftWall,
    rightWall,
    frontWallL,
    frontWallR,
    doorLintel,
    frameL,
    frameR,
    frameTop,
    vhGable,
    roofL,
    roofR,
    vhRidge,
    chimney,
    winF,
    winFL,
    lan,
  );

  return { group, windowMats, lanternLights };
}

export function buildStreetTorch(withLight = true): { group: THREE.Group; flameMat: THREE.MeshBasicMaterial; light: THREE.PointLight | null } {
  const group = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 2.8, 6), makeMat(0x47311d, 0.9, 0));
  post.position.y = 1.4;
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.12, 0.28, 6), makeMat(0x2d3238, 0.5, 0.7));
  bowl.position.y = 2.82;
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb84d });
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.48, 6), flameMat);
  flame.position.y = 3.16;
  let light: THREE.PointLight | null = null;
  if (withLight) {
    light = new THREE.PointLight(0xffa947, 0, 18, 1.4);
    light.position.y = 3.25;
    group.add(light);
  }
  group.add(post, bowl, flame);
  return { group, flameMat, light };
}

export function buildVisitorBoat(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const hullMat = makeMat(0x5c3e24, 0.85, 0.05, { map: textures.wood });
  const sailMat = makeMat(0xe8dec8, 0.9, 0);
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 8.6), hullMat);
  hull.position.y = 0.45;
  hull.castShadow = true;
  const prow = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.8, 4), hullMat);
  prow.rotation.x = Math.PI / 2;
  prow.position.set(0, 0.65, 5.2);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 6), hullMat);
  mast.position.set(0, 3.6, 0.2);
  const sail = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.2, 0.12), sailMat);
  sail.position.set(0, 4.1, 0.45);
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), new THREE.MeshBasicMaterial({ color: 0xffd26b }));
  lantern.position.set(0, 1.65, 4.4);
  g.add(hull, prow, mast, sail, lantern);
  return g;
}

export type NpcHarborShipKind =
  | 'merchant_orik'
  | 'fishing_smack'
  | 'cargo_cog'
  | 'patrol_knarr'
  | 'heavy_longship';

export function buildNpcHarborShip(textures: GameTextures, kind: NpcHarborShipKind): THREE.Group {
  const g = new THREE.Group();
  const wood = makeMat(0x694629, 0.85, 0.04, { map: textures.wood });
  const darkWood = makeMat(0x3a2515, 0.88, 0.05, { map: textures.wood });
  const tarredWood = makeMat(0x2d2219, 0.84, 0.08, { map: textures.wood });
  const iron = makeMat(0x4c5259, 0.45, 0.65);
  const gold = makeMat(0xd4a442, 0.4, 0.6);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xffcf6a });
  const ropeMat = makeMat(0x9b8259, 0.92, 0);

  const addShieldRow = (zStart: number, zEnd: number, count: number, xHalf: number, yPos: number, colors: number[]) => {
    const shieldGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.08, 10);
    shieldGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const z = zStart + (zEnd - zStart) * t;
      const mat = makeMat(colors[i % colors.length], 0.68, 0.14);
      const sL = new THREE.Mesh(shieldGeo, mat);
      sL.position.set(-xHalf, yPos, z);
      const sR = new THREE.Mesh(shieldGeo, mat);
      sR.position.set(xHalf, yPos, z);
      g.add(sL, sR);
    }
  };

  if (kind === 'fishing_smack') {
    // Compact single-mast coastal fishing smack with gaff sail, baskets & coiled net
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.95, 6.4), wood);
    hull.position.y = 0.34;
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.18, 2.0, 4), wood);
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 0.48, 3.8);
    const stern = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 0.55), darkWood);
    stern.position.set(0, 0.72, -3.1);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 5.4), darkWood);
    deck.position.y = 0.78;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 5.2, 6), darkWood);
    mast.position.set(0, 3.2, 0.3);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.4, 6), darkWood);
    boom.rotation.x = Math.PI / 2 - 0.12;
    boom.position.set(0, 1.9, -1.1);
    const sailMat = makeMat(0xdfd6c1, 0.92, 0, { side: THREE.DoubleSide });
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.7), sailMat);
    sail.rotation.y = Math.PI / 2 + 0.18;
    sail.position.set(0.28, 3.35, -0.75);
    const basketMat = makeMat(0xa8824c, 0.9, 0);
    for (const [bx, bz] of [[-0.48, 0.8], [0.45, 0.35], [-0.35, -0.9]]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.42, 7), basketMat);
      b.position.set(bx, 1.04, bz);
      g.add(b);
    }
    const netRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.5, 7), ropeMat);
    netRoll.rotation.z = Math.PI / 2;
    netRoll.position.set(0, 0.98, 2.0);
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.18), glowMat);
    lantern.position.set(0, 1.28, 3.15);
    g.add(hull, bow, stern, deck, mast, boom, sail, netRoll, lantern);
    return g;
  }

  if (kind === 'cargo_cog') {
    // Wide, high-sided medieval cargo cog with raised stern castle & stacked trade crates
    const hull = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.95, 10.6), darkWood);
    hull.position.y = 0.82;
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(2.35, 3.2, 4), darkWood);
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 1.02, 6.4);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 9.6), wood);
    deck.position.y = 1.72;
    const sternCastle = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.45, 2.9), wood);
    sternCastle.position.set(0, 2.48, -3.55);
    sternCastle.castShadow = true;
    const castleRoof = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.22, 3.1), darkWood);
    castleRoof.position.set(0, 3.26, -3.55);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 8.2, 7), darkWood);
    mast.position.set(0, 5.6, 0.4);
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.6, 6), darkWood);
    yard.rotation.z = Math.PI / 2;
    yard.position.set(0, 7.6, 0.52);
    const sailMat = makeMat(0x9a5638, 0.9, 0);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(5.1, 4.4, 0.14), sailMat);
    sail.position.set(0, 5.5, 0.58);
    sail.castShadow = true;
    const crateMat = makeMat(0x8e6b43, 0.88, 0);
    for (const [cx, cy, cz, sx, sy, sz] of [
      [-0.95, 2.2, 1.8, 1.1, 0.85, 1.1],
      [0.85, 2.15, 1.4, 0.95, 0.78, 1.3],
      [-0.1, 2.22, -0.5, 1.35, 0.92, 1.2],
      [-0.1, 3.05, -0.45, 0.85, 0.72, 0.85],
    ]) {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), crateMat);
      crate.position.set(cx, cy, cz);
      g.add(crate);
    }
    const barrelGeo = new THREE.CylinderGeometry(0.32, 0.34, 0.85, 8);
    for (const [bx, bz] of [[1.15, -1.1], [1.1, -0.3], [-1.25, 0.2]]) {
      const bar = new THREE.Mesh(barrelGeo, wood);
      bar.position.set(bx, 2.22, bz);
      g.add(bar);
    }
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.28), glowMat);
    lantern.position.set(0, 3.65, -4.95);
    g.add(hull, bow, deck, sternCastle, castleRoof, mast, yard, sail, lantern);
    return g;
  }

  if (kind === 'patrol_knarr') {
    // Sleek patrol knarr with navy/gold trim, gunwale shields & bow watch lantern
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.35, 11.4), wood);
    hull.position.y = 0.56;
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.78, 3.4, 4), darkWood);
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 0.78, 6.8);
    const stemPost = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.3, 0.36), darkWood);
    stemPost.position.set(0, 1.9, 6.2);
    stemPost.rotation.x = -0.32;
    const sternPost = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.0, 0.34), darkWood);
    sternPost.position.set(0, 1.72, -5.65);
    sternPost.rotation.x = 0.28;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 7.6, 6), darkWood);
    mast.position.set(0, 4.7, 0.2);
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.1, 6), darkWood);
    yard.rotation.z = Math.PI / 2;
    yard.position.set(0, 6.9, 0.44);
    const sailBase = new THREE.Mesh(new THREE.BoxGeometry(4.7, 3.9, 0.12), makeMat(0x23446c, 0.88, 0));
    sailBase.position.set(0, 4.95, 0.48);
    const stripeL = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.92, 0.14), makeMat(0xdfc071, 0.86, 0));
    stripeL.position.set(-1.15, 4.95, 0.49);
    const stripeR = stripeL.clone();
    stripeR.position.x = 1.15;
    addShieldRow(-3.8, 3.8, 6, 1.74, 1.02, [0x22446f, 0xd8b153, 0x22446f, 0x8b2f26]);
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), glowMat);
    lantern.position.set(0, 2.95, 6.42);
    g.add(hull, bow, stemPost, sternPost, mast, yard, sailBase, stripeL, stripeR, lantern);
    return g;
  }

  if (kind === 'heavy_longship') {
    // Imposing double-masted war drakkar with dragon prow, crimson sails & full shield wall
    const hull = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.55, 16.8), tarredWood);
    hull.position.y = 0.64;
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(2.08, 4.2, 4), tarredWood);
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 0.88, 9.8);
    const dragonNeck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.8, 0.56), tarredWood);
    dragonNeck.position.set(0, 2.75, 9.2);
    dragonNeck.rotation.x = -0.35;
    const dragonHead = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 1.35), gold);
    dragonHead.position.set(0, 4.55, 9.95);
    const dragonSnout = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.8, 4), gold);
    dragonSnout.rotation.x = Math.PI / 2;
    dragonSnout.position.set(0, 4.5, 10.85);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 3.2, 0.48), tarredWood);
    tail.position.set(0, 2.45, -8.5);
    tail.rotation.x = 0.36;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 15.6), wood);
    deck.position.y = 1.38;

    // Twin masts + striped crimson/charcoal war sails
    for (const [mz, mh, sw, sh] of [[2.8, 8.6, 5.4, 4.2], [-3.2, 7.4, 4.6, 3.6]] as const) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, mh, 7), darkWood);
      mast.position.set(0, 1.4 + mh * 0.5, mz);
      const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, sw + 0.5, 6), darkWood);
      yard.rotation.z = Math.PI / 2;
      yard.position.set(0, 1.4 + mh - 0.8, mz + 0.25);
      const sail = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, 0.13), makeMat(0x7c1f24, 0.88, 0));
      sail.position.set(0, 1.4 + mh - 0.8 - sh * 0.5, mz + 0.3);
      sail.castShadow = true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.1, sh + 0.02, 0.15), makeMat(0x1e1d20, 0.9, 0));
      stripe.position.set(0, 1.4 + mh - 0.8 - sh * 0.5, mz + 0.31);
      g.add(mast, yard, sail, stripe);
    }

    addShieldRow(-6.2, 6.2, 9, 2.1, 1.15, [0x8b2126, 0x222226, 0xd1a442]);
    const prowLantern = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.38, 0.28), glowMat);
    prowLantern.position.set(0, 2.2, 10.2);
    const spearGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.4, 5);
    for (const sx of [-1.25, 1.25]) {
      const rack = new THREE.Mesh(spearGeo, iron);
      rack.position.set(sx, 2.15, -0.4);
      rack.rotation.z = sx < 0 ? 0.15 : -0.15;
      g.add(rack);
    }
    g.add(hull, bow, dragonNeck, dragonHead, dragonSnout, tail, deck, prowLantern);
    return g;
  }

  // 'merchant_orik': Orik's dedicated exotic merchant vessel with striped burgundy/gold sail & canopy
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.55, 11.2), wood);
  hull.position.y = 0.65;
  hull.castShadow = true;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(3.96, 0.18, 11.3), gold);
  trim.position.y = 1.32;
  const bow = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.2, 4), wood);
  bow.rotation.x = Math.PI / 2;
  bow.position.set(0, 0.86, 6.6);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 10.2), darkWood);
  deck.position.y = 1.4;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 8.0, 7), darkWood);
  mast.position.set(0, 5.2, 0.5);
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.6, 6), darkWood);
  yard.rotation.z = Math.PI / 2;
  yard.position.set(0, 7.55, 0.68);
  const sail = new THREE.Mesh(new THREE.BoxGeometry(5.0, 4.1, 0.13), makeMat(0x7d2b46, 0.86, 0));
  sail.position.set(0, 5.5, 0.72);
  sail.castShadow = true;
  const sailStripe = new THREE.Mesh(new THREE.BoxGeometry(1.15, 4.12, 0.15), makeMat(0xf0deb4, 0.86, 0));
  sailStripe.position.set(0, 5.5, 0.73);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.18, 3.2), makeMat(0xa83a32, 0.86, 0));
  canopy.position.set(0, 2.95, -2.85);
  for (const [px, pz] of [[-1.3, -1.4], [1.3, -1.4], [-1.3, -4.3], [1.3, -4.3]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.55, 6), gold);
    post.position.set(px, 2.15, pz);
    g.add(post);
  }
  const spiceCrate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 1.0), makeMat(0xc48b2d, 0.84, 0));
  spiceCrate.position.set(-0.7, 1.82, 2.1);
  const silkBale = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.65, 1.15), makeMat(0x6e3a7a, 0.86, 0));
  silkBale.position.set(0.75, 1.78, 1.9);
  const lanternBow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.3), glowMat);
  lanternBow.position.set(0, 2.3, 6.2);
  const lanternStern = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.3), glowMat);
  lanternStern.position.set(0, 3.32, -4.4);
  g.add(hull, trim, bow, deck, mast, yard, sail, sailStripe, canopy, spiceCrate, silkBale, lanternBow, lanternStern);
  return g;
}

export interface PlayerHorseStableRig {
  group: THREE.Group;
  builtGroup: THREE.Group;
  outlineGroup: THREE.Group;
  waterMesh: THREE.Mesh;
  feedMesh: THREE.Mesh;
  waterHit: THREE.Mesh;
  feedHit: THREE.Mesh;
  setBuilt: (built: boolean) => void;
  setLevels: (waterPct: number, feedPct: number) => void;
}

export function buildPlayerHorseStable(textures: GameTextures): PlayerHorseStableRig {
  const group = new THREE.Group();
  const builtGroup = new THREE.Group();
  const outlineGroup = new THREE.Group();

  const wood = makeMat(0x745030, 0.88, 0.03, { map: textures.wood });
  const darkWood = makeMat(0x452d19, 0.9, 0.02);
  const roofMat = makeMat(0x6e4028, 0.86, 0.03);
  const stone = makeMat(0x6e6a62, 0.94, 0.03);
  const hayMat = makeMat(0xd9b85b, 0.94, 0);
  const waterMat = makeMat(0x3ba0d4, 0.2, 0.18, { transparent: true, opacity: 0.88 });
  const dirtMat = makeMat(0x735c3e, 0.95, 0);

  // Unbuilt outline stakes
  for (const [sx, sz] of [[-7.6, -4.3], [7.6, -4.3], [-7.6, 4.3], [7.6, 4.3]]) {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.15, 6), wood);
    stake.position.set(sx, 0.57, sz);
    outlineGroup.add(stake);
  }
  const outlineRing = new THREE.Mesh(
    new THREE.RingGeometry(7.2, 7.6, 24),
    new THREE.MeshBasicMaterial({ color: 0xe3b85b, transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
  );
  outlineRing.rotation.x = -Math.PI / 2;
  outlineRing.position.y = 0.08;
  outlineGroup.add(outlineRing);

  // Enlarged foundation & packed straw floor (4 spacious 3.7m × 8.4m stalls for mare + foal pairs!)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.22, 9.0), stone);
  floor.position.y = 0.11;
  floor.receiveShadow = true;
  const bedding = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.08, 8.4), dirtMat);
  bedding.position.y = 0.23;
  bedding.receiveShadow = true;
  builtGroup.add(floor, bedding);

  // Back wall, side walls, and stall divider rails (wide open front aisle so horses & foals never clip!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(15.2, 3.5, 0.34), wood);
  backWall.position.set(0, 1.86, -4.2);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 3.5, 8.7), wood);
  sideL.position.set(-7.4, 1.86, 0);
  sideL.castShadow = true;
  const sideR = sideL.clone();
  sideR.position.x = 7.4;
  builtGroup.add(backWall, sideL, sideR);

  for (const dx of [-3.7, 0, 3.7]) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 4.6), darkWood);
    div.position.set(dx, 0.98, -1.7);
    builtGroup.add(div);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.55, 0.28), darkWood);
    post.position.set(dx, 1.9, 4.15);
    post.castShadow = true;
    builtGroup.add(post);
  }
  for (const px of [-7.35, 7.35]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.55, 0.32), darkWood);
    post.position.set(px, 1.9, 4.15);
    post.castShadow = true;
    builtGroup.add(post);
  }
  const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.28, 0.32), darkWood);
  frontBeam.position.set(0, 3.68, 4.15);
  builtGroup.add(frontBeam);

  // Properly outward-pitched gabled roof matching the enlarged 15.6×9.0 footprint
  const angle = 0.44;
  const halfLen = 2.65;
  const run = halfLen * Math.cos(angle);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.28, halfLen * 2), roofMat);
  roofL.position.set(0, 4.68, -run);
  roofL.rotation.x = -angle;
  roofL.castShadow = true;
  roofL.receiveShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.28, halfLen * 2), roofMat);
  roofR.position.set(0, 4.68, run);
  roofR.rotation.x = angle;
  roofR.castShadow = true;
  roofR.receiveShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.28, 0.36), darkWood);
  ridge.position.set(0, 5.84, 0);

  const gableShape = new THREE.Shape();
  gableShape.moveTo(-4.35, 0);
  gableShape.lineTo(4.35, 0);
  gableShape.lineTo(0, 2.22);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 14.8, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  gableGeo.translate(-7.4, 0, 0);
  gableGeo.computeVertexNormals();
  const gable = new THREE.Mesh(gableGeo, wood);
  gable.position.set(0, 3.58, 0);
  builtGroup.add(gable, roofL, roofR, ridge);

  // Front Horseshoe Signboard
  const sign = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.09, 6, 10, Math.PI * 1.4), makeMat(0xc9963b, 0.45, 0.72));
  sign.rotation.z = -Math.PI * 1.2;
  sign.position.set(0, 3.25, 4.36);
  builtGroup.add(sign);

  // Decorative hay bales tucked neatly into back outer corners (clear of horses & foals)
  for (const [hx, hz] of [[-6.7, -3.55], [6.7, -3.55]]) {
    const bale = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 0.7), hayMat);
    bale.position.set(hx, 0.6, hz);
    builtGroup.add(bale);
  }

  // Manual Water Trough (front-left, leaving wide center walkway open)
  const wFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.7, 0.95), darkWood);
  wFrame.position.set(-4.5, 0.45, 5.15);
  wFrame.castShadow = true;
  const waterMesh = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.14, 0.72), waterMat);
  waterMesh.position.set(-4.5, 0.74, 5.15);
  builtGroup.add(wFrame, waterMesh);

  // Manual Feed / Hay Trough (front-right, leaving wide center walkway open)
  const fFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.7, 0.95), darkWood);
  fFrame.position.set(4.5, 0.45, 5.15);
  fFrame.castShadow = true;
  const feedMesh = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.24, 0.72), hayMat);
  feedMesh.position.set(4.5, 0.76, 5.15);
  builtGroup.add(fFrame, feedMesh);

  // Raycast hit proxies for troughs
  const waterHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 1.5, 1.5),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  waterHit.position.set(-4.5, 0.8, 5.15);
  const feedHit = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 1.5, 1.5),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  feedHit.position.set(4.5, 0.8, 5.15);
  builtGroup.add(waterHit, feedHit);

  group.add(outlineGroup, builtGroup);

  return {
    group,
    builtGroup,
    outlineGroup,
    waterMesh,
    feedMesh,
    waterHit,
    feedHit,
    setBuilt(built: boolean) {
      builtGroup.visible = built;
      outlineGroup.visible = !built;
    },
    setLevels(waterPct: number, feedPct: number) {
      const w = Math.max(0, Math.min(1, waterPct / 100));
      const f = Math.max(0, Math.min(1, feedPct / 100));
      waterMesh.visible = w > 0.03;
      waterMesh.scale.set(1, 0.4 + w * 0.9, 1);
      waterMesh.position.y = 0.52 + w * 0.24;
      feedMesh.visible = f > 0.03;
      feedMesh.scale.set(1, 0.35 + f * 1.15, 1);
      feedMesh.position.y = 0.52 + f * 0.26;
    },
  };
}

export function buildOxHitchPole(textures: GameTextures): THREE.Group {
  const group = new THREE.Group();
  const wood = makeMat(0x6e4b2e, 0.9, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x422a18, 0.92, 0.02);
  const iron = makeMat(0x3a3e44, 0.55, 0.65);
  const ropeMat = makeMat(0xc4a46d, 0.94, 0);
  const hayMat = makeMat(0xd9b85b, 0.95, 0);
  const waterMat = makeMat(0x3ba0d4, 0.22, 0.18, { transparent: true, opacity: 0.88 });

  // Packed dirt pad beneath the hitching rail
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 0.06, 3.2),
    makeMat(0x6d5639, 0.97, 0),
  );
  pad.position.y = 0.03;
  pad.receiveShadow = true;
  group.add(pad);

  // Two heavy oak vertical posts + angled cross braces
  for (const px of [-3.4, 3.4]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 2.0, 8), darkWood);
    post.position.set(px, 1.0, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.22, 8), wood);
    cap.position.set(px, 2.08, 0);
    group.add(cap);
  }

  // Sturdy horizontal hitching rail
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 7.6, 8), wood);
  rail.rotation.z = Math.PI / 2;
  rail.position.set(0, 1.25, 0);
  rail.castShadow = true;
  rail.receiveShadow = true;
  group.add(rail);

  // Four iron tie rings + short draped ropes (1 per ox hitch slot)
  for (const rx of [-2.4, -0.8, 0.8, 2.4]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 12), iron);
    ring.position.set(rx, 1.13, 0.14);
    ring.rotation.y = Math.PI * 0.5;
    group.add(ring);

    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.52, 6), ropeMat);
    rope.position.set(rx, 0.88, 0.18);
    rope.rotation.x = 0.12;
    group.add(rope);
  }

  // Small hay pile on the left & water bucket on the right
  const hay = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.9), hayMat);
  hay.position.set(-4.35, 0.22, 0.65);
  hay.rotation.y = 0.22;
  hay.castShadow = true;
  hay.receiveShadow = true;
  group.add(hay);

  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.48, 10), darkWood);
  bucket.position.set(4.25, 0.24, 0.62);
  bucket.castShadow = true;
  const bucketWater = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 10), waterMat);
  bucketWater.position.set(4.25, 0.44, 0.62);
  group.add(bucket, bucketWater);

  return group;
}

export function buildTreeStump(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const barkMat = makeMat(0x563922, 0.92, 0.02);
  const cutMat = makeMat(0xcfa672, 0.86, 0.0);
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.39 * scale, 0.55 * scale, 7), barkMat);
  stump.position.y = 0.27 * scale;
  stump.castShadow = true;
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.27 * scale, 7), cutMat);
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.552 * scale;
  g.add(stump, top);
  return g;
}

// =====================================================================
// HISTORICAL VIKING TRADING TOWN: FENCES, PALISADE, WATCHTOWER, JETTY & EARL HALL
// =====================================================================

export function buildFenceSegment(length: number, textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const logMat = makeMat(0x5b3f27, 0.94, 0.02, { map: textures.wood });
  const darkMat = makeMat(0x3f2b1b, 0.94, 0.02);
  // Matches the Earl's pointed vertical-log palisade style, clearly lower (~1.7–2.0m peak vs Earl's ~4.0–4.4m)
  // Batched with InstancedMesh so hundreds of logs render in just 2 draw calls per segment!
  const count = Math.max(3, Math.round(length / 0.58));
  const logGeo = new THREE.CylinderGeometry(0.21, 0.24, 1, 6);
  const tipGeo = new THREE.ConeGeometry(0.21, 0.36, 6);
  const logInst = new THREE.InstancedMesh(logGeo, logMat, count);
  logInst.castShadow = true;
  logInst.receiveShadow = true;
  const tipInst = new THREE.InstancedMesh(tipGeo, darkMat, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const px = -length / 2 + (i / (count - 1)) * length;
    const h = 1.42 + ((i * 17) % 5) * 0.07;
    const totalH = h + 0.55;
    dummy.position.set(px, h - totalH * 0.5 - 0.08, 0);
    dummy.scale.set(1, totalH, 1);
    dummy.updateMatrix();
    logInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(px, h + 0.1, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    tipInst.setMatrixAt(i, dummy.matrix);
  }
  logInst.instanceMatrix.needsUpdate = true;
  tipInst.instanceMatrix.needsUpdate = true;
  logInst.computeBoundingSphere();
  tipInst.computeBoundingSphere();
  const brace = new THREE.Mesh(new THREE.BoxGeometry(length, 0.16, 0.14), darkMat);
  brace.position.set(0, 0.88, -0.2);
  g.add(logInst, tipInst, brace);
  return g;
}

export function buildPalisadeWall(length: number, textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const logMat = makeMat(0x5b3f27, 0.94, 0.02, { map: textures.wood });
  const darkMat = makeMat(0x3f2b1b, 0.94, 0.02);
  const count = Math.max(3, Math.round(length / 0.85));
  const logGeo = new THREE.CylinderGeometry(0.32, 0.36, 1, 6);
  const tipGeo = new THREE.ConeGeometry(0.32, 0.68, 6);
  const logInst = new THREE.InstancedMesh(logGeo, logMat, count);
  logInst.castShadow = true;
  logInst.receiveShadow = true;
  const tipInst = new THREE.InstancedMesh(tipGeo, darkMat, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const px = -length / 2 + (i / (count - 1)) * length;
    const h = 3.25 + ((i * 17) % 5) * 0.12;
    const totalH = h + 0.7;
    dummy.position.set(px, h - totalH * 0.5 - 0.1, 0);
    dummy.scale.set(1, totalH, 1);
    dummy.updateMatrix();
    logInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(px, h + 0.24, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    tipInst.setMatrixAt(i, dummy.matrix);
  }
  logInst.instanceMatrix.needsUpdate = true;
  tipInst.instanceMatrix.needsUpdate = true;
  logInst.computeBoundingSphere();
  tipInst.computeBoundingSphere();
  const brace = new THREE.Mesh(new THREE.BoxGeometry(length, 0.24, 0.22), darkMat);
  brace.position.set(0, 1.9, -0.32);
  g.add(logInst, tipInst, brace);
  return g;
}

export interface EarlWarshipRig {
  group: THREE.Group;
  hullGroup: THREE.Group;
  sails: THREE.Mesh[];
  banners: THREE.Mesh[];
  lanternLights: THREE.PointLight[];
}

export function buildEarlWarship(textures: GameTextures): EarlWarshipRig {
  const group = new THREE.Group();
  const hullGroup = new THREE.Group();
  group.add(hullGroup);

  const oakMat = makeMat(0x5a3e28, 0.82, 0.04, { map: textures.wood });
  const darkOak = makeMat(0x382518, 0.88, 0.04);
  const deckMat = makeMat(0x6e4f34, 0.86, 0.02, { map: textures.wood });
  const goldMat = makeMat(0xdca93c, 0.26, 0.88);
  const blueBannerMat = makeMat(0x1f4f78, 0.78, 0.04, { side: THREE.DoubleSide });
  const sailMat = makeMat(0xffffff, 0.82, 0.02, { map: textures.sailKingdom, side: THREE.DoubleSide });
  const ropeMat = makeMat(0x8e7450, 0.92, 0.0);
  const lanternGlassMat = new THREE.MeshBasicMaterial({ color: 0xffcf6e });
  const shieldMat = makeMat(0xffffff, 0.56, 0.2, { map: textures.shieldKingdom });

  // Monumental clinker-built hull (~24m long, ~8.8m beam)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 12.2);
  hullShape.quadraticCurveTo(4.5, 6.2, 4.7, 0);
  hullShape.quadraticCurveTo(4.4, -7.0, 0, -11.4);
  hullShape.quadraticCurveTo(-4.4, -7.0, -4.7, 0);
  hullShape.quadraticCurveTo(-4.5, 6.2, 0, 12.2);

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 3.1,
    bevelEnabled: true,
    bevelThickness: 0.45,
    bevelSize: 0.32,
    bevelSegments: 2,
  });
  hullGeo.rotateX(Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, oakMat);
  hull.position.y = 2.05;
  hull.castShadow = true;
  hull.receiveShadow = true;
  hullGroup.add(hull);

  // Dark inner main deck + royal gold trim rail
  const deckGeo = hullGeo.clone();
  const deck = new THREE.Mesh(deckGeo, deckMat);
  deck.scale.set(0.86, 0.16, 0.88);
  deck.position.y = 1.92;
  hullGroup.add(deck);

  // Elevated royal forecastle (+Z) and stern quarterdeck (-Z) with timber railings
  const foreDeck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.35, 4.8), darkOak);
  foreDeck.position.set(0, 2.55, 6.8);
  foreDeck.castShadow = true;
  const sternDeck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.9, 5.6), darkOak);
  sternDeck.position.set(0, 2.85, -6.2);
  sternDeck.castShadow = true;
  const sternTrim = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.22, 5.8), goldMat);
  sternTrim.position.set(0, 3.85, -6.2);
  hullGroup.add(foreDeck, sternDeck, sternTrim);

  // Quarterdeck captain's cabin & gilded railings
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.1, 3.2), oakMat);
  cabin.position.set(0, 4.75, -7.2);
  cabin.castShadow = true;
  const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.35, 3.8), darkOak);
  cabinRoof.position.set(0, 5.9, -7.2);
  const cabinGold = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.14, 0.18), goldMat);
  cabinGold.position.set(0, 5.8, -5.32);
  hullGroup.add(cabin, cabinRoof, cabinGold);

  // Heavy rowing benches along main deck
  for (let z = -2.2; z <= 3.6; z += 1.9) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(7.2 - Math.abs(z) * 0.22, 0.28, 0.68), darkOak);
    bench.position.set(0, 2.2, z);
    hullGroup.add(bench);
  }

  // Towering gilded dragon prow (+Z)
  const prowCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.8, 10.6),
    new THREE.Vector3(0, 4.6, 12.6),
    new THREE.Vector3(0, 7.6, 12.2),
    new THREE.Vector3(0, 9.2, 13.4),
  ]);
  const prow = new THREE.Mesh(new THREE.TubeGeometry(prowCurve, 14, 0.52, 8, false), darkOak);
  prow.castShadow = true;
  const dragonHead = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.25, 2.15), goldMat);
  dragonHead.position.set(0, 9.3, 14.0);
  dragonHead.rotation.x = 0.16;
  dragonHead.castShadow = true;
  const dragonSnout = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.2, 5), goldMat);
  dragonSnout.rotation.x = Math.PI * 0.56;
  dragonSnout.position.set(0, 9.05, 15.2);
  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.45, 4), goldMat);
  crest.position.set(0, 10.25, 13.3);
  crest.rotation.x = -0.34;
  hullGroup.add(prow, dragonHead, dragonSnout, crest);

  // Sweeping coiled serpent stern (-Z)
  const sternCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.8, -9.8),
    new THREE.Vector3(0, 4.6, -11.6),
    new THREE.Vector3(0, 7.2, -10.8),
    new THREE.Vector3(0, 7.9, -9.6),
  ]);
  const sternPost = new THREE.Mesh(new THREE.TubeGeometry(sternCurve, 12, 0.44, 7, false), darkOak);
  sternPost.castShadow = true;
  const sternOrb = new THREE.Mesh(new THREE.SphereGeometry(0.52, 8, 6), goldMat);
  sternOrb.position.set(0, 7.9, -9.6);
  hullGroup.add(sternPost, sternOrb);

  // Steering rudder oar mounted starboard stern
  const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.4, 0.95), darkOak);
  rudder.position.set(3.9, 1.0, -7.8);
  rudder.rotation.z = -0.2;
  hullGroup.add(rudder);

  // Twin tall masts with cross-yards, crow's nest, rigging stays & royal sails
  const sails: THREE.Mesh[] = [];
  const banners: THREE.Mesh[] = [];

  const addMast = (zPos: number, mastH: number, sailW: number, sailH: number, withNest: boolean) => {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.42, mastH, 9), darkOak);
    mast.position.set(0, 1.9 + mastH * 0.5, zPos);
    mast.castShadow = true;
    hullGroup.add(mast);

    const yardY = 1.9 + mastH * 0.78;
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, sailW + 1.2, 7), darkOak);
    yard.rotation.z = Math.PI / 2;
    yard.position.set(0, yardY, zPos + 0.36);
    hullGroup.add(yard);

    const sailGeo = new THREE.PlaneGeometry(sailW, sailH, 8, 5);
    const pos = sailGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const billow = Math.cos((y / sailH) * Math.PI) * 1.45 * (1 - Math.abs(x) / (sailW * 1.25));
      pos.setZ(i, billow);
    }
    sailGeo.computeVertexNormals();
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(0, yardY - sailH * 0.5, zPos + 0.52);
    sail.castShadow = true;
    hullGroup.add(sail);
    sails.push(sail);

    // Royal blue & gold pennant flag at masthead
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.1), blueBannerMat);
    banner.position.set(0, 1.9 + mastH + 0.3, zPos - 1.5);
    banner.rotation.y = Math.PI / 2;
    hullGroup.add(banner);
    banners.push(banner);

    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 5), goldMat);
    finial.position.set(0, 1.9 + mastH + 0.4, zPos);
    hullGroup.add(finial);

    // Diagonal rope stays anchoring mast to gunwales
    for (const sx of [-1, 1]) {
      const stayCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.9 + mastH * 0.86, zPos),
        new THREE.Vector3(sx * 4.2, 2.2, zPos - 0.6),
      ]);
      hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(stayCurve, 4, 0.045, 4, false), ropeMat));
    }

    if (withNest) {
      const nest = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.92, 0.85, 8), darkOak);
      nest.position.set(0, 1.9 + mastH * 0.86, zPos);
      const nestRim = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.09, 6, 12), goldMat);
      nestRim.rotation.x = Math.PI / 2;
      nestRim.position.set(0, 1.9 + mastH * 0.86 + 0.4, zPos);
      hullGroup.add(nest, nestRim);
    }
  };

  addMast(-0.2, 14.8, 10.2, 7.6, true);   // Grand main mast
  addMast(5.6, 10.8, 7.2, 5.2, false);   // Tall foremast

  // Full rows of royal blue-and-gold shields flanking BOTH gunwales
  for (let i = 0; i < 16; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const slot = Math.floor(i / 2);
    const z = 5.4 - slot * 1.55;
    const hullX = 4.68 - Math.abs(z) * 0.14;
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.14, 12), shieldMat);
    shield.rotation.z = Math.PI / 2;
    shield.position.set(side * (hullX + 0.08), 2.32, z);
    hullGroup.add(shield);
  }

  // Banked heavy oak oars protruding along both flanks
  for (let i = 0; i < 6; i++) {
    const z = 4.2 - i * 1.65;
    const gunwaleX = 4.55 - Math.abs(z) * 0.14;
    for (const side of [-1, 1]) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 5.2, 6), oakMat);
      shaft.rotation.z = side * -1.16;
      shaft.position.set(side * (gunwaleX + 1.85), 0.75, z);
      hullGroup.add(shaft);
    }
  }

  // Heavy anchor rope curving straight down from bow
  const anchorLine = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 6.2, 5), ropeMat);
  anchorLine.position.set(1.6, 0.4, 11.4);
  anchorLine.rotation.x = 0.25;
  hullGroup.add(anchorLine);

  // Glowing brass ship lanterns (bow, stern & crow's nest) — single shared deck PointLight keeps shader cost low
  const lanternLights: THREE.PointLight[] = [];
  const lanternCoords: [number, number, number][] = [
    [0, 5.2, 11.2],
    [0, 6.4, -5.1],
    [0, 15.2, 0.8],
  ];
  for (const [lx, ly, lz] of lanternCoords) {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.72, 0.55), lanternGlassMat);
    housing.position.set(lx, ly, lz);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.34, 4), goldMat);
    cap.position.set(lx, ly + 0.5, lz);
    cap.rotation.y = Math.PI / 4;
    hullGroup.add(housing, cap);
  }
  const deckLight = new THREE.PointLight(0xffb85c, 0, 34, 1.25);
  deckLight.position.set(0, 6.8, 2.0);
  hullGroup.add(deckLight);
  lanternLights.push(deckLight);

  return { group, hullGroup, sails, banners, lanternLights };
}

export type TowerLadderSide = 'north' | 'south' | 'east' | 'west';

export interface WatchtowerBuildResult extends LitBuildingResult {
  platformY: number;
  halfW: number;
  halfD: number;
  ladderSide: TowerLadderSide;
  archerSlots: { x: number; z: number; yaw: number }[];
}

export function buildHarborWatchtower(
  textures: GameTextures,
  options?: {
    size?: 'harbor' | 'barracks';
    ladderSide?: TowerLadderSide;
  },
): WatchtowerBuildResult {
  const isBarracks = options?.size === 'barracks';
  const ladderSide: TowerLadderSide = options?.ladderSide ?? (isBarracks ? 'east' : 'west');
  const deckW = isBarracks ? 5.8 : 7.0;
  const deckD = isBarracks ? 5.8 : 7.0;
  const halfW = deckW * 0.5;
  const halfD = deckD * 0.5;
  const legOff = isBarracks ? 2.35 : 2.9;
  const platformY = isBarracks ? 6.2 : 8.2;
  const roofPostH = 4.0;
  const railH = 1.18;
  const openHalf = 0.92; // generous ladder entry notch in the waist-high battlement railing

  const group = new THREE.Group();
  const timber = makeMat(0x634328, 0.9, 0.02, { map: textures.wood });
  const dark = makeMat(0x3a2617, 0.92, 0.03);
  const ladderMat = makeMat(0x7c5733, 0.86, 0.03, { map: textures.wood });
  const stoneBaseMat = makeMat(0x686c70, 0.93, 0.03, { map: textures.stone });
  const roofMat = makeMat(isBarracks ? 0x45352b : 0x463d34, 0.88, 0.04, { map: textures.wood });
  const bannerMat = makeMat(0x235278, 0.82, 0.04, { side: THREE.DoubleSide });
  const goldMat = makeMat(0xd4a442, 0.36, 0.78);
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x3b352c,
    emissive: 0xffb347,
    emissiveIntensity: 0,
    roughness: 0.4,
    metalness: 0.1,
  });
  const windowMats: THREE.MeshStandardMaterial[] = [winMat];
  const lanternLights: THREE.PointLight[] = [];

  // Stone corner foundation footings so legs anchor flush into sloped terrain
  for (const [lx, lz] of [[-legOff, -legOff], [legOff, -legOff], [-legOff, legOff], [legOff, legOff]]) {
    const footing = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.1, 0.92), stoneBaseMat);
    footing.position.set(lx, 0.35, lz);
    footing.castShadow = true;
    footing.receiveShadow = true;
    group.add(footing);

    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.56, platformY + 0.6, 0.56), dark);
    leg.position.set(lx, platformY * 0.5 + 0.1, lz);
    leg.castShadow = true;
    group.add(leg);
  }

  // Heavy horizontal cross-beams + diagonal X-bracing (skip blocking the ladder face directly at bottom)
  const braceLevels = isBarracks ? [2.9] : [2.8, 5.4];
  const sideConfigs: { side: TowerLadderSide; x: number; z: number; ry: number }[] = [
    { side: 'north', x: 0, z: -legOff, ry: 0 },
    { side: 'south', x: 0, z: legOff, ry: 0 },
    { side: 'west', x: -legOff, z: 0, ry: Math.PI / 2 },
    { side: 'east', x: legOff, z: 0, ry: Math.PI / 2 },
  ];
  const spanLen = legOff * 2;
  for (const sc of sideConfigs) {
    for (const by of braceLevels) {
      if (sc.side === ladderSide) continue; // keep ladder face completely clear to walk into & climb!
      const beam = new THREE.Mesh(new THREE.BoxGeometry(spanLen + 0.3, 0.28, 0.28), timber);
      beam.position.set(sc.x, by, sc.z);
      beam.rotation.y = sc.ry;
      beam.castShadow = true;
      group.add(beam);
    }
    if (sc.side !== ladderSide) {
      // Diagonal bracing struts for sturdy Viking silhouette
      const diagLen = Math.hypot(spanLen, platformY * 0.85);
      const diagAng = Math.atan2(platformY * 0.85, spanLen);
      for (const sign of [-1, 1]) {
        const diag = new THREE.Mesh(new THREE.BoxGeometry(diagLen * 0.9, 0.2, 0.2), dark);
        diag.position.set(sc.x, platformY * 0.48, sc.z);
        diag.rotation.y = sc.ry;
        diag.rotation.z = sign * diagAng;
        group.add(diag);
      }
    }
  }

  // Main raised timber platform deck (solid top surface at platformY)
  const deckThick = 0.46;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(deckW, deckThick, deckD), timber);
  deck.position.y = platformY - deckThick * 0.5;
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  // Outer skirt trim beam wrapping the deck edge
  for (const [sx, sz, w, d] of [
    [0, halfD - 0.12, deckW + 0.28, 0.32],
    [0, -halfD + 0.12, deckW + 0.28, 0.32],
    [halfW - 0.12, 0, 0.32, deckD + 0.28],
    [-halfW + 0.12, 0, 0.32, deckD + 0.28],
  ]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(w, 0.52, d), dark);
    skirt.position.set(sx, platformY - 0.18, sz);
    group.add(skirt);
  }

  // Waist-high wooden battlements/railings with a clear notch opening on ladderSide
  const railThick = 0.26;
  const addRailSegmentX = (cx: number, z: number, len: number) => {
    if (len < 0.2) return;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, railH, railThick), timber);
    wall.position.set(cx, platformY + railH * 0.5, z);
    wall.castShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.14, railThick + 0.12), dark);
    cap.position.set(cx, platformY + railH + 0.05, z);
    group.add(wall, cap);
  };
  const addRailSegmentZ = (x: number, cz: number, len: number) => {
    if (len < 0.2) return;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(railThick, railH, len), timber);
    wall.position.set(x, platformY + railH * 0.5, cz);
    wall.castShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(railThick + 0.12, 0.14, len + 0.08), dark);
    cap.position.set(x, platformY + railH + 0.05, cz);
    group.add(wall, cap);
  };
  const addSideRail = (side: TowerLadderSide) => {
    const hasOpening = side === ladderSide;
    if (side === 'north' || side === 'south') {
      const z = side === 'south' ? halfD - railThick * 0.5 : -halfD + railThick * 0.5;
      if (hasOpening) {
        const segLen = halfW - openHalf;
        addRailSegmentX(-(openHalf + segLen * 0.5), z, segLen);
        addRailSegmentX(openHalf + segLen * 0.5, z, segLen);
      } else {
        addRailSegmentX(0, z, deckW);
      }
    } else {
      const x = side === 'east' ? halfW - railThick * 0.5 : -halfW + railThick * 0.5;
      if (hasOpening) {
        const segLen = halfD - openHalf;
        addRailSegmentZ(x, -(openHalf + segLen * 0.5), segLen);
        addRailSegmentZ(x, openHalf + segLen * 0.5, segLen);
      } else {
        addRailSegmentZ(x, 0, deckD);
      }
    }
  };
  addSideRail('north');
  addSideRail('south');
  addSideRail('east');
  addSideRail('west');

  // Matching faction banners hung on opposite faces for clear Viking silhouette
  const bannerSides: TowerLadderSide[] = (['south', 'north', 'east', 'west'] as TowerLadderSide[]).filter(
    (s) => s !== ladderSide,
  );
  for (const bs of bannerSides.slice(0, 2)) {
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.07), bannerMat);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.0, 0.09), goldMat);
    if (bs === 'south') {
      cloth.position.set(0, platformY - 1.1, halfD + 0.12);
      stripe.position.set(0, platformY - 1.1, halfD + 0.13);
    } else if (bs === 'north') {
      cloth.position.set(0, platformY - 1.1, -halfD - 0.12);
      stripe.position.set(0, platformY - 1.1, -halfD - 0.13);
    } else if (bs === 'east') {
      cloth.rotation.y = Math.PI / 2;
      stripe.rotation.y = Math.PI / 2;
      cloth.position.set(halfW + 0.12, platformY - 1.1, 0);
      stripe.position.set(halfW + 0.13, platformY - 1.1, 0);
    } else {
      cloth.rotation.y = Math.PI / 2;
      stripe.rotation.y = Math.PI / 2;
      cloth.position.set(-halfW - 0.12, platformY - 1.1, 0);
      stripe.position.set(-halfW - 0.13, platformY - 1.1, 0);
    }
    group.add(cloth, stripe);
  }

  // Tall corner roof posts & outward-sloping pyramid roof (plenty of FPV headroom!)
  const roofPostOff = legOff;
  for (const [lx, lz] of [
    [-roofPostOff, -roofPostOff],
    [roofPostOff, -roofPostOff],
    [-roofPostOff, roofPostOff],
    [roofPostOff, roofPostOff],
  ]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.36, roofPostH, 0.36), dark);
    p.position.set(lx, platformY + roofPostH * 0.5, lz);
    p.castShadow = true;
    group.add(p);
  }
  const roofConeR = isBarracks ? 4.8 : 5.7;
  const roofH = isBarracks ? 3.1 : 3.5;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(roofConeR, roofH, 4), roofMat);
  roof.position.y = platformY + roofPostH + roofH * 0.45;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  // Solid, visible wooden ladder running straight from ground to top platform opening!
  const ladderH = platformY + 0.35;
  const ladderW = 1.05;
  const ladderGroup = new THREE.Group();
  const railGeo = new THREE.BoxGeometry(0.14, ladderH, 0.18);
  const railL = new THREE.Mesh(railGeo, dark);
  railL.position.set(-ladderW * 0.5, ladderH * 0.5, 0);
  railL.castShadow = true;
  const railR = new THREE.Mesh(railGeo, dark);
  railR.position.set(ladderW * 0.5, ladderH * 0.5, 0);
  railR.castShadow = true;
  ladderGroup.add(railL, railR);

  const rungCount = Math.max(8, Math.round(platformY / 0.52));
  for (let i = 0; i < rungCount; i++) {
    const ry = 0.42 + i * ((platformY - 0.18) / (rungCount - 1));
    const rung = new THREE.Mesh(new THREE.BoxGeometry(ladderW + 0.06, 0.1, 0.12), ladderMat);
    rung.position.set(0, ry, 0.04);
    rung.castShadow = true;
    ladderGroup.add(rung);
  }
  if (ladderSide === 'south') {
    ladderGroup.position.set(0, 0, halfD + 0.18);
  } else if (ladderSide === 'north') {
    ladderGroup.position.set(0, 0, -halfD - 0.18);
    ladderGroup.rotation.y = Math.PI;
  } else if (ladderSide === 'east') {
    ladderGroup.position.set(halfW + 0.18, 0, 0);
    ladderGroup.rotation.y = Math.PI / 2;
  } else {
    ladderGroup.position.set(-halfW - 0.18, 0, 0);
    ladderGroup.rotation.y = -Math.PI / 2;
  }
  group.add(ladderGroup);

  // Hanging beacon lantern on front corner
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.55), winMat);
  lantern.position.set(0, platformY + roofPostH - 0.55, halfD - 0.35);
  group.add(lantern);
  const beacon = new THREE.PointLight(0xffb85c, 0, 22, 1.4);
  beacon.visible = false;
  beacon.position.set(0, platformY + roofPostH - 0.45, halfD);
  group.add(beacon);
  lanternLights.push(beacon);

  // Archer standing slots (3 archers clearly positioned on corners/edges away from ladder opening!)
  const aOff = isBarracks ? 1.55 : 2.1;
  const archerSlots: { x: number; z: number; yaw: number }[] =
    ladderSide === 'east'
      ? [
          { x: -aOff, z: aOff * 0.85, yaw: -Math.PI * 0.2 },
          { x: -aOff, z: -aOff * 0.85, yaw: -Math.PI * 0.78 },
          { x: aOff * 0.45, z: aOff, yaw: 0.15 },
        ]
      : ladderSide === 'west'
        ? [
            { x: aOff * 0.8, z: aOff * 0.85, yaw: 0.1 },
            { x: -aOff * 0.55, z: aOff, yaw: -0.15 },
            { x: aOff, z: -aOff * 0.7, yaw: Math.PI * 0.6 },
          ]
        : [
            { x: -aOff * 0.85, z: aOff, yaw: -0.12 },
            { x: aOff * 0.85, z: aOff, yaw: 0.12 },
            { x: 0, z: -aOff * 0.65, yaw: Math.PI },
          ];

  return {
    group,
    windowMats,
    lanternLights,
    platformY,
    halfW,
    halfD,
    ladderSide,
    archerSlots,
  };
}

export function buildHarborJetty(textures: GameTextures): THREE.Group {
  const g = new THREE.Group();
  const deckMat = makeMat(0x7c5838, 0.9, 0.04, { map: textures.wood });
  const postMat = makeMat(0x47301d, 0.94, 0.02);
  const crateMat = makeMat(0x8e6942, 0.88, 0.02, { map: textures.wood });

  // Wide cargo quay along shoreline
  const quay = new THREE.Mesh(new THREE.BoxGeometry(28, 1.1, 7.5), deckMat);
  quay.position.set(0, 0.55, 0);
  quay.castShadow = true;
  quay.receiveShadow = true;
  g.add(quay);

  // Long seaward jetty pier
  const pier = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.9, 24), deckMat);
  pier.position.set(0, 0.5, 14.5);
  pier.castShadow = true;
  pier.receiveShadow = true;
  g.add(pier);

  // Side mooring spur for foreign trading ships
  const spur = new THREE.Mesh(new THREE.BoxGeometry(11, 0.85, 5.2), deckMat);
  spur.position.set(-8.5, 0.45, 20.5);
  spur.castShadow = true;
  g.add(spur);

  // Support pilings & bollards
  const pilings: [number, number][] = [
    [-12, -3], [12, -3], [-12, 3], [12, 3],
    [-3.4, 8], [3.4, 8], [-3.4, 15], [3.4, 15], [-3.4, 24], [3.4, 24],
    [-13.5, 18.2], [-13.5, 22.8],
  ];
  for (const [px, pz] of pilings) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 3.8, 7), postMat);
    post.position.set(px, -0.35, pz);
    post.castShadow = true;
    g.add(post);
  }
  // Stacked cargo barrels/crates on quay
  for (const [cx, cz, s] of [[-9, 1.2, 1.2], [-7.5, 1.6, 0.9], [8.5, 0.8, 1.3], [10.2, -0.6, 1.0]]) {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat);
    crate.position.set(cx, 1.1 + s / 2, cz);
    crate.rotation.y = cx * 0.3;
    crate.castShadow = true;
    g.add(crate);
  }
  return g;
}

export function buildEarlTownHouse(textures: GameTextures): LitBuildingResult {
  const group = new THREE.Group();
  const wallMat = makeMat(0x6e4e31, 0.9, 0.03, { map: textures.wood });
  const darkMat = makeMat(0x3a2819, 0.92, 0.02);
  const roofMat = makeMat(0x4b2420, 0.86, 0.06, { map: textures.wood });
  const goldMat = makeMat(0xd4a442, 0.38, 0.78);
  const stoneMat = makeMat(0x73777a, 0.94, 0.02, { map: textures.stone });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x3b352c, emissive: 0xffb347, emissiveIntensity: 0, roughness: 0.4, metalness: 0.1 });
  const windowMats: THREE.MeshStandardMaterial[] = [winMat];
  const lanternLights: THREE.PointLight[] = [];

  // Raised stone foundation plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(20.5, 1.1, 13.5), stoneMat);
  plinth.position.y = 0.55;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Wide timber front steps facing south (+Z) straight down the main market road!
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 1.8), stoneMat);
  step1.position.set(0, 0.2, 7.6);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.72, 1.0), stoneMat);
  step2.position.set(0, 0.36, 7.0);
  group.add(step1, step2);

  // Main longhouse walls
  const body = new THREE.Mesh(new THREE.BoxGeometry(19.0, 5.4, 11.4), wallMat);
  body.position.y = 3.8;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Corner carved timber columns
  for (const [cx, cz] of [[-9.4, -5.6], [9.4, -5.6], [-9.4, 5.6], [9.4, 5.6], [-2.8, 5.75], [2.8, 5.75]]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.6, 0.55), darkMat);
    col.position.set(cx, 3.85, cz);
    col.castShadow = true;
    group.add(col);
  }

  // Olden-days grand arched heavy oak double door with iron straps, rivets, ring knockers, peep grates & flanking sconces
  const doorOakMat = makeMat(0x472d18, 0.88, 0.04, { map: textures.wood });
  const doorPlankDarkMat = makeMat(0x2f1d0f, 0.92, 0.03);
  const ironMat = makeMat(0x272a2e, 0.42, 0.82);
  const brassMat = makeMat(0xc8993a, 0.34, 0.84);
  const peepGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffc66e,
    emissive: 0xff9d3b,
    emissiveIntensity: 0.75,
    roughness: 0.35,
  });
  windowMats.push(peepGlowMat);

  const doorGroup = new THREE.Group();
  doorGroup.position.set(0, 1.1, 5.72);

  // Heavy oak stone/timber sill threshold
  const sill = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.18, 0.56), stoneMat);
  sill.position.set(0, 0.09, 0.08);
  doorGroup.add(sill);

  // Thick carved timber jamb posts & lintel surround
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 3.85, 0.48), darkMat);
  frameL.position.set(-1.82, 1.98, 0.06);
  frameL.castShadow = true;
  const frameR = frameL.clone();
  frameR.position.x = 1.82;
  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.34, 0.54), darkMat);
  doorTrim.position.set(0, 3.92, 0.08);
  doorTrim.castShadow = true;
  const goldLintel = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.14, 0.46), goldMat);
  goldLintel.position.set(0, 3.74, 0.14);
  doorGroup.add(frameL, frameR, doorTrim, goldLintel);

  // Curved olden-days stone/timber arch cap + central keystone above the double doors
  const archCap = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.24, 6, 14, Math.PI), darkMat);
  archCap.position.set(0, 3.68, 0.12);
  archCap.scale.set(1.0, 0.36, 1.0);
  const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.54), stoneMat);
  keystone.position.set(0, 4.28, 0.15);
  const archBack = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.68, 0.22, 14, 1, false, 0, Math.PI), doorPlankDarkMat);
  archBack.rotation.x = Math.PI * 0.5;
  archBack.rotation.z = Math.PI * 0.5;
  archBack.scale.set(1.0, 1.0, 0.34);
  archBack.position.set(0, 3.68, 0.02);
  doorGroup.add(archCap, keystone, archBack);

  // Left & Right heavy oak plank door leaves
  for (const side of [-1, 1] as const) {
    const leaf = new THREE.Group();
    leaf.position.set(side * 0.84, 1.88, 0.0);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.62, 0.22), doorOakMat);
    panel.castShadow = true;
    panel.receiveShadow = true;
    leaf.add(panel);

    // Vertical tongue-and-groove plank seams
    for (const px of [-0.52, -0.18, 0.18, 0.52]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.58, 0.24), doorPlankDarkMat);
      seam.position.set(px, 0, 0.01);
      leaf.add(seam);
    }

    // Top, middle, bottom forged iron strap hinges with rivets
    for (const hy of [-1.22, 0.02, 1.18]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 0.06), ironMat);
      strap.position.set(side * 0.08, hy, 0.12);
      leaf.add(strap);
      // Spearhead tip pointing inward toward center seam
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 4), ironMat);
      tip.rotation.z = side === -1 ? -Math.PI * 0.5 : Math.PI * 0.5;
      tip.position.set(side * -0.64, hy, 0.12);
      leaf.add(tip);
      // Rivet studs along the strap
      for (const rx of [-0.42, -0.1, 0.22, 0.5]) {
        const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.036, 5, 4), ironMat);
        rivet.position.set(rx, hy, 0.16);
        leaf.add(rivet);
      }
      // Heavy barrel hinge knuckle on outer edge
      const knuckle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 6), ironMat);
      knuckle.position.set(side * 0.78, hy, 0.12);
      leaf.add(knuckle);
    }

    // Upper iron-barred peep grate / spy window with warm hearth glow
    const peepFrame = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.52, 0.07), ironMat);
    peepFrame.position.set(0, 0.62, 0.12);
    const peepPane = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.08), peepGlowMat);
    peepPane.position.set(0, 0.62, 0.125);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.04), ironMat);
    barV.position.set(0, 0.62, 0.165);
    const barH = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.04), ironMat);
    barH.position.set(0, 0.62, 0.165);
    leaf.add(peepFrame, peepPane, barV, barH);

    // Wrought-iron backplate & heavy hanging ring knocker / pull handle
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), ironMat);
    plate.rotation.x = Math.PI * 0.5;
    plate.position.set(-side * 0.46, -0.18, 0.13);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.026, 6, 12), brassMat);
    ring.position.set(-side * 0.46, -0.28, 0.16);
    leaf.add(plate, ring);

    doorGroup.add(leaf);
  }

  // Dark center seam strip between the two door leaves
  const centerSeam = new THREE.Mesh(new THREE.BoxGeometry(0.09, 3.68, 0.25), ironMat);
  centerSeam.position.set(0, 1.88, 0.02);
  doorGroup.add(centerSeam);

  // Flanking olden-days wrought-iron wall sconces outside the door
  for (const sx of [-2.35, 2.35]) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.28), ironMat);
    bracket.position.set(sx, 2.55, 0.12);
    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.2, 4), ironMat);
    lanternCap.position.set(sx, 2.98, 0.28);
    lanternCap.rotation.y = Math.PI * 0.25;
    const lanternCore = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), peepGlowMat);
    lanternCore.position.set(sx, 2.75, 0.28);
    const lanternBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.28), ironMat);
    lanternBase.position.set(sx, 2.58, 0.28);
    doorGroup.add(bracket, lanternCap, lanternCore, lanternBase);
  }

  group.add(doorGroup);

  for (const wx of [-6.4, -4.4, 4.4, 6.4]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 0.2), winMat);
    win.position.set(wx, 3.8, 5.72);
    group.add(win);
  }

  // Outward-pitched double roof with proper gable ends & ridge beam
  const halfLen = 10.6;
  const halfSpan = 6.9;
  const rise = 4.6;
  const slopeLen = Math.hypot(halfSpan, rise);
  const angle = Math.atan2(rise, halfSpan);

  const roofBack = new THREE.Mesh(new THREE.BoxGeometry(halfLen * 2, 0.38, slopeLen), roofMat);
  roofBack.position.set(0, 6.5 + rise * 0.5, -halfSpan * 0.5);
  roofBack.rotation.x = -angle;
  roofBack.castShadow = true;
  roofBack.receiveShadow = true;

  const roofFront = new THREE.Mesh(new THREE.BoxGeometry(halfLen * 2, 0.38, slopeLen), roofMat);
  roofFront.position.set(0, 6.5 + rise * 0.5, halfSpan * 0.5);
  roofFront.rotation.x = angle;
  roofFront.castShadow = true;
  roofFront.receiveShadow = true;

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(halfLen * 2 + 1.0, 0.52, 0.52), darkMat);
  ridge.position.set(0, 6.5 + rise + 0.12, 0);
  group.add(roofBack, roofFront, ridge);

  // Gable triangles on left/right ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-5.7, 0);
  gableShape.lineTo(5.7, 0);
  gableShape.lineTo(0, rise);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.35, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  gableGeo.computeVertexNormals();
  const gableL = new THREE.Mesh(gableGeo, wallMat);
  gableL.position.set(-9.5, 6.48, 0);
  const gableR = new THREE.Mesh(gableGeo, wallMat);
  gableR.position.set(9.15, 6.48, 0);
  group.add(gableL, gableR);

  // Crossed dragon-head finials on roof ridge
  for (const fx of [-halfLen - 0.1, halfLen + 0.1]) {
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.85, 0.28), goldMat);
    f1.position.set(fx, 6.5 + rise + 0.72, 0);
    f1.rotation.x = 0.45;
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.85, 0.28), goldMat);
    f2.position.set(fx, 6.5 + rise + 0.72, 0);
    f2.rotation.x = -0.45;
    group.add(f1, f2);
  }

  // Royal crimson & gold hanging banners flanking entrance
  const bannerMat = makeMat(0x8e1f1f, 0.85, 0.05);
  for (const bx of [-2.8, 2.8]) {
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.2, 0.08), bannerMat);
    cloth.position.set(bx, 3.8, 6.12);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 0.1), goldMat);
    stripe.position.set(bx, 3.8, 6.14);
    group.add(cloth, stripe);
  }

  // Warm porch lantern light
  const porchLight = new THREE.PointLight(0xffb85c, 22, 18, 1.5);
  porchLight.position.set(0, 5.1, 7.2);
  group.add(porchLight);
  lanternLights.push(porchLight);

  return { group, windowMats, lanternLights };
}

export interface EarlHallInteriorRig {
  group: THREE.Group;
  exitDoorHit: THREE.Mesh;
  earlHit: THREE.Mesh;
  earlWifeHit: THREE.Mesh;
  ledgerHit: THREE.Mesh;
  feastGroup: THREE.Group;
  feastGuestsGroup: THREE.Group;
  feastHit: THREE.Mesh;
  roastPigPivot: THREE.Group;
  feastFlame: THREE.Group;
}

export function buildEarlHallInterior(textures: GameTextures): EarlHallInteriorRig {
  const group = new THREE.Group();
  const floorMat = makeMat(0x523923, 0.9, 0.02, { map: textures.wood });
  const wallMat = makeMat(0x473322, 0.92, 0.02, { map: textures.wood });
  const stoneMat = makeMat(0x63676a, 0.94, 0.02, { map: textures.stone });
  const bannerMat = makeMat(0x7a1c1c, 0.86, 0.05);
  const goldMat = makeMat(0xd4a442, 0.35, 0.8);
  const darkWoodMat = makeMat(0x3a2414, 0.85, 0.08);
  const plumMat = makeMat(0x4b1d47, 0.82, 0.08);
  const ironMat = makeMat(0x2e3136, 0.48, 0.78);

  // Extended hall length (16 x 22 instead of 16 x 14)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 22), floorMat);
  floor.position.y = -0.2;
  floor.receiveShadow = true;
  group.add(floor);

  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.4, 22.4), wallMat);
  ceiling.position.y = 6.4;
  group.add(ceiling);

  // Walls
  for (const [wx, wz, sx, sz] of [
    [0, -11, 16.4, 0.4], [0, 11, 16.4, 0.4], [-8, 0, 0.4, 22.4], [8, 0, 0.4, 22.4],
  ]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(sx, 6.6, sz), wallMat);
    w.position.set(wx, 3.1, wz);
    group.add(w);
  }

  // Timber ceiling rafters running across the longer hall
  for (const rz of [-8, -4, 0, 4, 8]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(15.8, 0.35, 0.35), darkWoodMat);
    beam.position.set(0, 6.0, rz);
    group.add(beam);
  }

  // Long red woven runner down center leading to the recessed royal dais
  const carpet = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 17.8), bannerMat);
  carpet.position.set(0, 0.03, 0.6);
  group.add(carpet);

  // Raised royal dais shifted back from center (-Z)
  const dais = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.52, 4.0), stoneMat);
  dais.position.set(0, 0.26, -8.3);
  group.add(dais);

  // Earl's High Seat Throne (slightly left of center on dais)
  const earlThrone = new THREE.Group();
  earlThrone.position.set(-1.35, 0, -8.7);
  const throneSeat = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.95, 1.35), darkWoodMat);
  throneSeat.position.set(0, 0.95, 0);
  const throneCushion = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.05), bannerMat);
  throneCushion.position.set(0, 1.44, 0.04);
  const throneBack = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.85, 0.32), darkWoodMat);
  throneBack.position.set(0, 2.2, -0.52);
  const crest = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.38, 0.14), goldMat);
  crest.position.set(0, 3.3, -0.34);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 1.25), darkWoodMat);
  armL.position.set(-0.78, 1.56, 0);
  const armR = armL.clone();
  armR.position.x = 0.78;
  earlThrone.add(throneSeat, throneCushion, throneBack, crest, armL, armR);
  group.add(earlThrone);

  // Slightly smaller second throne beside it for Earl's Wife (Lady Freydis, Lv. 680)
  const wifeThrone = new THREE.Group();
  wifeThrone.position.set(1.55, 0, -8.7);
  wifeThrone.scale.set(0.86, 0.88, 0.88);
  const wSeat = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.95, 1.28), darkWoodMat);
  wSeat.position.set(0, 0.95, 0);
  const wCushion = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 0.98), plumMat);
  wCushion.position.set(0, 1.44, 0.04);
  const wBack = new THREE.Mesh(new THREE.BoxGeometry(1.68, 2.65, 0.3), darkWoodMat);
  wBack.position.set(0, 2.1, -0.5);
  const wCrest = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.32, 0.14), goldMat);
  wCrest.position.set(0, 3.1, -0.33);
  const wArmL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 1.18), darkWoodMat);
  wArmL.position.set(-0.74, 1.52, 0);
  const wArmR = wArmL.clone();
  wArmR.position.x = 0.74;
  wifeThrone.add(wSeat, wCushion, wBack, wCrest, wArmL, wArmR);
  group.add(wifeThrone);

  // Permanent low hearth stones at center of hall (gentle warmth always present)
  const pitBase = new THREE.Group();
  pitBase.position.set(0, 0, -0.4);
  const emberBed = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.12, 12), makeMat(0x2a1810, 0.95, 0));
  emberBed.position.y = 0.06;
  pitBase.add(emberBed);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + (i % 2) * 0.05, 0), stoneMat);
    stone.position.set(Math.cos(a) * 1.28, 0.18, Math.sin(a) * 1.15);
    stone.scale.set(1.15, 0.72, 1.0);
    pitBase.add(stone);
  }
  const emberGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.02, 0.08, 10), new THREE.MeshBasicMaterial({ color: 0x993311 }));
  emberGlow.position.y = 0.12;
  pitBase.add(emberGlow);
  group.add(pitBase);

  // ---- WEEKEND FEAST GROUP (Saturday Morning → Sunday Evening) ----
  const feastGroup = new THREE.Group();
  feastGroup.position.set(0, 0, -0.4);

  // 2 wooden/iron A-frame support bars holding the spit over the low fire pit
  for (const sx of [-1.72, 1.72]) {
    const legA = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.75, 6), darkWoodMat);
    legA.position.set(sx, 0.82, -0.34);
    legA.rotation.x = 0.24;
    const legB = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.75, 6), darkWoodMat);
    legB.position.set(sx, 0.82, 0.34);
    legB.rotation.x = -0.24;
    const fork = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 6, 8, Math.PI), ironMat);
    fork.position.set(sx, 1.56, 0);
    fork.rotation.z = Math.PI;
    feastGroup.add(legA, legB, fork);
  }

  // Horizontal iron spit rod + sculpted Roast Pig (NOT a box!)
  const roastPigPivot = new THREE.Group();
  roastPigPivot.position.set(0, 1.55, 0);

  const spitRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 4.1, 8), ironMat);
  spitRod.rotation.z = Math.PI * 0.5;
  roastPigPivot.add(spitRod);
  // Hand crank handle on right end
  const crankArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 6), ironMat);
  crankArm.position.set(2.05, -0.18, 0);
  const crankGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 6), darkWoodMat);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(2.16, -0.35, 0);
  roastPigPivot.add(crankArm, crankGrip);

  // Crisp roasted pork glaze materials
  const pigSkinMat = makeMat(0xb55d28, 0.34, 0.14, { emissive: 0x3b1806, emissiveIntensity: 0.18 });
  const pigBellyMat = makeMat(0xc97b3e, 0.38, 0.1);
  const hoofMat = makeMat(0x4a2915, 0.65, 0.05);
  const greenAppleMat = makeMat(0x6bbf3b, 0.28, 0.08);
  const appleStemMat = makeMat(0x4a3319, 0.85, 0.0);

  // Sculpted barrel torso using rounded lathe profile + overlapping haunches/shoulders
  const torsoPts = [
    new THREE.Vector2(0.02, -0.82),
    new THREE.Vector2(0.28, -0.74),
    new THREE.Vector2(0.46, -0.45),
    new THREE.Vector2(0.50, -0.05),
    new THREE.Vector2(0.48, 0.38),
    new THREE.Vector2(0.36, 0.68),
    new THREE.Vector2(0.16, 0.82),
    new THREE.Vector2(0.02, 0.84),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 14);
  torsoGeo.rotateZ(Math.PI * 0.5);
  const torso = new THREE.Mesh(torsoGeo, pigSkinMat);
  torso.scale.set(1.0, 0.88, 0.94);
  roastPigPivot.add(torso);

  // Rounded front shoulders & rear hams
  const rearHam = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), pigBellyMat);
  rearHam.position.set(0.48, 0.04, 0);
  rearHam.scale.set(1.15, 0.92, 0.98);
  const frontShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.39, 12, 10), pigBellyMat);
  frontShoulder.position.set(-0.46, 0.02, 0);
  frontShoulder.scale.set(1.05, 0.9, 0.96);
  roastPigPivot.add(rearHam, frontShoulder);

  // Sculpted pig head pointing left (-X) with open mouth holding a green apple
  const pigHead = new THREE.Group();
  pigHead.position.set(-0.92, 0.04, 0);
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.30, 12, 10), pigSkinMat);
  cranium.scale.set(1.18, 0.92, 0.92);
  const snoutUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.32, 10), pigBellyMat);
  snoutUpper.rotation.z = Math.PI * 0.5;
  snoutUpper.position.set(-0.34, 0.06, 0);
  const jawLower = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.28, 10), pigBellyMat);
  jawLower.rotation.z = Math.PI * 0.5 + 0.38;
  jawLower.position.set(-0.28, -0.14, 0);
  // Crisp green apple inside mouth!
  const apple = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), greenAppleMat);
  apple.scale.set(1.02, 0.94, 1.02);
  apple.position.set(-0.38, -0.05, 0);
  const appleStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.07, 5), appleStemMat);
  appleStem.position.set(-0.38, 0.06, 0);
  appleStem.rotation.z = -0.35;
  // Flopped ears
  for (const ez of [-0.21, 0.21]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 6), pigSkinMat);
    ear.position.set(0.06, 0.24, ez);
    ear.rotation.set(ez < 0 ? -0.65 : 0.65, 0, -0.35);
    ear.scale.set(0.6, 1, 1);
    pigHead.add(ear);
  }
  pigHead.add(cranium, snoutUpper, jawLower, apple, appleStem);
  roastPigPivot.add(pigHead);

  // Tucked legs & hooves
  for (const [lx, lz] of [[-0.5, -0.26], [-0.5, 0.26], [0.5, -0.26], [0.5, 0.26]]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.26, 4, 8), pigSkinMat);
    leg.position.set(lx, -0.38, lz);
    leg.rotation.z = lx < 0 ? 0.55 : -0.55;
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.1, 7), hoofMat);
    hoof.position.set(lx + (lx < 0 ? -0.08 : 0.08), -0.52, lz);
    roastPigPivot.add(leg, hoof);
  }
  // Curly tail
  const tail = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 6, 10, Math.PI * 1.4), pigSkinMat);
  tail.position.set(0.86, 0.1, 0);
  tail.rotation.y = Math.PI * 0.5;
  roastPigPivot.add(tail);

  feastGroup.add(roastPigPivot);

  // Low, gentle fire flames under the pig
  const feastFlame = new THREE.Group();
  const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.82 });
  const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xffcf56, transparent: true, opacity: 0.9 });
  for (const [fx, fz, h] of [[-0.45, 0.12, 0.44], [0, -0.08, 0.56], [0.42, 0.1, 0.42], [-0.18, 0.22, 0.34], [0.22, -0.22, 0.32]]) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.16, h, 7), flameOuterMat);
    f.position.set(fx, 0.16 + h * 0.5, fz);
    feastFlame.add(f);
    const fi = new THREE.Mesh(new THREE.ConeGeometry(0.08, h * 0.65, 6), flameInnerMat);
    fi.position.set(fx, 0.16 + h * 0.34, fz);
    feastFlame.add(fi);
  }
  feastGroup.add(feastFlame);

  // Small serving trestle with 6 ale bottles & carved wooden platter
  const sideTable = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.82, 0.95), makeMat(0x5c3c22, 0.86, 0.04));
  sideTable.position.set(0, 0.41, 2.35);
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.4, 0.06, 12), makeMat(0x8c6239, 0.8, 0.05));
  platter.position.set(-0.62, 0.85, 2.35);
  feastGroup.add(sideTable, platter);
  const bottleMat = makeMat(0x593a18, 0.22, 0.12);
  for (let i = 0; i < 6; i++) {
    const bx = 0.08 + (i % 3) * 0.26;
    const bz = 2.18 + Math.floor(i / 3) * 0.26;
    const bBody = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.28, 8), bottleMat);
    bBody.position.set(bx, 0.96, bz);
    const bNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.12, 8), bottleMat);
    bNeck.position.set(bx, 1.15, bz);
    feastGroup.add(bBody, bNeck);
  }

  // Flanking long banquet trestle tables packed with food platters & ale tankards for the 20-30 feast guests!
  const benchMat = makeMat(0x5b3c22, 0.88, 0.03);
  const foodMat = makeMat(0xb8662c, 0.65, 0.04);
  const mugMat = makeMat(0x8e6b42, 0.6, 0.1);
  for (const tx of [-4.6, 4.6]) {
    const bTable = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.82, 8.6), benchMat);
    bTable.position.set(tx, 0.41, 2.2);
    feastGroup.add(bTable);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.44, 8.4), darkWoodMat);
    bench.position.set(tx + (tx < 0 ? -1.15 : 1.15), 0.22, 2.2);
    feastGroup.add(bench);
    for (let pi = 0; pi < 4; pi++) {
      const pz = -0.8 + pi * 2.1;
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.06, 9), makeMat(0x9a734a, 0.72, 0.05));
      dish.position.set(tx, 0.85, pz);
      const roast = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 6), foodMat);
      roast.scale.set(1.2, 0.7, 0.9);
      roast.position.set(tx, 0.94, pz);
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.16, 6), mugMat);
      mug.position.set(tx + (tx < 0 ? 0.42 : -0.42), 0.9, pz + 0.36);
      feastGroup.add(dish, roast, mug);
    }
  }

  feastGroup.visible = false;
  group.add(feastGroup);

  const feastGuestsGroup = new THREE.Group();
  feastGuestsGroup.visible = false;
  group.add(feastGuestsGroup);

  // Small hearth light
  const fireLight = new THREE.PointLight(0xffb347, 36, 22, 1.2);
  fireLight.position.set(0, 2.5, -0.4);
  group.add(fireLight);

  // Tax Ledger table on east side
  const table = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.95, 1.3), makeMat(0x5b3b20, 0.88, 0.05));
  table.position.set(4.9, 0.48, -4.4);
  const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.6), makeMat(0xe8d9b5, 0.88, 0));
  scroll.position.set(4.9, 0.98, -4.4);
  group.add(table, scroll);

  // Hanging royal wall tapestries (back + along side walls)
  for (const bx of [-5.2, 5.2]) {
    const tap = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.8, 0.08), bannerMat);
    tap.position.set(bx, 3.4, -10.72);
    group.add(tap);
  }
  for (const bz of [-4.5, 3.2]) {
    const tL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.4, 1.4), bannerMat);
    tL.position.set(-7.72, 3.5, bz);
    const tR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.4, 1.4), bannerMat);
    tR.position.set(7.72, 3.5, bz);
    group.add(tL, tR);
  }

  // Open framed exit archway at +Z (NO door slab — matches open exterior entrance!)
  const archL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 3.6, 0.45), darkWoodMat);
  archL.position.set(-1.5, 1.8, 10.72);
  const archR = archL.clone();
  archR.position.x = 1.5;
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.34, 0.48), goldMat);
  archTop.position.set(0, 3.6, 10.72);
  const archBackdrop = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 3.45, 0.12),
    new THREE.MeshBasicMaterial({ color: 0x99bcd4 }),
  );
  archBackdrop.position.set(0, 1.72, 10.82);
  group.add(archL, archR, archTop, archBackdrop);

  const exitDoorHit = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 1.5), new THREE.MeshBasicMaterial({ visible: false }));
  exitDoorHit.position.set(0, 1.8, 10.2);
  const earlHit = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.0, 2.2), new THREE.MeshBasicMaterial({ visible: false }));
  earlHit.position.set(-1.35, 1.6, -7.8);
  const earlWifeHit = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.0, 2.0), new THREE.MeshBasicMaterial({ visible: false }));
  earlWifeHit.position.set(1.55, 1.5, -7.8);
  const ledgerHit = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.2, 1.8), new THREE.MeshBasicMaterial({ visible: false }));
  ledgerHit.position.set(4.9, 1.2, -4.4);
  const feastHit = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.4, 4.4), new THREE.MeshBasicMaterial({ visible: false }));
  feastHit.position.set(0, 1.1, 0.5);
  group.add(exitDoorHit, earlHit, earlWifeHit, ledgerHit, feastHit);

  // Soft warm ambient lights spanning extended hall
  const amb = new THREE.PointLight(0xffe1b0, 22, 28, 1.15);
  amb.position.set(0, 5.0, -6.5);
  const amb2 = new THREE.PointLight(0xffd7a0, 12, 22, 1.2);
  amb2.position.set(0, 4.6, 6.2);
  group.add(amb, amb2);

  return { group, exitDoorHit, earlHit, earlWifeHit, ledgerHit, feastGroup, feastGuestsGroup, feastHit, roastPigPivot, feastFlame };
}

// ---- LUNAR PHASE TEXTURE (Half -> Full -> Waning -> New -> Half across 28 days) ----
export function drawMoonPhaseCanvas(ctx: CanvasRenderingContext2D, phase01: number): void {
  const size = ctx.canvas.width;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const r = size * 0.38;
  const p = ((phase01 % 1) + 1) % 1;

  ctx.clearRect(0, 0, size, size);

  // Soft outer glow halo scaled by illumination
  const illum = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
  const halo = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, size * 0.49);
  halo.addColorStop(0, `rgba(218, 232, 255, ${(0.18 + illum * 0.36).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(180, 205, 245, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  // Base dark moon disc (subtle earthshine so crescent/half stays readable)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#1f2b3d';
  ctx.fillRect(0, 0, size, size);

  // Lit hemisphere + terminator ellipse (exact 3D sphere shading along x)
  const cosP = Math.cos(p * Math.PI * 2);
  const waxing = p <= 0.5;
  ctx.fillStyle = '#f2f0df';
  ctx.beginPath();
  if (waxing) {
    // Right semicircle lit
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
    // Terminator curve (concave for crescent when cosP>0, convex for gibbous when cosP<0)
    const rx = Math.abs(cosP) * r;
    ctx.ellipse(cx, cy, Math.max(0.5, rx), r, 0, Math.PI / 2, -Math.PI / 2, cosP < 0);
  } else {
    // Left semicircle lit
    ctx.arc(cx, cy, r, Math.PI / 2, -Math.PI / 2, false);
    const rx = Math.abs(cosP) * r;
    ctx.ellipse(cx, cy, Math.max(0.5, rx), r, 0, -Math.PI / 2, Math.PI / 2, cosP < 0);
  }
  ctx.closePath();
  ctx.fill();

  // Subtle lunar maria craters tinted gently across the lit face
  const craters: [number, number, number, number][] = [
    [-0.32, -0.22, 0.2, 0.14],
    [0.24, -0.3, 0.16, 0.12],
    [0.12, 0.2, 0.22, 0.11],
    [-0.18, 0.34, 0.14, 0.1],
    [0.36, 0.08, 0.11, 0.13],
    [-0.04, -0.05, 0.15, 0.09],
  ];
  for (const [ox, oy, cr, a] of craters) {
    ctx.fillStyle = `rgba(140, 146, 158, ${a})`;
    ctx.beginPath();
    ctx.arc(cx + ox * r, cy + oy * r, cr * r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function createMoonPhaseTexture(initialPhase01 = 0.25): {
  texture: THREE.CanvasTexture;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  drawMoonPhaseCanvas(ctx, initialPhase01);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { texture, canvas, ctx };
}

// ---- TOWN BARRACKS & DRILLING GARRISON (Every Town) ----
export interface BarracksRig {
  group: THREE.Group;
  soldiers: {
    rig: StickmanRig;
    baseX: number;
    baseZ: number;
    phase: number;
    role: 'march' | 'spar' | 'archer';
  }[];
  bannerMats: THREE.MeshStandardMaterial[];
}

export const SKAGEN_GUARD_UNIFORM = {
  faction: 'kingdom' as Faction,
  helmet: 'steel' as const,
  weapon: 'spear' as WeaponId,
  hasShield: true,
  tunicOverride: 0x235278,
};

export function buildBarracks(
  textures: GameTextures,
  owner: Faction,
  options?: { enlarged?: boolean; unifiedGuardUniform?: boolean },
): BarracksRig {
  const enlarged = options?.enlarged ?? false;
  const unified = options?.unifiedGuardUniform ?? false;
  const group = new THREE.Group();
  const stoneMat = makeMat(0x64686d, 0.92, 0.04, { map: textures.stone });
  const timberMat = makeMat(0x5c4028, 0.88, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x3a2617, 0.9, 0.02);
  const roofMat = makeMat(0x463427, 0.86, 0.03, { map: textures.wood });
  const ironMat = makeMat(0x88929e, 0.35, 0.85);
  const goldMat = makeMat(0xd4a442, 0.38, 0.78);
  const fCol = FACTION_COLORS[unified ? 'kingdom' : owner];
  const bannerMat = makeMat(fCol.flag, 0.82, 0.04, { side: THREE.DoubleSide });
  const bannerMats = [bannerMat];

  // Stone parade ground courtyard (+Z in front of hall)
  const yardW = enlarged ? 28 : 16;
  const yardD = enlarged ? 25 : 15;
  const yardZ = enlarged ? 2.0 : 1.5;
  const yard = new THREE.Mesh(new THREE.BoxGeometry(yardW, 0.24, yardD), stoneMat);
  yard.position.set(0, 0.12, yardZ);
  yard.receiveShadow = true;
  group.add(yard);

  // Main timber & stone barracks hall at back (-Z)
  const hallW = enlarged ? 24 : 13.5;
  const hallD = enlarged ? 10 : 7.2;
  const hallH = enlarged ? 5.4 : 4.2;
  const hallZ = enlarged ? -6.5 : -2.4;
  if (enlarged) {
    // Raised stone foundation plinth for garrison look
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(hallW + 1.4, 0.6, hallD + 1.2), stoneMat);
    plinth.position.set(0, 0.3, hallZ);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    group.add(plinth);
  }
  const hall = new THREE.Mesh(new THREE.BoxGeometry(hallW, hallH, hallD), timberMat);
  hall.position.set(0, hallH * 0.5 + (enlarged ? 0.6 : 0.2), hallZ);
  hall.castShadow = true;
  hall.receiveShadow = true;
  group.add(hall);

  // Low timber framing posts along front
  const frontPosts = enlarged ? [-11.7, -7.2, -2.8, 2.8, 7.2, 11.7] : [-6.5, -2.5, 2.5, 6.5];
  const baseLift = enlarged ? 0.6 : 0.2;
  for (const px of frontPosts) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(enlarged ? 0.48 : 0.36, hallH + 0.2, enlarged ? 0.48 : 0.36), darkWood);
    post.position.set(px, hallH * 0.5 + baseLift, hallZ + hallD * 0.5);
    post.castShadow = true;
    group.add(post);
  }

  // Enlarged garrison corner stone buttresses & windows
  if (enlarged) {
    for (const cx of [-hallW * 0.5, hallW * 0.5]) {
      for (const cz of [hallZ - hallD * 0.5, hallZ + hallD * 0.5]) {
        const buttress = new THREE.Mesh(new THREE.BoxGeometry(1.4, hallH + 0.5, 1.4), stoneMat);
        buttress.position.set(cx, (hallH + 0.5) * 0.5 + 0.2, cz);
        buttress.castShadow = true;
        group.add(buttress);
      }
    }
    const winMat = makeMat(0xffc970, 0.4, 0.1, { emissive: 0xffa638, emissiveIntensity: 0.35 });
    for (const wx of [-9.4, -5.0, 5.0, 9.4]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.35, 0.18), winMat);
      win.position.set(wx, baseLift + 3.0, hallZ + hallD * 0.5 + 0.05);
      group.add(win);
    }
  }

  // Heavy double doorway facing parade ground
  const door = new THREE.Mesh(new THREE.BoxGeometry(enlarged ? 3.8 : 2.6, enlarged ? 3.5 : 2.8, 0.24), darkWood);
  door.position.set(0, baseLift + (enlarged ? 1.75 : 1.4), hallZ + hallD * 0.5 + 0.06);
  group.add(door);
  if (enlarged) {
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.38, 0.4), goldMat);
    lintel.position.set(0, baseLift + 3.6, hallZ + hallD * 0.5 + 0.12);
    group.add(lintel);
  }

  // Properly outward/downward pitched roof (north slope & south slope)
  const roofHalfSpan = hallD * 0.5 + (enlarged ? 0.8 : 0.45);
  const roofRise = enlarged ? 3.6 : 2.6;
  const slopeLen = Math.hypot(roofHalfSpan, roofRise);
  const slopeAngle = Math.atan2(roofRise, roofHalfSpan);
  const roofF = new THREE.Mesh(new THREE.BoxGeometry(hallW + (enlarged ? 1.8 : 1.0), 0.32, slopeLen), roofMat);
  roofF.position.set(0, hallH + baseLift + roofRise * 0.48, hallZ + roofHalfSpan * 0.5);
  roofF.rotation.x = slopeAngle;
  roofF.castShadow = true;
  roofF.receiveShadow = true;
  const roofB = new THREE.Mesh(new THREE.BoxGeometry(hallW + (enlarged ? 1.8 : 1.0), 0.32, slopeLen), roofMat);
  roofB.position.set(0, hallH + baseLift + roofRise * 0.48, hallZ - roofHalfSpan * 0.5);
  roofB.rotation.x = -slopeAngle;
  roofB.castShadow = true;
  roofB.receiveShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(hallW + (enlarged ? 2.2 : 1.3), 0.42, 0.44), darkWood);
  ridge.position.set(0, hallH + baseLift + roofRise, hallZ);
  group.add(roofF, roofB, ridge);

  // Gable triangles on left & right ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-hallD * 0.5, 0);
  gableShape.lineTo(hallD * 0.5, 0);
  gableShape.lineTo(0, roofRise);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.36, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  gableGeo.computeVertexNormals();
  const gL = new THREE.Mesh(gableGeo, timberMat);
  gL.position.set(-hallW * 0.5, hallH + baseLift - 0.04, hallZ);
  const gR = new THREE.Mesh(gableGeo, timberMat);
  gR.position.set(hallW * 0.5 - 0.36, hallH + baseLift - 0.04, hallZ);
  group.add(gL, gR);

  // Hanging faction banners flanking doorway
  const bannerXs = enlarged ? [-3.2, 3.2, -10.8, 10.8] : [-2.4, 2.4];
  for (const bx of bannerXs) {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 0.12), darkWood);
    pole.position.set(bx, baseLift + (enlarged ? 4.4 : 3.45), hallZ + hallD * 0.5 + 0.32);
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.0, enlarged ? 2.9 : 2.2, 0.06), bannerMat);
    cloth.position.set(bx, baseLift + (enlarged ? 2.95 : 2.35), hallZ + hallD * 0.5 + 0.32);
    group.add(pole, cloth);
    if (unified) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, enlarged ? 2.9 : 2.2, 0.08), goldMat);
      stripe.position.set(bx, baseLift + (enlarged ? 2.95 : 2.35), hallZ + hallD * 0.5 + 0.33);
      group.add(stripe);
    }
  }

  // Spear / weapon racks on east flank of courtyard
  const addWeaponRack = (rx: number, rz: number) => {
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.28, 3.4), darkWood);
    rackBase.position.set(rx, 0.38, rz);
    const rackRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 3.4), timberMat);
    rackRail.position.set(rx, 1.45, rz);
    group.add(rackBase, rackRail);
    for (let i = 0; i < 5; i++) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.5, 5), timberMat);
      shaft.position.set(rx, 1.55, rz - 1.2 + i * 0.6);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.34, 4), ironMat);
      tip.position.set(rx, 2.9, rz - 1.2 + i * 0.6);
      group.add(shaft, tip);
    }
  };

  if (enlarged) {
    addWeaponRack(11.4, 2.2);
    addWeaponRack(11.4, 7.6);
  } else {
    addWeaponRack(6.4, 3.6);
  }

  // Training straw dummies & archery targets on west flank
  const addDummy = (dx: number, dz: number) => {
    const dummyPost = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.9, 6), darkWood);
    dummyPost.position.set(dx, 1.1, dz);
    const dummyArms = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.14), timberMat);
    dummyArms.position.set(dx, 1.55, dz);
    const dummyBody = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.9, 7), makeMat(0xc4a45a, 0.92, 0));
    dummyBody.position.set(dx, 1.38, dz);
    group.add(dummyPost, dummyArms, dummyBody);
  };
  const addTarget = (tx: number, tz: number) => {
    const targetStand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.8, 0.16), darkWood);
    targetStand.position.set(tx, 1.0, tz);
    targetStand.rotation.z = 0.12;
    const targetDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.16, 14), makeMat(0xebe3cd, 0.85, 0));
    targetDisc.rotation.z = Math.PI / 2;
    targetDisc.position.set(tx + 0.18, 1.48, tz);
    const bull = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.19, 10), makeMat(0xb82e24, 0.8, 0));
    bull.rotation.z = Math.PI / 2;
    bull.position.set(tx + 0.2, 1.48, tz);
    group.add(targetStand, targetDisc, bull);
  };

  if (enlarged) {
    addDummy(-11.2, 1.0);
    addDummy(-11.2, 4.0);
    addDummy(-11.2, 7.0);
    addTarget(-11.2, 10.6);
    addTarget(-8.6, 10.6);
    addTarget(11.4, -0.8);

    // 1) STR Station: Weighted timber logs rack at (-9.0, 8.6)
    const logRack = new THREE.Group();
    logRack.position.set(-9.0, 0.24, 8.6);
    const logStandL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.8, 1.8), darkWood);
    logStandL.position.set(-1.1, 0.4, 0);
    const logStandR = logStandL.clone();
    logStandR.position.x = 1.1;
    const bigLog = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 2.8, 8), timberMat);
    bigLog.rotation.z = Math.PI / 2;
    bigLog.position.set(0, 0.86, 0);
    bigLog.castShadow = true;
    const ironStrapMat = ironMat;
    for (const sx of [-0.95, 0.95]) {
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.14, 8), ironStrapMat);
      strap.rotation.z = Math.PI / 2;
      strap.position.set(sx, 0.86, 0);
      logRack.add(strap);
    }
    const barRed = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.38, 0.08), makeMat(0xc93b32, 0.7, 0.1));
    barRed.position.set(0, 1.5, 0.45);
    const signPostS = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 5), darkWood);
    signPostS.position.set(0, 0.75, 0.45);
    logRack.add(logStandL, logStandR, bigLog, barRed, signPostS);
    group.add(logRack);

    // 2) DEF Station: Shield Wall & Sparring Ring at (-5.6, 10.8)
    const defStation = new THREE.Group();
    defStation.position.set(-5.6, 0.24, 10.8);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.7, 2.0, 20),
      makeMat(0x5299c7, 0.85, 0.05, { side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    defStation.add(ring);
    const wallBeam = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 0.22), darkWood);
    wallBeam.position.set(0, 0.95, -1.25);
    defStation.add(wallBeam);
    const shieldMat = makeMat(0x235278, 0.75, 0.12);
    for (const sx of [-0.95, 0, 0.95]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.5, 6), darkWood);
      post.position.set(sx, 0.75, -1.25);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.12, 12), shieldMat);
      sh.rotation.x = Math.PI / 2;
      sh.position.set(sx, 1.05, -1.12);
      sh.castShadow = true;
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), goldMat);
      boss.position.set(sx, 1.05, -1.04);
      defStation.add(post, sh, boss);
    }
    group.add(defStation);

    // 3) SPD Station: Agility Posts & Running Track at (2.8, 10.8)
    const spdStation = new THREE.Group();
    spdStation.position.set(2.8, 0.24, 10.8);
    const lane = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.06, 2.2),
      makeMat(0x8d7250, 0.95, 0),
    );
    lane.position.y = 0.03;
    spdStation.add(lane);
    const flagGreen = makeMat(0x34b882, 0.75, 0.05, { side: THREE.DoubleSide });
    const postOffsets: [number, number][] = [[-2.7, -0.55], [-0.9, 0.55], [0.9, -0.55], [2.7, 0.55]];
    for (const [px, pz] of postOffsets) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.85, 6), timberMat);
      p.position.set(px, 0.92, pz);
      p.castShadow = true;
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.34, 0.05), flagGreen);
      f.position.set(px + 0.26, 1.65, pz);
      spdStation.add(p, f);
    }
    group.add(spdStation);

    // 4) DEX Station: Practice Target Rings & Rack at (10.2, 8.4)
    const dexStation = new THREE.Group();
    dexStation.position.set(10.2, 0.24, 8.4);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 0.16), darkWood);
    frameL.position.set(-0.95, 1.1, 0);
    const frameR = frameL.clone();
    frameR.position.x = 0.95;
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.16), darkWood);
    crossBar.position.set(0, 2.15, 0);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 8, 16), goldMat);
    outerRing.position.set(-0.32, 1.48, 0);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 8, 14), makeMat(0xe05246, 0.75, 0.1));
    innerRing.position.set(-0.32, 1.48, 0);
    const bullDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), makeMat(0xebe3cd, 0.85, 0));
    bullDisc.rotation.x = Math.PI / 2;
    bullDisc.position.set(0.48, 1.45, 0);
    const bullCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.15, 10), makeMat(0xb82e24, 0.8, 0));
    bullCenter.rotation.x = Math.PI / 2;
    bullCenter.position.set(0.48, 1.45, 0.01);
    dexStation.add(frameL, frameR, crossBar, outerRing, innerRing, bullDisc, bullCenter);
    group.add(dexStation);
  } else {
    addDummy(-6.2, 2.8);
    addTarget(-6.2, 6.2);
  }

  // Corner brazier torches
  const brazierX = enlarged ? 12.6 : 7.2;
  const brazierZs = enlarged ? [-1.0, 12.8] : [8.2];
  for (const bx of [-brazierX, brazierX]) {
    for (const bz of brazierZs) {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.75, 6), ironMat);
      stand.position.set(bx, 1.05, bz);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.62, 6), new THREE.MeshBasicMaterial({ color: 0xffa638 }));
      flame.position.set(bx, 2.12, bz);
      group.add(stand, flame);
    }
  }

  // Drilling soldiers in crisp ranks (12 unified town guards in enlarged garrison Barracks!)
  const soldiers: BarracksRig['soldiers'] = [];
  const formation: { x: number; z: number; role: 'march' | 'spar' | 'archer'; w: WeaponId; shield: boolean }[] = enlarged
    ? [
        // Front rank — 4 marching town guards
        { x: -4.5, z: 3.0, role: 'march', w: 'spear', shield: true },
        { x: -1.5, z: 3.0, role: 'march', w: 'spear', shield: true },
        { x: 1.5, z: 3.0, role: 'march', w: 'spear', shield: true },
        { x: 4.5, z: 3.0, role: 'march', w: 'spear', shield: true },
        // Second rank — 4 marching town guards
        { x: -4.5, z: 6.4, role: 'march', w: 'spear', shield: true },
        { x: -1.5, z: 6.4, role: 'march', w: 'spear', shield: true },
        { x: 1.5, z: 6.4, role: 'march', w: 'spear', shield: true },
        { x: 4.5, z: 6.4, role: 'march', w: 'spear', shield: true },
        // Sparring pair on the drilling yard flank
        { x: -7.8, z: 2.2, role: 'spar', w: 'spear', shield: true },
        { x: -7.8, z: 5.8, role: 'spar', w: 'spear', shield: true },
        // Two garrison sentries flanking the Barracks doors
        { x: -3.2, z: 0.2, role: 'archer', w: 'spear', shield: true },
        { x: 3.2, z: 0.2, role: 'archer', w: 'spear', shield: true },
      ]
    : [
        { x: -2.0, z: 3.4, role: 'march', w: 'spear', shield: true },
        { x: 0.0, z: 3.4, role: 'march', w: 'spear', shield: true },
        { x: 2.0, z: 3.4, role: 'march', w: 'spear', shield: true },
        { x: -1.8, z: 5.8, role: 'march', w: 'sword', shield: true },
        { x: 0.8, z: 5.8, role: 'spar', w: 'axe', shield: false },
        { x: 3.2, z: 5.8, role: 'archer', w: 'bow', shield: false },
      ];
  formation.forEach((f, idx) => {
    const rig = buildStickmanWarrior(
      textures,
      unified
        ? { ...SKAGEN_GUARD_UNIFORM, scale: 0.98 }
        : {
            faction: owner,
            helmet: idx === 0 ? 'horns' : 'steel',
            weapon: f.w,
            hasShield: f.shield,
            scale: 0.96,
          },
    );
    rig.group.position.set(f.x, 0.24, f.z);
    group.add(rig.group);
    soldiers.push({ rig, baseX: f.x, baseZ: f.z, phase: idx * 0.9, role: f.role });
  });

  return { group, soldiers, bannerMats };
}

// ---- DISTINCT LIVESTOCK MARKET DISPLAY PENS (Species & Maturity Identifiable at a Glance) ----
export interface LivestockDisplayPenRig {
  group: THREE.Group;
  animals: { rig: LivestockRig; phase: number; baseY: number; baseYaw: number }[];
}

export function buildLivestockDisplayPen(textures: GameTextures): LivestockDisplayPenRig {
  const group = new THREE.Group();
  const fenceMat = makeMat(0x6e4e2e, 0.88, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x46311d, 0.9, 0.02);
  const hayMat = makeMat(0xd4b65e, 0.92, 0.0);
  const dirtMat = makeMat(0x7c6445, 0.96, 0.0);

  // Split-rail fenced paddock divided into 5 clear visual stalls along Z
  const pad = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.14, 15.2), dirtMat);
  pad.position.set(0, 0.04, 0);
  pad.receiveShadow = true;
  group.add(pad);

  // Perimeter posts & rails (west side faces the market stall with clear viewing gaps!)
  const addFenceRun = (x1: number, z1: number, x2: number, z2: number) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(z2 - z1, x2 - x1);
    const posts = Math.max(2, Math.round(len / 3.0) + 1);
    for (let i = 0; i < posts; i++) {
      const t = i / (posts - 1);
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.15, 0.16), darkWood);
      p.position.set(x1 + (x2 - x1) * t, 0.58, z1 + (z2 - z1) * t);
      p.castShadow = true;
      group.add(p);
    }
    for (const ry of [0.45, 0.9]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.1, 0.09), fenceMat);
      rail.position.set((x1 + x2) * 0.5, ry, (z1 + z2) * 0.5);
      rail.rotation.y = -angle;
      group.add(rail);
    }
  };

  addFenceRun(-5.2, -7.4, 5.2, -7.4);
  addFenceRun(-5.2, 7.4, 5.2, 7.4);
  addFenceRun(-5.2, -7.4, -5.2, 7.4);
  addFenceRun(5.2, -7.4, 5.2, 7.4);

  // Internal stall dividers between the 5 species
  const stallZs = [-4.4, -1.5, 1.5, 4.4];
  for (const dz of stallZs) {
    addFenceRun(-5.2, dz, 5.2, dz);
  }

  // Hay mound & water bucket accents per stall
  const speciesList: { sp: LivestockSpecies; z: number; yaw: number; adultScale: number; babyScale: number }[] = [
    { sp: 'pig', z: -5.9, yaw: -Math.PI * 0.42, adultScale: 1.02, babyScale: 0.56 },
    { sp: 'goat', z: -2.95, yaw: -Math.PI * 0.5, adultScale: 1.02, babyScale: 0.58 },
    { sp: 'sheep', z: 0.0, yaw: -Math.PI * 0.35, adultScale: 1.04, babyScale: 0.58 },
    { sp: 'cow', z: 2.95, yaw: -Math.PI * 0.55, adultScale: 1.06, babyScale: 0.54 },
    { sp: 'dog', z: 5.9, yaw: -Math.PI * 0.4, adultScale: 1.0, babyScale: 0.58 },
  ];

  const animals: LivestockDisplayPenRig['animals'] = [];
  speciesList.forEach((entry, idx) => {
    // Adult showcase specimen (clearly visible near west rail)
    const adult = buildLivestock(textures, entry.sp);
    adult.group.scale.setScalar(entry.adultScale);
    adult.group.position.set(-1.3, 0.08, entry.z);
    adult.group.rotation.y = entry.yaw;
    group.add(adult.group);
    animals.push({ rig: adult, phase: idx * 1.1, baseY: 0.08, baseYaw: entry.yaw });

    // Young/baby specimen beside adult so maturity difference reads immediately
    const baby = buildLivestock(textures, entry.sp);
    baby.group.scale.setScalar(entry.babyScale);
    baby.group.position.set(1.4, 0.08, entry.z + (idx % 2 === 0 ? 0.5 : -0.5));
    baby.group.rotation.y = entry.yaw + 0.35;
    group.add(baby.group);
    animals.push({ rig: baby, phase: idx * 1.1 + 1.8, baseY: 0.08, baseYaw: entry.yaw + 0.35 });

    // Small hay patch & species-colored timber stall post marker
    const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.22, 7), hayMat);
    hay.position.set(3.6, 0.14, entry.z);
    group.add(hay);

    const markerColor =
      entry.sp === 'pig' ? 0xe8a79c :
        entry.sp === 'goat' ? 0xcbbda5 :
          entry.sp === 'sheep' ? 0xf5f2e8 :
            entry.sp === 'cow' ? 0x704528 : 0xc43528;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), makeMat(markerColor, 0.65, 0.05));
    cap.position.set(-5.2, 1.32, entry.z);
    group.add(cap);
  });

  return { group, animals };
}

export interface CampfireRig {
  group: THREE.Group;
  flame: THREE.Mesh;
  light: THREE.PointLight;
}

export function buildCampfire(textures: GameTextures): CampfireRig {
  const group = new THREE.Group();
  const stoneMat = makeMat(0x5e6368, 0.94, 0.04, { map: textures.stone });
  const logMat = makeMat(0x4a2f1c, 0.92, 0.02, { map: textures.wood });
  const ironMat = makeMat(0x272b30, 0.55, 0.72);
  const ashMat = makeMat(0x2a2420, 0.98, 0);

  // Ash base bed
  const ash = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.05, 0.14, 9), ashMat);
  ash.position.y = 0.07;
  group.add(ash);

  // Ring of 8 rounded hearth stones
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + (i % 2) * 0.04, 0), stoneMat);
    st.position.set(Math.cos(a) * 0.98, 0.16, Math.sin(a) * 0.98);
    st.scale.set(1.1, 0.75, 1.0);
    st.castShadow = true;
    group.add(st);
  }

  // Crossed firewood logs
  for (let i = 0; i < 3; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.28, 6), logMat);
    log.position.y = 0.2;
    log.rotation.z = Math.PI * 0.5 - 0.14;
    log.rotation.y = (i / 3) * Math.PI;
    log.castShadow = true;
    group.add(log);
  }

  // Tripod cooking poles
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.35;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 2.35, 5), logMat);
    pole.position.set(Math.cos(a) * 0.68, 1.02, Math.sin(a) * 0.68);
    pole.rotation.z = Math.cos(a) * 0.29;
    pole.rotation.x = -Math.sin(a) * 0.29;
    pole.castShadow = true;
    group.add(pole);
  }

  // Hanging iron cooking cauldron
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 5), ironMat);
  chain.position.y = 1.62;
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.42, 8), ironMat);
  pot.position.y = 1.15;
  pot.castShadow = true;
  const broth = new THREE.Mesh(
    new THREE.CircleGeometry(0.33, 8),
    makeMat(0xb86e2d, 0.45, 0.08, { emissive: 0x3b1f05, emissiveIntensity: 0.4 }),
  );
  broth.rotation.x = -Math.PI * 0.5;
  broth.position.y = 1.33;
  group.add(chain, pot, broth);

  // Flame cone + point light
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.36, 0.88, 6),
    new THREE.MeshBasicMaterial({ color: 0xff8e26 }),
  );
  flame.position.y = 0.52;
  group.add(flame);

  const light = new THREE.PointLight(0xff8c28, 3.2, 16, 1.5);
  light.position.y = 1.25;
  group.add(light);

  return { group, flame, light };
}

// ---- HARBOR TASK BOARD (Rotating local & cross-town contracts) ----
export function buildTaskBoard(textures: GameTextures): THREE.Group {
  const group = new THREE.Group();
  const darkWood = makeMat(0x3e2a19, 0.9, 0.02, { map: textures.wood });
  const plankWood = makeMat(0x6e4c2e, 0.85, 0.03, { map: textures.wood });
  const paperMat = makeMat(0xe8d9b5, 0.92, 0.0);
  const accentPaper = makeMat(0xf0c97a, 0.88, 0.02);
  const sealMat = makeMat(0xa62a21, 0.72, 0.06);

  // Two stout timber posts
  for (const px of [-1.45, 1.45]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.1, 0.24), darkWood);
    post.position.set(px, 1.55, 0);
    post.castShadow = true;
    group.add(post);
  }

  // Slanted shingled awning roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 1.3), makeMat(0x523722, 0.88, 0.02));
  roof.position.set(0, 3.08, 0.05);
  roof.rotation.x = 0.22;
  roof.castShadow = true;
  group.add(roof);

  // Main notice board backing
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.85, 0.16), plankWood);
  board.position.set(0, 1.92, 0);
  board.castShadow = true;
  group.add(board);

  // Hanging lantern on right beam
  const lantern = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.34, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xffd175 }),
  );
  lantern.position.set(1.62, 2.7, 0.28);
  group.add(lantern);

  // Posted parchment sheets with wax seals (front side +Z)
  const papers = [
    { x: -0.78, y: 2.25, w: 0.62, h: 0.76, rot: -0.05, m: paperMat },
    { x: 0.02, y: 2.28, w: 0.68, h: 0.72, rot: 0.04, m: accentPaper },
    { x: 0.82, y: 2.22, w: 0.6, h: 0.78, rot: -0.03, m: paperMat },
    { x: -0.45, y: 1.48, w: 0.66, h: 0.56, rot: 0.06, m: paperMat },
    { x: 0.48, y: 1.5, w: 0.72, h: 0.58, rot: -0.05, m: accentPaper },
  ];
  for (const p of papers) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, 0.03), p.m);
    sheet.position.set(p.x, p.y, 0.095);
    sheet.rotation.z = p.rot;
    group.add(sheet);
    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 6), sealMat);
    seal.rotation.x = Math.PI * 0.5;
    seal.position.set(p.x, p.y + p.h * 0.34, 0.115);
    group.add(seal);
  }

  return group;
}

// ---- EARL'S 6-HORSE ROYAL STABLE (Inside joined Earl/Barracks compound) ----
export function buildEarlStable(textures: GameTextures): { group: THREE.Group; horses: HorseRig[] } {
  const group = new THREE.Group();
  const darkWood = makeMat(0x3f2a1a, 0.9, 0.02, { map: textures.wood });
  const plankWood = makeMat(0x69482a, 0.86, 0.03, { map: textures.wood });
  const roofMat = makeMat(0x52211d, 0.88, 0.04); // crimson-trimmed Earl garrison roof
  const goldMat = makeMat(0xd4a442, 0.45, 0.55);
  const hayMat = makeMat(0xd2b35a, 0.94, 0.0);

  // Dimensions: 6 stalls lined along local Z (length 21.6, depth 6.2), open front facing -X
  const dirtPad = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.14, 21.8), makeMat(0x6e593e, 0.96, 0.0));
  dirtPad.position.set(0, 0.05, 0);
  dirtPad.receiveShadow = true;
  group.add(dirtPad);

  // Back wall (+X) & gable end walls
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 21.6), plankWood);
  backWall.position.set(3.0, 1.8, 0);
  backWall.castShadow = true;
  group.add(backWall);

  for (const ez of [-10.75, 10.75]) {
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.6, 0.28), plankWood);
    endWall.position.set(0, 1.8, ez);
    endWall.castShadow = true;
    group.add(endWall);
  }

  // Front posts & 5 stall dividers along Z
  const stallStep = 3.55;
  for (let i = 0; i <= 6; i++) {
    const pz = -10.65 + i * stallStep;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 0.26), darkWood);
    post.position.set(-2.95, 1.8, pz);
    post.castShadow = true;
    group.add(post);

    if (i > 0 && i < 6) {
      const divider = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.45, 0.16), darkWood);
      divider.position.set(0.15, 0.78, pz);
      group.add(divider);
    }
  }

  // Slanted garrison roof with gold trim fascia
  const roof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.34, 22.8), roofMat);
  roof.position.set(0.15, 4.05, 0);
  roof.rotation.z = -0.18;
  roof.castShadow = true;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.28, 22.8), goldMat);
  trim.position.set(-3.55, 3.55, 0);
  group.add(roof, trim);

  // 6 visible warhorses inside the stalls
  const coatColors = [0x3b2c22, 0x6b4426, 0x7c8085, 0x4d3320, 0x8d6c45, 0x2a2320];
  const horses: HorseRig[] = [];
  for (let i = 0; i < 6; i++) {
    const sz = -8.875 + i * stallStep;
    const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.78, 0.24, 6), hayMat);
    hay.position.set(1.9, 0.14, sz);
    group.add(hay);

    const h = buildHorse(textures, coatColors[i]);
    h.group.position.set(0.15, 0.08, sz);
    h.group.rotation.y = -Math.PI * 0.5;
    group.add(h.group);
    horses.push(h);
  }

  return { group, horses };
}

export interface TavernInteriorRig {
  group: THREE.Group;
  exitDoorHit: THREE.Mesh;
  barLedgerHit: THREE.Mesh;
  barkeepAnchor: THREE.Vector3;
  innFloorGroup: THREE.Group;
  roomHits: THREE.Mesh[];
  roomSigns: THREE.Mesh[];
}

export function buildTavernInterior(textures: GameTextures): TavernInteriorRig {
  const group = new THREE.Group();
  const floorMat = makeMat(0x4d3420, 0.9, 0.02, { map: textures.wood });
  const wallMat = makeMat(0x442f1e, 0.92, 0.02, { map: textures.wood });
  const darkWood = makeMat(0x2f1e11, 0.88, 0.04, { map: textures.wood });
  const stoneMat = makeMat(0x63676a, 0.94, 0.02, { map: textures.stone });
  const goldMat = makeMat(0xd4a442, 0.35, 0.8);
  const rugMat = makeMat(0x7c2d1e, 0.9, 0.02);

  // Ground floor
  const floor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 14), floorMat);
  floor.position.y = -0.2;
  floor.receiveShadow = true;
  group.add(floor);

  // High timber roof/ceiling accommodating 2nd floor Inn
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.4, 14.6), darkWood);
  ceiling.position.y = 8.4;
  group.add(ceiling);

  // Outer perimeter walls (tall enough for 2 stories)
  for (const [wx, wz, sx, sz] of [
    [0, -7, 16.4, 0.4],
    [0, 7, 16.4, 0.4],
    [-8, 0, 0.4, 14.4],
    [8, 0, 0.4, 14.4],
  ]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(sx, 8.6, sz), wallMat);
    w.position.set(wx, 4.1, wz);
    group.add(w);
  }

  // Timber vertical support pillars
  for (const [px, pz] of [[-7.4, -6.4], [7.4, -6.4], [-7.4, 6.4], [7.4, 6.4]]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.45, 8.4, 0.45), darkWood);
    p.position.set(px, 4.2, pz);
    group.add(p);
  }

  // Cozy central runner rug on ground floor
  const runner = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 8.2), rugMat);
  runner.position.set(0, 0.025, 1.8);
  group.add(runner);

  // Heavy oak Bar Counter along back-left (-Z)
  const barTop = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.18, 1.3), makeMat(0x6b4527, 0.72, 0.06, { map: textures.wood }));
  barTop.position.set(-2.2, 1.15, -3.5);
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(8.3, 1.1, 1.0), darkWood);
  barBase.position.set(-2.2, 0.55, -3.5);
  group.add(barTop, barBase);

  // Ale kegs & shelves behind the bar
  const kegMat = makeMat(0x5c3c22, 0.85, 0.05);
  const hoopMat = makeMat(0x3a3d42, 0.5, 0.7);
  for (let i = 0; i < 4; i++) {
    const kx = -5.0 + i * 1.8;
    const keg = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 1.05, 10), kegMat);
    keg.rotation.x = Math.PI * 0.5;
    keg.position.set(kx, 1.35, -6.05);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.04, 6, 12), hoopMat);
    hoop.position.set(kx, 1.35, -5.7);
    group.add(keg, hoop);
  }
  const backShelf = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.16, 0.9), darkWood);
  backShelf.position.set(-2.0, 0.82, -6.1);
  group.add(backShelf);

  // Ledger scroll on the right end of the bar
  const ledgerBook = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 0.56), makeMat(0xe8d9b5, 0.88, 0));
  ledgerBook.position.set(1.25, 1.29, -3.5);
  const tankard = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.24, 8), goldMat);
  tankard.position.set(-0.6, 1.36, -3.4);
  group.add(ledgerBook, tankard);

  // Warm bar hanging lantern
  const barLight = new THREE.PointLight(0xffb85c, 28, 18, 1.3);
  barLight.position.set(-1.6, 3.2, -3.0);
  group.add(barLight);

  // Dining tables & benches
  for (const [tx, tz] of [[-4.0, 1.6], [1.4, 2.0]]) {
    const tTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 1.3), makeMat(0x5b3b20, 0.86, 0.04, { map: textures.wood }));
    tTop.position.set(tx, 0.86, tz);
    group.add(tTop);
    for (const [lx, lz] of [[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.84, 0.14), darkWood);
      leg.position.set(tx + lx, 0.42, tz + lz);
      group.add(leg);
    }
    for (const bz of [-1.02, 1.02]) {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.42), darkWood);
      bench.position.set(tx, 0.46, tz + bz);
      group.add(bench);
    }
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 6), makeMat(0xfff1c9, 0.6, 0));
    candle.position.set(tx, 1.04, tz);
    group.add(candle);
  }

  // Stone hearth on west wall
  const hearth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.6, 2.4), stoneMat);
  hearth.position.set(-7.1, 1.3, 1.8);
  const fire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 7), new THREE.MeshBasicMaterial({ color: 0xff9a2e }));
  fire.position.set(-6.75, 0.68, 1.8);
  const fireLight = new THREE.PointLight(0xffa43d, 26, 15, 1.3);
  fireLight.position.set(-6.0, 1.7, 1.8);
  group.add(hearth, fire, fireLight);

  // Exit door at +Z
  const door = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.0, 0.24), darkWood);
  door.position.set(0, 1.5, 6.72);
  group.add(door);

  const exitDoorHit = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.4, 1.2), new THREE.MeshBasicMaterial({ visible: false }));
  exitDoorHit.position.set(0, 1.7, 6.2);
  const barLedgerHit = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.0, 2.2), new THREE.MeshBasicMaterial({ visible: false }));
  barLedgerHit.position.set(0.0, 1.4, -3.5);
  group.add(exitDoorHit, barLedgerHit);

  // Soft ambient light inside tavern
  const amb = new THREE.PointLight(0xffdfa8, 18, 24, 1.2);
  amb.position.set(0, 6.5, 1.0);
  group.add(amb);

  // ---- 2ND FLOOR INN EXPANSION (visible when save.tavernInnBuilt === true) ----
  const innFloorGroup = new THREE.Group();
  innFloorGroup.visible = false;

  // Mezzanine balcony landing spanning north half (-Z: -6.8..-1.8) + east stair landing
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.34, 5.2), floorMat);
  balcony.position.set(0, 3.8, -4.2);
  innFloorGroup.add(balcony);

  // Balcony safety railing facing the ground floor (with gap for staircase on east side)
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.14, 0.16), darkWood);
  railTop.position.set(-1.6, 4.88, -1.72);
  innFloorGroup.add(railTop);
  for (let i = 0; i <= 7; i++) {
    const px = -7.6 + i * 1.98;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.14), darkWood);
    post.position.set(px, 4.4, -1.72);
    innFloorGroup.add(post);
  }

  // Wooden staircase along east wall (z: 3.4 -> -1.8, rising y: 0 -> 3.8)
  const steps = 11;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.24, 0.56), darkWood);
    step.position.set(6.2, t * 3.8, 3.4 - t * 5.1);
    innFloorGroup.add(step);
  }
  const stairRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 5.8), darkWood);
  stairRail.position.set(5.1, 2.75, 0.85);
  stairRail.rotation.x = Math.atan2(3.8, 5.1);
  innFloorGroup.add(stairRail);

  // 4 Upstairs Guest Room doors along north wall (-Z)
  const roomHits: THREE.Mesh[] = [];
  const roomSigns: THREE.Mesh[] = [];
  const roomXs = [-5.4, -1.8, 1.8, 5.4];
  for (let i = 0; i < 4; i++) {
    const rx = roomXs[i];
    const rDoor = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.6, 0.2), makeMat(0x5b3b20, 0.85, 0.04));
    rDoor.position.set(rx, 5.25, -6.7);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.8, 0.14), darkWood);
    frame.position.set(rx, 5.25, -6.78);
    // Brass room plaque / status indicator (emerald when occupied, warm gold when vacant)
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.28, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xe6b85c }),
    );
    sign.position.set(rx, 6.85, -6.68);
    innFloorGroup.add(frame, rDoor, sign);
    roomSigns.push(sign);

    const hit = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.0, 1.6), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(rx, 5.3, -6.0);
    innFloorGroup.add(hit);
    roomHits.push(hit);
  }

  // Upstairs hallway warm lantern
  const hallLight = new THREE.PointLight(0xffcb78, 22, 18, 1.2);
  hallLight.position.set(0, 6.8, -4.0);
  innFloorGroup.add(hallLight);

  group.add(innFloorGroup);

  return {
    group,
    exitDoorHit,
    barLedgerHit,
    barkeepAnchor: new THREE.Vector3(-2.0, 0, -4.95),
    innFloorGroup,
    roomHits,
    roomSigns,
  };
}

export function buildArcheryBullseye(textures: GameTextures): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3d24, roughness: 0.9, map: textures.wood });
  const strawMat = new THREE.MeshStandardMaterial({ color: 0xc9a857, roughness: 0.94 });

  // Sturdy wooden A-frame tripod stand
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 0.14), woodMat);
  leftLeg.position.set(-0.46, 0.95, 0.08);
  leftLeg.rotation.z = -0.18;
  leftLeg.castShadow = true;

  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 0.14), woodMat);
  rightLeg.position.set(0.46, 0.95, 0.08);
  rightLeg.rotation.z = 0.18;
  rightLeg.castShadow = true;

  const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.95, 0.13), woodMat);
  backLeg.position.set(0, 0.85, -0.58);
  backLeg.rotation.x = 0.56;
  backLeg.castShadow = true;

  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.14), woodMat);
  crossBar.position.set(0, 1.12, 0.1);
  crossBar.castShadow = true;

  // Thick round straw backing boss facing +Z
  const backing = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.24, 18), strawMat);
  backing.rotation.x = Math.PI / 2;
  backing.position.set(0, 1.48, 0.14);
  backing.castShadow = true;
  backing.receiveShadow = true;

  // Crisp concentric painted bullseye rings (white -> black -> blue -> red -> gold center)
  const rings: [number, number, number][] = [
    [0.68, 0xf2ece1, 0.27],
    [0.54, 0x262930, 0.28],
    [0.40, 0x2a6ea8, 0.29],
    [0.26, 0xc83228, 0.30],
    [0.12, 0xf0be32, 0.31],
  ];
  for (const [r, col, zOff] of rings) {
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(r, 20),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.75, metalness: 0.04 }),
    );
    disc.position.set(0, 1.48, zOff);
    group.add(disc);
  }

  group.add(leftLeg, rightLeg, backLeg, crossBar, backing);
  return group;
}

export function buildPracticeDummy(textures: GameTextures): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4d331d, roughness: 0.92, map: textures.wood });
  const strawMat = new THREE.MeshStandardMaterial({ color: 0xc29e50, roughness: 0.95 });
  const burlapMat = new THREE.MeshStandardMaterial({ color: 0x9b7e4c, roughness: 0.93 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6e5430, roughness: 0.95 });

  // Ground base cross
  const baseA = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.22), woodMat);
  baseA.position.set(0, 0.07, 0);
  const baseB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 1.1), woodMat);
  baseB.position.set(0, 0.07, 0);

  // Main post & wooden cross-arms
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.05, 7), woodMat);
  post.position.set(0, 1.05, 0);
  post.castShadow = true;

  const arms = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.14, 0.14), woodMat);
  arms.position.set(0, 1.56, 0);
  arms.castShadow = true;

  // Wrapped straw torso + rope belt
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.92, 9), strawMat);
  torso.position.set(0, 1.38, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.04, 6, 14), ropeMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.set(0, 1.15, 0);

  // Burlap sack head with painted aiming ring on chest
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 9), burlapMat);
  head.position.set(0, 2.02, 0);
  head.castShadow = true;

  const chestRing = new THREE.Mesh(
    new THREE.CircleGeometry(0.18, 16),
    new THREE.MeshStandardMaterial({ color: 0xc83228, roughness: 0.78 }),
  );
  chestRing.position.set(0, 1.48, 0.32);

  const chestDot = new THREE.Mesh(
    new THREE.CircleGeometry(0.075, 14),
    new THREE.MeshStandardMaterial({ color: 0xf0be32, roughness: 0.72 }),
  );
  chestDot.position.set(0, 1.48, 0.33);

  group.add(baseA, baseB, post, arms, torso, belt, head, chestRing, chestDot);
  return group;
}

/* ============================================================================
 * PROMPT 2: LEVEL SPRITES, FOREST CAVES, CAVE BEASTS, MJOLNIR & FIRE TORCH
 * ============================================================================ */

export function updateLevelLabelSprite(
  sprite: THREE.Sprite,
  level: number,
  colorHex: string,
  name?: string,
): void {
  const mat = sprite.material as THREE.SpriteMaterial;
  const key = `${level}|${colorHex}|${name ?? ''}`;
  if (sprite.userData.labelKey === key) return;
  sprite.userData.labelKey = key;

  let canvas = sprite.userData.canvas as HTMLCanvasElement | undefined;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = name ? 360 : 256;
    canvas.height = 64;
    sprite.userData.canvas = canvas;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const label = name ? `Lv ${level} ${name}` : `Lv ${level}`;
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  const tw = Math.min(canvas.width - 12, ctx.measureText(label).width + 26);
  const bx = (canvas.width - tw) / 2;
  ctx.fillStyle = 'rgba(10, 12, 16, 0.80)';
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(bx, 10, tw, 42, 10);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colorHex;
  ctx.fillText(label, canvas.width / 2, 32, tw - 14);

  if (mat.map) {
    mat.map.needsUpdate = true;
  } else {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    mat.map = tex;
    mat.needsUpdate = true;
  }
}

export function createLevelLabelSprite(
  level: number,
  colorHex: string,
  name?: string,
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(name ? 3.2 : 1.7, name ? 0.8 : 0.45, 1);
  sprite.renderOrder = 20;
  updateLevelLabelSprite(sprite, level, colorHex, name);
  return sprite;
}

export function buildCaveEntrance(textures: GameTextures, isDragonCave = false): THREE.Group {
  const group = new THREE.Group();
  const baseRockMat = new THREE.MeshStandardMaterial({
    color: isDragonCave ? 0x4b3b36 : 0x6e7378,
    map: textures.stone,
    roughness: 0.92,
    metalness: 0.05,
    flatShading: true,
  });
  const darkRockMat = new THREE.MeshStandardMaterial({
    color: isDragonCave ? 0x2d2320 : 0x474c52,
    map: textures.stone,
    roughness: 0.95,
    metalness: 0.04,
    flatShading: true,
  });
  const mossMat = new THREE.MeshStandardMaterial({
    color: isDragonCave ? 0x5c3d2e : 0x4f6b3e,
    roughness: 0.94,
    metalness: 0.02,
    flatShading: true,
  });
  const timberMat = new THREE.MeshStandardMaterial({
    color: 0x5c3b20,
    map: textures.wood,
    roughness: 0.9,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x2c3036,
    metalness: 0.72,
    roughness: 0.42,
  });
  const deepTunnelMat = new THREE.MeshStandardMaterial({
    color: isDragonCave ? 0x160c0a : 0x0d1016,
    roughness: 1.0,
    side: THREE.BackSide,
  });
  const accentColor = isDragonCave ? 0xff6a1a : 0x7dd3fc;
  const runeMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.35,
    roughness: 0.3,
  });
  const warmGlowColor = isDragonCave ? 0xff6b24 : 0xffb347;

  // Wide terraced rocky hillside backdrop (layered grey granite + mossy shoulders)
  const hillBack = new THREE.Mesh(new THREE.DodecahedronGeometry(6.4, 1), baseRockMat);
  hillBack.scale.set(1.42, 0.98, 0.88);
  hillBack.position.set(0, 3.8, -5.8);
  hillBack.castShadow = true;
  hillBack.receiveShadow = true;
  group.add(hillBack);

  const sideClusters: [number, number, number, number, number, number, number][] = [
    [-5.2, 2.5, -2.5, 3.6, 1.0, 1.25, 1.15],
    [5.2, 2.6, -2.4, 3.7, 1.05, 1.3, 1.15],
    [-6.9, 1.4, -0.4, 2.7, 1.1, 0.85, 1.05],
    [6.9, 1.5, -0.3, 2.8, 1.1, 0.88, 1.05],
    [-4.3, 5.2, -3.2, 2.9, 1.2, 0.95, 1.0],
    [4.4, 5.1, -3.1, 3.0, 1.2, 0.92, 1.0],
    [-2.4, 6.9, -3.4, 2.8, 1.15, 0.8, 0.95],
    [2.5, 6.8, -3.4, 2.8, 1.15, 0.82, 0.95],
  ];
  sideClusters.forEach(([x, y, z, r, sx, sy, sz], idx) => {
    const b = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), idx % 2 === 0 ? baseRockMat : darkRockMat);
    b.scale.set(sx, sy, sz);
    b.position.set(x, y, z);
    b.rotation.set(idx * 0.4, idx * 0.7, idx * 0.25);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);
  });

  // Sculpted mossy turf caps & rocky ledges crowning the hillside
  const mossCaps: [number, number, number, number, number][] = [
    [-3.8, 5.6, -2.1, 2.3, 0.45],
    [3.9, 5.7, -2.0, 2.35, 0.45],
    [0.0, 7.6, -3.0, 3.6, 0.55],
    [-6.2, 2.3, 0.2, 1.75, 0.35],
    [6.2, 2.4, 0.2, 1.75, 0.35],
  ];
  mossCaps.forEach(([x, y, z, r, sy], idx) => {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mossMat);
    m.scale.set(1.25, sy, 1.05);
    m.position.set(x, y, z);
    m.rotation.y = idx * 0.9;
    m.receiveShadow = true;
    group.add(m);
  });

  // Recessed 3D stone tunnel corridor extending inward for real depth
  const tunnelOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(3.25, 3.55, 6.2, 12, 1, true, -Math.PI * 0.55, Math.PI * 1.1),
    deepTunnelMat,
  );
  tunnelOuter.rotation.x = Math.PI * 0.5;
  tunnelOuter.rotation.z = Math.PI * 0.5;
  tunnelOuter.position.set(0, 2.15, -1.9);
  group.add(tunnelOuter);

  const tunnelFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 6.8),
    new THREE.MeshStandardMaterial({ color: isDragonCave ? 0x241714 : 0x25282e, roughness: 0.96 }),
  );
  tunnelFloor.rotation.x = -Math.PI / 2;
  tunnelFloor.position.set(0, 0.04, -1.5);
  tunnelFloor.receiveShadow = true;
  group.add(tunnelFloor);

  // Deep shadow back-cap recessed 4.8m inside the tunnel
  const backCap = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 12),
    new THREE.MeshBasicMaterial({ color: isDragonCave ? 0x1a0905 : 0x070a0f }),
  );
  backCap.position.set(0, 2.25, -4.6);
  group.add(backCap);

  // Sculpted jagged rock arch ring & overhanging stone brow
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const ang = Math.PI * (0.04 + t * 0.92);
    const rx = Math.cos(ang) * 3.35;
    const ry = 0.8 + Math.sin(ang) * 3.85;
    const rz = 0.85 + Math.sin(t * Math.PI) * 0.55;
    const seg = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.18 + (i % 2) * 0.24, 0),
      i % 2 === 0 ? baseRockMat : darkRockMat,
    );
    seg.scale.set(1.15, 0.95, 1.35);
    seg.position.set(rx, ry, rz);
    seg.rotation.set(i * 0.45, i * 0.3, ang - Math.PI * 0.5);
    seg.castShadow = true;
    seg.receiveShadow = true;
    group.add(seg);
  }

  // Jagged hanging stone teeth/overhangs along the upper lip
  for (const [ox, oy, oz, oh] of [
    [-1.55, 4.35, 1.45, 0.95],
    [-0.45, 4.85, 1.62, 1.15],
    [0.62, 4.8, 1.58, 1.0],
    [1.68, 4.25, 1.42, 0.92],
  ]) {
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.42, oh, 6), darkRockMat);
    tooth.rotation.x = Math.PI;
    tooth.position.set(ox, oy - oh * 0.32, oz);
    tooth.castShadow = true;
    group.add(tooth);
  }

  // Weathered Norse timber mine-frame posts, crossbeam & angled knee braces
  for (const sx of [-2.45, 2.45]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 4.35, 7), timberMat);
    post.position.set(sx, 2.15, 1.55);
    post.castShadow = true;
    group.add(post);

    // Iron clamp bands
    for (const by of [1.2, 3.65]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.16, 7), ironMat);
      band.position.set(sx, by, 1.55);
      group.add(band);
    }

    // Angled knee brace up to lintel
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 0.26), timberMat);
    brace.position.set(sx * 0.78, 3.72, 1.55);
    brace.rotation.z = sx < 0 ? -0.68 : 0.68;
    brace.castShadow = true;
    group.add(brace);

    // Small carved Norse rune stone beside entrance
    const runeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.08), runeMat);
    runeStrip.position.set(sx, 2.35, 1.83);
    group.add(runeStrip);
  }

  // Heavy top timber beam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.48, 0.56), timberMat);
  beam.position.set(0, 4.28, 1.55);
  beam.castShadow = true;
  group.add(beam);

  // Flanking wooden torch posts with warm flickering flames
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xffd166,
    emissive: warmGlowColor,
    emissiveIntensity: 2.4,
    roughness: 0.2,
  });
  const flames: THREE.Mesh[] = [];
  for (const sx of [-3.35, 3.35]) {
    const tPost = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 2.35, 6), timberMat);
    tPost.position.set(sx, 1.15, 2.85);
    tPost.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.12), ironMat);
    arm.position.set(sx * 0.94, 2.22, 2.85);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.16, 0.28, 7), ironMat);
    bowl.position.set(sx * 0.9, 2.25, 2.85);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.68, 7), flameMat);
    flame.position.set(sx * 0.9, 2.66, 2.85);
    const innerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.4, 6),
      new THREE.MeshBasicMaterial({ color: 0xfff7d6 }),
    );
    innerFlame.position.set(sx * 0.9, 2.55, 2.85);
    group.add(tPost, arm, bowl, flame, innerFlame);
    flames.push(flame);
  }

  // Soft warm light pool spilling out of the cave mouth onto the dirt path
  const mouthGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 4.8),
    new THREE.MeshBasicMaterial({
      color: warmGlowColor,
      transparent: true,
      opacity: isDragonCave ? 0.24 : 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  mouthGlow.rotation.x = -Math.PI / 2;
  mouthGlow.position.set(0, 0.08, 2.35);
  group.add(mouthGlow);

  // Subtle warm vertical haze inside the archway mouth
  const mouthWash = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 3.6),
    new THREE.MeshBasicMaterial({
      color: warmGlowColor,
      transparent: true,
      opacity: isDragonCave ? 0.18 : 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  mouthWash.position.set(0, 1.9, 0.35);
  group.add(mouthWash);

  // Scattered approach pebbles & mossy boulders framing the dirt threshold
  for (const [rx, rz, rr] of [
    [-4.2, 2.4, 0.72],
    [4.4, 2.1, 0.68],
    [-2.9, 3.6, 0.42],
    [3.1, 3.8, 0.45],
    [-5.1, 1.5, 0.95],
    [5.0, 1.6, 0.88],
  ]) {
    const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(rr, 0), baseRockMat);
    pebble.scale.set(1.2, 0.62, 1.05);
    pebble.position.set(rx, rr * 0.28, rz);
    pebble.rotation.set(rx * 0.5, rz * 0.4, 0);
    pebble.castShadow = true;
    pebble.receiveShadow = true;
    group.add(pebble);
  }

  group.userData.flames = flames;
  group.userData.mouthGlow = mouthGlow;
  return group;
}

export interface BuiltCaveChamber {
  group: THREE.Group;
  wallTorches: THREE.Mesh[];
  exitPortalPos: THREE.Vector3;
  nextPortalPos: THREE.Vector3;
  chestPos: THREE.Vector3;
  nextPortalGlow: THREE.Mesh;
  nextGateMesh: THREE.Group;
  chestMesh: THREE.Group;
}

export function buildCaveChamber(
  textures: GameTextures,
  layer: number,
  isDragonLair: boolean,
  hasNextLayer: boolean,
  centerZ: number,
): BuiltCaveChamber {
  const group = new THREE.Group();
  group.position.set(0, 0, centerZ);
  const radius = isDragonLair ? 30 : 24 + Math.min(6, layer);

  const floorColor = isDragonLair ? 0x2c2220 : layer >= 6 ? 0x222938 : 0x2c3036;
  const wallColor = isDragonLair ? 0x3b2824 : layer >= 6 ? 0x2a3347 : 0x373c44;

  const floorMat = new THREE.MeshStandardMaterial({
    color: floorColor,
    map: textures.stone,
    roughness: 0.95,
    metalness: 0.06,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: wallColor,
    map: textures.stone,
    roughness: 0.94,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const crystalColor = isDragonLair ? 0xff5a1f : layer === 6 ? 0x93c5fd : layer === 5 ? 0x34d399 : 0x60a5fa;
  const crystalMat = new THREE.MeshStandardMaterial({
    color: crystalColor,
    emissive: crystalColor,
    emissiveIntensity: 1.5,
    roughness: 0.25,
    metalness: 0.15,
  });

  // Floor disc
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius + 1.5, 1.0, 20), floorMat);
  floor.position.set(0, -0.5, 0);
  floor.receiveShadow = true;
  group.add(floor);

  // Outer cavern wall ring made of jagged boulders & shell
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(radius + 1.5, radius + 0.5, 15, 20, 1, true), wallMat);
  shell.position.set(0, 7.0, 0);
  group.add(shell);

  // Roof dome
  const roof = new THREE.Mesh(
    new THREE.SphereGeometry(radius + 1.5, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
    wallMat,
  );
  roof.scale.set(1, 0.42, 1);
  roof.position.set(0, 13.5, 0);
  group.add(roof);

  // Wall rocks, crystals, torches & stalactites
  const wallTorches: THREE.Mesh[] = [];
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3c22, roughness: 0.9 });
  const flameMat = new THREE.MeshStandardMaterial({
    color: isDragonLair ? 0xff7b29 : 0xffb347,
    emissive: isDragonLair ? 0xff4500 : 0xff6a00,
    emissiveIntensity: 2.2,
    roughness: 0.25,
  });

  const ringCount = 12;
  for (let i = 0; i < ringCount; i++) {
    const a = (i / ringCount) * Math.PI * 2;
    const rx = Math.cos(a) * (radius - 1.0);
    const rz = Math.sin(a) * (radius - 1.0);

    const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6 + (i % 3) * 0.7, 0), wallMat);
    boulder.position.set(rx, 1.5 + (i % 2) * 0.6, rz);
    boulder.rotation.set(i * 0.5, i * 0.9, 0);
    group.add(boulder);

    if (i % 2 === 0) {
      const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 5), crystalMat);
      crystal.position.set(Math.cos(a) * (radius - 2.6), 1.0, Math.sin(a) * (radius - 2.6));
      crystal.rotation.z = (i % 4 === 0 ? 1 : -1) * 0.28;
      group.add(crystal);
    }

    if (i % 3 === 0) {
      const tx = Math.cos(a) * (radius - 2.9);
      const tz = Math.sin(a) * (radius - 2.9);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.3, 6), woodMat);
      post.position.set(tx, 1.15, tz);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.65, 6), flameMat);
      flame.position.set(tx, 2.55, tz);
      group.add(post, flame);
      wallTorches.push(flame);
    }

    // Ceiling stalactite
    const stal = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.2 + (i % 3) * 0.8, 6), wallMat);
    stal.rotation.x = Math.PI;
    stal.position.set(Math.cos(a) * (radius * 0.52), 14.5, Math.sin(a) * (radius * 0.52));
    group.add(stal);
  }

  // Optional lava cracks in Dragon Lair
  if (isDragonLair) {
    const lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff5a12,
      emissive: 0xff3b00,
      emissiveIntensity: 2.0,
      roughness: 0.3,
    });
    for (let i = 0; i < 4; i++) {
      const vein = new THREE.Mesh(new THREE.BoxGeometry(10, 0.08, 1.1), lavaMat);
      vein.position.set((i % 2 === 0 ? -1 : 1) * 9, 0.02, -4 + i * 3.2);
      vein.rotation.y = (i - 1.5) * 0.4;
      group.add(vein);
    }
  }

  // Exit Arch (South side)
  const exitPortalPos = new THREE.Vector3(0, 0, centerZ + radius - 3.6);
  const exitArch = new THREE.Group();
  exitArch.position.set(0, 0, radius - 2.2);
  const eL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.2, 1.1), wallMat);
  eL.position.set(-2.1, 2.1, 0);
  const eR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.2, 1.1), wallMat);
  eR.position.set(2.1, 2.1, 0);
  const eTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.9, 1.2), wallMat);
  eTop.position.set(0, 4.3, 0);
  const eGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.8),
    new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.42, side: THREE.DoubleSide }),
  );
  eGlow.position.set(0, 1.9, 0);
  exitArch.add(eL, eR, eTop, eGlow);
  group.add(exitArch);

  // Descent / Deeper Layer Arch (North side)
  const nextPortalPos = new THREE.Vector3(0, 0, centerZ - radius + 3.8);
  const nextArch = new THREE.Group();
  nextArch.position.set(0, 0, -radius + 2.4);
  const nL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.4, 1.1), wallMat);
  nL.position.set(-2.2, 2.2, 0);
  const nR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.4, 1.1), wallMat);
  nR.position.set(2.2, 2.2, 0);
  const nTop = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.9, 1.2), wallMat);
  nTop.position.set(0, 4.5, 0);
  const nextPortalGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 4.0),
    new THREE.MeshBasicMaterial({
      color: hasNextLayer ? 0xef4444 : 0x64748b,
      transparent: true,
      opacity: hasNextLayer ? 0.35 : 0.15,
      side: THREE.DoubleSide,
    }),
  );
  nextPortalGlow.position.set(0, 2.0, 0);

  // Iron & rune seal portcullis gate (stays lowered/visible until all waves on this layer are defeated!)
  const nextGateMesh = new THREE.Group();
  const barMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, metalness: 0.8, roughness: 0.35 });
  for (let gx = -1.5; gx <= 1.5; gx += 0.6) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.0, 6), barMat);
    bar.position.set(gx, 2.0, 0.12);
    nextGateMesh.add(bar);
  }
  for (const gy of [1.1, 2.2, 3.3]) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.14, 0.16), barMat);
    cross.position.set(0, gy, 0.12);
    nextGateMesh.add(cross);
  }
  const sealGlyph = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 0),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.6 }),
  );
  sealGlyph.position.set(0, 2.2, 0.28);
  nextGateMesh.add(sealGlyph);

  nextArch.add(nL, nR, nTop, nextPortalGlow, nextGateMesh);
  if (hasNextLayer) {
    group.add(nextArch);
  }

  // Deepest Treasure Chest (North center)
  const chestPos = new THREE.Vector3(0, 0, centerZ - radius + 7.5);
  const chestMesh = new THREE.Group();
  chestMesh.position.set(0, 0, -radius + 7.5);
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.78, roughness: 0.25 });
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 1.05), woodMat);
  cBody.position.set(0, 0.43, 0);
  const cLid = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 1.62, 10, 1, false, 0, Math.PI), woodMat);
  cLid.rotation.z = Math.PI / 2;
  cLid.position.set(0, 0.85, 0);
  const cBand = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.22, 1.12), goldMat);
  cBand.position.set(0, 0.65, 0);
  chestMesh.add(cBody, cLid, cBand);
  chestMesh.visible = !hasNextLayer;
  group.add(chestMesh);

  return { group, wallTorches, exitPortalPos, nextPortalPos, chestPos, nextPortalGlow, nextGateMesh, chestMesh };
}

export interface CaveBeastRig {
  group: THREE.Group;
  body: THREE.Group;
  limbs: THREE.Object3D[];
  upperLegs?: THREE.Object3D[];
  lowerLegs?: THREE.Object3D[];
  arms?: THREE.Object3D[];
  tail?: THREE.Object3D;
  jaw?: THREE.Object3D;
  wings?: THREE.Object3D[];
  heads?: THREE.Object3D[];
  hpBar: THREE.Group;
  hpBarFill: THREE.Mesh;
  levelSprite: THREE.Sprite;
  setHitFlash: (active: boolean) => void;
}

export function buildCaveBeast(
  textures: GameTextures,
  kind: CaveBeastKind,
  level: number,
  colorHex: string,
  name: string,
): CaveBeastRig {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const limbs: THREE.Object3D[] = [];
  const upperLegs: THREE.Object3D[] = [];
  const lowerLegs: THREE.Object3D[] = [];
  const arms: THREE.Object3D[] = [];
  const wings: THREE.Object3D[] = [];
  const heads: THREE.Object3D[] = [];
  let tail: THREE.Object3D | undefined;
  let jaw: THREE.Object3D | undefined;
  const flashMats: THREE.MeshStandardMaterial[] = [];

  const mkMat = (color: number, roughness = 0.86, metalness = 0.08, emissive = 0x000000, emissiveIntensity = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity, flatShading: true });
    flashMats.push(m);
    return m;
  };

  const makeArticulatedLeg = (
    x: number,
    y: number,
    z: number,
    upperTopR: number,
    upperBotR: number,
    upperLen: number,
    lowerTopR: number,
    lowerBotR: number,
    lowerLen: number,
    mat: THREE.Material,
    footMat: THREE.Material,
    pawLen: number,
  ) => {
    const hip = new THREE.Group();
    hip.position.set(x, y, z);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(upperTopR, upperBotR, upperLen, 7), mat);
    upper.position.y = -upperLen * 0.5;
    upper.castShadow = true;
    hip.add(upper);

    const knee = new THREE.Group();
    knee.position.set(0, -upperLen, 0);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(lowerTopR, lowerBotR, lowerLen, 7), mat);
    lower.position.y = -lowerLen * 0.5;
    lower.castShadow = true;
    const foot = new THREE.Mesh(new THREE.DodecahedronGeometry(lowerBotR * 1.25, 0), footMat);
    foot.scale.set(1.15, 0.55, pawLen);
    foot.position.set(0, -lowerLen + lowerBotR * 0.2, pawLen * 0.14);
    knee.add(lower, foot);
    hip.add(knee);

    body.add(hip);
    limbs.push(hip);
    upperLegs.push(hip);
    lowerLegs.push(knee);
    return { hip, knee };
  };

  let topY = 3.0;
  if (kind === 'troll') {
    // Small, hunched Swarm Troll silhouette (~2.2m tall, crouched forward, mossy ridge & throwing rock)
    const skin = mkMat(0x52694f, 0.9);
    const belly = mkMat(0x7c8e6d, 0.92);
    const moss = mkMat(0x3f5a33, 0.95);
    const loin = mkMat(0x5c3e26, 0.94);
    const tusk = mkMat(0xe7e0cc, 0.45);
    const rock = mkMat(0x73787d, 0.95);
    const eye = mkMat(0xf59e0b, 0.2, 0.1, 0xf59e0b, 1.9);

    const torsoGrp = new THREE.Group();
    torsoGrp.position.set(0, 1.05, 0);
    torsoGrp.rotation.x = 0.34; // hunched forward
    body.add(torsoGrp);

    const chest = new THREE.Mesh(new THREE.DodecahedronGeometry(0.56, 1), skin);
    chest.scale.set(1.08, 1.05, 0.88);
    chest.position.set(0, 0.28, 0.04);
    chest.castShadow = true;
    const gut = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 7), belly);
    gut.scale.set(1.0, 0.9, 0.92);
    gut.position.set(0, -0.1, 0.12);
    const hump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), moss);
    hump.scale.set(1.15, 0.72, 0.95);
    hump.position.set(0, 0.62, -0.18);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, 0.36, 7), loin);
    skirt.position.set(0, -0.32, 0);
    torsoGrp.add(chest, gut, hump, skirt);

    // Hunched head with long nose, pointed ears, brow ridge & tusks
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 1), skin);
    head.scale.set(1.05, 0.92, 1.12);
    head.position.set(0, 0.78, 0.36);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 5), belly);
    nose.rotation.x = Math.PI * 0.58;
    nose.position.set(0, 0.74, 0.72);
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 4), skin);
    earL.rotation.z = 1.15;
    earL.position.set(-0.38, 0.82, 0.28);
    const earR = earL.clone();
    earR.rotation.z = -1.15;
    earR.position.x = 0.38;
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.1, 0.18), moss);
    brow.position.set(0, 0.92, 0.62);
    const jawGrp = new THREE.Group();
    jawGrp.position.set(0, 0.62, 0.45);
    const jawMesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.28), belly);
    const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.16, 4), tusk);
    tuskL.position.set(-0.11, 0.1, 0.12);
    const tuskR = tuskL.clone();
    tuskR.position.x = 0.11;
    jawGrp.add(jawMesh, tuskL, tuskR);
    jaw = jawGrp;
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), eye);
    eyeL.position.set(-0.13, 0.83, 0.68);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.13;
    torsoGrp.add(head, nose, earL, earR, brow, jawGrp, eyeL, eyeR);

    // Long gangly articulated arms (right arm holds throwing stone!)
    for (const sx of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 0.6, 0.45, 0.08);
      const uArm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.56, 6), skin);
      uArm.position.y = -0.28;
      uArm.castShadow = true;
      const forearm = new THREE.Group();
      forearm.position.y = -0.54;
      const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.52, 6), skin);
      lArm.position.y = -0.24;
      const hand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), belly);
      hand.position.y = -0.5;
      forearm.add(lArm, hand);
      if (sx === 1) {
        const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), rock);
        pebble.position.set(0, -0.56, 0.16);
        forearm.add(pebble);
      }
      forearm.rotation.x = -0.45;
      shoulder.add(uArm, forearm);
      torsoGrp.add(shoulder);
      arms.push(shoulder);
      limbs.push(shoulder);
    }

    // Articulated short hunched legs
    makeArticulatedLeg(-0.26, 0.78, -0.02, 0.19, 0.14, 0.4, 0.14, 0.12, 0.38, skin, belly, 1.55);
    makeArticulatedLeg(0.26, 0.78, -0.02, 0.19, 0.14, 0.4, 0.14, 0.12, 0.38, skin, belly, 1.55);
    topY = 2.45;
  } else if (kind === 'golem' || kind === 'moonlight_golem') {
    const isMoon = kind === 'moonlight_golem';
    const rock = mkMat(isMoon ? 0x64748b : 0x5c5752, 0.9, isMoon ? 0.28 : 0.08);
    if (isMoon) rock.map = textures.stone;
    const darkRock = mkMat(isMoon ? 0x334155 : 0x3f3c38, 0.94, 0.12);
    const core = mkMat(
      isMoon ? 0xbae6fd : 0xf59e0b,
      0.22,
      0.2,
      isMoon ? 0x38bdf8 : 0xd97706,
      isMoon ? 2.3 : 1.2,
    );
    const s = isMoon ? 1.38 : 1.04;

    // Tapered craggy torso with glowing recessed crystal core & rib plates
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.62 * s, 0.46 * s, 0.72 * s, 7), darkRock);
    waist.position.set(0, 1.48 * s, 0);
    const chest = new THREE.Mesh(new THREE.DodecahedronGeometry(1.08 * s, 0), rock);
    chest.scale.set(1.18, 0.96, 0.86);
    chest.position.set(0, 2.32 * s, 0);
    chest.castShadow = true;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42 * s, 0), core);
    gem.position.set(0, 2.32 * s, 0.84 * s);
    const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.46 * s, 0.09 * s, 6, 8), darkRock);
    coreRing.position.set(0, 2.32 * s, 0.76 * s);

    // Beveled stone head with glowing slit visor
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * s, 0.52 * s, 0.74 * s, 6), rock);
    head.position.set(0, 3.38 * s, 0.12 * s);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56 * s, 0.12 * s, 0.18 * s), core);
    visor.position.set(0, 3.42 * s, 0.52 * s);
    body.add(waist, chest, gem, coreRing, head, visor);

    // Pauldrons + articulated stone arms with boulder fists
    for (const sx of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 1.28 * s, 2.68 * s, 0);
      const pauldron = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62 * s, 0), darkRock);
      pauldron.scale.set(1.15, 0.78, 1.0);
      const uArm = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * s, 0.25 * s, 1.05 * s, 6), rock);
      uArm.position.y = -0.58 * s;
      uArm.castShadow = true;
      const forearm = new THREE.Group();
      forearm.position.y = -1.1 * s;
      const fist = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46 * s, 0), darkRock);
      fist.scale.set(1.0, 1.25, 1.05);
      fist.position.y = -0.45 * s;
      forearm.add(fist);
      forearm.rotation.x = -0.25;
      shoulder.add(pauldron, uArm, forearm);
      body.add(shoulder);
      arms.push(shoulder);
      limbs.push(shoulder);
    }

    makeArticulatedLeg(-0.5 * s, 1.22 * s, 0, 0.36 * s, 0.28 * s, 0.62 * s, 0.3 * s, 0.34 * s, 0.58 * s, rock, darkRock, 1.45);
    makeArticulatedLeg(0.5 * s, 1.22 * s, 0, 0.36 * s, 0.28 * s, 0.62 * s, 0.3 * s, 0.34 * s, 0.58 * s, rock, darkRock, 1.45);
    topY = isMoon ? 5.95 : 4.5;
  } else if (kind === 'iron_wolf') {
    const fur = mkMat(0x2f3742, 0.88, 0.16);
    const mane = mkMat(0x1f252e, 0.94, 0.1);
    const fang = mkMat(0xe2e8f0, 0.25, 0.85);
    const eye = mkMat(0xef4444, 0.2, 0.1, 0xef4444, 2.0);

    // Tapered ribcage + tucked waist + ruffed shoulders
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 7), mane);
    chest.scale.set(0.92, 0.95, 1.32);
    chest.position.set(0, 0.96, 0.32);
    chest.castShadow = true;
    const hips = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 7), fur);
    hips.scale.set(0.86, 0.88, 1.38);
    hips.position.set(0, 0.92, -0.45);
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.95, 7), fur);
    spine.rotation.x = Math.PI * 0.5;
    spine.position.set(0, 0.94, -0.05);

    // Sloped lupine neck, skull, snout & iron-fanged hinged jaw
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.38, 0.56, 7), mane);
    neck.rotation.x = -0.62;
    neck.position.set(0, 1.18, 0.78);
    const skull = new THREE.Mesh(new THREE.DodecahedronGeometry(0.31, 0), fur);
    skull.scale.set(0.95, 0.86, 1.28);
    skull.position.set(0, 1.32, 1.02);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 0.48, 6), fur);
    snout.rotation.x = Math.PI * 0.52;
    snout.position.set(0, 1.26, 1.4);
    const jawGrp = new THREE.Group();
    jawGrp.position.set(0, 1.14, 1.2);
    const jawMesh = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 5), fang);
    jawMesh.rotation.x = Math.PI * 0.5;
    jawMesh.position.z = 0.2;
    jawGrp.add(jawMesh);
    jaw = jawGrp;
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 4), mane);
    earL.position.set(-0.19, 1.56, 0.94);
    earL.rotation.z = 0.16;
    const earR = earL.clone();
    earR.position.x = 0.19;
    earR.rotation.z = -0.16;
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.06), eye);
    eyeL.position.set(-0.15, 1.38, 1.26);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.15;

    // Multi-segment tapered bushy tail
    const tailGrp = new THREE.Group();
    tailGrp.position.set(0, 0.98, -0.82);
    const tailSeg = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.95, 6), mane);
    tailSeg.rotation.x = -Math.PI * 0.62;
    tailSeg.position.set(0, -0.05, -0.45);
    tailGrp.add(tailSeg);
    tail = tailGrp;

    makeArticulatedLeg(-0.26, 0.84, 0.48, 0.13, 0.09, 0.44, 0.09, 0.07, 0.4, fur, fang, 1.45);
    makeArticulatedLeg(0.26, 0.84, 0.48, 0.13, 0.09, 0.44, 0.09, 0.07, 0.4, fur, fang, 1.45);
    makeArticulatedLeg(-0.24, 0.82, -0.56, 0.14, 0.09, 0.43, 0.09, 0.07, 0.4, fur, fang, 1.45);
    makeArticulatedLeg(0.24, 0.82, -0.56, 0.14, 0.09, 0.43, 0.09, 0.07, 0.4, fur, fang, 1.45);

    body.add(chest, hips, spine, neck, skull, snout, jawGrp, earL, earR, eyeL, eyeR, tailGrp);
    topY = 2.05;
  } else if (kind === 'giant_bear') {
    const fur = mkMat(0x4b3324, 0.95);
    const darkFur = mkMat(0x322117, 0.96);
    const claw = mkMat(0xd6d3d1, 0.45, 0.3);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(1.18, 9, 8), fur);
    torso.scale.set(0.98, 0.84, 1.42);
    torso.position.set(0, 1.68, -0.08);
    torso.castShadow = true;
    const hump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), darkFur);
    hump.scale.set(1.06, 0.92, 0.95);
    hump.position.set(0, 2.22, 0.65);
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), fur);
    head.scale.set(1.02, 0.9, 1.15);
    head.position.set(0, 2.15, 1.68);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.56, 7), darkFur);
    snout.rotation.x = Math.PI * 0.52;
    snout.position.set(0, 1.96, 2.28);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), darkFur);
    earL.position.set(-0.46, 2.66, 1.56);
    const earR = earL.clone();
    earR.position.x = 0.46;
    const jawGrp = new THREE.Group();
    jawGrp.position.set(0, 1.76, 2.02);
    const jMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.42), claw);
    jawGrp.add(jMesh);
    jaw = jawGrp;
    const stubTail = new THREE.Mesh(new THREE.SphereGeometry(0.26, 6, 5), darkFur);
    stubTail.position.set(0, 1.55, -1.68);
    tail = stubTail;

    makeArticulatedLeg(-0.72, 1.24, 0.85, 0.36, 0.28, 0.64, 0.28, 0.24, 0.58, fur, claw, 1.45);
    makeArticulatedLeg(0.72, 1.24, 0.85, 0.36, 0.28, 0.64, 0.28, 0.24, 0.58, fur, claw, 1.45);
    makeArticulatedLeg(-0.72, 1.22, -0.92, 0.38, 0.28, 0.64, 0.28, 0.24, 0.58, fur, claw, 1.45);
    makeArticulatedLeg(0.72, 1.22, -0.92, 0.38, 0.28, 0.64, 0.28, 0.24, 0.58, fur, claw, 1.45);

    body.add(torso, hump, head, snout, earL, earR, jawGrp, stubTail);
    topY = 3.75;
  } else if (kind === 'hydra') {
    const scale = mkMat(0x1f6250, 0.72, 0.14);
    const belly = mkMat(0x6ee7b7, 0.8);
    const spineMat = mkMat(0x0f3b30, 0.76, 0.18);
    const eye = mkMat(0xfacc15, 0.2, 0.1, 0xfacc15, 1.7);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(1.55, 9, 8), scale);
    torso.scale.set(1.12, 0.72, 1.52);
    torso.position.set(0, 1.28, 0);
    torso.castShadow = true;
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 5), spineMat);
    ridge.position.set(0, 2.2, -0.2);
    const tailGrp = new THREE.Group();
    tailGrp.position.set(0, 1.05, -2.0);
    const tSeg1 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 3.2, 7), scale);
    tSeg1.rotation.x = -Math.PI * 0.52;
    tSeg1.position.set(0, -0.1, -1.5);
    tailGrp.add(tSeg1);
    tail = tailGrp;
    body.add(torso, ridge, tailGrp);

    makeArticulatedLeg(-1.15, 0.98, 0.85, 0.34, 0.24, 0.52, 0.24, 0.22, 0.44, scale, belly, 1.45);
    makeArticulatedLeg(1.15, 0.98, 0.85, 0.34, 0.24, 0.52, 0.24, 0.22, 0.44, scale, belly, 1.45);
    makeArticulatedLeg(-1.15, 0.98, -0.85, 0.36, 0.24, 0.52, 0.24, 0.22, 0.44, scale, belly, 1.45);
    makeArticulatedLeg(1.15, 0.98, -0.85, 0.36, 0.24, 0.52, 0.24, 0.22, 0.44, scale, belly, 1.45);

    for (const [hx, hz, hy] of [[-1.15, 0.85, 3.65], [0, 1.28, 4.45], [1.15, 0.85, 3.65], [-0.48, 0.15, 4.15]]) {
      const neckGrp = new THREE.Group();
      neckGrp.position.set(hx * 0.42, 1.65, hz * 0.45);
      const n1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, (hy - 1.3) * 0.55, 7), scale);
      n1.position.set(hx * 0.25, (hy - 1.3) * 0.27, 0.18);
      n1.rotation.z = -hx * 0.18;
      const n2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, (hy - 1.3) * 0.55, 7), scale);
      n2.position.set(hx * 0.48, (hy - 1.3) * 0.72, 0.52);
      n2.rotation.x = 0.28;
      const hSkull = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.95, 6), scale);
      hSkull.rotation.x = Math.PI * 0.5;
      hSkull.position.set(hx * 0.62, hy - 1.2, 0.92);
      const hJaw = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.78, 5), belly);
      hJaw.rotation.x = Math.PI * 0.54;
      hJaw.position.set(hx * 0.62, hy - 1.4, 0.9);
      const eL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.1), eye);
      eL.position.set(hx * 0.62 - 0.18, hy - 1.08, 1.05);
      const eR = eL.clone();
      eR.position.x = hx * 0.62 + 0.18;
      neckGrp.add(n1, n2, hSkull, hJaw, eL, eR);
      body.add(neckGrp);
      heads.push(neckGrp);
    }
    topY = 5.3;
  } else {
    // Dragon boss (sculpted horned wyrm silhouette with articulated wings & tail)
    const hide = mkMat(0x7f1d1d, 0.62, 0.24);
    const belly = mkMat(0xf59e0b, 0.7, 0.18);
    const horn = mkMat(0x1e293b, 0.42, 0.48);
    const fire = mkMat(0xff6a00, 0.2, 0.1, 0xff4500, 2.3);
    const torso = new THREE.Mesh(new THREE.SphereGeometry(1.55, 9, 8), hide);
    torso.scale.set(0.95, 0.82, 1.95);
    torso.position.set(0, 2.35, 0);
    torso.castShadow = true;
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.68, 3.6, 7), belly);
    chest.rotation.x = Math.PI * 0.5;
    chest.position.set(0, 1.68, 0.1);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.72, 2.6, 8), hide);
    neck.position.set(0, 3.45, 2.35);
    neck.rotation.x = 0.55;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.72, 2.05, 6), hide);
    head.rotation.x = Math.PI * 0.5;
    head.position.set(0, 4.35, 3.45);
    const jawGrp = new THREE.Group();
    jawGrp.position.set(0, 4.02, 3.15);
    const maw = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.4, 5), fire);
    maw.rotation.x = Math.PI * 0.54;
    maw.position.z = 0.68;
    jawGrp.add(maw);
    jaw = jawGrp;
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.25, 6), horn);
    hornL.position.set(-0.46, 5.08, 2.75);
    hornL.rotation.x = -0.78;
    const hornR = hornL.clone();
    hornR.position.x = 0.46;
    const tailGrp = new THREE.Group();
    tailGrp.position.set(0, 2.0, -2.5);
    const tSeg = new THREE.Mesh(new THREE.ConeGeometry(0.62, 4.5, 7), hide);
    tSeg.rotation.x = -Math.PI * 0.54;
    tSeg.position.set(0, -0.1, -2.1);
    tailGrp.add(tSeg);
    tail = tailGrp;

    for (const sx of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(sx * 1.12, 3.05, 0.45);
      const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 4.6, 6), horn);
      spar.rotation.z = sx * 1.38;
      spar.position.set(sx * 2.2, 0.72, -0.15);
      const membrane = new THREE.Mesh(new THREE.ConeGeometry(2.45, 4.2, 3), hide);
      membrane.scale.set(1.0, 1.0, 0.09);
      membrane.rotation.z = sx * -1.42;
      membrane.position.set(sx * 2.15, 0.15, -0.55);
      wing.add(spar, membrane);
      body.add(wing);
      wings.push(wing);
    }

    makeArticulatedLeg(-0.88, 1.65, 1.25, 0.38, 0.28, 0.85, 0.28, 0.24, 0.78, hide, horn, 1.5);
    makeArticulatedLeg(0.88, 1.65, 1.25, 0.38, 0.28, 0.85, 0.28, 0.24, 0.78, hide, horn, 1.5);
    makeArticulatedLeg(-0.88, 1.65, -1.25, 0.42, 0.28, 0.85, 0.28, 0.24, 0.78, hide, horn, 1.5);
    makeArticulatedLeg(0.88, 1.65, -1.25, 0.42, 0.28, 0.85, 0.28, 0.24, 0.78, hide, horn, 1.5);

    body.add(torso, chest, neck, head, jawGrp, hornL, hornR, tailGrp);
    topY = 6.2;
  }

  // World-space HP bar
  const hpBar = new THREE.Group();
  hpBar.position.set(0, topY, 0);
  const bgW = kind === 'dragon' || kind === 'moonlight_golem' ? 3.2 : kind === 'troll' ? 1.55 : 2.1;
  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(bgW, 0.22),
    new THREE.MeshBasicMaterial({ color: 0x090b10, side: THREE.DoubleSide }),
  );
  const hpBarFill = new THREE.Mesh(
    new THREE.PlaneGeometry(bgW - 0.1, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }),
  );
  hpBarFill.position.z = 0.01;
  hpBar.add(bg, hpBarFill);
  group.add(hpBar);

  // Floating color-coded Level Label sprite
  const levelSprite = createLevelLabelSprite(level, colorHex, name);
  levelSprite.position.set(0, topY + 0.55, 0);
  if (kind === 'troll') levelSprite.scale.set(3.2, 0.78, 1);
  group.add(levelSprite);

  const origColors = flashMats.map((m) => m.emissive.getHex());
  const origIntensities = flashMats.map((m) => m.emissiveIntensity);

  return {
    group,
    body,
    limbs,
    upperLegs,
    lowerLegs,
    arms: arms.length > 0 ? arms : undefined,
    tail,
    jaw,
    wings: wings.length > 0 ? wings : undefined,
    heads: heads.length > 0 ? heads : undefined,
    hpBar,
    hpBarFill,
    levelSprite,
    setHitFlash: (active: boolean) => {
      for (let i = 0; i < flashMats.length; i++) {
        if (active) {
          flashMats[i].emissive.setHex(0xffffff);
          flashMats[i].emissiveIntensity = 0.85;
        } else {
          flashMats[i].emissive.setHex(origColors[i]);
          flashMats[i].emissiveIntensity = origIntensities[i];
        }
      }
    },
  };
}

export function buildMjolnirMesh(): THREE.Group {
  const g = new THREE.Group();
  const uruMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.22 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.28 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.72, 8), gripMat);
  handle.position.set(0, -0.15, 0);
  const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.09, 8), goldMat);
  pommel.position.set(0, -0.52, 0);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.08, 8), goldMat);
  collar.position.set(0, 0.2, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.62), uruMat);
  head.position.set(0, 0.38, 0);
  const runeRing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.64), glowMat);
  runeRing.position.set(0, 0.38, 0);
  g.add(handle, pommel, collar, head, runeRing);
  return g;
}

export function buildFireTorchMesh(): {
  group: THREE.Group;
  flame: THREE.Mesh;
  flameRig: EntityFlameRig;
  light: THREE.PointLight;
  setLit: (lit: boolean) => void;
  animate: (time: number, intensityScale?: number) => void;
} {
  const group = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.92 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x452b17, roughness: 0.86 });
  const rag = new THREE.MeshStandardMaterial({
    color: 0xa89f91,
    roughness: 0.95,
    emissive: 0x000000,
    emissiveIntensity: 0,
  });
  const iron = new THREE.MeshStandardMaterial({ color: 0x3b3d42, roughness: 0.45, metalness: 0.78 });

  // Ground-stake tapered tip so planting in dirt/floor looks anchored
  const stake = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.14, 7), wood);
  stake.rotation.x = Math.PI;
  stake.position.set(0, 0.02, 0);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.82, 8), wood);
  shaft.position.set(0, 0.46, 0);

  // Leather wrapped hand grip near lower half
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 8), gripMat);
  grip.position.set(0, 0.28, 0);

  // Forged iron fire-basket collar + 4 prongs clutching the oil-soaked rag head
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.048, 0.09, 8), iron);
  collar.position.set(0, 0.84, 0);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const prong = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.24, 0.018), iron);
    prong.position.set(Math.cos(ang) * 0.086, 0.96, Math.sin(ang) * 0.086);
    prong.rotation.z = -Math.cos(ang) * 0.14;
    prong.rotation.x = Math.sin(ang) * 0.14;
    group.add(prong);
  }

  // Oil-soaked wrapped cloth head (glows embers when lit)
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.072, 0.24, 8), rag);
  wrap.position.set(0, 0.96, 0);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.084, 8, 6), rag);
  crown.scale.set(1, 0.72, 1);
  crown.position.set(0, 1.07, 0);

  // Rich multi-tongue flickering flame rig + additive daylight/night glow halo
  const flameRig = buildEntityFlameGroup(0.95, false);
  flameRig.group.position.set(0, 1.04, 0);
  flameRig.setVisible(false);

  // Real dynamic point light so carrying or planting a lit torch brightly illuminates night & caves
  const light = new THREE.PointLight(0xff9b3d, 0, 32, 1.2);
  light.position.set(0, 1.28, 0);

  group.add(stake, shaft, grip, collar, wrap, crown, flameRig.group, light);
  return {
    group,
    flame: flameRig.core,
    flameRig,
    light,
    setLit: (lit: boolean) => {
      flameRig.setVisible(lit);
      light.intensity = lit ? 5.6 : 0;
      rag.color.setHex(lit ? 0x2f1e14 : 0xa89f91);
      rag.emissive.setHex(lit ? 0xff4500 : 0x000000);
      rag.emissiveIntensity = lit ? 0.95 : 0;
    },
    animate: (time: number, intensityScale = 1.0) => {
      flameRig.animate(time, intensityScale);
      const flicker = Math.sin(time * 14) * 0.16 + Math.cos(time * 23) * 0.08;
      light.intensity = (5.4 + flicker * 3.6) * intensityScale;
      rag.emissiveIntensity = 0.8 + flicker * 0.45;
    },
  };
}

export function buildLightningBoltMesh(from: THREE.Vector3, to: THREE.Vector3): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const segments = 7;
  const prev = from.clone();
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    const next = new THREE.Vector3().lerpVectors(from, to, t);
    if (i < segments) {
      next.x += (Math.random() - 0.5) * 1.4;
      next.z += (Math.random() - 0.5) * 1.4;
    }
    const segVec = new THREE.Vector3().subVectors(next, prev);
    const len = segVec.length();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 5), mat);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 5), coreMat);
    const mid = new THREE.Vector3().addVectors(prev, next).multiplyScalar(0.5);
    cyl.position.copy(mid);
    core.position.copy(mid);
    const up = new THREE.Vector3(0, 1, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(up, segVec.clone().normalize());
    cyl.quaternion.copy(q);
    core.quaternion.copy(q);
    group.add(cyl, core);
    prev.copy(next);
  }
  return group;
}

export function buildGungnirMesh(): THREE.Group {
  const g = new THREE.Group();
  const shaftMat = new THREE.MeshStandardMaterial({ color: 0x5c3c22, roughness: 0.72, metalness: 0.15 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.22 });
  const runeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x94a3b8,
    emissiveIntensity: 1.5,
    metalness: 0.9,
    roughness: 0.18,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 2.2, 7), shaftMat);
  shaft.rotation.x = Math.PI / 2;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.18, 8), goldMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.z = 1.08;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 6), runeMat);
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 1.42;
  g.add(shaft, collar, tip);
  return g;
}

export function buildHoverBladeMesh(colorHex = 0xfbbf24): THREE.Group {
  const g = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 1.6,
    metalness: 0.85,
    roughness: 0.2,
  });
  const guardMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.25 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.04), bladeMat);
  blade.position.y = 0.65;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 4), bladeMat);
  tip.position.y = 1.46;
  tip.rotation.y = Math.PI / 4;
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.1), guardMat);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.34, 6), gripMat);
  grip.position.y = -0.2;
  g.add(blade, tip, guard, grip);
  return g;
}

export function buildOmenRavensGroup(): { group: THREE.Group; wings: THREE.Object3D[] } {
  const group = new THREE.Group();
  const wings: THREE.Object3D[] = [];
  const mat = new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const bird = new THREE.Group();
    bird.position.set((i - 3) * 2.8, 12 + (i % 3) * 1.4, (i % 2) * 2.2 - 1);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.65), mat);
    const wL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.32), mat);
    wL.position.x = -0.55;
    const wR = wL.clone();
    wR.position.x = 0.55;
    bird.add(body, wL, wR);
    group.add(bird);
    wings.push(wL, wR);
  }
  return { group, wings };
}

export function buildOmenSunbeamMesh(colorHex: number): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(new THREE.CylinderGeometry(2.2, 6.5, 28, 14, 1, true), mat);
}

export function buildIslandShrineMesh(shardColorHex = 0xd500f9): { group: THREE.Group; shard: THREE.Mesh } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.9, metalness: 0.08 });
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x4f565f, roughness: 0.92, flatShading: true });
  const runeMat = new THREE.MeshStandardMaterial({
    color: shardColorHex,
    emissive: shardColorHex,
    emissiveIntensity: 0.75,
    roughness: 0.3,
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.45, 0.42, 8), baseMat);
  base.position.y = 0.21;
  base.receiveShadow = true;
  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 3.3, 0.68), stoneMat);
  pillarL.position.set(-1.15, 1.85, 0);
  pillarL.castShadow = true;
  const pillarR = pillarL.clone();
  pillarR.position.x = 1.15;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.62, 0.88), stoneMat);
  lintel.position.set(0, 3.55, 0);
  lintel.castShadow = true;
  const altar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.82, 0.75), baseMat);
  altar.position.set(0, 0.75, 0);
  altar.castShadow = true;
  const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), runeMat);
  shard.position.set(0, 1.75, 0);
  group.add(base, pillarL, pillarR, lintel, altar, shard);
  return { group, shard };
}

export interface GoldenEagleRig {
  group: THREE.Group;
  wingL: THREE.Group;
  wingR: THREE.Group;
  tail: THREE.Group;
  head: THREE.Group;
  carriedPrey: THREE.Group;
}

export function buildGoldenEagleRig(): GoldenEagleRig {
  const group = new THREE.Group();

  // Rich raptor PBR material palette with varied roughness/metalness for natural sheen
  const plumageMat = new THREE.MeshStandardMaterial({
    color: 0x4f3018,
    roughness: 0.78,
    metalness: 0.04,
  });
  const plumageDarkMat = new THREE.MeshStandardMaterial({
    color: 0x26170c,
    roughness: 0.84,
    metalness: 0.05,
  });
  const plumageUnderMat = new THREE.MeshStandardMaterial({
    color: 0x7b4f26,
    roughness: 0.82,
    metalness: 0.02,
  });
  const goldMantleMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    roughness: 0.52,
    metalness: 0.18,
  });
  const goldTipMat = new THREE.MeshStandardMaterial({
    color: 0xe9ba4d,
    roughness: 0.48,
    metalness: 0.22,
  });
  const beakMat = new THREE.MeshStandardMaterial({
    color: 0xecb52b,
    roughness: 0.34,
    metalness: 0.14,
  });
  const beakTipMat = new THREE.MeshStandardMaterial({
    color: 0x24211f,
    roughness: 0.26,
    metalness: 0.22,
  });
  const cereMat = new THREE.MeshStandardMaterial({
    color: 0xf4c842,
    roughness: 0.44,
    metalness: 0.06,
  });
  const legMat = new THREE.MeshStandardMaterial({
    color: 0xdca226,
    roughness: 0.48,
    metalness: 0.1,
  });
  const talonMat = new THREE.MeshStandardMaterial({
    color: 0x171514,
    roughness: 0.22,
    metalness: 0.32,
  });
  const eyeIrisMat = new THREE.MeshStandardMaterial({
    color: 0xf5b31a,
    roughness: 0.14,
    metalness: 0.12,
    emissive: 0x784400,
    emissiveIntensity: 0.4,
  });
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x090909,
    roughness: 0.06,
    metalness: 0.25,
  });
  const eyeGlintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  // Helper: create a tapered, slightly arched feather blade geometry (extends along -Z, width along X)
  const makeFeatherGeo = (len: number, wBase: number, wMid: number, thickness: number, curveTipX = 0): THREE.BufferGeometry => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-wBase * 0.6, len * 0.18, -wMid * 0.62, len * 0.62, curveTipX - wMid * 0.14, len * 0.9);
    shape.quadraticCurveTo(curveTipX, len * 1.03, curveTipX + wMid * 0.18, len * 0.88);
    shape.bezierCurveTo(wMid * 0.56, len * 0.6, wBase * 0.58, len * 0.18, 0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: thickness * 0.45,
      bevelSize: thickness * 0.45,
      bevelSegments: 1,
      curveSegments: 6,
    });
    // Lay flat: shape X stays X, shape Y becomes -Z, extrusion depth becomes Y centered
    geo.translate(0, 0, -thickness * 0.5);
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  };

  // Helper: tapered curved claw geometry along a CatmullRomCurve3
  const makeCurvedClaw = (pts: THREE.Vector3[], baseRadius: number): THREE.Mesh => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 10, baseRadius, 7, false);
    const pos = geo.attributes.position;
    const center = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      const ringIdx = Math.floor(i / 8);
      const t = Math.min(1, ringIdx / 10);
      curve.getPointAt(t, center);
      v.fromBufferAttribute(pos, i).sub(center);
      const scale = Math.max(0.08, 1 - Math.pow(t, 0.82));
      v.multiplyScalar(scale).add(center);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, talonMat);
    m.castShadow = true;
    return m;
  };

  // =========================================================================
  // 1. SCULPTED BODY / TORSO (Tapered avian fuselage tilted slightly upward)
  // =========================================================================
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, 0.84, 0.02);
  bodyGroup.rotation.x = -0.26; // proud upward chest tilt
  group.add(bodyGroup);

  const torsoProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -0.92), // rump tip
    new THREE.Vector2(0.18, -0.78),
    new THREE.Vector2(0.32, -0.52),
    new THREE.Vector2(0.42, -0.18),
    new THREE.Vector2(0.46, 0.16), // broad muscular ribcage
    new THREE.Vector2(0.42, 0.44), // full chest
    new THREE.Vector2(0.31, 0.64),
    new THREE.Vector2(0.21, 0.78), // neck base
    new THREE.Vector2(0.001, 0.84),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 16);
  torsoGeo.rotateX(Math.PI * 0.5); // align along +Z
  torsoGeo.scale(0.98, 0.92, 1.0);
  const torso = new THREE.Mesh(torsoGeo, plumageMat);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  // Soft tawny chest keel / breast plumage curve
  const breastGeo = new THREE.SphereGeometry(0.39, 14, 12);
  breastGeo.scale(0.86, 0.78, 1.48);
  const breast = new THREE.Mesh(breastGeo, plumageUnderMat);
  breast.position.set(0, -0.12, 0.16);
  breast.castShadow = true;
  bodyGroup.add(breast);

  // Sculpted dark dorsal mantle ridge along back
  const backRidgeGeo = new THREE.SphereGeometry(0.36, 12, 10);
  backRidgeGeo.scale(0.95, 0.56, 1.55);
  const backRidge = new THREE.Mesh(backRidgeGeo, plumageDarkMat);
  backRidge.position.set(0, 0.19, -0.08);
  bodyGroup.add(backRidge);

  // Golden-amber feathered ruff / chest mantle wrapping around neck & shoulders
  const ruffGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.22, -0.12),
      new THREE.Vector2(0.43, 0.02),
      new THREE.Vector2(0.45, 0.16),
      new THREE.Vector2(0.34, 0.34),
      new THREE.Vector2(0.23, 0.44),
    ],
    14,
  );
  ruffGeo.rotateX(Math.PI * 0.46);
  ruffGeo.scale(1.02, 0.92, 1.0);
  const ruff = new THREE.Mesh(ruffGeo, goldMantleMat);
  ruff.position.set(0, 0.08, 0.42);
  ruff.castShadow = true;
  bodyGroup.add(ruff);

  // Overlapping golden hackle feathers draping over chest & shoulders
  const hackleGeo = makeFeatherGeo(0.34, 0.16, 0.14, 0.022);
  const hackleCount = 12;
  for (let i = 0; i < hackleCount; i++) {
    const a = (i / hackleCount) * Math.PI * 2;
    const isTop = Math.sin(a) > 0.25;
    const f = new THREE.Mesh(hackleGeo, i % 2 === 0 ? goldMantleMat : goldTipMat);
    f.position.set(Math.cos(a) * 0.34, Math.sin(a) * 0.27 + 0.06, 0.46);
    f.rotation.order = 'YXZ';
    f.rotation.y = Math.cos(a) * -0.45;
    f.rotation.x = isTop ? 0.35 : -0.32;
    f.rotation.z = Math.sin(a) * 0.18;
    bodyGroup.add(f);
  }

  // =========================================================================
  // 2. HEAD, FIERCE BROW RIDGE, AMBER EYES & HOOKED RAPTOR BEAK
  // =========================================================================
  const head = new THREE.Group();
  head.position.set(0, 1.24, 0.72);
  group.add(head);

  // Sleek feathered neck bridge smoothly entering the mantle
  const neckGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.28, -0.32),
      new THREE.Vector2(0.24, -0.14),
      new THREE.Vector2(0.21, 0.04),
      new THREE.Vector2(0.18, 0.16),
    ],
    12,
  );
  neckGeo.rotateX(0.35);
  const neck = new THREE.Mesh(neckGeo, goldMantleMat);
  neck.position.set(0, -0.06, -0.12);
  neck.castShadow = true;
  head.add(neck);

  // Sleek aerodynamic raptor skull (NOT a box)
  const skullGeo = new THREE.SphereGeometry(0.245, 16, 12);
  skullGeo.scale(0.92, 0.84, 1.24);
  const skull = new THREE.Mesh(skullGeo, plumageMat);
  skull.position.set(0, 0.08, 0.04);
  skull.castShadow = true;
  head.add(skull);

  // Luminous golden-amber crown & nape cap
  const crownGeo = new THREE.SphereGeometry(0.23, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  crownGeo.scale(0.94, 0.84, 1.3);
  const crown = new THREE.Mesh(crownGeo, goldTipMat);
  crown.position.set(0, 0.115, 0.02);
  crown.rotation.x = -0.14;
  head.add(crown);

  // Swept-back golden nape plumes
  const napeGeo = makeFeatherGeo(0.26, 0.12, 0.1, 0.018);
  for (let i = -1; i <= 1; i++) {
    const np = new THREE.Mesh(napeGeo, i === 0 ? goldTipMat : goldMantleMat);
    np.position.set(i * 0.075, 0.16, -0.12);
    np.rotation.x = 0.42;
    np.rotation.y = i * -0.18;
    head.add(np);
  }

  // Fierce overhanging supraorbital brow ridges (classic eagle stare)
  const browGeo = new THREE.BoxGeometry(0.08, 0.042, 0.2);
  const browL = new THREE.Mesh(browGeo, plumageDarkMat);
  browL.position.set(-0.185, 0.155, 0.14);
  browL.rotation.set(0.22, -0.26, 0.22);
  const browR = browL.clone();
  browR.position.x = 0.185;
  browR.rotation.set(0.22, 0.26, -0.22);
  head.add(browL, browR);

  // Amber-gold raptor eyes + sharp dark pupils + specular glint
  const makeEye = (side: -1 | 1) => {
    const eg = new THREE.Group();
    eg.position.set(side * 0.19, 0.105, 0.155);
    eg.rotation.y = side * 0.48;
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), eyeIrisMat);
    iris.scale.set(1, 1, 0.72);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), pupilMat);
    pupil.position.set(0, 0, 0.032);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 5), eyeGlintMat);
    glint.position.set(side * -0.012, 0.014, 0.048);
    eg.add(iris, pupil, glint);
    return eg;
  };
  head.add(makeEye(-1), makeEye(1));

  // Hooked raptor beak: fleshy golden cere + curved ExtrudeGeometry upper mandible + dark tip + lower mandible
  const cereGeo = new THREE.SphereGeometry(0.115, 10, 8);
  cereGeo.scale(0.86, 0.76, 0.92);
  const cere = new THREE.Mesh(cereGeo, cereMat);
  cere.position.set(0, 0.058, 0.285);
  head.add(cere);

  // Side profile of curved upper beak (X = forward +Z, Y = vertical +Y)
  const upperShape = new THREE.Shape();
  upperShape.moveTo(0, 0.095); // top cere join
  upperShape.bezierCurveTo(0.16, 0.105, 0.30, 0.05, 0.35, -0.08); // arched culmen curving sharply down
  upperShape.quadraticCurveTo(0.36, -0.15, 0.30, -0.19); // deadly recurved hook point
  upperShape.quadraticCurveTo(0.27, -0.11, 0.21, -0.06); // cutting edge rising back
  upperShape.quadraticCurveTo(0.11, -0.05, 0, -0.045); // mouth corner
  upperShape.closePath();

  const upperBeakGeo = new THREE.ExtrudeGeometry(upperShape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.016,
    bevelSegments: 2,
    curveSegments: 10,
  });
  upperBeakGeo.translate(0, 0, -0.055);
  // Rotate so shape X -> +Z (forward), shape Y -> +Y (up)
  upperBeakGeo.rotateY(-Math.PI * 0.5);
  const upperBeak = new THREE.Mesh(upperBeakGeo, beakMat);
  upperBeak.position.set(0, 0.025, 0.275);
  upperBeak.castShadow = true;
  head.add(upperBeak);

  // Dark horn tip accent capping the recurved hook
  const hookShape = new THREE.Shape();
  hookShape.moveTo(0.20, 0.072);
  hookShape.bezierCurveTo(0.29, 0.035, 0.34, -0.04, 0.362, -0.13);
  hookShape.quadraticCurveTo(0.345, -0.195, 0.292, -0.205);
  hookShape.quadraticCurveTo(0.275, -0.11, 0.205, -0.052);
  hookShape.closePath();
  const hookGeo = new THREE.ExtrudeGeometry(hookShape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.01,
    bevelSegments: 1,
    curveSegments: 8,
  });
  hookGeo.translate(0, 0, -0.0325);
  hookGeo.rotateY(-Math.PI * 0.5);
  const hookTip = new THREE.Mesh(hookGeo, beakTipMat);
  hookTip.position.set(0, 0.022, 0.28);
  head.add(hookTip);

  // Smaller nestled lower mandible
  const lowerShape = new THREE.Shape();
  lowerShape.moveTo(0, -0.02);
  lowerShape.lineTo(0.22, -0.042);
  lowerShape.quadraticCurveTo(0.24, -0.075, 0.16, -0.088);
  lowerShape.lineTo(0, -0.076);
  lowerShape.closePath();
  const lowerGeo = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 0.082,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.01,
    bevelSegments: 1,
  });
  lowerGeo.translate(0, 0, -0.041);
  lowerGeo.rotateY(-Math.PI * 0.5);
  const lowerBeak = new THREE.Mesh(lowerGeo, beakMat);
  lowerBeak.position.set(0, 0.022, 0.265);
  head.add(lowerBeak);

  // =========================================================================
  // 3. LAYERED FEATHERED ARCHED WINGS (Wingspan ~4.4m — multi-plate airfoil!)
  // =========================================================================
  const buildWing = (side: -1 | 1): THREE.Group => {
    const wg = new THREE.Group();
    wg.position.set(side * 0.36, 0.98, 0.2);

    // Swept leading-edge skeletal arch (inner shoulder up, sweeping gently out and slightly back)
    const sparCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.08),
      new THREE.Vector3(side * 0.58, 0.15, 0.2),
      new THREE.Vector3(side * 1.18, 0.11, 0.12),
      new THREE.Vector3(side * 1.65, -0.02, -0.08),
    ]);
    const sparGeo = new THREE.TubeGeometry(sparCurve, 12, 0.075, 8, false);
    const spar = new THREE.Mesh(sparGeo, plumageDarkMat);
    spar.castShadow = true;
    wg.add(spar);

    // Arched muscular shoulder / covert airfoil pad
    const innerPadGeo = makeFeatherGeo(0.72, 1.05, 0.92, 0.095);
    const innerPad = new THREE.Mesh(innerPadGeo, plumageMat);
    innerPad.position.set(side * 0.52, 0.09, 0.21);
    innerPad.rotation.set(0.08, side * -0.1, side * 0.18);
    innerPad.castShadow = true;
    wg.add(innerPad);

    // Luminous golden-amber leading-edge shoulder coverts
    const covertGeo = makeFeatherGeo(0.38, 0.92, 0.72, 0.068);
    const covert = new THREE.Mesh(covertGeo, goldMantleMat);
    covert.position.set(side * 0.46, 0.145, 0.24);
    covert.rotation.set(0.06, side * -0.14, side * 0.18);
    wg.add(covert);

    // Secondary golden covert scale layer along mid-wing
    const midCovertGeo = makeFeatherGeo(0.34, 0.72, 0.56, 0.052);
    const midCovert = new THREE.Mesh(midCovertGeo, goldTipMat);
    midCovert.position.set(side * 0.96, 0.125, 0.17);
    midCovert.rotation.set(0.04, side * -0.22, side * 0.02);
    wg.add(midCovert);

    // Inner Secondary flight feathers (6 overlapping tapered vanes)
    const secGeo = makeFeatherGeo(0.86, 0.28, 0.24, 0.024);
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const sx = side * (0.18 + t * 0.88);
      const sy = 0.04 + Math.sin(t * Math.PI) * 0.07;
      const sz = 0.12 + Math.sin(t * Math.PI) * 0.07;
      const f = new THREE.Mesh(secGeo, i % 2 === 0 ? plumageMat : plumageDarkMat);
      f.position.set(sx, sy - i * 0.005, sz);
      f.rotation.order = 'YXZ';
      f.rotation.y = side * (0.04 - t * 0.28);
      f.rotation.x = 0.06;
      f.rotation.z = side * (0.12 - t * 0.16);
      f.castShadow = true;
      wg.add(f);
    }

    // Sweeping Primary flight feathers ("fingers" fanning outward with dark tips!)
    const priGeo = makeFeatherGeo(1.06, 0.22, 0.16, 0.02, side * 0.06);
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const lenScale = 0.88 + Math.sin(t * Math.PI * 0.85) * 0.34;
      const px = side * (1.06 + t * 0.56);
      const py = 0.06 - t * 0.06;
      const pz = 0.1 - t * 0.22;
      const f = new THREE.Mesh(priGeo, i >= 2 ? plumageDarkMat : plumageMat);
      f.scale.set(0.95 - t * 0.18, 1, lenScale);
      f.position.set(px, py, pz);
      f.rotation.order = 'YXZ';
      // Fan aggressively outward toward wingtip with gentle raptor upturned curl
      f.rotation.y = side * (-0.42 - t * 1.05);
      f.rotation.x = -0.05 - t * 0.09;
      f.rotation.z = side * (-0.06 - t * 0.14);
      f.castShadow = true;
      wg.add(f);
    }

    // Underwing warm tawny covert lining (looks great when soaring overhead)
    const underGeo = makeFeatherGeo(0.56, 0.92, 0.72, 0.045);
    const under = new THREE.Mesh(underGeo, plumageUnderMat);
    under.position.set(side * 0.55, 0.02, 0.18);
    under.rotation.set(0.06, side * -0.1, side * 0.18);
    wg.add(under);

    return wg;
  };

  const wingL = buildWing(-1);
  const wingR = buildWing(1);
  group.add(wingL, wingR);

  // =========================================================================
  // 4. WIDE FANNED TAIL (9 overlapping dark-brown/golden-tipped feather blades)
  // =========================================================================
  const tail = new THREE.Group();
  tail.position.set(0, 0.68, -0.78);
  tail.rotation.x = -0.18;
  group.add(tail);

  const tailFeatherGeo = makeFeatherGeo(1.02, 0.22, 0.26, 0.024);
  const tailCount = 9;
  for (let i = 0; i < tailCount; i++) {
    const u = (i / (tailCount - 1)) * 2 - 1; // -1 .. +1
    const f = new THREE.Mesh(tailFeatherGeo, plumageDarkMat);
    f.scale.set(0.95, 1, 1.02 - Math.abs(u) * 0.14);
    f.position.set(u * 0.09, Math.abs(u) * -0.028 + 0.015, 0);
    f.rotation.order = 'YXZ';
    f.rotation.y = u * 0.58;
    f.rotation.x = -0.04;
    f.rotation.z = u * -0.08;
    f.castShadow = true;
    tail.add(f);

    // Golden-amber mid-band accent on each tail blade
    const band = new THREE.Mesh(makeFeatherGeo(0.46, 0.19, 0.21, 0.028), i % 2 === 0 ? goldMantleMat : goldTipMat);
    band.position.set(0, 0.004, -0.04);
    f.add(band);
  }

  // Upper tail covert transition shield blending rump into tail fan
  const tailCovert = new THREE.Mesh(makeFeatherGeo(0.46, 0.52, 0.42, 0.065), plumageMat);
  tailCovert.position.set(0, 0.055, 0.08);
  tail.add(tailCovert);

  // =========================================================================
  // 5. FEATHERED THIGHS, SCALY GOLDEN LEGS & CURVED GRIPPING TALONS
  // =========================================================================
  const buildLeg = (side: -1 | 1): THREE.Group => {
    const lg = new THREE.Group();
    lg.position.set(side * 0.26, 0.62, 0.04);

    // Feathered muscular thigh ("eagle trousers") tapering downward
    const thighGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.06, -0.34),
        new THREE.Vector2(0.11, -0.22),
        new THREE.Vector2(0.165, -0.06),
        new THREE.Vector2(0.18, 0.06),
        new THREE.Vector2(0.14, 0.18),
      ],
      10,
    );
    const thigh = new THREE.Mesh(thighGeo, plumageMat);
    thigh.position.set(0, -0.02, 0);
    thigh.rotation.x = -0.18;
    thigh.castShadow = true;
    lg.add(thigh);

    // Golden feathered cuff band at ankle transition
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.072, 0.09, 9), goldMantleMat);
    cuff.position.set(0, -0.32, -0.04);
    lg.add(cuff);

    // Thicker golden-yellow scaly lower leg (tarsus) angling forward to grounded knuckle
    const tarsus = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.29, 8), legMat);
    tarsus.position.set(0, -0.46, 0.01);
    tarsus.rotation.x = 0.24;
    tarsus.castShadow = true;
    lg.add(tarsus);

    // Foot knuckle perched cleanly at ground Y = 0 (lg.y = 0.62 -> footY = -0.58)
    const foot = new THREE.Group();
    foot.position.set(0, -0.58, 0.05);
    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.058, 8, 6), legMat);
    pad.scale.set(1.1, 0.68, 1.2);
    foot.add(pad);

    // 3 forward gripping toes + curved obsidian talons
    const toeAngles = [-0.46, 0, 0.46];
    toeAngles.forEach((ang, idx) => {
      const toeLen = idx === 1 ? 0.24 : 0.19;
      const dx = Math.sin(ang) * toeLen;
      const dz = Math.cos(ang) * toeLen;
      const toeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.01, 0),
        new THREE.Vector3(dx * 0.55, 0.02, dz * 0.55),
        new THREE.Vector3(dx, -0.015, dz),
      ]);
      const toeMesh = new THREE.Mesh(new THREE.TubeGeometry(toeCurve, 6, 0.026, 6, false), legMat);
      toeMesh.castShadow = true;
      foot.add(toeMesh);

      const claw = makeCurvedClaw(
        [
          new THREE.Vector3(dx, -0.01, dz),
          new THREE.Vector3(dx * 1.25, -0.015, dz * 1.25),
          new THREE.Vector3(dx * 1.38, -0.068, dz * 1.35),
        ],
        0.022,
      );
      foot.add(claw);
    });

    // Powerful rear hallux gripping toe + recurved talon
    const halluxCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.01, -0.01),
      new THREE.Vector3(0, 0.012, -0.11),
      new THREE.Vector3(0, -0.018, -0.18),
    ]);
    const hallux = new THREE.Mesh(new THREE.TubeGeometry(halluxCurve, 6, 0.028, 6, false), legMat);
    foot.add(hallux);
    const halluxClaw = makeCurvedClaw(
      [
        new THREE.Vector3(0, -0.014, -0.175),
        new THREE.Vector3(0, -0.028, -0.24),
        new THREE.Vector3(0, -0.072, -0.22),
      ],
      0.024,
    );
    foot.add(halluxClaw);

    lg.add(foot);
    return lg;
  };

  group.add(buildLeg(-1), buildLeg(1));

  // Carried prey silhouette underneath talons (sculpted boar bundle)
  const carriedPrey = new THREE.Group();
  carriedPrey.position.set(0, -0.28, 0.08);
  carriedPrey.visible = false;
  const pBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 0.48, 6, 10),
    new THREE.MeshStandardMaterial({ color: 0x3b2c23, roughness: 0.92 }),
  );
  pBody.rotation.x = Math.PI * 0.5;
  const pTuskGeo = new THREE.ConeGeometry(0.04, 0.2, 6);
  const pTuskMat = new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.35 });
  const pTuskL = new THREE.Mesh(pTuskGeo, pTuskMat);
  pTuskL.position.set(-0.14, -0.06, 0.44);
  pTuskL.rotation.x = Math.PI * 0.38;
  const pTuskR = pTuskL.clone();
  pTuskR.position.x = 0.14;
  carriedPrey.add(pBody, pTuskL, pTuskR);
  group.add(carriedPrey);

  return { group, wingL, wingR, tail, head, carriedPrey };
}

export function buildWholeBoarMesh(): THREE.Group {
  const g = new THREE.Group();
  const furMat = new THREE.MeshStandardMaterial({ color: 0x3b2b20, roughness: 0.92, flatShading: true });
  const snoutMat = new THREE.MeshStandardMaterial({ color: 0x6b4d3e, roughness: 0.85, flatShading: true });
  const tuskMat = new THREE.MeshStandardMaterial({ color: 0xf5f0e1, roughness: 0.35 });
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.48, side: THREE.DoubleSide });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 1.24), furMat);
  body.position.set(0, 0.26, 0);
  body.rotation.z = Math.PI * 0.38;
  body.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.4, 0.5), furMat);
  head.position.set(0.12, 0.24, 0.72);
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.22), snoutMat);
  snout.position.set(0.14, 0.19, 1.0);
  const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.26, 5), tuskMat);
  tuskL.position.set(-0.02, 0.22, 0.98);
  tuskL.rotation.x = Math.PI * 0.32;
  const tuskR = tuskL.clone();
  tuskR.position.x = 0.28;
  const aura = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.08, 20), ringMat);
  aura.rotation.x = -Math.PI * 0.5;
  aura.position.y = 0.05;
  g.add(body, head, snout, tuskL, tuskR, aura);
  return g;
}

export function buildEaglePostMesh(): THREE.Group {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3d22, roughness: 0.88, flatShading: true });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc2a36b, roughness: 0.9 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5b6166, roughness: 0.92, flatShading: true });
  const bannerMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.65, side: THREE.DoubleSide });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, 0.55, 7), stoneMat);
  plinth.position.y = 0.27;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 4.4, 7), woodMat);
  pole.position.y = 2.4;
  pole.castShadow = true;
  const rope1 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 6, 10), ropeMat);
  rope1.rotation.x = Math.PI * 0.5;
  rope1.position.y = 4.18;
  const rope2 = rope1.clone();
  rope2.position.y = 4.04;
  const cross = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.24, 0.42), woodMat);
  cross.position.y = 4.35;
  cross.castShadow = true;
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.62, 0.16, 8), ropeMat);
  pad.position.y = 4.48;
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.95), bannerMat);
  flag.position.set(0.35, 3.35, 0.2);
  g.add(plinth, pole, rope1, rope2, cross, pad, flag);
  return g;
}

/** Physical carved wooden Bird Post / Perch mounted directly onto the Farmhouse roof ridge (top pad at local Y = 1.15). */
export function buildRoofBirdPostMesh(): THREE.Group {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x56371e, roughness: 0.88, flatShading: true });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2413, roughness: 0.9, flatShading: true });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc2a36b, roughness: 0.9 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x4b525a, roughness: 0.45, metalness: 0.72 });

  // Straddling saddle bracket gripping the triangular roof ridge
  const saddleBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.62), darkWoodMat);
  saddleBase.position.y = 0.08;
  saddleBase.castShadow = true;
  const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.52), ironMat);
  strapL.position.set(-0.36, -0.14, 0);
  strapL.rotation.z = 0.68;
  const strapR = strapL.clone();
  strapR.position.x = 0.36;
  strapR.rotation.z = -0.68;

  // Vertical post shaft rising cleanly above the roof ridge
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.02, 7), woodMat);
  post.position.y = 0.56;
  post.castShadow = true;

  // Rope wraps near the crossbeam
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 6, 10), ropeMat);
  rope.rotation.x = Math.PI * 0.5;
  rope.position.y = 0.96;

  // Horizontal crossbeam T-perch & flat landing pad (exact top Y = 1.15)
  const cross = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.28), woodMat);
  cross.position.y = 1.02;
  cross.castShadow = true;
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.08, 8), ropeMat);
  pad.position.y = 1.11;
  pad.castShadow = true;

  g.add(saddleBase, strapL, strapR, post, rope, cross, pad);
  return g;
}

/** Astrid's Shop outdoor produce floor props (pumpkins & tomatoes right outside the stall). */
export function buildAstridShopProps(): THREE.Group {
  const group = new THREE.Group();
  const pumpkinMat = makeMat(0xe06b1b, 0.62, 0.02);
  const pumpkinDarkMat = makeMat(0xc45614, 0.68, 0.02);
  const stemMat = makeMat(0x4d5928, 0.9, 0);
  const tomatoMat = makeMat(0xd63b2f, 0.36, 0.06);
  const leafMat = makeMat(0x3b6e29, 0.85, 0);
  const crateMat = makeMat(0x7c5733, 0.9, 0.02);

  // Sculpted pumpkins on the ground
  const pumpkinSpots: [number, number, number][] = [
    [-1.4, 0.8, 1.1],
    [-0.7, 1.35, 0.9],
    [-1.9, 1.5, 0.8],
    [1.1, 1.5, 1.0],
    [1.8, 1.0, 0.85],
    [0.2, 1.75, 0.72],
  ];
  pumpkinSpots.forEach(([px, pz, sc], idx) => {
    const gourd = new THREE.Mesh(
      new THREE.SphereGeometry(0.32 * sc, 10, 8),
      idx % 2 === 0 ? pumpkinMat : pumpkinDarkMat,
    );
    gourd.scale.set(1.24, 0.8, 1.18);
    gourd.position.set(px, 0.25 * sc, pz);
    gourd.castShadow = true;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.18 * sc, 5), stemMat);
    stem.position.set(px, 0.50 * sc, pz);
    stem.rotation.z = idx % 2 === 0 ? 0.28 : -0.22;
    group.add(gourd, stem);
  });

  // Wooden crates heaped with bright red tomatoes
  for (const [cx, cz] of [[0.15, 0.9], [-1.05, 0.25]]) {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.34, 0.68), crateMat);
    crate.position.set(cx, 0.17, cz);
    crate.castShadow = true;
    crate.receiveShadow = true;
    group.add(crate);
    for (let i = 0; i < 8; i++) {
      const tx = cx + ((i % 4) - 1.5) * 0.2;
      const tz = cz + (Math.floor(i / 4) - 0.5) * 0.24;
      const tom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 7), tomatoMat);
      tom.position.set(tx, 0.36 + (i % 2) * 0.05, tz);
      const calyx = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.04, 4), leafMat);
      calyx.position.set(tx, 0.45 + (i % 2) * 0.05, tz);
      group.add(tom, calyx);
    }
  }
  // Scattered loose tomatoes on a cloth beside the crate
  for (const [tx, tz] of [[0.85, 0.85], [0.98, 1.0], [0.75, 1.08], [1.12, 0.78]]) {
    const tom = new THREE.Mesh(new THREE.SphereGeometry(0.105, 8, 7), tomatoMat);
    tom.position.set(tx, 0.1, tz);
    group.add(tom);
  }
  return group;
}

export interface ShipyardYardRig {
  group: THREE.Group;
  workerHammerArms: THREE.Object3D[];
}

/** Helper: painted Norse wooden signboard canvas texture. */
function makeWoodSignTexture(title: string, subtitle?: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#3c2616';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#d4a442';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, c.width - 16, c.height - 16);
    ctx.fillStyle = '#f6ebd4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(title, c.width * 0.5, subtitle ? 48 : 64);
    if (subtitle) {
      ctx.fillStyle = '#e0b868';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(subtitle, c.width * 0.5, 88);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Proper enclosed Shipmaker & Carpenter workshop near the docks with timber racks, workbenches, tools, signage, and a ~40% complete ship skeleton on scaffolding & ladders. */
export function buildShipyardYard(textures: GameTextures): ShipyardYardRig {
  const group = new THREE.Group();
  const woodMat = makeMat(0x7c5330, 0.88, 0.03, { map: textures.wood });
  const plankMat = makeMat(0x91643a, 0.85, 0.02, { map: textures.wood });
  const darkWoodMat = makeMat(0x4b321d, 0.9, 0.04);
  const rawTimberMat = makeMat(0xb68952, 0.84, 0.02);
  const roofMat = makeMat(0x2e404f, 0.88, 0.05, { map: textures.wood });
  const stoneMat = makeMat(0x6b7075, 0.94, 0.02, { map: textures.stone });
  const ironMat = makeMat(0x474c52, 0.42, 0.78);
  const clothMat = makeMat(0xc4b59b, 0.92, 0.0);
  const winMat = makeMat(0xffc978, 0.45, 0.08, { emissive: 0xffa840, emissiveIntensity: 0.45 });

  // 1. ENCLOSED SHIPMAKER & CARPENTER WORKSHOP BUILDING (left side of yard)
  const workshop = new THREE.Group();
  workshop.position.set(-5.8, 0, 1.4);

  // Stone foundation plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 6.2), stoneMat);
  plinth.position.y = 0.22;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  workshop.add(plinth);

  // Wooden floor deck
  const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.14, 5.8), darkWoodMat);
  floorDeck.position.y = 0.48;
  floorDeck.receiveShadow = true;
  workshop.add(floorDeck);

  // Enclosed timber walls (back, left, right, front with open framed doorway)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.8, 3.6, 0.26), woodMat);
  backWall.position.set(0, 2.3, -2.78);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 5.8), woodMat);
  sideWallL.position.set(-3.78, 2.3, 0);
  sideWallL.castShadow = true;
  const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.6, 5.8), woodMat);
  sideWallR.position.set(3.78, 2.3, 0);
  sideWallR.castShadow = true;
  const frontWallL = new THREE.Mesh(new THREE.BoxGeometry(2.65, 3.6, 0.26), woodMat);
  frontWallL.position.set(-2.55, 2.3, 2.78);
  frontWallL.castShadow = true;
  const frontWallR = new THREE.Mesh(new THREE.BoxGeometry(2.65, 3.6, 0.26), woodMat);
  frontWallR.position.set(2.55, 2.3, 2.78);
  frontWallR.castShadow = true;
  const frontHeader = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 0.26), woodMat);
  frontHeader.position.set(0, 3.65, 2.78);
  // Corner framing posts & doorway posts
  for (const [px, pz] of [
    [-3.78, -2.78], [3.78, -2.78], [-3.78, 2.78], [3.78, 2.78], [-1.22, 2.78], [1.22, 2.78],
  ]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.8, 0.32), darkWoodMat);
    col.position.set(px, 2.35, pz);
    col.castShadow = true;
    workshop.add(col);
  }
  // Glowing workshop windows on front & sides
  for (const [wx, wy, wz, ry] of [
    [-2.55, 2.45, 2.93, 0],
    [2.55, 2.45, 2.93, 0],
    [3.93, 2.45, 0, Math.PI * 0.5],
    [-3.93, 2.45, 0, Math.PI * 0.5],
  ]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 0.08), winMat);
    win.position.set(wx, wy, wz);
    win.rotation.y = ry;
    workshop.add(win);
  }
  workshop.add(backWall, sideWallL, sideWallR, frontWallL, frontWallR, frontHeader);

  // Pitched shingle gable roof with overhanging eaves & ridge beam
  const rHalfSpan = 3.55;
  const rRise = 2.05;
  const rSlope = Math.hypot(rHalfSpan, rRise);
  const rAng = Math.atan2(rRise, rHalfSpan);
  const roofBack = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.24, rSlope), roofMat);
  roofBack.position.set(0, 4.1 + rRise * 0.5, -rHalfSpan * 0.5);
  roofBack.rotation.x = -rAng;
  roofBack.castShadow = true;
  const roofFront = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.24, rSlope), roofMat);
  roofFront.position.set(0, 4.1 + rRise * 0.5, rHalfSpan * 0.5);
  roofFront.rotation.x = rAng;
  roofFront.castShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.3, 0.3), darkWoodMat);
  ridge.position.set(0, 4.1 + rRise + 0.08, 0);
  // Gable triangles
  const gShape = new THREE.Shape();
  gShape.moveTo(-2.9, 0);
  gShape.lineTo(2.9, 0);
  gShape.lineTo(0, rRise);
  gShape.closePath();
  const gGeo = new THREE.ExtrudeGeometry(gShape, { depth: 0.24, bevelEnabled: false });
  gGeo.rotateY(Math.PI * 0.5);
  gGeo.computeVertexNormals();
  const gL = new THREE.Mesh(gGeo, woodMat);
  gL.position.set(-3.9, 4.05, 0);
  const gR = new THREE.Mesh(gGeo, woodMat);
  gR.position.set(3.66, 4.05, 0);
  workshop.add(roofBack, roofFront, ridge, gL, gR);

  // Visible painted wooden signage mounted above the front doorway
  const signTex = makeWoodSignTexture('SHIPMAKER & CARPENTER', 'Hulls · Masts · Repairs');
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 1.05, 0.14),
    [darkWoodMat, darkWoodMat, darkWoodMat, darkWoodMat, new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.72 }), darkWoodMat],
  );
  signBoard.position.set(0, 4.15, 3.05);
  signBoard.castShadow = true;
  workshop.add(signBoard);

  // Front lean-to workbench porch with tools (saw, mallet, plane, nails)
  const bench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.92, 1.05), plankMat);
  bench.position.set(-1.95, 0.85, 3.9);
  bench.castShadow = true;
  const malletHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), darkWoodMat);
  malletHandle.position.set(-2.5, 1.38, 3.9);
  malletHandle.rotation.z = Math.PI * 0.45;
  const malletHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.14), rawTimberMat);
  malletHead.position.set(-2.72, 1.4, 3.9);
  const sawBlade = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.03, 0.16), ironMat);
  sawBlade.position.set(-1.25, 1.34, 3.85);
  sawBlade.rotation.y = 0.25;
  const sawHandle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.14), darkWoodMat);
  sawHandle.position.set(-0.88, 1.36, 3.94);
  workshop.add(bench, malletHandle, malletHead, sawBlade, sawHandle);

  // Indoor visible workbench + tool shelf inside doorway
  const inBench = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.95, 1.1), rawTimberMat);
  inBench.position.set(0, 1.02, -1.5);
  workshop.add(inBench);

  // Outdoor timber racks stacked with oak planks & keel beams
  const rackGroup = new THREE.Group();
  rackGroup.position.set(2.4, 0, 4.1);
  for (const rx of [-1.2, 1.2]) {
    const rPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.8, 0.18), darkWoodMat);
    rPost.position.set(rx, 0.9, -0.45);
    const rPost2 = rPost.clone();
    rPost2.position.z = 0.45;
    rackGroup.add(rPost, rPost2);
  }
  for (let tier = 0; tier < 3; tier++) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 1.0), darkWoodMat);
    cross.position.set(0, 0.35 + tier * 0.56, 0);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.16, 0.72), tier % 2 === 0 ? rawTimberMat : plankMat);
    plank.position.set(0, 0.49 + tier * 0.56, 0);
    plank.castShadow = true;
    rackGroup.add(cross, plank);
  }
  workshop.add(rackGroup);

  // Coiled anchor rope & pitch/tar barrel outside door
  const tarBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.92, 10), darkWoodMat);
  tarBarrel.position.set(1.9, 0.46, 3.3);
  tarBarrel.castShadow = true;
  const ropeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 6, 12), clothMat);
  ropeCoil.rotation.x = Math.PI * 0.5;
  ropeCoil.position.set(-0.2, 0.1, 3.85);
  // Warm porch lantern
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), winMat);
  lantern.position.set(1.5, 3.25, 3.1);
  workshop.add(tarBarrel, ropeCoil, lantern);
  group.add(workshop);

  // 2. ~40%-COMPLETE SHIP SKELETON ON STOCKS (reinforced keel, 15 curved ribs, partial clinker planking, deck crossbeams, partial decking, scaffolding & ladders!)
  const hull = new THREE.Group();
  hull.position.set(3.4, 0, -0.5);

  // Reinforced heavy keel + inner keelson + cradle blocks & bilge shores
  const keel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 11.4), darkWoodMat);
  keel.position.set(0, 0.74, 0);
  keel.castShadow = true;
  const keelson = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 9.8), rawTimberMat);
  keelson.position.set(0, 1.06, 0);
  keelson.castShadow = true;
  hull.add(keel, keelson);
  for (const bz of [-4.4, -2.2, 0, 2.2, 4.4]) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.52, 0.56), woodMat);
    block.position.set(0, 0.26, bz);
    block.castShadow = true;
    hull.add(block);
  }
  // Angled bilge shore props bracing the hull flanks
  for (const sz of [-3.0, 0, 3.0]) {
    for (const dir of [-1, 1]) {
      const shore = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.14), darkWoodMat);
      shore.position.set(dir * 1.48, 0.76, sz);
      shore.rotation.z = dir * 0.48;
      hull.add(shore);
    }
  }

  // Tall curved bow stem & stern post with inner apron knees
  for (const [sz, dir] of [[-5.6, -1], [5.6, 1]]) {
    const stemLow = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.2, 0.4), darkWoodMat);
    stemLow.position.set(0, 1.6, sz + dir * 0.28);
    stemLow.rotation.x = dir * 0.26;
    const stemHigh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.85, 0.34), darkWoodMat);
    stemHigh.position.set(0, 3.15, sz + dir * 0.72);
    stemHigh.rotation.x = dir * 0.46;
    const knee = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.9, 1.1), rawTimberMat);
    knee.position.set(0, 1.18, sz - dir * 0.45);
    hull.add(stemLow, stemHigh, knee);
  }

  // 15 closely spaced curved wooden ribs/frames along the entire keel
  for (let i = -7; i <= 7; i++) {
    const rz = i * 0.74;
    const t = i / 7.5;
    const widthScale = Math.max(0.34, 1 - t * t * 0.72);
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(1.78 * widthScale, 0.095, 6, 14, Math.PI),
      i % 2 === 0 ? rawTimberMat : plankMat,
    );
    rib.position.set(0, 2.38, rz);
    rib.rotation.z = Math.PI;
    rib.scale.set(1.08, 0.92, 1);
    rib.castShadow = true;
    hull.add(rib);

    // Every second rib gets a heavy horizontal floor timber crossing the keel
    if (i % 2 === 0) {
      const floorBeam = new THREE.Mesh(new THREE.BoxGeometry(2.1 * widthScale, 0.14, 0.16), darkWoodMat);
      floorBeam.position.set(0, 1.16, rz);
      hull.add(floorBeam);
    }
  }

  // Partial outer clinker/lapstrake hull planking (~40% complete on both port & starboard sides!)
  const strakeConfigs: Array<[number, number, number, number, number]> = [
    // [sideX, y, zCenter, length, tiltZ]
    [-1.16, 1.15, 0.0, 9.4, -0.35],
    [1.16, 1.15, 0.0, 9.4, 0.35],
    [-1.56, 1.48, 0.25, 8.6, -0.58],
    [1.56, 1.48, -0.25, 8.6, 0.58],
    [-1.84, 1.88, 0.55, 7.6, -0.92],
    [1.84, 1.88, -0.35, 7.2, 0.92],
    [-1.94, 2.3, 0.9, 5.8, -1.28],
    [1.94, 2.3, -0.8, 4.9, 1.28],
  ];
  for (const [sx, sy, sz, len, rz] of strakeConfigs) {
    const strake = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, len), woodMat);
    strake.position.set(sx, sy, sz);
    strake.rotation.z = rz;
    strake.castShadow = true;
    hull.add(strake);
  }
  // Upper gunwale / sheer clamp timber tying the midship ribs together
  for (const dir of [-1, 1]) {
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 8.2), darkWoodMat);
    clamp.position.set(dir * 1.9, 2.58, 0);
    clamp.castShadow = true;
    hull.add(clamp);
    // Longitudinal iron bolt studs along hull
    for (let bz = -3.2; bz <= 3.2; bz += 1.6) {
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), ironMat);
      bolt.position.set(dir * 1.96, 2.58, bz);
      hull.add(bolt);
    }
  }

  // Deck crossbeams (thwarts) & partial laid stern/midship planking
  for (const tz of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) {
    const bw = 3.6 * Math.max(0.45, 1 - Math.pow(tz / 5.4, 2) * 0.6);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.16, 0.24), rawTimberMat);
    beam.position.set(0, 2.42, tz);
    beam.castShadow = true;
    hull.add(beam);
  }
  // Longitudinal deck carlings
  for (const cx of [-0.65, 0.65]) {
    const carling = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 5.2), darkWoodMat);
    carling.position.set(cx, 2.46, 0.4);
    hull.add(carling);
  }
  // Partial laid plank deck section amidships
  for (let px = -1.1; px <= 1.1; px += 0.44) {
    const dPlank = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 2.8), plankMat);
    dPlank.position.set(px, 2.54, 1.5);
    dPlank.receiveShadow = true;
    hull.add(dPlank);
  }

  // Multi-level wooden scaffolding + cross-bracing + angled ladders on both flanks
  for (const scX of [-2.85, 2.85]) {
    for (const scZ of [-3.4, 0, 3.4]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.3, 0.18), darkWoodMat);
      leg.position.set(scX, 1.65, scZ);
      leg.castShadow = true;
      hull.add(leg);
    }
    const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 7.6), rawTimberMat);
    lowerDeck.position.set(scX, 1.48, 0);
    lowerDeck.castShadow = true;
    const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 4.4), plankMat);
    upperDeck.position.set(scX, 2.68, -1.2);
    upperDeck.castShadow = true;
    hull.add(lowerDeck, upperDeck);

    // X-brace poles
    for (const sgn of [-1, 1]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.3, 0.09), darkWoodMat);
      brace.position.set(scX + (scX < 0 ? -0.45 : 0.45), 1.4, sgn * 1.7);
      brace.rotation.x = sgn * 0.65;
      hull.add(brace);
    }

    // Angled wooden ladder leaning up to the scaffolding deck
    const lad = new THREE.Group();
    lad.position.set(scX + (scX < 0 ? -0.78 : 0.78), 0, 2.9);
    lad.rotation.z = scX < 0 ? -0.34 : 0.34;
    for (const rz of [-0.26, 0.26]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.85, 0.07), darkWoodMat);
      rail.position.set(0, 1.35, rz);
      lad.add(rail);
    }
    for (let r = 0; r < 7; r++) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.56), rawTimberMat);
      rung.position.set(0, 0.35 + r * 0.38, 0);
      lad.add(rung);
    }
    hull.add(lad);
  }
  group.add(hull);

  // 3. Two animated shipwright workers actively nailing & hammering on the scaffolding
  const workerHammerArms: THREE.Object3D[] = [];
  const workerConfigs: [number, number, number, number, number][] = [
    [0.55, 1.56, -0.8, Math.PI * 0.5, 0x4e677a],
    [6.25, 1.56, 0.85, -Math.PI * 0.5, 0x7c5138],
  ];
  for (const [wx, wy, wz, rotY, tunicColor] of workerConfigs) {
    const worker = new THREE.Group();
    worker.position.set(wx, wy, wz);
    worker.rotation.y = rotY;
    const tunicMat = makeMat(tunicColor, 0.86, 0.04);
    const skinMat = makeMat(0xe2c39d, 0.72, 0.02);
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.85, 7), tunicMat);
    torso.position.y = 0.82;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 8), skinMat);
    head.position.y = 1.45;
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.52, 6), darkWoodMat);
    legL.position.set(-0.11, 0.26, 0);
    const legR = legL.clone();
    legR.position.x = 0.11;
    // Hammer arm pivot
    const armPivot = new THREE.Group();
    armPivot.position.set(0.24, 1.15, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.5, 6), tunicMat);
    arm.position.set(0, -0.18, 0.18);
    arm.rotation.x = Math.PI * 0.35;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 6), darkWoodMat);
    handle.position.set(0, -0.05, 0.42);
    const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.1), ironMat);
    hammerHead.position.set(0, 0.14, 0.42);
    armPivot.add(arm, handle, hammerHead);
    worker.add(torso, head, legL, legR, armPivot);
    group.add(worker);
    workerHammerArms.push(armPivot);
  }

  return { group, workerHammerArms };
}

/** Forest-edge Timber & Lumberjack Cabin with stacked log piles, chopping block with embedded axe, saw horse, and painted signage. */
export function buildLumberjackCabin(textures: GameTextures): LitBuildingResult {
  const group = new THREE.Group();
  const logMat = makeMat(0x6e4a2b, 0.9, 0.02, { map: textures.wood });
  const cutLogMat = makeMat(0xc49a64, 0.85, 0.02);
  const darkWoodMat = makeMat(0x3f2918, 0.92, 0.03);
  const roofMat = makeMat(0x3b4932, 0.92, 0.02, { map: textures.wood });
  const stoneMat = makeMat(0x666b6e, 0.95, 0.02, { map: textures.stone });
  const ironMat = makeMat(0x4a5058, 0.42, 0.78);
  const winMat = new THREE.MeshStandardMaterial({ color: 0x3b352c, emissive: 0xffb347, emissiveIntensity: 0, roughness: 0.4, metalness: 0.1 });
  const windowMats: THREE.MeshStandardMaterial[] = [winMat];
  const lanternLights: THREE.PointLight[] = [];

  // Stone base plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.42, 5.4), stoneMat);
  plinth.position.y = 0.21;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // Main cabin log body
  const body = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.2, 4.9), logMat);
  body.position.y = 2.0;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Front porch & door frame
  const porch = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 1.8), darkWoodMat);
  porch.position.set(0, 0.28, 3.3);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.3, 0.16), darkWoodMat);
  door.position.set(0, 1.55, 2.48);
  for (const px of [-1.4, 1.4]) {
    const pPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.5, 0.18), darkWoodMat);
    pPost.position.set(px, 1.55, 4.0);
    group.add(pPost);
  }
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 2.1), roofMat);
  porchRoof.position.set(0, 2.82, 3.32);
  porchRoof.rotation.x = 0.2;
  porchRoof.castShadow = true;
  group.add(porch, door, porchRoof);

  // Glowing front & side windows
  for (const [wx, wy, wz, ry] of [
    [-2.1, 2.05, 2.48, 0],
    [2.1, 2.05, 2.48, 0],
    [3.44, 2.05, 0, Math.PI * 0.5],
  ]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.1), winMat);
    win.position.set(wx, wy, wz);
    win.rotation.y = ry;
    group.add(win);
  }

  // Steep pitched cabin roof + stone chimney
  const halfSpan = 3.1;
  const rise = 2.05;
  const slopeLen = Math.hypot(halfSpan, rise);
  const ang = Math.atan2(rise, halfSpan);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.24, slopeLen), roofMat);
  roofL.position.set(0, 3.55 + rise * 0.5, -halfSpan * 0.5);
  roofL.rotation.x = -ang;
  roofL.castShadow = true;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.24, slopeLen), roofMat);
  roofR.position.set(0, 3.55 + rise * 0.5, halfSpan * 0.5);
  roofR.rotation.x = ang;
  roofR.castShadow = true;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.26, 0.26), darkWoodMat);
  ridge.position.set(0, 3.55 + rise + 0.08, 0);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.8, 0.85), stoneMat);
  chimney.position.set(-2.3, 4.9, -1.1);
  chimney.castShadow = true;
  group.add(roofL, roofR, ridge, chimney);

  // Visible painted wooden sign: LUMBERJACK & TIMBER
  const signTex = makeWoodSignTexture('LUMBERJACK & TIMBER', 'Logs · Planks · Firewood');
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.9, 0.14),
    [darkWoodMat, darkWoodMat, darkWoodMat, darkWoodMat, new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.72 }), darkWoodMat],
  );
  signBoard.position.set(0, 3.2, 4.18);
  signBoard.castShadow = true;
  group.add(signBoard);

  // Stacked log piles outside left side of cabin
  for (let row = 0; row < 3; row++) {
    const count = 4 - row;
    for (let li = 0; li < count; li++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.2, 8), logMat);
      log.rotation.z = Math.PI * 0.5;
      log.position.set(-4.6, 0.24 + row * 0.41, -0.6 + (li - (count - 1) * 0.5) * 0.52);
      log.castShadow = true;
      group.add(log);
    }
  }
  // Round chopping block + embedded woodcutter axe (front-left)
  const block = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.68, 10), [logMat, cutLogMat, cutLogMat]);
  block.position.set(-3.4, 0.34, 3.2);
  block.castShadow = true;
  const axeHaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.85, 6), darkWoodMat);
  axeHaft.position.set(-3.2, 0.98, 3.2);
  axeHaft.rotation.z = -0.55;
  const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.05), ironMat);
  axeHead.position.set(-3.42, 0.74, 3.2);
  axeHead.rotation.z = -0.55;
  group.add(block, axeHaft, axeHead);

  // Wooden saw horse + fresh sawn plank (front-right)
  const shGroup = new THREE.Group();
  shGroup.position.set(3.8, 0, 2.9);
  const shTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.22), darkWoodMat);
  shTop.position.y = 0.86;
  shGroup.add(shTop);
  for (const lx of [-0.72, 0.72]) {
    for (const sgn of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.98, 0.1), darkWoodMat);
      leg.position.set(lx, 0.45, sgn * 0.22);
      leg.rotation.x = -sgn * 0.28;
      shGroup.add(leg);
    }
  }
  const plank = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 0.48), cutLogMat);
  plank.position.set(0.1, 0.98, 0);
  plank.castShadow = true;
  shGroup.add(plank);
  group.add(shGroup);

  // Warm porch lantern light
  const porchLight = new THREE.PointLight(0xffb85c, 16, 16, 1.5);
  porchLight.position.set(0, 2.55, 4.1);
  group.add(porchLight);
  lanternLights.push(porchLight);

  return { group, windowMats, lanternLights };
}

/** Floating golden guidance arrow for the New Game tutorial sequence. */
export function buildTutorialArrow(): THREE.Group {
  const g = new THREE.Group();
  const goldGlow = new THREE.MeshBasicMaterial({
    color: 0xffd54f,
    depthTest: false,
    transparent: true,
    opacity: 0.96,
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    depthTest: false,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.35, 10), goldGlow);
  shaft.position.y = 1.25;
  shaft.renderOrder = 999;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.22, 10), goldGlow);
  head.rotation.x = Math.PI;
  head.position.y = 0.2;
  head.renderOrder = 999;
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.52, 10.5, 10, 1, true), beamMat);
  beacon.position.y = 5.4;
  beacon.renderOrder = 998;
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.88, 22),
    new THREE.MeshBasicMaterial({
      color: 0xffe082,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      depthTest: false,
    }),
  );
  halo.rotation.x = -Math.PI * 0.5;
  halo.position.y = -0.35;
  halo.renderOrder = 999;
  g.add(beacon, shaft, head, halo);
  g.visible = false;
  return g;
}





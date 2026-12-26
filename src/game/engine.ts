import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SoundEngine } from './audio';
import {
  AnimalPenRig,
  AnimalRig,
  AnimalTroughsRig,
  BannerRig,
  BarracksRig,
  BlacksmithCompoundRig,
  buildAnimal,
  buildAnimalPen,
  buildAnimalTroughs,
  buildArcheryBullseye,
  buildBannerPole,
  buildBarracks,
  buildBirdMesh,
  buildBlacksmithCompound,
  buildButcherStore,
  buildCampfire,
  buildChickenCoop,
  buildDock,
  buildEarlHallInterior,
  buildEarlStable,
  buildEarlTownHouse,
  buildEarlWarship,
  buildFallenLog,
  buildFarmPlot,
  buildFenceSegment,
  buildFishPond,
  buildForestBush,
  buildForestRock,
  buildFpvHands,
  buildGrassTuft,
  buildHarborDockZone,
  buildHarborJetty,
  buildHarborWatchtower,
  buildHarvestBasket,
  buildHorse,
  buildHouseFurnitureMesh,
  buildHouseInterior,
  buildHuntersCabin,
  buildLivestock,
  buildLivestockDisplayPen,
  buildLivestockStall,
  buildLonghouse,
  buildLongship,
  buildMagicScrollMesh,
  buildMarketStall,
  buildNpcCharacter,
  buildOreNode,
  buildPalisadeWall,
  buildPebble,
  buildPineTree,
  buildPlayerHorseStable,
  buildPracticeDummy,
  buildStableBuilding,
  buildStickmanWarrior,
  buildStoneWallSegment,
  buildStreetTorch,
  buildTaskBoard,
  buildTavernBuilding,
  buildTavernInterior,
  buildTravelingMerchantCart,
  buildTreasureChest,
  buildTreeStump,
  buildVillagerHouse,
  buildVisitorBoat,
  buildNpcHarborShip,
  buildWagonRig,
  buildWatchtower,
  buildWell,
  buildWoodpile,
  CampfireRig,
  ChickenCoopRig,
  createMoonPhaseTexture,
  drawMoonPhaseCanvas,
  EarlHallInteriorRig,
  EarlWarshipRig,
  FarmPlotRig,
  FishPondRig,
  FpvHandsRig,
  HarborDockZoneRig,
  HarvestBasketRig,
  HorseRig,
  HouseInteriorRig,
  LivestockDisplayPenRig,
  LivestockRig,
  LongshipRig,
  NpcRig,
  PlayerHorseStableRig,
  SKAGEN_GUARD_UNIFORM,
  StickmanRig,
  TavernInteriorRig,
  TowerLadderSide,
  WagonRig,
  animateHorseGait,
  buildCaveBeast,
  buildCaveChamber,
  buildCaveEntrance,
  buildEaglePostMesh,
  buildEntityFlameGroup,
  buildFireTorchMesh,
  buildGoldenEagleRig,
  buildGungnirMesh,
  buildHoverBladeMesh,
  buildIslandShrineMesh,
  buildLightningBoltMesh,
  buildMjolnirMesh,
  buildOmenRavensGroup,
  buildOmenSunbeamMesh,
  buildWholeBoarMesh,
  BuiltCaveChamber,
  CaveBeastRig,
  createLevelLabelSprite,
  EntityFlameRig,
  GoldenEagleRig,
  updateLevelLabelSprite,
  WatchtowerBuildResult,
} from './models';
import { createGameTextures, GameTextures } from './textures';
import {
  AnimalKind,
  AnimalSex,
  ARMOR_DEFS,
  ArmorId,
  ARROW_BUNDLE_SILVER,
  ARROW_BUNDLE_SIZE,
  BASKET_MAX_ITEMS,
  BattleFormation,
  BattleOrder,
  BAKERY_ITEMS,
  BakeryItemId,
  CROP_BASKET_COST,
  EGG_BASKET_COST,
  createEmptyBakeryItems,
  TAVERN_DINE_MENU,
  TavernDineItemId,
  BIRD_DEFS,
  BirdSpecies,
  BLACKSMITH_OWN_COST,
  BlueprintId,
  BOOTS_DEFS,
  BootsId,
  CameraMode,
  CARGO_WEIGHTS,
  CombatStatKey,
  CombatStats,
  computeEquipmentStatBonuses,
  computeMaxFocus,
  computeMysticalSellValue,
  computeRitualBackfireChance,
  computeScaledNpcCombat,
  computeTier,
  computeVikingRankInfo,
  ContextPrompt,
  ControlMode,
  CookedFoodId,
  COOKING_RECIPES,
  COOP_BUILD_COST,
  COOP_UPGRADES,
  CraftedQuality,
  CraftedWeaponItem,
  createInitialSave,
  CROP_DEFS,
  CROP_TYPES_LIST,
  CropType,
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  DEFAULT_GAME_SETTINGS,
  DEFAULT_HOTBAR_SLOTS,
  DroppedItemSave,
  DroppableItemKey,
  EARL_CHALLENGE_REPUTATION,
  EARL_RAID_COOLDOWN_DAYS,
  EARL_RAID_DURATION_MAX_DAYS,
  EARL_RAID_DURATION_MIN_DAYS,
  EARL_RAID_MIN_AGE,
  EARL_RAID_REQ_STATS,
  EARL_TASKS,
  EarlRaidReport,
  EarlTaskDef,
  EARLSHIP_GOLD_COST,
  EARLSHIP_RENOWN_REQ,
  ENLIST_ARMOR_BONUS,
  ENLIST_STARTER_KITS,
  EnlistKitDef,
  EnlistKitId,
  EventBanner,
  EXOTIC_GOODS,
  ExoticItemId,
  EXTRA_CHEST_COST,
  Faction,
  FISH_DEFS,
  FISH_GROW_DAYS,
  FISH_SPECIES_LIST,
  FISHING_ROD_COST_SILVER,
  FISHING_ROD_MAX_USES,
  FishingState,
  FishSpecies,
  FORGE_BLUEPRINTS,
  FORGE_CRAFTS_PER_RENTAL,
  FORGE_RENTAL_COST,
  FORGE_RENTAL_DURATION_SEC,
  formatAnimalAge,
  formatCalendarDate,
  GamePhase,
  GameSettings,
  GAUNTLETS_DEFS,
  GauntletsId,
  formationXpForNext,
  getAnimalMarketPriceSilver,
  getBlueprintMerchantPrice,
  getCargoUsed,
  getCoopBarrelMax,
  getCoopTier,
  getCropBasketTotal,
  getEnlistedMonthlySalary,
  getHouseMaxStorage,
  getInventorySlotsMax,
  getInventorySlotsUsed,
  getStashSlotsUsed,
  getMaxCargo,
  getNpcLevel,
  getMaxCoopBirds,
  getMaxCoopEggs,
  getMaxCrew,
  getMaxPenAnimals,
  getMaxPondFish,
  getPenBarrelMax,
  getPenTier,
  getPondBarrelMax,
  getPondGrowthMult,
  getPondTier,
  getWagonStorageMax,
  getWeaponRepairCost,
  isRarityRepairable,
  MISC_STASH_WEIGHTS,
  MiscStashKey,
  MYSTICAL_SHOP_WEAPONS,
  MYTHICAL_RELIC_CATALOG,
  TAVERN_LODGING_OPTIONS,
  GraphicsQuality,
  HeirOption,
  HELMET_DEFS,
  HelmetId,
  HORSE_COATS,
  HORSE_GROW_DAYS,
  HORSE_NAMES,
  HORSE_PRICE,
  HORSE_PRICE_SILVER,
  HORSE_STABLE_BUILD_COST,
  WARHORSE_COATS,
  WARHORSE_NAMES,
  WARHORSE_PRICE_SILVER,
  rollMonthlyAnimalMarket,
  HorseGait,
  HorseSave,
  HotbarSlotConfig,
  HOUSE_FURNITURE_DEFS,
  HouseFurnitureType,
  HudSnapshot,
  INITIAL_COMBAT_STATS,
  INITIAL_MASTERY_LEVELS,
  ISLAND_DEFS,
  IslandDef,
  LEATHER_BAG_BONUS_SLOTS,
  LEATHER_BAG_BONUS_WEIGHT,
  LEATHER_BAG_COST,
  LIVESTOCK_DEFS,
  LivestockSave,
  LivestockSpecies,
  MASTERY_KEYS,
  MASTERY_META,
  masteryXpForNext,
  MAX_ARROWS,
  MAX_EXTRA_LEATHER_BAGS,
  MAX_HORSE_SADDLEBAGS,
  MAX_MASTERY_LEVEL,
  MAX_MERCHANT_BLUEPRINTS,
  OffHandItemId,
  SADDLEBAG_BONUS_SLOTS,
  SADDLEBAG_BONUS_WEIGHT,
  SADDLEBAG_COST,
  TASK_BOARD_POOL,
  TASK_BOARD_UNLOCK_REPUTATION,
  TaskBoardEntry,
  EarlVoyageState,
  generateRotatingMerchantStock,
  getWeaponDurabilityDamageMult,
  MERCHANT_STAPLE_ITEMS,
  MerchantStockState,
  ActiveOmenState,
  CAVE_BEAST_DEFS,
  CAVE_LEGENDARY_DROP_CHANCE,
  CAVE_MYTHICAL_DROP_CHANCE,
  CaveBeastKind,
  ALLOY_DEFS,
  AlloyKey,
  ARROW_TYPE_DEFS,
  ARROW_TYPE_LIST,
  ArrowType,
  CaveHudState,
  checkWieldCondition,
  computePlayerBattleLevel,
  createMjolnirItem,
  createMythicRelicItem,
  EAGLE_EVENT_REP_REQ,
  EAGLE_HUNT_DAYS,
  EAGLE_POST_COST,
  EagleHudState,
  getCaveLayersForIsland,
  getThreatColorInfo,
  isMythicRelicItem,
  MAX_HITCHED_HORSES,
  MERGE_RECIPES,
  MergeRecipeId,
  MJOLNIR_LIGHTNING_COOLDOWN,
  MJOLNIR_UNIQUE_ID,
  MYTHIC_BASE_DROP_CHANCE,
  MYTHIC_RELIC_DEFS,
  MYTHIC_SOLO_DROP_CHANCE,
  MythicRelicId,
  PICKAXE_COST,
  SMITH_RUNE_HINT_RANK,
  SpecialArrowType,
  WieldCheckContext,
  MARKET_PRICES,
  MAX_COOP_BIRDS,
  MAX_COOP_EGGS,
  MAX_CREW_FORGED_GEAR,
  MAX_DAILY_TRAINING_PER_STAT,
  MAX_DAILY_TRAINING_TOTAL,
  MAX_GUARD_DOGS,
  MAX_PEN_ANIMALS,
  MAX_POND_FISH,
  MAX_STABLE_HORSES,
  MAX_STAT_LEVEL,
  MERC_DEFS,
  MercType,
  NpcId,
  NpcRequest,
  OCEAN_FISH_SPECIES,
  PEN_BUILD_COST,
  PEN_UPGRADES,
  PIER_FISH_SPECIES,
  POND_BUILD_COST,
  POND_UPGRADES,
  REPUTATION_GAIN_MULT,
  rollWeaponRarity,
  SAVE_STORAGE_KEY,
  SaveState,
  SETTINGS_STORAGE_KEY,
  SHIP_TIERS,
  SHIP_UPGRADE_DEFS,
  ShipUpgradeKey,
  getShipMaxHp,
  getShipSpeedMult,
  getShipUpgradeLevel,
  getForgeStaminaCost,
  getForgeTimeAdvance,
  getForgeWoodFuelCost,
  getForgeXpReward,
  getSmithRankFromXp,
  getSmithTierFromRank,
  SMITH_APPRENTICESHIP_COST,
  SMITH_CREW_BONUS_PER_WEAPON,
  SMITH_INCOME_PER_MIN,
  SMITH_MAX_RANK,
  SMITH_RANK_NAMES,
  SMITH_RANK_XP_TABLE,
  SMITH_RANK_XP_THRESHOLDS,
  SMITH_TRAIN_COSTS,
  SMITH_XP_PER_LEVEL,
  NORSE_RITUAL_DEFS,
  NorseRitualId,
  playerLevelXpForNext,
  SHRINE_BLESSING_DEFS,
  ShrineBlessingKind,
  STAT_KEYS,
  STAT_META,
  statPointsForLevel,
  statXpForNext,
  StashItemKey,
  StashState,
  computeInnRoomRate,
  createInitialInnRooms,
  EMPLOYEE_DEFS,
  EMPLOYEE_NAMES,
  EMPLOYEE_UNLOCK_REPUTATION,
  RankUpMilestone,
  VikingRankId,
  VikingRankInfo,
  EmployeeRole,
  FarmhandOrder,
  getTavernMaxStock,
  HiredEmployeeSave,
  MEAT_DEFS,
  MEAT_SPECIES_LIST,
  MeatSpecies,
  INN_BED_DEFS,
  INN_DECOR_DEFS,
  INN_GUEST_NAMES,
  InnBedTier,
  InnDecorKey,
  InnRoomSave,
  TAVERN_BUY_COST,
  TAVERN_INN_UPGRADE_COST,
  TAVERN_PRICES,
  TAVERN_STORAGE_TIERS,
  TRAINING_HOURS_COST,
  TRAINING_HUNGER_COST,
  TRAINING_MIN_NEED_PCT,
  TRAINING_STAMINA_COST,
  TRAINING_THIRST_COST,
  formatMoney,
  getConsignmentSilver,
  getTotalSilver as calcTotalSilver,
  isEverydaySilverFish,
  migrateWeaponRarity,
  normalizeWallet,
  PondFishSave,
  SEED_WEIGHT,
  SILVER_PER_GOLD,
  BAKERY_ITEM_STASH_WEIGHT,
  COOKED_FOOD_STASH_WEIGHT,
  STANDARD_WEAPON_STASH_WEIGHT,
  STASH_SUPPLY_ITEMS,
  StashSupplyKey,
  UNIQUE_PERK_DEFS,
  UNIQUE_WORLD_FINDS,
  UniquePerkId,
  VILLAGE_NPCS,
  WAGON_TIERS,
  WEAPON_RARITY_DEFS,
  WeaponId,
  WeaponMasteryKey,
  WeaponRarity,
  WEAPONS,
  WORKER_BROKER_NPC_ID,
} from './types';

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecC = new THREE.Vector3();
const _vecTmp = new THREE.Vector3();
const _camTarget = new THREE.Vector3();
const _lookAt = new THREE.Vector3();

interface IslandRuntime {
  def: IslandDef;
  group: THREE.Group;
  banner: BannerRig;
  dockPos: THREE.Vector3;
  dockZone?: HarborDockZoneRig;
  beachPos: THREE.Vector3;
  bannerPos: THREE.Vector3;
  chests: { group: THREE.Group; pos: THREE.Vector3; collected: boolean }[];
  wallsGroup: THREE.Group;
  spawnedGarrison: boolean;
  underAttack: boolean;
}

interface FarmPlotRuntime {
  index: number;
  rig: FarmPlotRig;
  pos: THREE.Vector3;
}

interface AnimalEntity {
  id: number;
  kind: AnimalKind;
  rig: AnimalRig;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  homePos: THREE.Vector3;
  yaw: number;
  hp: number;
  maxHp: number;
  speed: number;
  aggressive: boolean;
  attackTimer: number;
  hitFlash: number;
  wanderTimer: number;
  wanderAngle: number;
  walkPhase: number;
  dead: boolean;
  respawnTimer: number;
  level: number;
  levelSprite?: THREE.Sprite;
  burnTimer?: number;
  burnTickTimer?: number;
  burnFlame?: EntityFlameRig;
  frozenTimer?: number;
  rearTimer?: number;
  rearCooldown?: number;
}

interface LivestockEntity {
  id: string;
  species: LivestockSpecies;
  rig: LivestockRig;
  pos: THREE.Vector3;
  yaw: number;
  wanderTimer: number;
  wanderAngle: number;
  walkPhase: number;
  attackTimer: number;
  hitProxy?: THREE.Mesh;
}

interface HorseEntity {
  id: string;
  rig: HorseRig;
  pos: THREE.Vector3;
  yaw: number;
  walkPhase: number;
  hitProxy: THREE.Mesh;
}

interface ForestTreeEntity {
  id: string;
  group: THREE.Group;
  stump: THREE.Group;
  pos: THREE.Vector3;
  scale: number;
  hp: number;
  maxHp: number;
  felled: boolean;
  fallProgress: number; // 0 standing -> 1 fallen
  fallDir: number;
  shakeTimer: number;
  respawnTimer: number;
  hitProxy: THREE.Mesh;
}

interface UnitEntity {
  id: number;
  faction: Faction;
  type: MercType | 'boss';
  rig: StickmanRig;
  horseRig?: HorseRig;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  yaw: number;
  hp: number;
  maxHp: number;
  damage: number;
  speed: number;
  range: number;
  attackCd: number;
  attackTimer: number;
  swingAnim: number;
  hitFlash: number;
  hasShield: boolean;
  islandId: string | null;
  dead: boolean;
  ragdollTime: number;
  ragdollRotVel: THREE.Vector3;
  walkPhase: number;
  holdPos: THREE.Vector3;
  looted?: boolean;
  hpBar?: THREE.Mesh;
  hpBarFill?: THREE.Mesh;
  level: number;
  defensePct: number;
  labelName: string;
  levelSprite?: THREE.Sprite;
  isEarl?: boolean;
  staggerTimer?: number;
  bleedTimer?: number;
  bleedTickTimer?: number;
  bleedDmg?: number;
  burnTimer?: number;
  burnTickTimer?: number;
  burnFlame?: EntityFlameRig;
  frozenTimer?: number;
}

interface TowerStructure {
  id: string;
  name: string;
  pos: THREE.Vector3;
  baseY: number;
  platformY: number;
  halfW: number;
  halfD: number;
  ladderSide: TowerLadderSide;
  baseEntry: THREE.Vector3;
  topOutside: THREE.Vector3;
  topDeck: THREE.Vector3;
}

interface StuckArrow {
  id: string;
  mesh: THREE.Group;
  pos: THREE.Vector3;
  retrievable: boolean;
  age: number;
  isTarget: boolean;
}

interface ArcheryTargetCollider {
  pos: THREE.Vector3;
  radius: number;
  label: string;
}

interface Projectile {
  mesh: THREE.Object3D;
  trailMesh?: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  faction: Faction;
  damage: number;
  life: number;
  maxLife?: number;
  gravity?: number;
  isPlayerShot?: boolean;
  drawPower?: number;
  bleed?: boolean;
  isFireArrow?: boolean;
  fireFlameRig?: EntityFlameRig;
  isCaveHazard?: boolean;
  isUllrShot?: boolean;
  isEmberDart?: boolean;
  arrowType?: ArrowType;
  isThrownSpear?: boolean;
  thrownSpearRelicId?: string;
  thrownSpearCrit?: boolean;
}

interface Particle {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  scale0: number;
}

interface EnemyShip {
  id: number;
  rig: LongshipRig;
  pos: THREE.Vector3;
  yaw: number;
  hp: number;
  maxHp: number;
  targetIslandId: string | null;
  patrolCenter: THREE.Vector3;
  patrolAngle: number;
  fireTimer: number;
  dead: boolean;
  sinkTimer: number;
}

interface SeaRock {
  x: number;
  z: number;
  r: number;
  mesh: THREE.Group;
}

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function islandHeightAt(def: IslandDef, wx: number, wz: number): number {
  const dx = wx - def.x;
  const dz = wz - def.z;
  const dist = Math.sqrt(dx * dx + dz * dz);
  if (dist >= def.radius + 4) return -2.2;
  const t = Math.max(0, Math.min(1, dist / def.radius));
  const angle = Math.atan2(dz, dx);
  const wobble =
    Math.sin(angle * 3 + def.x * 0.1) * 0.06 + Math.cos(angle * 5 + def.z * 0.1) * 0.04;
  const eff = Math.max(0, t - wobble);
  if (eff > 1) return -2.0;
  const plateau = 1 - Math.pow(eff, 2.55);
  const terrace = eff > 0.78 ? (1 - eff) / 0.22 : 1;
  const h = -0.75 + def.maxHeight * (plateau * 0.6 + terrace * 0.4);
  // Keep starter Skagen center flatter for clean farm plots & market stall
  const microScale = def.isHome && dist < 24 ? 0.12 : 0.3;
  const micro = Math.sin(wx * 0.16) * Math.cos(wz * 0.16) * microScale * (1 - t);
  return Math.max(-1.8, h + micro);
}

function skagenPierDeckY(wx: number, wz: number): number | null {
  let y: number | null = null;
  // Matches buildHarborJetty() placed at (0, 0, 194):
  // Wide cargo quay: Box(28, 1.1, 7.5) at local (0, 0.55, 0) -> top y = 1.10
  if (Math.abs(wx) <= 14.0 && wz >= 190.25 && wz <= 197.75) {
    y = 1.1;
  }
  // Long seaward jetty pier: Box(7.2, 0.9, 24) at local (0, 0.5, 14.5) -> top y = 0.95
  if (Math.abs(wx) <= 3.6 && wz >= 196.5 && wz <= 220.5) {
    y = y === null ? 0.95 : Math.max(y, 0.95);
  }
  // Side mooring spur: Box(11, 0.85, 5.2) at local (-8.5, 0.45, 20.5) -> top y = 0.875
  if (wx >= -14.0 && wx <= -3.0 && wz >= 211.9 && wz <= 217.1) {
    y = y === null ? 0.875 : Math.max(y, 0.875);
  }
  return y;
}

function walkSurfaceHeightAt(def: IslandDef, wx: number, wz: number): number {
  const terrainY = islandHeightAt(def, wx, wz);
  if (def.isHome) {
    const pierY = skagenPierDeckY(wx, wz);
    if (pierY !== null) return Math.max(terrainY, pierY);
  }
  return terrainY;
}

function angleDiff(a: number, b: number): number {
  const raw = b - a;
  if (!Number.isFinite(raw)) return 0;
  const tau = Math.PI * 2;
  return (((raw + Math.PI) % tau) + tau) % tau - Math.PI;
}

export class FjordfallEngine {
  private container: HTMLElement;
  private onHudUpdate: (snapshot: HudSnapshot) => void;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private textures!: GameTextures;
  private audio = new SoundEngine();
  private isSoftwareGl = false;
  private frameId = 0;
  private disposed = false;
  private clock = new THREE.Clock();
  private elapsed = 0;
  private hudEmitTimer = 0;
  private seaAnimTimer = 0;
  private lightCullTimer = 0;
  private readonly lightWorldTmp = new THREE.Vector3();
  private particleMats = new Map<number, THREE.MeshBasicMaterial>();

  // World
  private seaMesh!: THREE.Mesh;
  private seaBaseY!: Float32Array;
  private keyLight!: THREE.DirectionalLight;
  private islands: IslandRuntime[] = [];
  private seaRocks: SeaRock[] = [];
  private enemyShips: EnemyShip[] = [];
  private farmPlots: FarmPlotRuntime[] = [];
  private wellPos = new THREE.Vector3(-85, 0, 4);
  private harborWellPos = new THREE.Vector3(-21, 0, 136);
  private homesteadCampfirePos = new THREE.Vector3(-77, 0, 18);
  private villageCampfirePos = new THREE.Vector3(21, 0, 136);
  private campfires: CampfireRig[] = [];
  private marketPos = new THREE.Vector3(33, 0, 152);
  private livestockMarketPos = new THREE.Vector3(-37, 0, 152);
  private livestockDisplayPenPos = new THREE.Vector3(-49, 0, 152);
  private butcherPos = new THREE.Vector3(65, 0, 154);
  private stablePos = new THREE.Vector3(43, 0, 118);
  private tavernPos = new THREE.Vector3(-43, 0, 98);
  private coopPos = new THREE.Vector3(-73, 0, 38);
  private penPos = new THREE.Vector3(-57, 0, 10);
  private smithPos = new THREE.Vector3(36, 0, 75);
  private earlHallPos = new THREE.Vector3(0, 0, -54);
  private barracksPos = new THREE.Vector3(-45, 0, -52);
  private watchtowerPos = new THREE.Vector3(40, 0, 178);
  private harborWatchtowerWestPos = new THREE.Vector3(-38, 0, 178);
  private earlWatchtowerPos = new THREE.Vector3(-57.5, 0, -32.5);
  private forestOutpostPos = new THREE.Vector3(-58, 0, -90.5);
  private huntersCabinPos = new THREE.Vector3(-58, 0, -99.2);
  private watchtowers: TowerStructure[] = [];
  private towerArchers: StickmanRig[] = [];
  private activeLadderClimb: {
    tower: TowerStructure;
    dir: 'up' | 'down';
    progress: number;
  } | null = null;
  private stuckArrows: StuckArrow[] = [];
  private nextStuckArrowId = 1;
  private islandById = new Map<string, IslandRuntime>();
  private npcProxyById = new Map<string, THREE.Object3D>();
  private lastPondSig = '';
  private pondBreedTimer = 0;
  private lastPondBuilt: boolean | null = null;
  private lastCoopBuilt: boolean | null = null;
  private lastPenTier = 0;
  private lastCoopTier = 0;
  private lastPondTier = 0;
  private lastCoopSig = '';
  private lastWagonSig = '';
  private lastTroughSig = '';
  private lastStableSig = '';
  private lastSmithOwned: boolean | null = null;
  private archeryTargets: ArcheryTargetCollider[] = [];
  private playerHorseStablePos = new THREE.Vector3(-57, 0, -8);
  private taskBoardPos = new THREE.Vector3(-18.5, 0, 148);
  private earlStableHorses: HorseRig[] = [];
  private npcTiedHorses: { rig: HorseRig; phase: number }[] = [];
  private mountedPatrols: {
    horse: HorseRig;
    rider: StickmanRig;
    waypoints: [number, number][];
    wpIndex: number;
    speed: number;
    pos: THREE.Vector3;
    yaw: number;
  }[] = [];
  private skagenTownGroup = new THREE.Group();
  private skagenBarracks: BarracksRig | null = null;
  private familyNpcs: {
    rig: NpcRig;
    homeX: number;
    homeZ: number;
    yardX: number;
    yardZ: number;
    radiusX: number;
    radiusZ: number;
    speed: number;
    phase: number;
    isChild: boolean;
  }[] = [];
  private roadStrollers: {
    rig: NpcRig;
    laneX: number;
    zMin: number;
    zMax: number;
    startHour: number;
    endHour: number;
    speed: number;
    offX: number;
    offZ: number;
    phase: number;
    isChild: boolean;
    dir: 1 | -1;
  }[] = [];
  private livestockDisplayPen: LivestockDisplayPenRig | null = null;
  private streamedIslandId: string | null = null;
  private streamedTownGroup: THREE.Group | null = null;
  private streamedBarracks: BarracksRig | null = null;
  private streamedSmithRig: BlacksmithCompoundRig | null = null;
  private streamedInteractables: THREE.Object3D[] = [];
  private streamedColliders: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [];
  private streamedNpcs: {
    rig: StickmanRig;
    pos: THREE.Vector3;
    homePos: THREE.Vector3;
    yaw: number;
    phase: number;
    speed: number;
    role: string;
    wanderAngle: number;
    wanderTimer: number;
  }[] = [];
  private streamedShrine: { group: THREE.Group; pos: THREE.Vector3; looted: boolean; proxy: THREE.Mesh; shard?: THREE.Mesh } | null = null;
  private skagenShrinePos = new THREE.Vector3(58, 0, -138);
  private skagenShrineShard: THREE.Mesh | null = null;
  private magicScrollPos = new THREE.Vector3(-18, 0, -166);
  private magicScrollRig: { group: THREE.Group; scroll: THREE.Mesh; ring: THREE.Mesh } | null = null;
  private eagleClearingPos = new THREE.Vector3(34, 0, -108);
  private eaglePostPos = new THREE.Vector3(-78, 0, 24);
  private eaglePostMesh: THREE.Group | null = null;
  private injuredEagleRig: GoldenEagleRig | null = null;
  private companionEagleRig: GoldenEagleRig | null = null;
  private eagleBoarMesh: THREE.Group | null = null;
  private eagleDepartingTimer = 0;
  private eagleDepartingStart = new THREE.Vector3();
  private eagleMenuOpen = false;
  private eagleInFlight = false;
  private eagleFlyPos = new THREE.Vector3(-78, 12, 24);
  private eagleFlyYaw = 0;
  private eagleFlyPitch = 0;
  private eagleBank = 0;
  private eagleClimbHeld = false;
  private eagleDiveHeld = false;
  private eagleCarryingPrey: string | null = null;
  private eagleWingPhase = 0;
  private eagleReturnToastShown = false;
  private islandPeaceful = new Map<string, boolean>();
  private arrivalChoiceIslandId: string | null = null;
  private earlChallengeActive = false;
  private playerFocus = 100;
  private runicWardTimer = 0;
  private earlIndoorRig: NpcRig | null = null;
  private playerHorseStableRig!: PlayerHorseStableRig;
  private smithRig: BlacksmithCompoundRig | null = null;
  private coopRig!: ChickenCoopRig;
  private cropBasketRig!: HarvestBasketRig;
  private eggBasketRig!: HarvestBasketRig;
  private cropBasketPos = new THREE.Vector3(-71.8, 0, 4.0);
  private eggBasketPos = new THREE.Vector3(-68.6, 0, 40.2);
  private birdEntities: { id: string; species: BirdSpecies; mesh: THREE.Group; pos: THREE.Vector3; yaw: number; wanderTimer: number; wanderAngle: number; hitProxy?: THREE.Mesh }[] = [];
  private wagonRig!: WagonRig;
  private wagonPos = new THREE.Vector3(-67, 0, 22);
  private wagonYaw = 0;
  private hitchedHorsePos = new THREE.Vector3(-67, 0, 26.05);
  private hitchedHorseYaw = 0;
  private leadRopeMesh!: THREE.Mesh;
  private leadRopeGeo!: THREE.BufferGeometry;
  private wagonReinMeshes: THREE.Mesh[] = [];
  private caravanRopeMeshes: THREE.Mesh[] = [];
  private _ropeStart = new THREE.Vector3();
  private _ropeEnd = new THREE.Vector3();
  private _ropeDir = new THREE.Vector3();
  private _ropeMid = new THREE.Vector3();
  private _ropeSide = new THREE.Vector3();
  private _ropeNormal = new THREE.Vector3();
  private _ropeUp = new THREE.Vector3(0, 1, 0);
  private wagonHitProxy: THREE.Mesh | null = null;
  private horseEntities: HorseEntity[] = [];
  private forestTrees: ForestTreeEntity[] = [];
  private hemiLight!: THREE.HemisphereLight;
  private rimLight!: THREE.DirectionalLight;
  private sunDisc!: THREE.Mesh;
  private moonDisc!: THREE.Mesh;
  private moonTex!: THREE.CanvasTexture;
  private moonCtx!: CanvasRenderingContext2D;
  private lastMoonDay = -1;
  private starField!: THREE.Points;
  private shipBowLight!: THREE.PointLight;
  private nightWindowMats: THREE.MeshStandardMaterial[] = [];
  private nightLights: THREE.PointLight[] = [];
  private streetTorches: { flameMat: THREE.MeshBasicMaterial; light: THREE.PointLight | null }[] = [];
  private streetTorchPositions: THREE.Vector3[] = [];
  private dynamicPointLights: THREE.PointLight[] = [];
  // Prompt 2: Forest Caves, Mjolnir, Torch & Fire Arrows state
  private inCave = false;
  private caveIslandId: string | null = null;
  private caveLayerIndex = 0; // 0-based
  private caveWaveIndex = 0; // 0-based within current layer
  private caveWaveTransitionTimer = 0;
  private caveTotalBeastsInWave = 0;
  private readonly caveOriginZ = -2600;
  private caveChamber: BuiltCaveChamber | null = null;
  private caveReturnPos = new THREE.Vector3(0, 0, 0);
  private caveReturnYaw = 0;
  private caveBeasts: {
    id: number;
    kind: CaveBeastKind;
    name: string;
    level: number;
    rig: CaveBeastRig;
    pos: THREE.Vector3;
    vel: THREE.Vector3;
    yaw: number;
    hp: number;
    maxHp: number;
    damage: number;
    speed: number;
    attackRange: number;
    attackCooldown: number;
    attackTimer: number;
    hitFlash: number;
    dead: boolean;
    ranged: boolean;
    isBoss: boolean;
    burnTimer: number;
    burnTickTimer: number;
    burnFlame?: EntityFlameRig;
    frozenTimer?: number;
    phase: number;
    throwAnim: number;
    strafeSign: number;
  }[] = [];
  private caveTotalBeastsInLayer = 0;
  private caveLayerCleared = false;
  private caveChestLooted = false;
  private skagenCaveEntrancePos = new THREE.Vector3(-18, 0, -168);
  private streamedCaveEntrancePos: THREE.Vector3 | null = null;
  private caveSavedFog: THREE.Fog | THREE.FogExp2 | null = null;
  private holdingTorch: 'none' | 'unlit' | 'lit' = 'none';
  private torchPlanted = false;
  private plantedTorchPos = new THREE.Vector3();
  private plantedTorchYaw = 0;
  private plantedTorchZone = 'skagen';
  private torchMeshRig: {
    group: THREE.Group;
    flame: THREE.Mesh;
    flameRig: EntityFlameRig;
    light: THREE.PointLight;
    setLit: (lit: boolean) => void;
    animate: (time: number, intensityScale?: number) => void;
  } | null = null;
  private arrowIgnited = false;
  private arrowIgnitingTimer = 0;
  private readonly arrowIgnitingDuration = 0.85;
  private activeEmployeeId: string | null = null;
  private burningTargets: { pos: THREE.Vector3; timer: number; flameRig: EntityFlameRig }[] = [];
  private mjolnirLightningCd = 0;
  private mjolnirThrown: {
    active: boolean;
    returning: boolean;
    relicKind: 'mjolnir' | 'gungnir';
    mesh: THREE.Group;
    pos: THREE.Vector3;
    dir: THREE.Vector3;
    traveled: number;
    hitIds: Set<number>;
    pauseTimer: number;
  } | null = null;
  private lightningFxList: { group: THREE.Group; life: number }[] = [];
  private caveRunDefeatedKinds: Set<CaveBeastKind> = new Set();
  private caveEnteredSolo = true;
  private activeOmen: ActiveOmenState | null = null;
  private omenFxList: { group: THREE.Object3D; life: number; maxLife: number; kind: MythicRelicId; wings?: THREE.Object3D[] }[] = [];
  private autonomousBlade: { mesh: THREE.Group; timer: number; attackCd: number; pos: THREE.Vector3 } | null = null;
  private relicAbilityCd = 0;
  private hofundPulseTimer = 0;
  private lightPoolCandidates: {
    x: number;
    y: number;
    z: number;
    distSq: number;
    color: number;
    distance: number;
    decay: number;
    intensity: number;
  }[] = [];
  private lightPoolLastUpdate = -1;
  private readonly skyColNight = new THREE.Color(0x14223b);
  private readonly skyColDawn = new THREE.Color(0xc98b63);
  private readonly skyColDay = new THREE.Color(0x6fa8d1);
  private readonly skyColGolden = new THREE.Color(0xc9a074);
  private readonly skyColSunset = new THREE.Color(0xc96e40);
  private readonly skyColDusk = new THREE.Color(0x2c2b54);
  private readonly skyColTmp = new THREE.Color();
  private visitorBoat!: THREE.Group;
  private visitorBoatState: 'away' | 'arriving' | 'docked' | 'leaving' = 'away';
  private visitorBoatTimer = 30;
  private visitorBoatZ = 295;
  private orikShip: THREE.Group | null = null;
  private orikShipState: 'away' | 'arriving' | 'docked' | 'leaving' = 'docked';
  private orikShipZ = 228;
  private npcHarborShips: { group: THREE.Group; baseX: number; baseZ: number; phase: number; amp: number }[] = [];
  private visitorNpcs: { rig: NpcRig; pos: THREE.Vector3; target: THREE.Vector3; phase: 'to_tavern' | 'dine' | 'to_market' | 'to_dock'; timer: number }[] = [];
  private tavernPatronTimer = 10;
  private oreNodes: { id: string; mesh: THREE.Group; pos: THREE.Vector3; respawnTimer: number }[] = [];
  private woodNodes: { id: string; mesh: THREE.Group; pos: THREE.Vector3; respawnTimer: number }[] = [];
  private penRig!: AnimalPenRig;
  private troughsRig!: AnimalTroughsRig;
  private pondRig!: FishPondRig;
  private pondPos = new THREE.Vector3(-45, 0, 36);
  private houseInterior!: HouseInteriorRig;
  private houseOriginY = 80;
  private houseInteractables: THREE.Object3D[] = [];
  private earlHallInterior!: EarlHallInteriorRig;
  private earlHallOriginY = 120;
  private earlHallInteractables: THREE.Object3D[] = [];
  private tavernInterior!: TavernInteriorRig;
  private tavernOriginY = 160;
  private tavernInteractables: THREE.Object3D[] = [];
  private barkeepRig: NpcRig | null = null;
  private employeeNpcs: { id: string; role: EmployeeRole; rig: NpcRig; pos: THREE.Vector3; target: THREE.Vector3; timer: number; hitProxy?: THREE.Mesh }[] = [];
  private employeeWorkTimer = 4;
  private interactables: THREE.Object3D[] = [];
  private raycaster = new THREE.Raycaster();
  private centerNdc = new THREE.Vector2(0, 0);
  private ghostGroup = new THREE.Group();
  private ghostPos = new THREE.Vector3(0, 80, 0);
  private ghostRotY = 0;
  private ghostValid = false;
  private npcRigs: { id: NpcId; name: string; level: number; rig: NpcRig; pos: THREE.Vector3; basePos: THREE.Vector3; homePos: THREE.Vector3; isTraveling: boolean }[] = [];
  private merchantCart: THREE.Group | null = null;
  private livestockEntities: LivestockEntity[] = [];
  private safeHousePos = new THREE.Vector3();
  private forestCenter = new THREE.Vector3(0, 0, -148);
  private settings: GameSettings = { ...DEFAULT_GAME_SETTINGS };
  private animals: AnimalEntity[] = [];
  private forestRockColliders: { x: number; z: number; r: number }[] = [];
  private homesteadObstacles: { x: number; z: number; r: number; kind: 'building' | 'pond' | 'tree' | 'rock' }[] = [];
  private solidRects: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [];
  private windAngle = Math.PI * 0.35;
  private windTimer = 0;

  // Entities
  private playerShip!: LongshipRig;
  private earlWarships: {
    rig: EarlWarshipRig;
    pos: THREE.Vector3;
    yaw: number;
    phase: number;
    name: string;
    radius: number;
  }[] = [];
  private playerShipPos = new THREE.Vector3(0, 0, 228);
  private playerShipYaw = Math.PI * 0.72;
  private playerShipSpeed = 0;
  private sailSteerSmooth = 0;
  private sailLookOffset = 0;
  private playerShipHp = 140;
  private playerShipMaxHp = 140;
  private shipHitCooldown = 0;

  private playerRig!: StickmanRig;
  private playerHorseRig!: HorseRig;
  private fpvHands!: FpvHandsRig;
  private playerPos = new THREE.Vector3(-48, 4, 34);
  private playerVel = new THREE.Vector3();
  private playerYaw = 0;
  private playerHp = 100;
  private playerMaxHp = 100;
  private playerStamina = 100;
  private playerMaxStamina = 100;
  private playerGrounded = true;
  private playerWalkPhase = 0;
  private playerAttackTimer = 0;
  private playerSwingAnim = 0;
  private torchAttackTimer = 0;
  private torchSwingAnim = 0;
  private torchComboDir: 1 | -1 = 1;
  private thrownSpear: {
    inFlight: boolean;
    lodged: boolean;
    mesh: THREE.Group | null;
    glowRing: THREE.Mesh | null;
    pos: THREE.Vector3;
    zone: string;
    age: number;
    craftedId: string | null;
    relicId?: string;
    damage: number;
  } | null = null;
  private playerHitFlash = 0;
  private dodgeTimer = 0;
  private dodgeDuration = 0.28;
  private dodgeCooldown = 0;
  private dodgeDirX = 0;
  private dodgeDirZ = 0;
  private dodgeTiltSign = 1;
  private blockHeld = false;
  private sprintHeld = false;
  private fpvBlockLerp = 0;
  private fpvBlockRecoil = 0;
  private attackHoldActive = false;
  private attackHoldTime = 0;
  private bowDrawPct = 0;
  private spearChargeActive = false;
  private spearChargeTime = 0;
  private spearChargePct = 0;
  private readonly SPEAR_CHARGE_DURATION = 0.85;
  private bowDrawSfxPlayed = false;
  private bowTwangTimer = 0;
  private bowLastShotPower = 0.6;
  private bowLastShotDraw = 0;
  private bowReloadTimer = 1;
  private bowReloadActive = false;
  private bowNockSfxPlayed = true;
  private swordChargePct = 0;
  private swordComboStep = 0;
  private swordComboResetTimer = 0;
  private shieldDurability = 100;
  private blockPressTimestamp = -10;
  private parryFlash = 0;
  private headshotFlash = 0;
  private fpvPitch = 0;
  private fpvTilt = 0;
  private fpvPunchZ = 0;
  private fpvPunchPitch = 0;
  private fpvPunchYaw = 0;
  private mounted = false;
  private horseGait: HorseGait = 'gallop';
  private drivingWagon = false;
  private wagonSteerSmooth = 0;
  private walkingOnShip = false;
  private voyageFastEnabled = true;
  private voyageTimeScale = 1;
  private voyageSlowReason: string | null = null;
  private lastVoyageSlowReason: string | null = null;
  private voyageDayAccum = 0;
  private voyageRationWarnTimer = 0;
  private shipDeckLocalX = 0;
  private shipDeckLocalZ = -2.35;
  private horseRollLean = 0;
  private horsePitchBob = 0;
  private lastCamPlayerYaw = 0;
  private weapon: WeaponId = 'unarmed';
  private order: BattleOrder = 'follow';
  private formation: BattleFormation = 'shield_wall';
  private armyMoralePlayer = 100;
  private armyMoraleEnemy = 100;
  private enemyRouting = false;
  private inShieldWallStance = false;
  private bloodFlash = 0;
  private sleepFade = 0;
  private sleepFadeHold = 0;
  private readonly dayLengthSeconds = 900; // 15 real-life minutes = 24 in-game hours
  private lastRankId: VikingRankId | null = null;
  private lastRankInfo: VikingRankInfo | null = null;
  private rankUpMilestone: RankUpMilestone | null = null;
  private commandRing!: THREE.Mesh;
  private commandRingTimer = 0;

  private units: UnitEntity[] = [];
  private projectiles: Projectile[] = [];
  private particles: Particle[] = [];
  private nextEntityId = 1;

  // State
  private phase: GamePhase = 'title';
  private mode: ControlMode = 'land';
  private cameraMode: CameraMode = 'first';
  private insideHouse = false;
  private insideEarlHall = false;
  private insideTavern = false;
  private savedOutsidePos = new THREE.Vector3(-85, 4, 18);
  private savedOutsideYaw = 0;
  private placingFurniture: HouseFurnitureType | null = null;
  private fishingState: FishingState = 'idle';
  private fishingTimer = 0;
  private cookingOpen = false;
  private tavernDineOpen = false;
  private pierFishingOpen = false;
  private needsWarningTimer = 0;
  private merchantHere = true;
  private merchantPriceMult = 1.0;
  private merchantVisitCount = 1;
  private merchantStock: MerchantStockState = generateRotatingMerchantStock(1);
  private earlVoyage: {
    active: boolean;
    targetName: string;
    totalDays: number;
    realElapsed: number;
    realDuration: number;
    daysApplied: number;
    startX: number;
    startZ: number;
    startYaw: number;
    escortStartX: number;
    escortStartZ: number;
    escortStartYaw: number;
  } | null = null;
  private brothersFarmhands: { rig: StickmanRig; baseX: number; baseZ: number; radiusX: number; radiusZ: number; phase: number; speed: number }[] = [];
  private brothersAnimals: { rig: LivestockRig; baseY: number; baseYaw: number; phase: number }[] = [];
  private talkingNpcId: NpcId | null = null;
  private lastEarlRaidReport: EarlRaidReport | null = null;
  private combatMeleeHits = 0;
  private combatBlocks = 0;
  private combatHitsTaken = 0;
  private combatDodges = 0;
  private activeIslandId: string | null = 'skagen';
  private villageReturnIslandId: string | null = 'skagen';
  private initialTab: HudSnapshot['initialTab'] = 'market';
  private save: SaveState;
  private droppedMeshes = new Map<string, THREE.Group>();
  private hasExistingSave = false;
  private deathCause = '';
  private diedOfOldAge = false;
  private banner: EventBanner | null = null;
  private bannerTimer = 0;
  private bannerId = 1;
  private shakeTime = 0;
  private shakeStrength = 0;
  private hitstopTimer = 0;
  private raidSpawnTimer = 140;
  private wolfScoutTimer = 165;
  private taxTimer = 0;
  private shipFireTimer = 0;
  private oarSplashTimer = 0;

  // Virtual joystick input (-1..1, y = -1 is up/forward)
  private joyX = 0;
  private joyY = 0;
  private boostHeld = false;

  // Shared particle/projectile geometries & cached combat FX materials (mobile GC safe)
  private particleGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  private arrowGeo = new THREE.CylinderGeometry(0.022, 0.026, 1.28, 6);
  private arrowMat = new THREE.MeshStandardMaterial({ color: 0xb88b58, roughness: 0.72 });
  private arrowTipGeo = new THREE.ConeGeometry(0.05, 0.2, 4);
  private arrowTipMat = new THREE.MeshStandardMaterial({ color: 0xc2ccd6, roughness: 0.28, metalness: 0.85 });
  private arrowFletchGeo = new THREE.BoxGeometry(0.095, 0.024, 0.24);
  private arrowFletchMat = new THREE.MeshStandardMaterial({ color: 0xf2ece0, roughness: 0.86 });
  private arrowFletchAccentMat = new THREE.MeshStandardMaterial({ color: 0xb63f2c, roughness: 0.85 });
  private arrowTrailGeo = new THREE.ConeGeometry(0.042, 1.65, 6, 1, true);
  private arrowTrailMat = new THREE.MeshBasicMaterial({
    color: 0xfff0cc,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private bloodDecalGeo = (() => {
    const g = new THREE.CircleGeometry(0.95, 10);
    g.rotateX(-Math.PI / 2);
    return g;
  })();
  private bloodDecalMat = new THREE.MeshBasicMaterial({
    color: 0x4b0909,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  private bloodBrightMat = new THREE.MeshBasicMaterial({ color: 0xb91c1c });
  private bloodDarkMat = new THREE.MeshBasicMaterial({ color: 0x6b0f0f });
  private sparkMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  private bloodDecals: { mesh: THREE.Mesh; life: number }[] = [];

  // Input state
  private keys = new Set<string>();
  private mouseDownLeft = false;
  private mouseDownRight = false;
  private camYawOffset = 0;
  private draggingCam = false;
  private fpvLookPointerId: number | null = null;
  private lastPointerX = 0;
  private lastPointerY = 0;

  private onKeyDownBound: (e: KeyboardEvent) => void;
  private onKeyUpBound: (e: KeyboardEvent) => void;
  private onPointerDownBound: (e: PointerEvent) => void;
  private onPointerUpBound: (e: PointerEvent) => void;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerCancelBound: (e: PointerEvent) => void;
  private onContextMenuBound: (e: MouseEvent) => void;
  private onResizeBound: () => void;

  constructor(container: HTMLElement, onHudUpdate: (snapshot: HudSnapshot) => void) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;

    const loaded = this.loadSave();
    if (loaded) {
      this.save = loaded;
      this.hasExistingSave = true;
    } else {
      this.save = createInitialSave();
      this.hasExistingSave = false;
    }

    this.arrowGeo.rotateX(Math.PI / 2);
    this.arrowTipGeo.rotateX(Math.PI / 2);
    this.arrowTrailGeo.rotateX(-Math.PI / 2);

    this.onKeyDownBound = (e) => this.handleKeyDown(e);
    this.onKeyUpBound = (e) => this.handleKeyUp(e);
    this.onPointerDownBound = (e) => this.handlePointerDown(e);
    this.onPointerUpBound = (e) => this.handlePointerUp(e);
    this.onPointerMoveBound = (e) => this.handlePointerMove(e);
    this.onPointerCancelBound = (e) => this.handlePointerUp(e);
    this.onContextMenuBound = (e) => e.preventDefault();
    this.onResizeBound = () => this.handleResize();

    this.settings = this.loadSettings();
    this.audio.setVolume(this.settings.volume);
    this.audio.setMuted(this.settings.muted);

    this.initScene();
    this.initDynamicLightPool();
    this.applyGraphicsQuality(this.settings.graphicsQuality);
    this.attachEvents();
    this.recomputePlayerStats();
    this.playerHp = this.playerMaxHp;
    this.playerShipHp = this.playerShipMaxHp;
    this.placePlayerAtSkagenFarm();
    this.emitHud();
    this.startLoop();
  }

  private loadSettings(): GameSettings {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_GAME_SETTINGS };
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      return {
        volume: typeof parsed.volume === 'number' ? THREE.MathUtils.clamp(parsed.volume, 0, 1) : DEFAULT_GAME_SETTINGS.volume,
        muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_GAME_SETTINGS.muted,
        touchSensitivity: typeof parsed.touchSensitivity === 'number' ? THREE.MathUtils.clamp(parsed.touchSensitivity, 0.4, 2.0) : DEFAULT_GAME_SETTINGS.touchSensitivity,
        graphicsQuality: parsed.graphicsQuality === 'low' || parsed.graphicsQuality === 'medium' || parsed.graphicsQuality === 'high' ? parsed.graphicsQuality : DEFAULT_GAME_SETTINGS.graphicsQuality,
      };
    } catch {
      return { ...DEFAULT_GAME_SETTINGS };
    }
  }

  public getSettings(): GameSettings {
    return { ...this.settings };
  }

  public updateSettings(partial: Partial<GameSettings>): void {
    this.settings = { ...this.settings, ...partial };
    if (partial.volume !== undefined) this.audio.setVolume(this.settings.volume);
    if (partial.muted !== undefined) this.audio.setMuted(this.settings.muted);
    if (partial.graphicsQuality !== undefined) this.applyGraphicsQuality(this.settings.graphicsQuality);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // ignore storage errors
    }
    this.emitHud();
  }

  private applyGraphicsQuality(q: GraphicsQuality): void {
    if (!this.renderer) return;
    if (this.isSoftwareGl || q === 'low') {
      this.renderer.setPixelRatio(1);
      this.renderer.shadowMap.enabled = false;
      if (this.keyLight) this.keyLight.castShadow = false;
    } else if (q === 'medium') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.15));
      this.renderer.shadowMap.enabled = true;
      if (this.keyLight) {
        this.keyLight.castShadow = true;
        if (this.keyLight.shadow.mapSize.width !== 512) {
          this.keyLight.shadow.mapSize.set(512, 512);
          this.keyLight.shadow.map?.dispose();
          this.keyLight.shadow.map = null;
        }
      }
    } else {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      if (this.keyLight) {
        this.keyLight.castShadow = true;
        if (this.keyLight.shadow.mapSize.width !== 1024) {
          this.keyLight.shadow.mapSize.set(1024, 1024);
          this.keyLight.shadow.map?.dispose();
          this.keyLight.shadow.map = null;
        }
      }
    }
    this.renderer.shadowMap.needsUpdate = true;
    if (this.scene?.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = q === 'low' ? 0.0027 : q === 'medium' ? 0.0023 : 0.0020;
    }
  }

  private loadSave(): SaveState | null {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SaveState;
      if (!parsed || typeof parsed.gold !== 'number' || !parsed.inventory || !parsed.farmPlots) {
        return null;
      }
      if (!parsed.safeHouse) {
        parsed.safeHouse = { crops: 0, meat: 0, hides: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 };
      }
      if (typeof parsed.penBuilt !== 'boolean') {
        parsed.penBuilt = false;
      }
      if (!Array.isArray(parsed.livestock)) {
        parsed.livestock = [
          {
            id: 'father_pig_1',
            species: 'pig',
            sex: 'female',
            stage: 'baby',
            ageProgress: 0,
            breedCooldown: 0,
          },
        ];
      }
      if (typeof parsed.dayProgress !== 'number') {
        parsed.dayProgress = parsed.ageProgress ?? 0;
      }
      if (!parsed.armor) parsed.armor = 'none';
      if (!Array.isArray(parsed.ownedArmors)) parsed.ownedArmors = ['none'];
      if (typeof parsed.smithApprenticed !== 'boolean') parsed.smithApprenticed = Boolean(parsed.ownsBlacksmith || (parsed.smithLevel ?? 1) > 1);
      if (typeof parsed.smithXp !== 'number' || !Number.isFinite(parsed.smithXp)) parsed.smithXp = 0;
      parsed.smithRank = getSmithRankFromXp(parsed.smithXp);
      parsed.smithLevel = getSmithTierFromRank(parsed.smithRank);
      if (typeof parsed.forgeRentalTimeLeft !== 'number') parsed.forgeRentalTimeLeft = 0;
      if (typeof parsed.forgeCraftsLeft !== 'number') parsed.forgeCraftsLeft = 0;
      if (typeof parsed.ownsBlacksmith !== 'boolean') parsed.ownsBlacksmith = false;
      if (typeof parsed.smithIncomeBank !== 'number') parsed.smithIncomeBank = 0;
      if (typeof parsed.hasRunicBlueprint !== 'boolean') parsed.hasRunicBlueprint = false;
      if (!Array.isArray(parsed.ownedBlueprintIds)) parsed.ownedBlueprintIds = [];
      if (parsed.hasRunicBlueprint && !parsed.ownedBlueprintIds.includes('sunblade')) {
        parsed.ownedBlueprintIds.push('sunblade');
      }
      if (parsed.ownedBlueprintIds.includes('sunblade')) {
        parsed.hasRunicBlueprint = true;
      }
      if (typeof parsed.hasVarangianCloak !== 'boolean') parsed.hasVarangianCloak = false;
      if (typeof parsed.exoticIngots !== 'number') parsed.exoticIngots = 0;
      if (typeof parsed.exoticSpices !== 'number') parsed.exoticSpices = 0;
      if (!Array.isArray(parsed.craftedWeapons)) parsed.craftedWeapons = [];
      if (typeof parsed.equippedCraftedId !== 'string') parsed.equippedCraftedId = null;
      if (typeof parsed.crewForgedCount !== 'number') parsed.crewForgedCount = 0;
      if (typeof parsed.taxMonth !== 'number') parsed.taxMonth = 1;
      if (typeof parsed.taxOwed !== 'number') parsed.taxOwed = 0;
      if (typeof parsed.taxDueDays !== 'number') parsed.taxDueDays = 0;
      if (typeof parsed.taxPaidMonths !== 'number') parsed.taxPaidMonths = 0;
      if (typeof parsed.ownsSkagenTitle !== 'boolean') parsed.ownsSkagenTitle = false;
      if (typeof parsed.shipHullUpgrade !== 'number') parsed.shipHullUpgrade = 0;
      if (typeof parsed.shipCargoUpgrade !== 'number') parsed.shipCargoUpgrade = 0;
      if (typeof parsed.shipSailUpgrade !== 'number') parsed.shipSailUpgrade = 0;
      if (typeof parsed.shipCrewUpgrade !== 'number') parsed.shipCrewUpgrade = 0;
      if (typeof parsed.inventory.ore !== 'number') parsed.inventory.ore = 0;
      if (typeof parsed.inventory.wood !== 'number') parsed.inventory.wood = 2;
      if (typeof parsed.inventory.feed !== 'number') parsed.inventory.feed = 2;
      if (typeof parsed.inventory.fish !== 'number') parsed.inventory.fish = 0;
      if (typeof parsed.inventory.fingerlings !== 'number') parsed.inventory.fingerlings = 0;
      const existingFish = (parsed.inventory.fishBySpecies ?? {}) as Partial<Record<FishSpecies, number>>;
      parsed.inventory.fishBySpecies = {
        perch: existingFish.perch ?? 0,
        trout: existingFish.trout ?? (!parsed.inventory.fishBySpecies ? (parsed.inventory.fish ?? 0) : 0),
        salmon: existingFish.salmon ?? 0,
        char: existingFish.char ?? 0,
        pike: existingFish.pike ?? 0,
        sturgeon: existingFish.sturgeon ?? 0,
        moonfin: existingFish.moonfin ?? 0,
      };
      const existingFing = (parsed.inventory.fingerlingsBySpecies ?? {}) as Partial<Record<FishSpecies, number>>;
      parsed.inventory.fingerlingsBySpecies = {
        perch: existingFing.perch ?? 0,
        trout: existingFing.trout ?? (!parsed.inventory.fingerlingsBySpecies ? (parsed.inventory.fingerlings ?? 0) : 0),
        salmon: existingFing.salmon ?? 0,
        char: existingFing.char ?? 0,
        pike: existingFing.pike ?? 0,
        sturgeon: existingFing.sturgeon ?? 0,
        moonfin: existingFing.moonfin ?? 0,
      };
      if (typeof parsed.safeHouse.ore !== 'number') parsed.safeHouse.ore = 0;
      if (typeof parsed.safeHouse.wood !== 'number') parsed.safeHouse.wood = 0;
      if (typeof parsed.safeHouse.feed !== 'number') parsed.safeHouse.feed = 0;
      if (typeof parsed.safeHouse.fish !== 'number') parsed.safeHouse.fish = 0;
      if (!parsed.safeHouse.seedsByCrop || typeof parsed.safeHouse.seedsByCrop !== 'object') {
        parsed.safeHouse.seedsByCrop = { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 };
      } else {
        for (const ct of CROP_TYPES_LIST) {
          if (typeof parsed.safeHouse.seedsByCrop[ct] !== 'number') parsed.safeHouse.seedsByCrop[ct] = 0;
        }
      }
      if (!Array.isArray(parsed.safeHouse.weapons)) parsed.safeHouse.weapons = [];
      if (!Array.isArray(parsed.safeHouse.standardWeapons)) parsed.safeHouse.standardWeapons = [];
      if (!parsed.safeHouse.cookedFoods || typeof parsed.safeHouse.cookedFoods !== 'object') parsed.safeHouse.cookedFoods = {};
      if (!parsed.safeHouse.bakeryItems || typeof parsed.safeHouse.bakeryItems !== 'object') parsed.safeHouse.bakeryItems = {};
      if (!parsed.safeHouse.fingerlingsBySpecies || typeof parsed.safeHouse.fingerlingsBySpecies !== 'object') {
        parsed.safeHouse.fingerlingsBySpecies = { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 };
      }
      if (typeof parsed.safeHouse.exoticIngots !== 'number') parsed.safeHouse.exoticIngots = 0;
      if (typeof parsed.safeHouse.exoticSpices !== 'number') parsed.safeHouse.exoticSpices = 0;
      if (typeof parsed.safeHouse.meteoricIron !== 'number') parsed.safeHouse.meteoricIron = 0;
      if (typeof parsed.safeHouse.runeSteel !== 'number') parsed.safeHouse.runeSteel = 0;
      if (typeof parsed.safeHouse.dragonBone !== 'number') parsed.safeHouse.dragonBone = 0;
      if (!parsed.wagonStorage) {
        parsed.wagonStorage = {
          crops: 0,
          meat: 0,
          hides: 0,
          eggs: 0,
          feed: 0,
          fish: 0,
          ore: 0,
          wood: 0,
          plunder: 0,
          seedsByCrop: { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 },
          fingerlingsBySpecies: { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 },
          exoticIngots: 0,
          exoticSpices: 0,
          meteoricIron: 0,
          runeSteel: 0,
          dragonBone: 0,
          weapons: [],
          standardWeapons: [],
          cookedFoods: {},
          bakeryItems: {},
        };
      } else {
        if (!parsed.wagonStorage.seedsByCrop || typeof parsed.wagonStorage.seedsByCrop !== 'object') {
          parsed.wagonStorage.seedsByCrop = { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 };
        } else {
          for (const ct of CROP_TYPES_LIST) {
            if (typeof parsed.wagonStorage.seedsByCrop[ct] !== 'number') parsed.wagonStorage.seedsByCrop[ct] = 0;
          }
        }
        if (!Array.isArray(parsed.wagonStorage.weapons)) parsed.wagonStorage.weapons = [];
        if (!Array.isArray(parsed.wagonStorage.standardWeapons)) parsed.wagonStorage.standardWeapons = [];
        if (!parsed.wagonStorage.cookedFoods || typeof parsed.wagonStorage.cookedFoods !== 'object') parsed.wagonStorage.cookedFoods = {};
        if (!parsed.wagonStorage.bakeryItems || typeof parsed.wagonStorage.bakeryItems !== 'object') parsed.wagonStorage.bakeryItems = {};
        if (!parsed.wagonStorage.fingerlingsBySpecies || typeof parsed.wagonStorage.fingerlingsBySpecies !== 'object') {
          parsed.wagonStorage.fingerlingsBySpecies = { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 };
        }
        if (typeof parsed.wagonStorage.exoticIngots !== 'number') parsed.wagonStorage.exoticIngots = 0;
        if (typeof parsed.wagonStorage.exoticSpices !== 'number') parsed.wagonStorage.exoticSpices = 0;
        if (typeof parsed.wagonStorage.meteoricIron !== 'number') parsed.wagonStorage.meteoricIron = 0;
        if (typeof parsed.wagonStorage.runeSteel !== 'number') parsed.wagonStorage.runeSteel = 0;
        if (typeof parsed.wagonStorage.dragonBone !== 'number') parsed.wagonStorage.dragonBone = 0;
      }
      if (typeof parsed.penWater !== 'number') parsed.penWater = 55;
      if (typeof parsed.penFeed !== 'number') parsed.penFeed = 45;
      if (typeof parsed.pondBuilt !== 'boolean') parsed.pondBuilt = false;
      if (typeof parsed.pondTier !== 'number') parsed.pondTier = 1;
      if (typeof parsed.penTier !== 'number') parsed.penTier = 1;
      if (typeof parsed.coopTier !== 'number') parsed.coopTier = 1;
      if (typeof parsed.meteoricIron !== 'number') parsed.meteoricIron = 0;
      if (typeof parsed.runeSteel !== 'number') parsed.runeSteel = 0;
      if (typeof parsed.dragonBone !== 'number') parsed.dragonBone = 0;
      if (!Array.isArray(parsed.lootedShrineIslandIds)) parsed.lootedShrineIslandIds = [];
      if (!parsed.blessedShrineDays || typeof parsed.blessedShrineDays !== 'object') parsed.blessedShrineDays = {};
      if (typeof parsed.lastPrayDay !== 'number' || !Number.isFinite(parsed.lastPrayDay)) parsed.lastPrayDay = 0;
      if (typeof parsed.shrinePrayDays !== 'number' || !Number.isFinite(parsed.shrinePrayDays)) parsed.shrinePrayDays = 0;
      if (typeof parsed.magicScrollRevealed !== 'boolean') parsed.magicScrollRevealed = (parsed.shrinePrayDays ?? 0) >= 28;
      if (typeof parsed.magicUnlocked !== 'boolean') parsed.magicUnlocked = false;
      if (typeof parsed.hunterStorageRented !== 'boolean') parsed.hunterStorageRented = false;
      if (typeof parsed.hunterStorageOverdue !== 'boolean') parsed.hunterStorageOverdue = false;
      if (typeof parsed.hunterStorageNextDueDay !== 'number' || !Number.isFinite(parsed.hunterStorageNextDueDay)) parsed.hunterStorageNextDueDay = 0;
      if (typeof parsed.hunterStorageMeat !== 'number' || !Number.isFinite(parsed.hunterStorageMeat) || parsed.hunterStorageMeat < 0) parsed.hunterStorageMeat = 0;
      if (typeof parsed.hunterStorageHides !== 'number' || !Number.isFinite(parsed.hunterStorageHides) || parsed.hunterStorageHides < 0) parsed.hunterStorageHides = 0;
      if (typeof parsed.lastOrikDay !== 'number' || !Number.isFinite(parsed.lastOrikDay) || parsed.lastOrikDay <= 0) {
        parsed.lastOrikDay = parsed.totalDaysPassed ?? 1;
      }
      if (typeof parsed.orikVisitCount !== 'number' || !Number.isFinite(parsed.orikVisitCount) || parsed.orikVisitCount < 1) {
        parsed.orikVisitCount = 1;
      }
      if (!parsed.eagleEventState) parsed.eagleEventState = 'locked';
      if (!parsed.eagleStatus || parsed.eagleStatus === 'flying') parsed.eagleStatus = 'perched';
      if (typeof parsed.eaglePostBuilt !== 'boolean') parsed.eaglePostBuilt = false;
      if (typeof parsed.eagleGiftPending !== 'boolean') parsed.eagleGiftPending = false;
      if (typeof parsed.eagleBond !== 'number') parsed.eagleBond = 0;
      if (typeof parsed.pondFeed !== 'number') parsed.pondFeed = 50;
      if (!Array.isArray(parsed.pondFish)) parsed.pondFish = [];
      else parsed.pondFish = parsed.pondFish.map((pf) => ({ ...pf, species: pf.species ?? 'trout' }));
      if (typeof parsed.nextRequestCooldown !== 'number') parsed.nextRequestCooldown = 35;
      if (typeof parsed.houseGoldVault !== 'number') parsed.houseGoldVault = 0;
      if (!Array.isArray(parsed.houseItems) || parsed.houseItems.length === 0) {
        parsed.houseItems = [{ id: 'starter_chest', type: 'chest', x: -3.2, z: -2.4, rotY: 0 }];
      }
      if (!Array.isArray(parsed.ownedHouseFurniture)) parsed.ownedHouseFurniture = [];
      if (!parsed.inventory.seedsByCrop) {
        parsed.inventory.seedsByCrop = { wheat: parsed.inventory.seeds ?? 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 };
      }
      if (!parsed.inventory.cropsByType) {
        parsed.inventory.cropsByType = { wheat: parsed.inventory.crops ?? 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 };
      }
      if (typeof parsed.inventory.eggs !== 'number') parsed.inventory.eggs = 0;
      if (typeof parsed.safeHouse.eggs !== 'number') parsed.safeHouse.eggs = 0;
      if (!parsed.selectedSeed) parsed.selectedSeed = 'wheat';
      if (typeof parsed.wagonTier !== 'number') parsed.wagonTier = 0;
      if (!Array.isArray(parsed.wagonAnimalIds)) parsed.wagonAnimalIds = [];
      if (typeof parsed.leadingAnimalId !== 'string') parsed.leadingAnimalId = null;
      if (!Array.isArray(parsed.leadingAnimalIds)) {
        parsed.leadingAnimalIds = parsed.leadingAnimalId ? [parsed.leadingAnimalId] : [];
      }
      parsed.leadingAnimalId = parsed.leadingAnimalIds[0] ?? null;
      if (Array.isArray(parsed.livestock)) {
        for (const a of parsed.livestock) {
          if (parsed.wagonAnimalIds.includes(a.id)) {
            a.transit = 'in_wagon';
            if (!a.transitPurpose) a.transitPurpose = 'to_butcher';
          } else if (parsed.leadingAnimalIds.includes(a.id)) {
            a.transit = 'leading';
            if (!a.transitPurpose) a.transitPurpose = 'to_butcher';
          } else if (!a.transit) {
            a.transit = 'at_pen';
          }
        }
      }
      if (typeof parsed.coopBuilt !== 'boolean') parsed.coopBuilt = false;
      if (!Array.isArray(parsed.coopBirds)) parsed.coopBirds = [];
      if (typeof parsed.coopWater !== 'number') parsed.coopWater = 60;
      if (typeof parsed.coopFeed !== 'number') parsed.coopFeed = 50;
      if (typeof parsed.coopEggs !== 'number') parsed.coopEggs = 0;
      if (typeof parsed.coopHatchTimer !== 'number') parsed.coopHatchTimer = 0;
      if (typeof parsed.silver !== 'number' || !Number.isFinite(parsed.silver)) parsed.silver = 0;
      normalizeWallet(parsed);
      if (!Array.isArray(parsed.consignments)) parsed.consignments = [];
      if (typeof parsed.ownsTavern !== 'boolean') parsed.ownsTavern = false;
      if (typeof parsed.tavernAle !== 'number') parsed.tavernAle = 0;
      if (typeof parsed.tavernFood !== 'number') parsed.tavernFood = 0;
      if (typeof parsed.tavernGoldBank !== 'number') parsed.tavernGoldBank = 0;
      if (typeof parsed.tavernTotalServed !== 'number') parsed.tavernTotalServed = 0;
      if (typeof parsed.tavernInnBuilt !== 'boolean') parsed.tavernInnBuilt = false;
      if (typeof parsed.tavernStorageTier !== 'number') parsed.tavernStorageTier = 0;
      if (!Array.isArray(parsed.innRooms) || parsed.innRooms.length !== 4) {
        parsed.innRooms = createInitialInnRooms();
      }
      if (!Array.isArray(parsed.employees)) parsed.employees = [];
      if (typeof parsed.wagesOwed !== 'number') parsed.wagesOwed = 0;
      if (typeof parsed.lastPayrollMonth !== 'number') {
        parsed.lastPayrollMonth = Math.max(1, parsed.taxMonth ?? 1);
      }
      if (typeof parsed.staffFundSilver !== 'number' || !Number.isFinite(parsed.staffFundSilver) || parsed.staffFundSilver < 0) {
        parsed.staffFundSilver = 0;
      }
      if (typeof parsed.cropBasketBuilt !== 'boolean') parsed.cropBasketBuilt = false;
      if (!parsed.cropBasketItems || typeof parsed.cropBasketItems !== 'object') parsed.cropBasketItems = {};
      if (typeof parsed.eggBasketBuilt !== 'boolean') parsed.eggBasketBuilt = false;
      if (typeof parsed.eggBasketCount !== 'number' || !Number.isFinite(parsed.eggBasketCount) || parsed.eggBasketCount < 0) {
        parsed.eggBasketCount = 0;
      }
      if (typeof parsed.timeOfDay !== 'number' || !Number.isFinite(parsed.timeOfDay)) parsed.timeOfDay = 0.34;
      if (typeof parsed.lastSleptDay !== 'number' || !Number.isFinite(parsed.lastSleptDay)) parsed.lastSleptDay = 0;
      if (typeof parsed.totalDaysPassed !== 'number' || !Number.isFinite(parsed.totalDaysPassed) || parsed.totalDaysPassed < 1) {
        parsed.totalDaysPassed = 1;
      }
      if (typeof parsed.ageProgress !== 'number' || !Number.isFinite(parsed.ageProgress) || parsed.ageProgress < 0) {
        parsed.ageProgress = 0;
      } else if (parsed.ageProgress >= 1) {
        parsed.ageProgress = parsed.ageProgress % 1;
      }
      // Fix saves where the legacy 420s real-time aging timer outpaced the 364-day calendar
      if ((parsed.generation ?? 1) === 1) {
        const calAge = 16 + Math.floor(Math.max(0, parsed.totalDaysPassed - 1) / DAYS_PER_YEAR);
        if (typeof parsed.age !== 'number' || !Number.isFinite(parsed.age) || parsed.age > calAge || parsed.age < 16) {
          parsed.age = calAge;
        }
        parsed.ageProgress = (Math.max(0, parsed.totalDaysPassed - 1) % DAYS_PER_YEAR) / DAYS_PER_YEAR;
      }
      if (!parsed.animalMarket || !parsed.animalMarket.cow || !parsed.animalMarket.warhorse) {
        const calInit = formatCalendarDate(parsed.totalDaysPassed);
        parsed.animalMarket = rollMonthlyAnimalMarket(calInit.month, calInit.month >= 10);
        parsed.animalMarketMonth = calInit.month;
      }
      if (typeof parsed.horseStableBuilt !== 'boolean') parsed.horseStableBuilt = false;
      if (!Array.isArray(parsed.horses)) parsed.horses = [];
      if (parsed.hasHorse && parsed.horses.length === 0) {
        parsed.horses.push({
          id: 'horse_legacy_1',
          name: HORSE_NAMES[0],
          coatColor: HORSE_COATS[0],
          water: 85,
          feed: 85,
          health: 100,
          stamina: 100,
          homeSlot: 0,
        });
      }
      parsed.hasHorse = parsed.horses.length > 0;
      if (typeof parsed.activeHorseId !== 'string') parsed.activeHorseId = parsed.horses[0]?.id ?? null;
      if (typeof parsed.leadingHorseId !== 'string') parsed.leadingHorseId = null;
      if (typeof parsed.hitchedHorseId !== 'string') parsed.hitchedHorseId = null;
      if (!Array.isArray(parsed.hitchedHorseIds)) {
        parsed.hitchedHorseIds = parsed.hitchedHorseId ? [parsed.hitchedHorseId] : [];
      } else {
        parsed.hitchedHorseIds = parsed.hitchedHorseIds.filter((id: unknown) => typeof id === 'string').slice(0, MAX_HITCHED_HORSES);
      }
      parsed.hitchedHorseId = parsed.hitchedHorseIds[0] ?? null;
      if (typeof parsed.hasPickaxe !== 'boolean') parsed.hasPickaxe = false;
      if (!parsed.specialArrows) parsed.specialArrows = { iron: 0, mithril: 0, adamant: 0, lunar: 0, ice: 0 };
      if (!parsed.selectedArrowType) parsed.selectedArrowType = 'standard';
      if (typeof parsed.earlCaveSummonsPending !== 'boolean') parsed.earlCaveSummonsPending = false;
      if (!Array.isArray(parsed.earlCaveRewardedIslandIds)) parsed.earlCaveRewardedIslandIds = [];
      if (typeof parsed.reputation !== 'number') parsed.reputation = 0;
      if (!Array.isArray(parsed.reputationLog)) parsed.reputationLog = [];
      parsed.livestock = parsed.livestock.map((lv) => ({
        ...lv,
        ageDays: typeof lv.ageDays === 'number' ? lv.ageDays : Math.round((lv.ageProgress ?? 0) * LIVESTOCK_DEFS[lv.species].growDays),
      }));
      parsed.coopBirds = parsed.coopBirds.map((cb) => ({
        ...cb,
        ageDays: typeof cb.ageDays === 'number' ? cb.ageDays : Math.round((cb.ageProgress ?? 0) * BIRD_DEFS[cb.species].growDays),
      }));
      parsed.horses = parsed.horses.map((hs) => ({
        ...hs,
        ageDays: typeof hs.ageDays === 'number' ? hs.ageDays : HORSE_GROW_DAYS,
      }));
      if (typeof parsed.hunger !== 'number') parsed.hunger = 100;
      if (typeof parsed.thirst !== 'number') parsed.thirst = 100;
      if (typeof parsed.vigorTimer !== 'number') parsed.vigorTimer = 0;
      if (!parsed.cookedFoods) {
        parsed.cookedFoods = {
          roasted_meat: 0,
          grilled_fish: 0,
          carrot_soup: 0,
          pumpkin_broth: 0,
          viking_stew: 0,
          seafood_chowder: 0,
          boiled_eggs: 0,
          egg_omelette: 0,
          roast_chicken: 0,
          chicken_stew: 0,
        };
      } else {
        if (typeof parsed.cookedFoods.boiled_eggs !== 'number') parsed.cookedFoods.boiled_eggs = 0;
        if (typeof parsed.cookedFoods.egg_omelette !== 'number') parsed.cookedFoods.egg_omelette = 0;
        if (typeof parsed.cookedFoods.roast_chicken !== 'number') parsed.cookedFoods.roast_chicken = 0;
        if (typeof parsed.cookedFoods.chicken_stew !== 'number') parsed.cookedFoods.chicken_stew = 0;
      }
      if (!parsed.bakeryItems) {
        parsed.bakeryItems = createEmptyBakeryItems();
      } else {
        parsed.bakeryItems = { ...createEmptyBakeryItems(), ...parsed.bakeryItems };
      }
      if (!parsed.inventory.fishBySpecies) {
        parsed.inventory.fishBySpecies = { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 };
      } else {
        for (const sp of FISH_SPECIES_LIST) {
          if (typeof parsed.inventory.fishBySpecies[sp] !== 'number') parsed.inventory.fishBySpecies[sp] = 0;
        }
      }
      if (!parsed.inventory.fingerlingsBySpecies) {
        parsed.inventory.fingerlingsBySpecies = { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 };
      } else {
        for (const sp of FISH_SPECIES_LIST) {
          if (typeof parsed.inventory.fingerlingsBySpecies[sp] !== 'number') parsed.inventory.fingerlingsBySpecies[sp] = 0;
        }
      }
      parsed.farmPlots = parsed.farmPlots.map((fp) => ({ ...fp, cropType: fp.cropType ?? 'wheat' }));
      if (typeof parsed.enlisted !== 'boolean') parsed.enlisted = false;
      if (!parsed.stats) parsed.stats = { ...INITIAL_COMBAT_STATS };
      else {
        for (const k of STAT_KEYS) {
          if (typeof parsed.stats[k] !== 'number' || !Number.isFinite(parsed.stats[k])) {
            parsed.stats[k] = INITIAL_COMBAT_STATS[k];
          }
        }
      }
      if (!parsed.statXp) parsed.statXp = { str: 0, def: 0, spd: 0, dex: 0, int: 0 };
      else {
        for (const k of STAT_KEYS) {
          if (typeof parsed.statXp[k] !== 'number' || !Number.isFinite(parsed.statXp[k]) || parsed.statXp[k] < 0) {
            parsed.statXp[k] = 0;
          }
        }
      }
      if (typeof parsed.playerLevel !== 'number' || !Number.isFinite(parsed.playerLevel) || parsed.playerLevel < 1) {
        const legacySum = (parsed.stats.str + parsed.stats.def + parsed.stats.spd + parsed.stats.dex + parsed.stats.int) - 50;
        parsed.playerLevel = Math.max(1, Math.round(1 + Math.max(0, legacySum) * 0.25));
      }
      if (typeof parsed.playerXp !== 'number' || !Number.isFinite(parsed.playerXp) || parsed.playerXp < 0) {
        parsed.playerXp = 0;
      }
      if (typeof parsed.statPoints !== 'number' || !Number.isFinite(parsed.statPoints) || parsed.statPoints < 0) {
        parsed.statPoints = 0;
      }
      if (typeof parsed.formationLevel !== 'number' || !Number.isFinite(parsed.formationLevel) || parsed.formationLevel < 1) {
        parsed.formationLevel = 1;
      }
      if (typeof parsed.formationXp !== 'number' || !Number.isFinite(parsed.formationXp) || parsed.formationXp < 0) {
        parsed.formationXp = 0;
      }
      if (typeof parsed.shrineBlessingUntilDay !== 'number' || !Number.isFinite(parsed.shrineBlessingUntilDay)) {
        parsed.shrineBlessingUntilDay = 0;
      }
      if (typeof parsed.trainingSessionsToday !== 'number') parsed.trainingSessionsToday = 0;
      if (!Array.isArray(parsed.trainedStatsToday)) parsed.trainedStatsToday = [];
      if (!Array.isArray(parsed.trainedMasteriesToday)) parsed.trainedMasteriesToday = [];
      if (!parsed.mastery) parsed.mastery = { ...INITIAL_MASTERY_LEVELS };
      else {
        for (const k of MASTERY_KEYS) {
          if (typeof parsed.mastery[k] !== 'number' || !Number.isFinite(parsed.mastery[k])) {
            parsed.mastery[k] = INITIAL_MASTERY_LEVELS[k];
          }
        }
      }
      if (!parsed.masteryXp) parsed.masteryXp = { sword: 0, archery: 0, shield: 0 };
      else {
        for (const k of MASTERY_KEYS) {
          if (typeof parsed.masteryXp[k] !== 'number' || !Number.isFinite(parsed.masteryXp[k]) || parsed.masteryXp[k] < 0) {
            parsed.masteryXp[k] = 0;
          }
        }
      }
      if (typeof parsed.inventory.arrows !== 'number') parsed.inventory.arrows = 24;
      if (typeof parsed.lastTrainedStat !== 'string') parsed.lastTrainedStat = null;
      if (typeof parsed.consecutiveSameStatDays !== 'number') parsed.consecutiveSameStatDays = 0;
      if (typeof parsed.trainedYesterdayStat !== 'string') parsed.trainedYesterdayStat = null;
      if (typeof parsed.helmet !== 'string') parsed.helmet = 'none';
      if (!Array.isArray(parsed.ownedHelmets)) parsed.ownedHelmets = ['none'];
      if (typeof parsed.boots !== 'string') parsed.boots = 'none';
      if (!Array.isArray(parsed.ownedBoots)) parsed.ownedBoots = ['none'];
      if (typeof parsed.gauntlets !== 'string') parsed.gauntlets = 'none';
      if (!Array.isArray(parsed.ownedGauntlets)) parsed.ownedGauntlets = ['none'];
      if (typeof parsed.joinedEarlParty !== 'boolean') parsed.joinedEarlParty = false;
      if (typeof parsed.extraLeatherBags !== 'number') parsed.extraLeatherBags = 0;
      else parsed.extraLeatherBags = Math.min(MAX_EXTRA_LEATHER_BAGS, Math.max(0, parsed.extraLeatherBags));
      if (typeof parsed.horseSaddlebags !== 'number') parsed.horseSaddlebags = 0;
      else parsed.horseSaddlebags = Math.min(MAX_HORSE_SADDLEBAGS, Math.max(0, parsed.horseSaddlebags));
      if (!Array.isArray(parsed.activeBoardTaskIds) || parsed.activeBoardTaskIds.length === 0) {
        parsed.activeBoardTaskIds = ['tb_timber_pier', 'tb_ore_smith', 'tb_exotic_spice', 'tb_hide_tanner'];
      }
      if (!Array.isArray(parsed.completedBoardTasks)) parsed.completedBoardTasks = [];
      if (typeof parsed.taskBoardDay !== 'number') parsed.taskBoardDay = parsed.totalDaysPassed ?? 1;
      if (typeof parsed.activeEarlTaskId !== 'string') parsed.activeEarlTaskId = null;
      if (!Array.isArray(parsed.completedEarlTaskIds)) parsed.completedEarlTaskIds = [];
      if (typeof parsed.earlTaskStartCount !== 'number' || !Number.isFinite(parsed.earlTaskStartCount)) {
        parsed.earlTaskStartCount = 0;
      }
      if (typeof parsed.offHand !== 'string') parsed.offHand = 'waterskin';
      if (typeof parsed.hasFishingRod !== 'boolean') parsed.hasFishingRod = false;
      if (typeof parsed.fishingRodDurability !== 'number' || !Number.isFinite(parsed.fishingRodDurability)) {
        parsed.fishingRodDurability = parsed.hasFishingRod ? FISHING_ROD_MAX_USES : 0;
      }
      if (!parsed.hasFishingRod || parsed.fishingRodDurability <= 0) {
        parsed.hasFishingRod = false;
        parsed.fishingRodDurability = 0;
        if (parsed.offHand === 'fishing_rod') parsed.offHand = 'waterskin';
      }
      if (!parsed.normalWeaponDurability || typeof parsed.normalWeaponDurability !== 'object') {
        parsed.normalWeaponDurability = {};
      }
      for (const wId of (parsed.unlockedWeapons ?? []) as WeaponId[]) {
        if (wId === 'unarmed') continue;
        const cur = parsed.normalWeaponDurability[wId];
        if (typeof cur !== 'number' || !Number.isFinite(cur) || cur <= 0) {
          parsed.normalWeaponDurability[wId] = WEAPON_RARITY_DEFS.Common.durability;
        }
      }
      if (!Array.isArray(parsed.claimedUniqueIds)) parsed.claimedUniqueIds = [];
      if (Array.isArray(parsed.craftedWeapons)) {
        for (const cw of parsed.craftedWeapons) {
          const r = migrateWeaponRarity(cw.rarity);
          cw.rarity = r;
          const rDef = WEAPON_RARITY_DEFS[r] ?? WEAPON_RARITY_DEFS.Common;
          const prevMax = typeof cw.maxDurability === 'number' && Number.isFinite(cw.maxDurability) && cw.maxDurability > 0
            ? cw.maxDurability
            : rDef.durability;
          const prevCur = typeof cw.durability === 'number' && Number.isFinite(cw.durability)
            ? cw.durability
            : prevMax;
          if (prevMax < rDef.durability) {
            const pct = Math.max(0, Math.min(1, prevCur / prevMax));
            cw.maxDurability = rDef.durability;
            cw.durability = Math.round(rDef.durability * pct);
          } else {
            cw.maxDurability = prevMax;
            cw.durability = Math.max(0, Math.min(prevMax, prevCur));
          }
        }
      }
      if (!parsed.wagonStorage) {
        parsed.wagonStorage = { crops: 0, meat: 0, hides: 0, eggs: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 };
      } else {
        for (const k of ['crops', 'meat', 'hides', 'eggs', 'feed', 'fish', 'ore', 'wood', 'plunder'] as StashItemKey[]) {
          if (typeof parsed.wagonStorage[k] !== 'number') parsed.wagonStorage[k] = 0;
        }
      }
      if (!Array.isArray(parsed.hotbarSlots) || parsed.hotbarSlots.length !== 4) {
        parsed.hotbarSlots = DEFAULT_HOTBAR_SLOTS.map((s) => ({ ...s }));
      }
      if (!Array.isArray(parsed.droppedItems)) parsed.droppedItems = [];
      if (typeof parsed.earlRaidCooldownDays !== 'number') parsed.earlRaidCooldownDays = 0;
      if (typeof parsed.earlRaidsCompleted !== 'number') parsed.earlRaidsCompleted = 0;
      if (typeof parsed.enlistArmorBonus !== 'number' || !Number.isFinite(parsed.enlistArmorBonus)) {
        parsed.enlistArmorBonus = parsed.enlisted ? ENLIST_ARMOR_BONUS : 0;
      }
      if (parsed.enlistKit !== 'bow' && parsed.enlistKit !== 'sword' && parsed.enlistKit !== 'spear_bow') {
        parsed.enlistKit = null;
      }
      if (!parsed.crew || typeof parsed.crew !== 'object') {
        parsed.crew = { shield: 0, berserker: 0, archer: 0, horseman: 0 };
      } else {
        parsed.crew.shield = Number.isFinite(parsed.crew.shield) ? Math.max(0, parsed.crew.shield) : 0;
        parsed.crew.berserker = Number.isFinite(parsed.crew.berserker) ? Math.max(0, parsed.crew.berserker) : 0;
        parsed.crew.archer = Number.isFinite(parsed.crew.archer) ? Math.max(0, parsed.crew.archer) : 0;
        parsed.crew.horseman = Number.isFinite(parsed.crew.horseman) ? Math.max(0, parsed.crew.horseman) : 0;
      }
      if (!parsed.islands || typeof parsed.islands !== 'object') {
        parsed.islands = createInitialSave().islands;
      } else {
        const defaults = createInitialSave().islands;
        for (const id of Object.keys(defaults)) {
          if (!parsed.islands[id]) parsed.islands[id] = { ...defaults[id] };
        }
      }
      return parsed;
    } catch {
      return null;
    }
  }

  private persistSave(): void {
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(this.save));
      this.hasExistingSave = true;
    } catch {
      // ignore storage errors
    }
  }

  public exportSaveJson(): string {
    return JSON.stringify(
      {
        game: 'Fjordfall',
        version: 1,
        exportedAt: new Date().toISOString(),
        save: this.save,
      },
      null,
      2,
    );
  }

  public importSaveJson(rawText: string): { ok: boolean; error?: string } {
    try {
      const parsedRoot = JSON.parse(rawText);
      const candidate = parsedRoot && typeof parsedRoot === 'object' && 'save' in parsedRoot
        ? parsedRoot.save
        : parsedRoot;
      if (!candidate || typeof candidate !== 'object' || typeof candidate.gold !== 'number' || !candidate.inventory || !candidate.farmPlots) {
        return { ok: false, error: 'Invalid save file format. Missing required Fjordfall progress fields.' };
      }
      const prevRaw = localStorage.getItem(SAVE_STORAGE_KEY);
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(candidate));
      const normalized = this.loadSave();
      if (!normalized) {
        if (prevRaw !== null) localStorage.setItem(SAVE_STORAGE_KEY, prevRaw);
        else localStorage.removeItem(SAVE_STORAGE_KEY);
        return { ok: false, error: 'Could not read save data from file.' };
      }
      this.save = normalized;
      this.hasExistingSave = true;
      this.recomputePlayerStats();
      this.playerHp = this.playerMaxHp;
      this.playerStamina = this.playerMaxStamina;
      this.playerShipHp = this.playerShipMaxHp;
      this.earlVoyage = null;
      this.talkingNpcId = null;
      this.syncHorseMeshes();
      this.save.farmPlots.forEach((p, idx) => {
        this.farmPlots[idx]?.rig.setStage(p.stage, p.progress, p.cropType ?? 'wheat');
      });
      this.syncLivestockMeshes();
      this.syncBirdMeshes();
      this.rebuildPlayerRig();
      this.persistSave();
      this.audio.playVictoryFanfare();
      this.showBanner('Save imported successfully!', 'gold', 3.4);
      this.emitHud();
      return { ok: true };
    } catch {
      return { ok: false, error: 'File is not valid JSON.' };
    }
  }

  private initScene(): void {
    this.isSoftwareGl = detectSoftwareWebGL();
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(this.container.clientWidth || window.innerWidth, this.container.clientHeight || window.innerHeight);

    const canvas = this.renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'none';
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.container.appendChild(canvas);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7cb0d4);
    // Horizon fog tuned so rival islands vanish cleanly past open sea without washing out Skagen
    this.scene.fog = new THREE.FogExp2(0x88b8d8, 0.0020);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    // Keep IBL subtle so diffuse terrain, roads, and characters never wash out to white
    this.scene.environmentIntensity = 0.22;
    pmremGenerator.dispose();

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(58, w / h, 0.12, 2400);
    this.camera.position.set(-48, 22, 68);
    this.scene.add(this.camera);

    this.hemiLight = new THREE.HemisphereLight(0xd2e7ff, 0x3b4e30, 0.62);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffe7bd, 1.65);
    this.keyLight.position.set(55, 78, 42);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.width = 1024;
    this.keyLight.shadow.mapSize.height = 1024;
    const d = 65;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.camera.near = 10;
    this.keyLight.shadow.camera.far = 220;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.03;
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    this.rimLight = new THREE.DirectionalLight(0x7ca8ce, 0.38);
    this.rimLight.position.set(-60, 35, -70);
    this.scene.add(this.rimLight);

    this.textures = createGameTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.fpvHands = buildFpvHands(this.textures);
    this.fpvHands.setWeapon(this.weapon);
    this.fpvHands.setGauntlets(this.save.gauntlets ?? 'none');
    this.camera.add(this.fpvHands.group);

    // Moving low-poly Sun, Phase-Accurate Moon & Starfield for dynamic day-night sky
    this.sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(16, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false }),
    );
    this.scene.add(this.sunDisc);

    // Moon starts as Half Moon on Day 1 (phase 0.25) and waxes to Full Moon (0.5) & cycles over 28 days
    const moonAsset = createMoonPhaseTexture(0.25);
    this.moonTex = moonAsset.texture;
    this.moonCtx = moonAsset.ctx;
    this.lastMoonDay = this.save.totalDaysPassed ?? 1;
    this.moonDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 34),
      new THREE.MeshBasicMaterial({
        map: this.moonTex,
        transparent: true,
        fog: false,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    this.scene.add(this.moonDisc);

    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.44 + 0.06;
      const r = 420;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) + 45;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    this.starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xeef5ff, size: 3.2, transparent: true, opacity: 0.0, fog: false }),
    );
    this.scene.add(this.starField);

    this.buildClouds();
    this.buildSea();
    this.buildIslands();
    this.buildSkagenLifeSim();
    this.buildSeaRocks();

    this.commandRing = new THREE.Mesh(
      new THREE.RingGeometry(1.4, 2.05, 24),
      new THREE.MeshBasicMaterial({
        color: 0xe6b547,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      }),
    );
    this.commandRing.rotation.x = -Math.PI / 2;
    this.scene.add(this.commandRing);

    // Player ship moored at Skagen south harbor pier (visible even before purchase)
    this.playerShip = buildLongship(this.textures, true, Math.max(0, this.getTotalCrew()));
    const shipScale = this.save.hasShip ? SHIP_TIERS[this.save.shipLevel - 1].scale : 0.78;
    this.playerShip.group.scale.setScalar(shipScale);
    this.playerShip.updateShipUpgrades(
      this.save.shipLevel,
      this.save.shipHullUpgrade ?? 0,
      this.save.shipCargoUpgrade ?? 0,
      this.save.shipSailUpgrade ?? 0,
      this.save.shipCrewUpgrade ?? 0,
    );
    this.playerShipPos.set(0, 0, 228);
    this.playerShipYaw = Math.PI * 0.72;
    this.playerShip.group.position.copy(this.playerShipPos);
    this.playerShip.group.rotation.y = this.playerShipYaw;
    // Bow lantern glowing warmly while sailing at night
    this.shipBowLight = new THREE.PointLight(0xffb85c, 0, 20, 1.4);
    this.shipBowLight.position.set(0, 2.5, 5.2);
    const bowLanternMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.36, 0.28),
      new THREE.MeshBasicMaterial({ color: 0xffd26b }),
    );
    bowLanternMesh.position.set(0, 2.35, 5.1);
    this.playerShip.group.add(this.shipBowLight, bowLanternMesh);
    this.scene.add(this.playerShip.group);

    // 2 massive Earl warships moored flanking Skagen harbor (clear of pier, player ship & visitor lane)
    const earlFleetDefs = [
      { name: "Njord's Pride", x: 38, z: 236, yaw: Math.PI * 0.24, scale: 1.04, phase: 0.0 },
      { name: "Skagen's Fang", x: -44, z: 240, yaw: -Math.PI * 0.26, scale: 0.96, phase: 1.9 },
    ];
    this.earlWarships = [];
    for (const fd of earlFleetDefs) {
      const ws = buildEarlWarship(this.textures);
      ws.group.scale.setScalar(fd.scale);
      const pos = new THREE.Vector3(fd.x, 0, fd.z);
      ws.group.position.copy(pos);
      ws.group.rotation.y = fd.yaw;
      this.scene.add(ws.group);
      this.nightLights.push(...ws.lanternLights);
      this.earlWarships.push({
        rig: ws,
        pos,
        yaw: fd.yaw,
        phase: fd.phase,
        name: fd.name,
        radius: 10.5 * fd.scale,
      });
    }

    this.playerRig = this.createPlayerRig();
    this.scene.add(this.playerRig.group);

    this.playerHorseRig = buildHorse(this.textures, 0x5c3e26);
    this.playerHorseRig.group.visible = false;
    this.scene.add(this.playerHorseRig.group);

    this.wagonRig = buildWagonRig(this.textures);
    this.wagonRig.group.position.copy(this.wagonPos);
    this.wagonRig.setState(this.save.wagonTier ?? 0, 0, (this.save.wagonAnimalIds ?? []).length);
    this.scene.add(this.wagonRig.group);
    this.hitchedHorsePos.set(
      this.wagonPos.x + Math.sin(this.wagonYaw) * 4.05,
      this.wagonPos.y,
      this.wagonPos.z + Math.cos(this.wagonYaw) * 4.05,
    );
    this.hitchedHorseYaw = this.wagonYaw;
    // Dynamic thin braided curved rope mesh (10 lengthwise segments x 5 radial sides, zero GC updates!)
    const ropeSegs = 10;
    const ropeRadSegs = 5;
    const ropeVerts = (ropeSegs + 1) * (ropeRadSegs + 1);
    const ropePositions = new Float32Array(ropeVerts * 3);
    const ropeUvs = new Float32Array(ropeVerts * 2);
    const ropeIndices: number[] = [];
    for (let i = 0; i <= ropeSegs; i++) {
      for (let j = 0; j <= ropeRadSegs; j++) {
        const vi = i * (ropeRadSegs + 1) + j;
        ropeUvs[vi * 2] = j / ropeRadSegs;
        ropeUvs[vi * 2 + 1] = (i / ropeSegs) * 8;
        if (i < ropeSegs && j < ropeRadSegs) {
          const a = vi;
          const b = vi + ropeRadSegs + 1;
          const c = b + 1;
          const d = a + 1;
          ropeIndices.push(a, b, d, b, c, d);
        }
      }
    }
    this.leadRopeGeo = new THREE.BufferGeometry();
    this.leadRopeGeo.setAttribute('position', new THREE.BufferAttribute(ropePositions, 3));
    this.leadRopeGeo.setAttribute('uv', new THREE.BufferAttribute(ropeUvs, 2));
    this.leadRopeGeo.setIndex(ropeIndices);
    const ropeTexCanvas = document.createElement('canvas');
    ropeTexCanvas.width = 32;
    ropeTexCanvas.height = 64;
    const rCtx = ropeTexCanvas.getContext('2d');
    if (rCtx) {
      rCtx.fillStyle = '#a8814a';
      rCtx.fillRect(0, 0, 32, 64);
      rCtx.strokeStyle = '#6f5027';
      rCtx.lineWidth = 4;
      for (let y = -16; y < 80; y += 16) {
        rCtx.beginPath();
        rCtx.moveTo(0, y);
        rCtx.lineTo(32, y + 16);
        rCtx.stroke();
      }
      rCtx.strokeStyle = '#d4b379';
      rCtx.lineWidth = 2;
      for (let y = -16; y < 80; y += 16) {
        rCtx.beginPath();
        rCtx.moveTo(0, y + 7);
        rCtx.lineTo(32, y + 23);
        rCtx.stroke();
      }
    }
    const ropeTex = new THREE.CanvasTexture(ropeTexCanvas);
    ropeTex.colorSpace = THREE.SRGBColorSpace;
    ropeTex.wrapS = THREE.RepeatWrapping;
    ropeTex.wrapT = THREE.RepeatWrapping;
    const ropeMat = new THREE.MeshStandardMaterial({
      map: ropeTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    this.leadRopeMesh = new THREE.Mesh(this.leadRopeGeo, ropeMat);
    this.leadRopeMesh.visible = false;
    this.leadRopeMesh.castShadow = false;
    this.leadRopeMesh.frustumCulled = false;
    this.scene.add(this.leadRopeMesh);
    // Pool of dynamic world-space leather reins & harness traces connecting wagon to up to 4 hitched horses!
    const darkLeatherMat = new THREE.MeshStandardMaterial({ color: 0x4b2e19, roughness: 0.78, metalness: 0.08 });
    const traceLeatherMat = new THREE.MeshStandardMaterial({ color: 0x332014, roughness: 0.85, metalness: 0.05 });
    for (let r = 0; r < MAX_HITCHED_HORSES * 4; r++) {
      const geo = new THREE.BufferGeometry();
      const segs = 8;
      const radSegs = 5;
      const posArr = new Float32Array((segs + 1) * (radSegs + 1) * 3);
      const idxs: number[] = [];
      for (let i = 0; i < segs; i++) {
        for (let j = 0; j < radSegs; j++) {
          const vi = i * (radSegs + 1) + j;
          const b = vi + radSegs + 1;
          idxs.push(vi, b, vi + 1, b, b + 1, vi + 1);
        }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      geo.setIndex(idxs);
      const isTrace = r % 4 >= 2;
      const mesh = new THREE.Mesh(geo, isTrace ? traceLeatherMat : darkLeatherMat);
      mesh.visible = false;
      mesh.castShadow = false;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.wagonReinMeshes.push(mesh);
    }
    // Pool of dynamic braided hemp ropes for chaining livestock behind player in an on-foot caravan
    for (let r = 0; r < 12; r++) {
      const geo = new THREE.BufferGeometry();
      const segs = 8;
      const radSegs = 5;
      const posArr = new Float32Array((segs + 1) * (radSegs + 1) * 3);
      const idxs: number[] = [];
      for (let i = 0; i < segs; i++) {
        for (let j = 0; j < radSegs; j++) {
          const vi = i * (radSegs + 1) + j;
          const b = vi + radSegs + 1;
          idxs.push(vi, b, vi + 1, b, b + 1, vi + 1);
        }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      geo.setIndex(idxs);
      const mesh = new THREE.Mesh(geo, ropeMat);
      mesh.visible = false;
      mesh.castShadow = false;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.caravanRopeMeshes.push(mesh);
    }
    this.syncDroppedBundleMeshes();

    this.spawnEnemyShip(new THREE.Vector3(380, 0, -190), null);
    this.spawnEnemyShip(new THREE.Vector3(-410, 0, -220), null);

    // Position sun, moon, sky, fog, and lanterns before first render (prevents sun/moon sphere sitting at origin on title screen)
    this.updateDayNightCycle(0);
    // Avoid synchronous renderer.compile() across the whole town at boot, which can stall the main thread on first load.
  }

  private getHelmetForTier(): 'none' | 'cap' | 'steel' | 'horns' | 'crown' {
    const tier = computeTier(this.save);
    if (tier === 'King') return 'crown';
    if (tier === 'Jarl') return 'horns';
    if (tier === 'Captain' || tier === 'Sailor') return 'steel';
    if (tier === 'Hunter') return 'cap';
    return 'none';
  }

  private createPlayerRig(): StickmanRig {
    const tier = computeTier(this.save);
    const tunicOverride =
      tier === 'Farmer' ? 0x7c6a4a : tier === 'Hunter' ? 0x4b6a46 : undefined;
    return buildStickmanWarrior(this.textures, {
      faction: 'player',
      helmet: this.getHelmetForTier(),
      weapon: this.weapon,
      hasShield: this.weapon === 'sword',
      scale: 1.06,
      isPlayer: true,
      tunicOverride,
      gauntlets: this.save.gauntlets ?? 'none',
    });
  }

  private rebuildPlayerRig(): void {
    const oldGroup = this.playerRig.group;
    const parent = oldGroup.parent;
    const pos = oldGroup.position.clone();
    const rot = oldGroup.rotation.clone();
    const vis = oldGroup.visible;
    if (parent) parent.remove(oldGroup);
    this.disposeObject3D(oldGroup);
    this.playerRig = this.createPlayerRig();
    this.playerRig.group.position.copy(pos);
    this.playerRig.group.rotation.copy(rot);
    this.playerRig.group.visible = vis;
    this.playerRig.shadow.visible = !this.mounted;
    this.fpvHands?.setGauntlets(this.save.gauntlets ?? 'none');
    (parent ?? this.scene).add(this.playerRig.group);
  }

  private placePlayerAtSkagenFarm(): void {
    const skagen = this.islands[0];
    this.mode = 'land';
    this.activeIslandId = 'skagen';
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.streamIslandTown('skagen');
    this.playerPos.set(-69, islandHeightAt(skagen.def, -69, 14), 14);
    this.playerYaw = Math.PI * 0.5;
    this.savedOutsidePos.set(-85, islandHeightAt(skagen.def, -85, 18), 18);
    this.savedOutsideYaw = Math.PI * 0.5;
    this.playerRig.group.visible = this.cameraMode !== 'first';
    this.playerRig.group.position.copy(this.playerPos);
    this.playerRig.group.rotation.y = this.playerYaw;
    this.fpvHands.group.visible = this.cameraMode === 'first';
  }

  private buildClouds(): void {
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xeef3f7,
      roughness: 0.98,
      metalness: 0,
      transparent: true,
      opacity: 0.86,
      fog: true,
    });
    const spots = [
      [-260, 128, -320],
      [110, 136, -390],
      [340, 122, -160],
      [-360, 130, 50],
      [240, 126, 250],
      [-150, 134, 310],
    ];
    for (const [x, y, z] of spots) {
      const c = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(11 + (i % 2) * 5, 1), cloudMat);
        puff.scale.set(1.55, 0.48, 1.05);
        puff.position.set((i - 1.5) * 12, (i % 2) * 2.5, (i % 3) * 3.5);
        c.add(puff);
      }
      c.position.set(x, y, z);
      this.scene.add(c);
    }
  }

  private buildSea(): void {
    const geo = new THREE.PlaneGeometry(3400, 3400, 40, 40);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    this.seaBaseY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      this.seaBaseY[i] = pos.getY(i);
    }
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0x266380,
      roughness: 0.24,
      metalness: 0.16,
      flatShading: true,
    });
    this.seaMesh = new THREE.Mesh(geo, seaMat);
    this.seaMesh.receiveShadow = true;
    this.scene.add(this.seaMesh);

    const bed = new THREE.Mesh(
      new THREE.PlaneGeometry(3800, 3800),
      new THREE.MeshBasicMaterial({ color: 0x133548 }),
    );
    bed.rotation.x = -Math.PI / 2;
    bed.position.y = -2.4;
    this.scene.add(bed);
  }

  private buildIslands(): void {
    const sandColor = new THREE.Color(0xc2a878);
    const dirtColor = new THREE.Color(0x8d6f49);
    const cliffColor = new THREE.Color(0x5c6469);

    for (const def of ISLAND_DEFS) {
      const saveIsland = this.save.islands[def.id];
      const group = new THREE.Group();

      // Clean flat-shaded low-poly grass surface
      const segs = def.isHome ? 44 : 26;
      const size = (def.radius + 10) * 2;
      const geo = new THREE.PlaneGeometry(size, size, segs, segs);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      const colors = new Float32Array(pos.count * 3);
      const grassCol = new THREE.Color(def.color);
      const tmp = new THREE.Color();

      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const lz = pos.getZ(i);
        const wx = def.x + lx;
        const wz = def.z + lz;
        const h = islandHeightAt(def, wx, wz);
        pos.setY(i, h);

        if (h < 1.2) {
          tmp.copy(sandColor);
        } else if (h > def.maxHeight * 0.8) {
          tmp.copy(grassCol).lerp(cliffColor, 0.2);
        } else {
          tmp.copy(grassCol);
          const tint = (Math.sin(wx * 0.08 + wz * 0.06) * 0.5 + 0.5) * 0.12 - 0.05;
          tmp.offsetHSL(0.015 * tint, 0, tint * 0.65);
        }

        // Wide enlarged Viking coastal trading town dirt road network (Harbor Markets -> Craft Zone -> Earl's Compound -> Forest!)
        if (def.isHome && h >= 1.15) {
          const onMainHarborRoad = Math.abs(lx) < 12.6 && lz > -56 && lz < def.radius * 0.94;
          const onWestKingsroadPlaza = lx > -35.5 && lx < 12.6 && lz > -24.5 && lz < 86.5;
          const onForestTrail = Math.abs(lx) < 7.2 && lz > -182 && lz < -56;
          const onWestHomesteadRoad = Math.abs(lz - 20) < 4.2 && lx > -95 && lx < 12;
          const onHarborMarketPlaza = Math.abs(lz - 152) < 10 && lx > -61 && lx < 79;
          const onHarborSquare = Math.abs(lz - 136) < 6 && lx > -31 && lx < 31;
          const onEastCraftRoad = Math.abs(lz - 78) < 4.0 && lx > 6 && lx < 95;
          const onHarborCross = Math.abs(lz - 118) < 3.8 && lx > -55 && lx < 59;
          const onBarracksCourt = lx > -69 && lx < -32 && lz > -38 && lz < -8;
          const onEarlCourt = Math.abs(lx) < 33 && lz > -76 && lz < -22;
          if (onMainHarborRoad || onWestKingsroadPlaza || onForestTrail || onWestHomesteadRoad || onHarborMarketPlaza || onHarborSquare || onEastCraftRoad || onHarborCross || onBarracksCourt || onEarlCourt) {
            tmp.copy(dirtColor);
          }
          // Slightly deeper moss inside the far northern hunting woods
          if (lz < -92 && h >= 1.4 && !onForestTrail) {
            tmp.lerp(new THREE.Color(0x3a5d2e), 0.35);
          }
        }

        const distNorm = Math.sqrt(lx * lx + lz * lz) / def.radius;
        if (distNorm > 0.82 && h >= 1.2) tmp.lerp(sandColor, 0.36);
        colors[i * 3] = tmp.r;
        colors[i * 3 + 1] = tmp.g;
        colors[i * 3 + 2] = tmp.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();

      const terrain = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.94,
          metalness: 0.0,
          flatShading: true,
        }),
      );
      terrain.position.set(def.x, 0, def.z);
      terrain.receiveShadow = true;
      group.add(terrain);

      // Scatter crisp low-poly grass tufts & pebbles
      const tuftCount = def.isHome ? 76 : 26;
      for (let k = 0; k < tuftCount; k++) {
        const a = (k * 2.3999) + def.x * 0.1;
        const r = def.radius * (0.15 + ((k * 17) % 100) * 0.0068);
        const tx = def.x + Math.cos(a) * r;
        const tz = def.z + Math.sin(a) * r;
        const ty = islandHeightAt(def, tx, tz);
        if (ty < 1.35) continue;
        if (def.isHome && Math.hypot(tx + 50, tz - 34) < 16) continue;
        if (def.isHome && Math.hypot(tx - 56, tz - 26) < 18) continue;
        if (k % 3 === 0) {
          const pebble = buildPebble(0.75 + (k % 4) * 0.3);
          pebble.position.set(tx, ty - 0.02, tz);
          pebble.rotation.y = k;
          group.add(pebble);
        } else {
          const tuft = buildGrassTuft(k % 2 === 0 ? 0x4b7434 : 0x5c893c);
          tuft.position.set(tx, ty - 0.04, tz);
          tuft.rotation.y = k * 1.4;
          group.add(tuft);
        }
      }

      // Dock pointing outward toward sea (Skagen uses its custom buildHarborJetty instead)
      const dockAngle = def.dockAngle;
      if (!def.isHome) {
        const dockX = def.x + Math.cos(dockAngle) * (def.radius - 2);
        const dockZ = def.z + Math.sin(dockAngle) * (def.radius - 2);
        const dock = buildDock(this.textures);
        dock.position.set(dockX, 0, dockZ);
        dock.rotation.y = Math.atan2(Math.cos(dockAngle), Math.sin(dockAngle));
        group.add(dock);
      }

      const dockTipPos = new THREE.Vector3(
        def.x + Math.cos(dockAngle) * (def.radius + 14),
        0,
        def.z + Math.sin(dockAngle) * (def.radius + 14),
      );
      const beachPos = new THREE.Vector3(
        def.x + Math.cos(dockAngle) * (def.radius * 0.84),
        islandHeightAt(
          def,
          def.x + Math.cos(dockAngle) * (def.radius * 0.84),
          def.z + Math.sin(dockAngle) * (def.radius * 0.84),
        ),
        def.z + Math.sin(dockAngle) * (def.radius * 0.84),
      );

      // Territory Banner Pole (inside Earl's Town House compound on Skagen!)
      const bOffX = def.isHome ? -14 : def.x;
      const bOffZ = def.isHome ? -28 : def.z;
      const bannerPos = new THREE.Vector3(bOffX, islandHeightAt(def, bOffX, bOffZ), bOffZ);
      const banner = buildBannerPole(saveIsland.owner);
      banner.group.position.copy(bannerPos);
      group.add(banner.group);

      // Longhouses — Player's Safe House sits closer to the main road inside fenced homestead (-88, 18)
      // Outer islands stream their buildings/barracks/watchtower dynamically via streamIslandTown()!
      if (def.isHome) {
        const safeHouseBuilding = buildLonghouse(this.textures, 'player');
        safeHouseBuilding.position.set(-95, islandHeightAt(def, -95, 18) - 0.15, 18);
        safeHouseBuilding.rotation.y = Math.PI * 0.5;
        this.skagenTownGroup.add(safeHouseBuilding);

        // Long wooden harbor jetty + quay along south shore (z = 194..218)
        const jetty = buildHarborJetty(this.textures);
        jetty.position.set(0, 0, 194);
        group.add(jetty);
      }

      // Fort walls
      const wallsGroup = new THREE.Group();
      for (let w = 0; w < 8; w++) {
        const a = (w / 8) * Math.PI * 2;
        if (Math.abs(angleDiff(dockAngle, a)) < 0.42) continue;
        const wr = def.radius * 0.58;
        const wx = def.x + Math.cos(a) * wr;
        const wz = def.z + Math.sin(a) * wr;
        const seg = buildStoneWallSegment(this.textures, 14);
        seg.position.set(wx, islandHeightAt(def, wx, wz) - 0.25, wz);
        seg.rotation.y = Math.atan2(def.x - wx, def.z - wz);
        wallsGroup.add(seg);
      }
      wallsGroup.visible = saveIsland.fortLevel > 0;
      group.add(wallsGroup);

      // Dense Northern Hunting Forest (trees, berry bushes, moss rocks, fallen logs) with clear wide trails!
      if (def.isHome) {
        this.forestRockColliders = [];
        const forestClearings: [number, number, number][] = [
          [0, -148, 13], [-36, -144, 9], [34, -144, 9], [-14, -168, 9], [-24, -128, 8], [26, -128, 8], [-48, -156, 9], [42, -158, 9],
          [-45, -120, 14], // Hunter's Cabin rear trail opening into the north forest
        ];
        const inClearing = (fx: number, fz: number) => {
          if (Math.abs(fx) < 8.0 && fz > -186) return true; // Main hunting trail
          if (Math.abs(fz + 144) < 5.2 && Math.abs(fx) < 62) return true; // Cross trail
          for (const [cx, cz, cr] of forestClearings) {
            if (Math.hypot(fx - cx, fz - cz) < cr) return true;
          }
          return false;
        };

        // 132 dense interactive low-poly pine trees pushed north behind palisade (z: -118..-190)
        this.forestTrees = [];
        let placedTrees = 0;
        for (let t = 0; t < 340 && placedTrees < 132; t++) {
          const h1 = Math.sin(t * 127.1 + 311.7) * 43758.5453;
          const h2 = Math.sin(t * 269.5 + 183.3) * 43758.5453;
          const u = h1 - Math.floor(h1);
          const v = h2 - Math.floor(h2);
          const fx = -152 + u * 304;
          const fz = -118 - v * 72;
          if (Math.hypot(fx, fz) > 196) continue;
          if (inClearing(fx, fz)) continue;
          const ty = islandHeightAt(def, fx, fz);
          if (ty < 1.15) continue;
          const sc = 0.88 + ((t * 17) % 7) * 0.11;
          const tree = buildPineTree(sc);
          tree.position.set(fx, ty - 0.18, fz);
          tree.rotation.y = (t * 1.618) * Math.PI * 2;
          this.skagenTownGroup.add(tree);
          const stump = buildTreeStump(sc);
          stump.position.set(fx, ty - 0.12, fz);
          stump.visible = false;
          this.skagenTownGroup.add(stump);
          const treeId = `ftree_${placedTrees}`;
          const hitProxy = new THREE.Mesh(
            new THREE.CylinderGeometry(1.15 * sc, 1.25 * sc, 6.0 * sc, 6),
            new THREE.MeshBasicMaterial({ visible: false }),
          );
          hitProxy.position.set(fx, ty + 2.6 * sc, fz);
          hitProxy.userData.interact = {
            key: 'Tap',
            label: 'Cut Timber',
            shortLabel: 'Cut',
            action: 'cut_tree',
            targetId: treeId,
            maxDist: 7.2,
          };
          this.skagenTownGroup.add(hitProxy);
          this.forestTrees.push({
            id: treeId,
            group: tree,
            stump,
            pos: new THREE.Vector3(fx, ty, fz),
            scale: sc,
            hp: 3,
            maxHp: 3,
            felled: false,
            fallProgress: 0,
            fallDir: (t * 2.13) % (Math.PI * 2),
            shakeTimer: 0,
            respawnTimer: 0,
            hitProxy,
          });
          placedTrees++;
        }

        // 74 wild berry bushes & undergrowth pushed north behind palisade (z: -116..-186)
        let placedBushes = 0;
        for (let b = 0; b < 180 && placedBushes < 74; b++) {
          const h1 = Math.sin(b * 419.2 + 91.7) * 43758.5453;
          const h2 = Math.sin(b * 157.3 + 219.1) * 43758.5453;
          const u = h1 - Math.floor(h1);
          const v = h2 - Math.floor(h2);
          const fx = -142 + u * 284;
          const fz = -116 - v * 70;
          if (Math.hypot(fx, fz) > 194) continue;
          if (Math.abs(fx) < 6.5 && fz > -182) continue;
          const ty = islandHeightAt(def, fx, fz);
          if (ty < 1.1) continue;
          const bush = buildForestBush(0.75 + (b % 4) * 0.18, b % 3 === 0);
          bush.position.set(fx, ty - 0.08, fz);
          bush.rotation.y = b * 0.9;
          this.skagenTownGroup.add(bush);
          placedBushes++;
        }

        // 32 moss-capped boulders pushed north behind palisade
        let placedRocks = 0;
        for (let r = 0; r < 80 && placedRocks < 32; r++) {
          const h1 = Math.sin(r * 743.1 + 57.3) * 43758.5453;
          const h2 = Math.sin(r * 313.7 + 441.2) * 43758.5453;
          const u = h1 - Math.floor(h1);
          const v = h2 - Math.floor(h2);
          const fx = -138 + u * 276;
          const fz = -120 - v * 66;
          if (Math.hypot(fx, fz) > 190 || inClearing(fx, fz)) continue;
          const ty = islandHeightAt(def, fx, fz);
          if (ty < 1.15) continue;
          const sc = 0.85 + (r % 4) * 0.28;
          const rock = buildForestRock(sc);
          rock.position.set(fx, ty - 0.15, fz);
          rock.rotation.y = r * 1.4;
          this.skagenTownGroup.add(rock);
          this.forestRockColliders.push({ x: fx, z: fz, r: 1.05 * sc });
          placedRocks++;
        }

        // 16 fallen mossy logs pushed north behind palisade
        for (let l = 0; l < 16; l++) {
          const h1 = Math.sin(l * 521.4 + 13.7) * 43758.5453;
          const h2 = Math.sin(l * 241.9 + 89.2) * 43758.5453;
          const u = h1 - Math.floor(h1);
          const v = h2 - Math.floor(h2);
          const fx = -126 + u * 252;
          const fz = -122 - v * 58;
          if (Math.hypot(fx, fz) > 186 || Math.abs(fx) < 9) continue;
          const ty = islandHeightAt(def, fx, fz);
          if (ty < 1.2) continue;
          const log = buildFallenLog(0.8 + (l % 3) * 0.16);
          log.position.set(fx, ty - 0.08, fz);
          log.rotation.y = l * 0.72;
          this.skagenTownGroup.add(log);
        }

        // Rim trees framing west/east horizons (outside homestead & markets)
        const rimTrees: [number, number][] = [
          [-164, 24], [-156, 72], [-140, 118], [156, 22], [154, 72], [142, 120], [-156, -24], [154, -24],
        ];
        rimTrees.forEach(([fx, fz], idx) => {
          const ty = islandHeightAt(def, fx, fz);
          if (ty < 1.2) return;
          const tree = buildPineTree(1.1 + (idx % 2) * 0.25);
          tree.position.set(fx, ty - 0.15, fz);
          this.skagenTownGroup.add(tree);
        });
      } else {
        const treeCount = 16 + def.tier * 3;
        for (let t = 0; t < treeCount; t++) {
          const a = (t / treeCount) * Math.PI * 2 + 0.25;
          if (Math.abs(angleDiff(dockAngle, a)) < 0.35) continue;
          const r = def.radius * (0.62 + ((t * 17) % 10) * 0.016);
          const tx = def.x + Math.cos(a) * r;
          const tz = def.z + Math.sin(a) * r;
          const ty = islandHeightAt(def, tx, tz);
          if (ty < 1.15) continue;
          const tree = buildPineTree(1.0 + (t % 3) * 0.2);
          tree.position.set(tx, ty - 0.15, tz);
          tree.rotation.y = t * 1.1;
          group.add(tree);
        }
      }

      // Treasure chests
      const chests: IslandRuntime['chests'] = [];
      for (let c = 0; c < saveIsland.chestsLeft; c++) {
        const ca = dockAngle + Math.PI * 0.55 + (c / Math.max(1, saveIsland.chestsLeft)) * Math.PI * 1.25;
        const cr = def.radius * (0.28 + (c % 2) * 0.18);
        const cx = def.x + Math.cos(ca) * cr;
        const cz = def.z + Math.sin(ca) * cr;
        const cy = islandHeightAt(def, cx, cz);
        const chest = buildTreasureChest(this.textures);
        chest.position.set(cx, cy, cz);
        chest.rotation.y = ca + Math.PI * 0.5;
        group.add(chest);
        chests.push({ group: chest, pos: new THREE.Vector3(cx, cy, cz), collected: false });
      }

      const dockZone = buildHarborDockZone(def.isHome ? 10.5 : 8.5);
      if (def.isHome) {
        dockZone.group.position.set(-10, 0, 224.5);
      } else {
        dockZone.group.position.set(dockTipPos.x, 0, dockTipPos.z);
      }
      this.scene.add(dockZone.group);

      this.scene.add(group);
      const islandRuntime: IslandRuntime = {
        def,
        group,
        banner,
        dockPos: def.isHome ? new THREE.Vector3(-10, 0, 224.5) : dockTipPos,
        dockZone,
        beachPos: def.isHome ? new THREE.Vector3(0, 0.95, 214) : beachPos,
        bannerPos,
        chests,
        wallsGroup,
        spawnedGarrison: false,
        underAttack: false,
      };
      this.islands.push(islandRuntime);
      this.islandById.set(def.id, islandRuntime);
    }
  }

  private buildSkagenLifeSim(): void {
    const skagen = this.islands[0].def;
    this.scene.add(this.skagenTownGroup);
    this.solidRects = [];
    this.campfires = [];
    const addSolidRect = (cx: number, cz: number, w: number, d: number) => {
      this.solidRects.push({ minX: cx - w * 0.5, maxX: cx + w * 0.5, minZ: cz - d * 0.5, maxZ: cz + d * 0.5 });
    };

    // 1. PLAYER'S ENCLOSED HOMESTEAD — West of widened Kingsroad (x: -107..-35, z: -18..52)
    const plotCoords: [number, number][] = [
      [-79, 0], [-75, 0], [-79, 4], [-75, 4], [-79, 8], [-75, 8],
    ];
    this.farmPlots = [];
    plotCoords.forEach(([px, pz], idx) => {
      const py = islandHeightAt(skagen, px, pz);
      const rig = buildFarmPlot();
      const state = this.save.farmPlots[idx] ?? { stage: 'empty', progress: 0, cropType: 'wheat' };
      rig.setStage(state.stage, state.progress, state.cropType ?? 'wheat');
      rig.group.position.set(px, py - 0.04, pz);
      this.skagenTownGroup.add(rig.group);
      this.farmPlots.push({ index: idx, rig, pos: new THREE.Vector3(px, py, pz) });
    });

    // Homestead Water Well (-85, 4) — drink directly to restore Thirst & fill bucket!
    const wx = -85;
    const wz = 4;
    const wy = islandHeightAt(skagen, wx, wz);
    const well = buildWell(this.textures);
    well.position.set(wx, wy - 0.08, wz);
    this.skagenTownGroup.add(well);
    this.wellPos.set(wx, wy, wz);

    // Harbor Square Water Well (-21, 136) — second drinking/refill well near markets
    const hwy = islandHeightAt(skagen, this.harborWellPos.x, this.harborWellPos.z);
    const harborWell = buildWell(this.textures);
    harborWell.position.set(this.harborWellPos.x, hwy - 0.08, this.harborWellPos.z);
    this.skagenTownGroup.add(harborWell);
    this.harborWellPos.y = hwy;

    // Homestead Cooking Campfire (-77, 18) & Harbor Cooking Campfire (21, 136)
    const cf1Y = islandHeightAt(skagen, this.homesteadCampfirePos.x, this.homesteadCampfirePos.z);
    const cf1 = buildCampfire(this.textures);
    cf1.group.position.set(this.homesteadCampfirePos.x, cf1Y - 0.05, this.homesteadCampfirePos.z);
    this.skagenTownGroup.add(cf1.group);
    this.homesteadCampfirePos.y = cf1Y;
    this.campfires.push(cf1);

    const cf2Y = islandHeightAt(skagen, this.villageCampfirePos.x, this.villageCampfirePos.z);
    const cf2 = buildCampfire(this.textures);
    cf2.group.position.set(this.villageCampfirePos.x, cf2Y - 0.05, this.villageCampfirePos.z);
    this.skagenTownGroup.add(cf2.group);
    this.villageCampfirePos.y = cf2Y;
    this.campfires.push(cf2);

    // Safe House door interact point (-88, 18) — NO outdoor chest! (Chests live inside the cabin!)
    const sx = -88;
    const sz = 18;
    const sy = islandHeightAt(skagen, sx, sz);
    this.safeHousePos.set(sx, sy, sz);

    // Animal Pen (-57, 10) + Troughs (-57, 15.2)
    const penX = -57;
    const penZ = 10;
    const penY = islandHeightAt(skagen, penX, penZ);
    this.penRig = buildAnimalPen(this.textures);
    this.penRig.group.position.set(penX, penY - 0.04, penZ);
    this.penRig.setBuilt(this.save.penBuilt);
    this.penRig.setTier(getPenTier(this.save));
    this.skagenTownGroup.add(this.penRig.group);
    this.penPos.set(penX, penY, penZ);
    this.syncLivestockMeshes();

    this.troughsRig = buildAnimalTroughs(this.textures);
    const trY = islandHeightAt(skagen, penX, penZ + 5.2);
    this.troughsRig.group.position.set(penX, trY - 0.04, penZ + 5.2);
    this.troughsRig.setTier(getPenTier(this.save));
    this.troughsRig.setLevels(this.save.penWater, this.save.penFeed, getPenBarrelMax(this.save));
    this.skagenTownGroup.add(this.troughsRig.group);

    // Fish Pond (-86, 36)
    const pndY = islandHeightAt(skagen, this.pondPos.x, this.pondPos.z);
    this.pondRig = buildFishPond(this.textures);
    this.pondRig.group.position.set(this.pondPos.x, pndY - 0.04, this.pondPos.z);
    this.pondRig.setBuilt(this.save.pondBuilt);
    this.pondRig.setTier(getPondTier(this.save));
    this.skagenTownGroup.add(this.pondRig.group);
    this.pondPos.y = pndY;

    // Chicken Coop (-114, 38) — rotated 180 degrees to face properly
    const cpY = islandHeightAt(skagen, this.coopPos.x, this.coopPos.z);
    this.coopRig = buildChickenCoop(this.textures);
    this.coopRig.group.position.set(this.coopPos.x, cpY - 0.04, this.coopPos.z);
    this.coopRig.group.rotation.y = Math.PI;
    this.coopRig.setBuilt(this.save.coopBuilt);
    this.coopRig.setTier(getCoopTier(this.save));
    this.coopRig.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, getCoopBarrelMax(this.save));
    this.skagenTownGroup.add(this.coopRig.group);
    this.coopPos.y = cpY;
    this.syncBirdMeshes();

    // Crop Harvest Basket (right beside the 6 crop plots, 200 crop limit)
    const cbY = islandHeightAt(skagen, this.cropBasketPos.x, this.cropBasketPos.z);
    this.cropBasketRig = buildHarvestBasket(this.textures, 'crop');
    this.cropBasketRig.group.position.set(this.cropBasketPos.x, cbY - 0.03, this.cropBasketPos.z);
    this.cropBasketRig.setBuilt(Boolean(this.save.cropBasketBuilt));
    this.cropBasketRig.setCount(getCropBasketTotal(this.save), BASKET_MAX_ITEMS);
    this.skagenTownGroup.add(this.cropBasketRig.group);
    this.cropBasketPos.y = cbY;

    // Straw Egg Basket (right beside the Chicken Coop, 200 egg limit)
    const ebY = islandHeightAt(skagen, this.eggBasketPos.x, this.eggBasketPos.z);
    this.eggBasketRig = buildHarvestBasket(this.textures, 'egg');
    this.eggBasketRig.group.position.set(this.eggBasketPos.x, ebY - 0.03, this.eggBasketPos.z);
    this.eggBasketRig.setBuilt(Boolean(this.save.eggBasketBuilt));
    this.eggBasketRig.setCount(this.save.eggBasketCount ?? 0, BASKET_MAX_ITEMS);
    this.skagenTownGroup.add(this.eggBasketRig.group);
    this.eggBasketPos.y = ebY;

    // Buildable Player Horse Stable (-98, -8)
    const phsY = islandHeightAt(skagen, this.playerHorseStablePos.x, this.playerHorseStablePos.z);
    this.playerHorseStableRig = buildPlayerHorseStable(this.textures);
    this.playerHorseStableRig.group.position.set(this.playerHorseStablePos.x, phsY - 0.08, this.playerHorseStablePos.z);
    this.playerHorseStableRig.setBuilt(this.save.horseStableBuilt);
    this.skagenTownGroup.add(this.playerHorseStableRig.group);
    this.playerHorseStablePos.y = phsY;
    this.syncHorseMeshes();

    // 2. HARBOR MARKET DISTRICT (All market stalls clustered right off the pier for arriving boats!)
    const my = islandHeightAt(skagen, this.marketPos.x, this.marketPos.z);
    const stall = buildMarketStall(this.textures);
    stall.position.set(this.marketPos.x, my - 0.08, this.marketPos.z);
    stall.rotation.y = -Math.PI * 0.5;
    this.skagenTownGroup.add(stall);
    const stall2 = buildMarketStall(this.textures);
    stall2.position.set(43, islandHeightAt(skagen, 43, 154) - 0.08, 154);
    stall2.rotation.y = -0.35;
    this.skagenTownGroup.add(stall2);
    this.marketPos.y = my;

    // Livestock Market Stall (-30, 152) + Visual Display Pen (-42, 152) right by Harbor!
    const ly = islandHeightAt(skagen, this.livestockMarketPos.x, this.livestockMarketPos.z);
    const lvStall = buildLivestockStall(this.textures);
    lvStall.position.set(this.livestockMarketPos.x, ly - 0.08, this.livestockMarketPos.z);
    lvStall.rotation.y = Math.PI * 0.5;
    this.skagenTownGroup.add(lvStall);
    this.livestockMarketPos.y = ly;

    const dpY = islandHeightAt(skagen, this.livestockDisplayPenPos.x, this.livestockDisplayPenPos.z);
    this.livestockDisplayPen = buildLivestockDisplayPen(this.textures);
    this.livestockDisplayPen.group.position.set(this.livestockDisplayPenPos.x, dpY - 0.05, this.livestockDisplayPenPos.z);
    this.skagenTownGroup.add(this.livestockDisplayPen.group);

    // Butcher Store at Harbor East (58, 154)
    const btY = islandHeightAt(skagen, this.butcherPos.x, this.butcherPos.z);
    const butcherStall = buildButcherStore(this.textures);
    butcherStall.position.set(this.butcherPos.x, btY - 0.08, this.butcherPos.z);
    butcherStall.rotation.y = -Math.PI * 0.5;
    this.skagenTownGroup.add(butcherStall);
    this.butcherPos.y = btY;

    // Blacksmith Compound (36, 75) — Enlarged Forge Hall pushed forward facing Kingsroad gate
    const bsY = islandHeightAt(skagen, this.smithPos.x, this.smithPos.z);
    this.smithRig = buildBlacksmithCompound(this.textures);
    this.smithRig.group.position.set(this.smithPos.x, bsY - 0.1, this.smithPos.z);
    this.smithRig.group.rotation.y = -Math.PI * 0.42;
    this.smithRig.setOwned(this.save.ownsBlacksmith);
    this.skagenTownGroup.add(this.smithRig.group);
    this.smithPos.y = bsY;

    // Horse & Wagon Stable (36, 118)
    const stY = islandHeightAt(skagen, this.stablePos.x, this.stablePos.z);
    const stableBuild = buildStableBuilding(this.textures);
    stableBuild.group.position.set(this.stablePos.x, stY - 0.08, this.stablePos.z);
    stableBuild.group.rotation.y = -Math.PI * 0.5;
    this.skagenTownGroup.add(stableBuild.group);
    this.stablePos.y = stY;
    this.nightWindowMats.push(...stableBuild.windowMats);
    this.nightLights.push(...stableBuild.lanternLights);

    // Ownable Mead Hall Tavern (-36, 98)
    const tvY = islandHeightAt(skagen, this.tavernPos.x, this.tavernPos.z);
    const tavernBuild = buildTavernBuilding(this.textures);
    tavernBuild.group.position.set(this.tavernPos.x, tvY - 0.08, this.tavernPos.z);
    tavernBuild.group.rotation.y = Math.PI * 0.5;
    this.skagenTownGroup.add(tavernBuild.group);
    this.tavernPos.y = tvY;
    this.nightWindowMats.push(...tavernBuild.windowMats);
    this.nightLights.push(...tavernBuild.lanternLights);

    // 3. EARL'S TOWN HOUSE pushed back north into dedicated fenced compound (0, -56)
    const ehY = islandHeightAt(skagen, this.earlHallPos.x, this.earlHallPos.z);
    const earlHallBuild = buildEarlTownHouse(this.textures);
    earlHallBuild.group.position.set(this.earlHallPos.x, ehY - 0.12, this.earlHallPos.z);
    this.skagenTownGroup.add(earlHallBuild.group);
    this.earlHallPos.y = ehY;
    this.nightWindowMats.push(...earlHallBuild.windowMats);
    this.nightLights.push(...earlHallBuild.lanternLights);

    // 6 UNIFIED TOWN GUARD SOLDIERS stationed outside widened Earl's Compound Gate & Town House Doors
    const outerGuardPositions: [number, number, number][] = [
      [-15.6, -22.2, 0],
      [15.6, -22.2, 0],
      [-7.5, -31.5, 0],
      [7.5, -31.5, 0],
      [-7.5, -45.5, 0],
      [7.5, -45.5, 0],
      // 2 Guards stationed at the Barracks Back Doorway facing north into the forest
      [-47.6, -94.2, Math.PI],
      [-42.4, -94.2, Math.PI],
    ];
    for (const [gx, gz, gyaw] of outerGuardPositions) {
      const gy = islandHeightAt(skagen, gx, gz);
      const guard = buildStickmanWarrior(this.textures, { ...SKAGEN_GUARD_UNIFORM });
      guard.group.position.set(gx, gy, gz);
      guard.group.rotation.y = gyaw;
      this.skagenTownGroup.add(guard.group);
    }

    // 6 UNIFIED SKAGEN HARBOR GUARDS stationed along the pier gate, docks & market square
    const harborGuardPositions: [number, number, number][] = [
      [-5.4, 192.6, Math.PI],
      [5.4, 192.6, Math.PI],
      [-15.5, 176, Math.PI * 0.85],
      [15.5, 176, -Math.PI * 0.85],
      [-22.0, 160, Math.PI * 0.5],
      [22.0, 160, -Math.PI * 0.5],
    ];
    for (const [gx, gz, gyaw] of harborGuardPositions) {
      const pierY = skagenPierDeckY(gx, gz);
      const gy = pierY !== null ? pierY : walkSurfaceHeightAt(skagen, gx, gz);
      const guard = buildStickmanWarrior(this.textures, { ...SKAGEN_GUARD_UNIFORM });
      guard.group.position.set(gx, gy, gz);
      guard.group.rotation.y = gyaw;
      this.skagenTownGroup.add(guard.group);
    }

    // 3B. ENLARGED SKAGEN BARRACKS & DRILLING GARRISON INSIDE JOINED EARL COMPOUND (-45, -52)
    const brY = islandHeightAt(skagen, this.barracksPos.x, this.barracksPos.z);
    this.skagenBarracks = buildBarracks(this.textures, 'kingdom', { enlarged: true, unifiedGuardUniform: true });
    this.skagenBarracks.group.position.set(this.barracksPos.x, brY - 0.1, this.barracksPos.z);
    this.skagenTownGroup.add(this.skagenBarracks.group);
    this.barracksPos.y = brY;

    // Courtyard stone walkway linking Earl's Town House steps directly to the enlarged Barracks parade ground
    const walkMat = new THREE.MeshStandardMaterial({ color: 0x706c64, roughness: 0.94, metalness: 0.02, map: this.textures.stone });
    const courtyardWalk = new THREE.Mesh(new THREE.BoxGeometry(32, 0.16, 4.2), walkMat);
    courtyardWalk.position.set(-19, ehY - 0.02, -45.5);
    courtyardWalk.receiveShadow = true;
    this.skagenTownGroup.add(courtyardWalk);

    // 3C. EARL'S 6-HORSE ROYAL STABLE inside east side of joined compound (28.5, -52)
    const esX = 28.5;
    const esZ = -52;
    const esY = islandHeightAt(skagen, esX, esZ);
    const earlStable = buildEarlStable(this.textures);
    earlStable.group.position.set(esX, esY - 0.06, esZ);
    this.skagenTownGroup.add(earlStable.group);
    this.earlStableHorses = earlStable.horses;
    addSolidRect(esX + 2.6, esZ, 1.4, 21.8); // back wall solid collider

    // 3D. HARBOR TASK BOARD right by the market square (-18.5, 148)
    const tbY = islandHeightAt(skagen, this.taskBoardPos.x, this.taskBoardPos.z);
    const taskBoard = buildTaskBoard(this.textures);
    taskBoard.position.set(this.taskBoardPos.x, tbY - 0.04, this.taskBoardPos.z);
    taskBoard.rotation.y = Math.PI * 0.25;
    this.skagenTownGroup.add(taskBoard);
    this.taskBoardPos.y = tbY;
    addSolidRect(this.taskBoardPos.x, this.taskBoardPos.z, 2.8, 1.2);

    // 3E. NPC & MERCHANT TIED HORSES near homes and stalls
    this.npcTiedHorses = [];
    const tiedHorseSpots: { x: number; z: number; yaw: number; coat: number }[] = [
      { x: 25.5, z: 147, yaw: -1.4, coat: 0x7c5533 }, // Astrid / Market
      { x: 24.5, z: 69.5, yaw: -1.45, coat: 0x3b2c22 },  // Torvald / Blacksmith
      { x: 47.5, z: 122, yaw: -1.8, coat: 0x8d6c45 }, // Gunnar / Stable
      { x: 82, z: 126, yaw: -1.5, coat: 0x5c4632 },   // Halvor / Village
      { x: -60, z: 134, yaw: 1.5, coat: 0x6e7378 },   // Soren / Carpenter
      { x: -31, z: 103, yaw: 1.4, coat: 0x4d3320 },   // Maren / Tavern
    ];
    tiedHorseSpots.forEach((spot, i) => {
      const hy = islandHeightAt(skagen, spot.x, spot.z);
      const hr = buildHorse(this.textures, spot.coat);
      hr.group.position.set(spot.x, hy, spot.z);
      hr.group.rotation.y = spot.yaw;
      this.skagenTownGroup.add(hr.group);
      this.npcTiedHorses.push({ rig: hr, phase: i * 1.4 });
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 1.4, 5),
        new THREE.MeshStandardMaterial({ color: 0x47311d, roughness: 0.92 }),
      );
      post.position.set(spot.x + Math.sin(spot.yaw) * 1.4, hy + 0.65, spot.z + Math.cos(spot.yaw) * 1.4);
      this.skagenTownGroup.add(post);
    });

    // 3F. MOUNTED EARL GUARD PATROLS riding along the wide Kingsroad!
    this.mountedPatrols = [];
    const patrolDefs: { waypoints: [number, number][]; coat: number; speed: number }[] = [
      {
        waypoints: [
          [-6.8, -18], [-6.8, 60], [-6.8, 146], [6.8, 146], [6.8, 60], [6.8, -18],
        ],
        coat: 0x3b2c22,
        speed: 4.9,
      },
      {
        waypoints: [
          [7.0, 132], [7.0, 40], [7.0, -20], [-7.0, -20], [-7.0, 40], [-7.0, 132],
        ],
        coat: 0x6b4426,
        speed: 4.5,
      },
      {
        waypoints: [
          [-21, -34], [20, -34], [20, -64], [-21, -64],
        ],
        coat: 0x7c8085,
        speed: 3.6,
      },
    ];
    for (const def of patrolDefs) {
      const startX = def.waypoints[0][0];
      const startZ = def.waypoints[0][1];
      const sy = islandHeightAt(skagen, startX, startZ);
      const horse = buildHorse(this.textures, def.coat);
      const rider = buildStickmanWarrior(this.textures, { ...SKAGEN_GUARD_UNIFORM, scale: 0.96 });
      rider.setMountedPose(true);
      horse.riderAnchor.add(rider.group);
      horse.group.position.set(startX, sy, startZ);
      this.skagenTownGroup.add(horse.group);
      this.mountedPatrols.push({
        horse,
        rider,
        waypoints: def.waypoints,
        wpIndex: 1,
        speed: def.speed,
        pos: new THREE.Vector3(startX, sy, startZ),
        yaw: 0,
      });
    }

    // 4. ELEVATED ARCHER WATCHTOWERS (Earl's Barracks-side High Post + Twin Larger Harbor High Posts)
    this.watchtowers = [];
    this.towerArchers = [];
    this.archeryTargets = [];
    const placeWatchtower = (
      id: string,
      name: string,
      posRef: THREE.Vector3,
      size: 'harbor' | 'barracks',
      ladderSide: TowerLadderSide,
      archerFacing?: 'north',
    ): WatchtowerBuildResult => {
      const baseY = islandHeightAt(skagen, posRef.x, posRef.z) - 0.15;
      const tb = buildHarborWatchtower(this.textures, { size, ladderSide });
      tb.group.position.set(posRef.x, baseY, posRef.z);
      this.skagenTownGroup.add(tb.group);
      posRef.y = baseY + 0.15;
      this.nightWindowMats.push(...tb.windowMats);
      this.nightLights.push(...tb.lanternLights);

      const hw = tb.halfW;
      const hd = tb.halfD;
      const baseEntry = new THREE.Vector3(posRef.x, baseY + 0.15, posRef.z);
      const topOutside = new THREE.Vector3(posRef.x, baseY + tb.platformY, posRef.z);
      const topDeck = new THREE.Vector3(posRef.x, baseY + tb.platformY, posRef.z);
      if (ladderSide === 'east') {
        baseEntry.x += hw + 1.1;
        topOutside.x += hw + 1.1;
        topDeck.x += hw - 1.25;
      } else if (ladderSide === 'west') {
        baseEntry.x -= hw + 1.1;
        topOutside.x -= hw + 1.1;
        topDeck.x -= hw - 1.25;
      } else if (ladderSide === 'north') {
        baseEntry.z -= hd + 1.1;
        topOutside.z -= hd + 1.1;
        topDeck.z -= hd - 1.25;
      } else {
        baseEntry.z += hd + 1.1;
        topOutside.z += hd + 1.1;
        topDeck.z += hd - 1.25;
      }
      baseEntry.y = islandHeightAt(skagen, baseEntry.x, baseEntry.z);

      this.watchtowers.push({
        id,
        name,
        pos: posRef.clone(),
        baseY,
        platformY: tb.platformY,
        halfW: hw,
        halfD: hd,
        ladderSide,
        baseEntry,
        topOutside,
        topDeck,
      });

      // Solid corner leg colliders only — keeps base & ladder face open to walk up and climb!
      const legOff = size === 'barracks' ? 2.35 : 2.9;
      for (const [lx, lz] of [
        [-legOff, -legOff],
        [legOff, -legOff],
        [-legOff, legOff],
        [legOff, legOff],
      ]) {
        addSolidRect(posRef.x + lx, posRef.z + lz, 0.92, 0.92);
      }

      // Station 3 uniformed town guard archers wearing the exact matching SKAGEN_GUARD_UNIFORM
      const slotList =
        archerFacing === 'north'
          ? [
              { x: -1.9, z: -tb.halfD + 1.05, yaw: Math.PI + 0.14 },
              { x: 0, z: -tb.halfD + 1.05, yaw: Math.PI },
              { x: 1.9, z: -tb.halfD + 1.05, yaw: Math.PI - 0.14 },
            ]
          : tb.archerSlots;
      for (const slot of slotList) {
        const archer = buildStickmanWarrior(this.textures, {
          ...SKAGEN_GUARD_UNIFORM,
          weapon: 'bow',
          hasShield: false,
          scale: 0.96,
        });
        archer.group.position.set(posRef.x + slot.x, baseY + tb.platformY, posRef.z + slot.z);
        archer.group.rotation.y = slot.yaw;
        this.skagenTownGroup.add(archer.group);
        this.towerArchers.push(archer);
      }

      return tb;
    };

    placeWatchtower('earl_barracks_tower', "Barracks High Post", this.earlWatchtowerPos, 'barracks', 'east');
    placeWatchtower('barracks_north_outpost', 'Forest Archer Outpost', this.forestOutpostPos, 'harbor', 'south', 'north');
    placeWatchtower('harbor_tower_east', 'East Harbor Tower', this.watchtowerPos, 'harbor', 'west');
    placeWatchtower('harbor_tower_west', 'West Harbor Tower', this.harborWatchtowerWestPos, 'harbor', 'north');

    // Register Barracks archery straw targets & DEX bullseye for arrow sticking & Archery Mastery practice
    const bx0 = this.barracksPos.x;
    const by0 = this.barracksPos.y;
    const bz0 = this.barracksPos.z;
    this.archeryTargets.push(
      { pos: new THREE.Vector3(bx0 - 11.2, by0 + 1.5, bz0 + 10.6), radius: 0.95, label: 'Straw Archery Target' },
      { pos: new THREE.Vector3(bx0 - 8.6, by0 + 1.5, bz0 + 10.6), radius: 0.95, label: 'Straw Archery Target' },
      { pos: new THREE.Vector3(bx0 + 11.4, by0 + 1.5, bz0 - 0.8), radius: 0.95, label: 'Yard Archery Target' },
      { pos: new THREE.Vector3(bx0 + 10.68, by0 + 1.69, bz0 + 8.4), radius: 0.9, label: 'Dexterity Bullseye' },
    );

    // 4B. 3 DEDICATED ARCHERY PRACTICE RANGES (each with 2 Painted Bullseyes + 2 Practice Dummies!)
    const practiceRanges: {
      name: string;
      yaw: number;
      bullseyes: [number, number][];
      dummies: [number, number][];
    }[] = [
      {
        // Location 1: Barracks Parade Yard (inside Earl's compound)
        name: 'Barracks',
        yaw: -Math.PI * 0.5,
        bullseyes: [[-31.0, -40.5], [-31.0, -37.2]],
        dummies: [[-35.5, -40.5], [-35.5, -37.2]],
      },
      {
        // Location 2: Player Homestead SW Yard (open lane along South fence, well clear of the Fish Pond at -45, 36!)
        name: 'Homestead',
        yaw: Math.PI,
        bullseyes: [[-94.5, 47.0], [-90.5, 47.0]],
        dummies: [[-100.5, 47.0], [-97.5, 47.0]],
      },
      {
        // Location 3: Harbor Watchfield Range (west of Kingsroad between Tavern & Harbor)
        name: 'Harbor Range',
        yaw: Math.PI * 0.5,
        bullseyes: [[-48.0, 122.0], [-48.0, 125.5]],
        dummies: [[-43.5, 122.0], [-43.5, 125.5]],
      },
    ];
    for (const range of practiceRanges) {
      for (const [tx, tz] of range.bullseyes) {
        const ty = islandHeightAt(skagen, tx, tz);
        const bull = buildArcheryBullseye(this.textures);
        bull.position.set(tx, ty - 0.04, tz);
        bull.rotation.y = range.yaw;
        this.skagenTownGroup.add(bull);
        this.archeryTargets.push({
          pos: new THREE.Vector3(tx, ty + 1.44, tz),
          radius: 1.05,
          label: `${range.name} Bullseye`,
        });
        addSolidRect(tx, tz, 1.4, 1.4);
      }
      for (const [dx, dz] of range.dummies) {
        const dy = islandHeightAt(skagen, dx, dz);
        const dm = buildPracticeDummy(this.textures);
        dm.position.set(dx, dy - 0.04, dz);
        dm.rotation.y = range.yaw;
        this.skagenTownGroup.add(dm);
        this.archeryTargets.push({
          pos: new THREE.Vector3(dx, dy + 1.45, dz),
          radius: 0.92,
          label: `${range.name} Dummy`,
        });
        addSolidRect(dx, dz, 0.95, 0.95);
      }
    }

    // 5. SPACED-OUT VILLAGER HOUSES (shifted outward from the widened Kingsroad!)
    const housePlacements: [number, number, number, number][] = [
      [89, 128, -1.6, 0x5c4a38],   // Halvor & Freya
      [105, 72, -1.5, 0x4c5d45],   // Astrid & Eira
      [105, 16, -1.2, 0x47423e],   // Torvald
      [103, 158, -1.8, 0x6e372c],  // Bjorn
      [-65, 136, 1.5, 0x415666],   // Soren
      [55, 176, -2.0, 0x3b586e],   // Sigrid
      [28, 96, -Math.PI * 0.5, 0x7a5130],   // East-Road Bakery & Granary right behind Ingrid (20, 96)
      [-78, 96, Math.PI * 0.5, 0x365b4c],   // West Artisan & Apothecary Hall (Yrsa & Nora)
      [-96, 138, Math.PI * 0.5, 0x5c3d46],  // West Lane South family cottage (Erik, Helga & kids)
      [-96, 112, Math.PI * 0.5, 0x3d5c50],  // West Lane North family cottage (Haldor, Siv & kids)
      [-68, 166, Math.PI * 0.5, 0x3b4f6e],  // SW Harbor Lane family cottage (Magnus, Runa & kid)
      [76, 162, -Math.PI * 0.5, 0x6e5435],  // SE Harbor Lane family cottage (Stig, Birgit & kids)
      [74, 96, -Math.PI * 0.5, 0x4f3b5c],   // East Mid-Town family cottage (Arne, Liv & kids)
    ];
    for (const [hx, hz, ry, roofCol] of housePlacements) {
      const hy = islandHeightAt(skagen, hx, hz);
      const vh = buildVillagerHouse(this.textures, roofCol);
      vh.group.position.set(hx, hy - 0.08, hz);
      vh.group.rotation.y = ry;
      this.skagenTownGroup.add(vh.group);
      this.nightWindowMats.push(...vh.windowMats);
      this.nightLights.push(...vh.lanternLights);
      // Hollow 4-wall collision leaving the front doorway open so players walk straight in & out without a door prompt!
      const cosR = Math.cos(ry);
      const sinR = Math.sin(ry);
      const addLocalWallRect = (lx: number, lz: number, lw: number, ld: number) => {
        const wx = hx + lx * cosR + lz * sinR;
        const wz = hz - lx * sinR + lz * cosR;
        const aabbW = Math.abs(lw * cosR) + Math.abs(ld * sinR);
        const aabbD = Math.abs(lw * sinR) + Math.abs(ld * cosR);
        addSolidRect(wx, wz, aabbW, aabbD);
      };
      addLocalWallRect(0, -2.36, 6.2, 0.45);     // back wall
      addLocalWallRect(-2.96, 0, 0.45, 5.0);     // left wall
      addLocalWallRect(2.96, 0, 0.45, 5.0);      // right wall
      addLocalWallRect(-1.975, 2.36, 2.25, 0.45);// front-left wall (door gap centered!)
      addLocalWallRect(1.975, 2.36, 2.25, 0.45); // front-right wall (door gap centered!)
    }

    // Spawn 5 lively Skagen families (husbands, wives in long Norse gowns, and playing kids) outside the 5 new houses
    this.familyNpcs = [];
    const familyHouseholds: {
      hx: number;
      hz: number;
      ry: number;
      members: {
        id: string;
        name: string;
        gender: 'male' | 'female';
        isChild?: boolean;
        hasBeard?: boolean;
        tunicColor: number;
        cloakColor: number;
        hairColor: number;
        rx: number;
        rz: number;
        speed: number;
        offX: number;
        offZ: number;
      }[];
    }[] = [
      {
        hx: -96, hz: 138, ry: Math.PI * 0.5,
        members: [
          { id: 'fam_erik', name: 'Erik', gender: 'male', hasBeard: true, tunicColor: 0x3b586e, cloakColor: 0x5c422c, hairColor: 0x6b4728, rx: 2.2, rz: 3.4, speed: 0.24, offX: 0.0, offZ: 0.0 },
          { id: 'fam_helga', name: 'Helga', gender: 'female', tunicColor: 0x8f3340, cloakColor: 0xd9c7a4, hairColor: 0xc99c4a, rx: 1.8, rz: 2.6, speed: 0.2, offX: 1.2, offZ: 1.4 },
          { id: 'fam_lasse', name: 'Lasse', gender: 'male', isChild: true, tunicColor: 0x4f7846, cloakColor: 0x7d5a34, hairColor: 0x9c6e32, rx: 2.8, rz: 4.2, speed: 0.48, offX: 2.2, offZ: -1.6 },
          { id: 'fam_tilda', name: 'Tilda', gender: 'female', isChild: true, tunicColor: 0xc48b35, cloakColor: 0x6e472d, hairColor: 0xd1a954, rx: 2.4, rz: 3.6, speed: 0.54, offX: 2.0, offZ: 1.8 },
        ],
      },
      {
        hx: -96, hz: 112, ry: Math.PI * 0.5,
        members: [
          { id: 'fam_haldor', name: 'Haldor', gender: 'male', hasBeard: true, tunicColor: 0x355c42, cloakColor: 0x4f4438, hairColor: 0x4a3525, rx: 2.0, rz: 3.2, speed: 0.22, offX: 0.2, offZ: -0.6 },
          { id: 'fam_siv', name: 'Siv', gender: 'female', tunicColor: 0x2a6b78, cloakColor: 0xa65032, hairColor: 0x8f4324, rx: 1.6, rz: 2.8, speed: 0.21, offX: 1.0, offZ: 1.2 },
          { id: 'fam_oskar', name: 'Oskar', gender: 'male', isChild: true, tunicColor: 0x8a6d43, cloakColor: 0x475e4c, hairColor: 0x5c3c22, rx: 2.6, rz: 4.0, speed: 0.46, offX: 2.4, offZ: -1.2 },
          { id: 'fam_ida', name: 'Ida', gender: 'female', isChild: true, tunicColor: 0x6d3b6e, cloakColor: 0xd9bf8c, hairColor: 0x8c512a, rx: 2.2, rz: 3.2, speed: 0.52, offX: 2.2, offZ: 1.6 },
        ],
      },
      {
        hx: -68, hz: 166, ry: Math.PI * 0.5,
        members: [
          { id: 'fam_magnus', name: 'Magnus', gender: 'male', hasBeard: true, tunicColor: 0x294461, cloakColor: 0x3f434a, hairColor: 0x3d2e24, rx: 2.2, rz: 3.0, speed: 0.23, offX: 0.0, offZ: -0.4 },
          { id: 'fam_runa', name: 'Runa', gender: 'female', tunicColor: 0x2e6e58, cloakColor: 0xc99c3c, hairColor: 0x36281f, rx: 1.8, rz: 2.4, speed: 0.2, offX: 1.2, offZ: 1.1 },
          { id: 'fam_mikkel', name: 'Mikkel', gender: 'male', isChild: true, tunicColor: 0x3d7aa3, cloakColor: 0x6e5438, hairColor: 0x5e4129, rx: 2.8, rz: 3.8, speed: 0.5, offX: 2.2, offZ: 0.4 },
        ],
      },
      {
        hx: 76, hz: 162, ry: -Math.PI * 0.5,
        members: [
          { id: 'fam_stig', name: 'Stig', gender: 'male', hasBeard: true, tunicColor: 0x996e35, cloakColor: 0x4f3a29, hairColor: 0x735232, rx: 2.0, rz: 3.2, speed: 0.25, offX: -0.2, offZ: 0.4 },
          { id: 'fam_birgit', name: 'Birgit', gender: 'female', tunicColor: 0x3b4880, cloakColor: 0xe0d6be, hairColor: 0xd4aa52, rx: 1.6, rz: 2.6, speed: 0.19, offX: -1.0, offZ: -1.1 },
          { id: 'fam_frida', name: 'Frida', gender: 'female', isChild: true, tunicColor: 0xa6424c, cloakColor: 0xe3d1aa, hairColor: 0xc99640, rx: 2.6, rz: 3.8, speed: 0.55, offX: -2.2, offZ: 1.4 },
          { id: 'fam_viggo', name: 'Viggo', gender: 'male', isChild: true, tunicColor: 0x4f6e52, cloakColor: 0x755939, hairColor: 0x61442b, rx: 2.8, rz: 3.6, speed: 0.47, offX: -2.4, offZ: -1.4 },
        ],
      },
      {
        hx: 74, hz: 96, ry: -Math.PI * 0.5,
        members: [
          { id: 'fam_arne', name: 'Arne', gender: 'male', hasBeard: true, tunicColor: 0x6b2f35, cloakColor: 0x8f7452, hairColor: 0x523928, rx: 2.2, rz: 3.2, speed: 0.22, offX: -0.2, offZ: -0.2 },
          { id: 'fam_liv', name: 'Liv', gender: 'female', tunicColor: 0x2c6e49, cloakColor: 0xd9cdb2, hairColor: 0x6e4326, rx: 1.7, rz: 2.6, speed: 0.21, offX: -1.0, offZ: 1.2 },
          { id: 'fam_klara', name: 'Klara', gender: 'female', isChild: true, tunicColor: 0x427aa1, cloakColor: 0xd9bf8c, hairColor: 0x87542c, rx: 2.5, rz: 3.8, speed: 0.52, offX: -2.2, offZ: 1.6 },
          { id: 'fam_tobias', name: 'Tobias', gender: 'male', isChild: true, tunicColor: 0x8c5132, cloakColor: 0x4d4338, hairColor: 0x473324, rx: 2.8, rz: 4.0, speed: 0.49, offX: -2.2, offZ: -1.6 },
        ],
      },
    ];
    let famCounter = 0;
    for (const hh of familyHouseholds) {
      const fwdX = Math.sin(hh.ry);
      const fwdZ = Math.cos(hh.ry);
      const homeX = hh.hx + fwdX * 3.8;
      const homeZ = hh.hz + fwdZ * 3.8;
      const yardBaseX = hh.hx + fwdX * 7.2;
      const yardBaseZ = hh.hz + fwdZ * 7.2;
      for (const m of hh.members) {
        const rig = buildNpcCharacter({
          id: m.id,
          name: m.name,
          role: m.isChild ? 'Child' : 'Villager',
          x: yardBaseX + m.offX,
          z: yardBaseZ + m.offZ,
          rotY: hh.ry,
          tunicColor: m.tunicColor,
          cloakColor: m.cloakColor,
          greeting: '',
          gender: m.gender,
          isChild: m.isChild,
          hasBeard: m.hasBeard,
          hairColor: m.hairColor,
          hideRing: true,
        });
        const sx = yardBaseX + m.offX;
        const sz = yardBaseZ + m.offZ;
        const sy = walkSurfaceHeightAt(skagen, sx, sz);
        rig.group.position.set(sx, sy, sz);
        rig.group.rotation.y = hh.ry;
        this.skagenTownGroup.add(rig.group);
        this.familyNpcs.push({
          rig,
          homeX,
          homeZ,
          yardX: yardBaseX + m.offX * 0.6,
          yardZ: yardBaseZ + m.offZ * 0.6,
          radiusX: m.rx,
          radiusZ: m.rz,
          speed: m.speed,
          phase: famCounter * 1.37,
          isChild: Boolean(m.isChild),
        });
        famCounter++;
      }
    }

    // 10 Staggered King's Road Family Strollers (3 small families taking turns morning / midday / late afternoon — lively, never crowded!)
    this.roadStrollers = [];
    const roadFamilies: {
      laneX: number;
      zMin: number;
      zMax: number;
      startHour: number;
      endHour: number;
      speed: number;
      dir: 1 | -1;
      members: {
        id: string;
        name: string;
        gender: 'male' | 'female';
        isChild?: boolean;
        hasBeard?: boolean;
        tunicColor: number;
        cloakColor: number;
        hairColor: number;
        offX: number;
        offZ: number;
      }[];
    }[] = [
      // Morning Family (06:30 – 11:30): 4 strollers on East King's Road lane
      {
        laneX: 5.2,
        zMin: 18,
        zMax: 164,
        startHour: 6.5,
        endHour: 11.5,
        speed: 0.011,
        dir: 1,
        members: [
          { id: 'road_ivar', name: 'Ivar', gender: 'male', hasBeard: true, tunicColor: 0x3b586e, cloakColor: 0x5c422c, hairColor: 0x5c4028, offX: -0.65, offZ: 0 },
          { id: 'road_inga', name: 'Inga', gender: 'female', tunicColor: 0x8f3a46, cloakColor: 0xd9c7a4, hairColor: 0xb88c42, offX: 0.65, offZ: -0.2 },
          { id: 'road_nils', name: 'Nils', gender: 'male', isChild: true, tunicColor: 0x4f7846, cloakColor: 0x7d5a34, hairColor: 0x8c6232, offX: -0.35, offZ: 1.55 },
          { id: 'road_maja', name: 'Maja', gender: 'female', isChild: true, tunicColor: 0xc48b35, cloakColor: 0x6e472d, hairColor: 0xcfa452, offX: 0.65, offZ: 1.3 },
        ],
      },
      // Midday Family (11:00 – 16:30): 3 strollers on Center-West King's Road lane
      {
        laneX: -6.8,
        zMin: -12,
        zMax: 156,
        startHour: 11.0,
        endHour: 16.5,
        speed: 0.010,
        dir: -1,
        members: [
          { id: 'road_ulf', name: 'Ulf', gender: 'male', hasBeard: true, tunicColor: 0x345e45, cloakColor: 0x4f4336, hairColor: 0x463222, offX: -0.65, offZ: 0 },
          { id: 'road_gerd', name: 'Gerd', gender: 'female', tunicColor: 0x2c6473, cloakColor: 0xa65836, hairColor: 0x8c4728, offX: 0.65, offZ: 0.15 },
          { id: 'road_sander', name: 'Sander', gender: 'male', isChild: true, tunicColor: 0x8c6d42, cloakColor: 0x465e4c, hairColor: 0x593c24, offX: 0.05, offZ: -1.45 },
        ],
      },
      // Late Afternoon / Sunset Family (15:30 – 20:30): 3 strollers on West King's Road lane
      {
        laneX: -19.5,
        zMin: -14,
        zMax: 112,
        startHour: 15.5,
        endHour: 20.5,
        speed: 0.011,
        dir: 1,
        members: [
          { id: 'road_torben', name: 'Torben', gender: 'male', hasBeard: true, tunicColor: 0x614232, cloakColor: 0x3f434a, hairColor: 0x6c665d, offX: -0.6, offZ: 0 },
          { id: 'road_dagna', name: 'Dagna', gender: 'female', tunicColor: 0x4a3b6e, cloakColor: 0xd9c6a3, hairColor: 0x4f3524, offX: 0.65, offZ: -0.15 },
          { id: 'road_linnea', name: 'Linnea', gender: 'female', isChild: true, tunicColor: 0xa6424c, cloakColor: 0xe3d1aa, hairColor: 0xc99640, offX: 0.1, offZ: 1.4 },
        ],
      },
    ];
    let roadCounter = 0;
    for (const rf of roadFamilies) {
      for (const m of rf.members) {
        const rig = buildNpcCharacter({
          id: m.id,
          name: m.name,
          role: m.isChild ? 'Child' : 'Villager',
          x: rf.laneX + m.offX,
          z: (rf.zMin + rf.zMax) * 0.5 + m.offZ,
          rotY: rf.dir > 0 ? 0 : Math.PI,
          tunicColor: m.tunicColor,
          cloakColor: m.cloakColor,
          greeting: '',
          gender: m.gender,
          isChild: m.isChild,
          hasBeard: m.hasBeard,
          hairColor: m.hairColor,
          hideRing: true,
        });
        rig.group.visible = false;
        this.skagenTownGroup.add(rig.group);
        this.roadStrollers.push({
          rig,
          laneX: rf.laneX,
          zMin: rf.zMin,
          zMax: rf.zMax,
          startHour: rf.startHour,
          endHour: rf.endHour,
          speed: rf.speed,
          offX: m.offX,
          offZ: m.offZ,
          phase: roadCounter * 1.15,
          isChild: Boolean(m.isChild),
          dir: rf.dir,
        });
        roadCounter++;
      }
    }

    // Accent exterior props for the Bakery (right behind Ingrid at 20, 96) & Apothecary Hall
    {
      const bkX = 28;
      const bkZ = 96;
      const bkY = islandHeightAt(skagen, bkX, bkZ);
      const ovenMat = new THREE.MeshStandardMaterial({ color: 0x6a5c4f, roughness: 0.92, map: this.textures.stone });
      const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.15, 4.2, 1.15), ovenMat);
      chimney.position.set(bkX + 2.9, bkY + 2.1, bkZ + 2.4);
      chimney.castShadow = true;
      const dome = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.35, 1.6), ovenMat);
      dome.position.set(bkX + 2.9, bkY + 0.65, bkZ + 2.4);
      dome.castShadow = true;
      const sackMat = new THREE.MeshStandardMaterial({ color: 0xb99c6b, roughness: 0.95 });
      const sack1 = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.48, 0.85, 7), sackMat);
      sack1.position.set(bkX - 3.3, bkY + 0.4, bkZ - 2.3);
      const sack2 = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.44, 0.72, 7), sackMat);
      sack2.position.set(bkX - 3.1, bkY + 0.34, bkZ - 1.35);
      const bakeAwning = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.14, 4.4),
        new THREE.MeshStandardMaterial({ color: 0x9c5530, roughness: 0.86 }),
      );
      bakeAwning.position.set(bkX - 3.55, bkY + 2.55, bkZ);
      bakeAwning.rotation.z = 0.28;
      bakeAwning.castShadow = true;
      // Bakery front bread counter & golden loaves right beside Ingrid
      const counterWood = new THREE.MeshStandardMaterial({ color: 0x5c3e24, roughness: 0.9, map: this.textures.wood });
      const counter = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.92, 2.8), counterWood);
      counter.position.set(bkX - 4.4, bkY + 0.46, bkZ + 1.8);
      counter.castShadow = true;
      counter.receiveShadow = true;
      const loafMat = new THREE.MeshStandardMaterial({ color: 0xc98a3b, roughness: 0.85 });
      const loaf1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.52), loafMat);
      loaf1.position.set(bkX - 4.4, bkY + 1.02, bkZ + 1.1);
      const loaf2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.46), loafMat);
      loaf2.position.set(bkX - 4.4, bkY + 1.03, bkZ + 1.85);
      const loaf3 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.18, 7), loafMat);
      loaf3.position.set(bkX - 4.4, bkY + 1.01, bkZ + 2.55);
      this.skagenTownGroup.add(chimney, dome, sack1, sack2, bakeAwning, counter, loaf1, loaf2, loaf3);
      addSolidRect(bkX - 4.4, bkZ + 1.8, 1.05, 2.9);

      const apY = islandHeightAt(skagen, -78, 96);
      const herbWood = new THREE.MeshStandardMaterial({ color: 0x4b3522, roughness: 0.9 });
      const herbBox = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.75, 2.8), herbWood);
      herbBox.position.set(-73.4, apY + 0.38, 93.8);
      const herbFoliage = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.35, 2.5),
        new THREE.MeshStandardMaterial({ color: 0x3b7a57, roughness: 0.88 }),
      );
      herbFoliage.position.set(-73.4, apY + 0.85, 93.8);
      const apAwning = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.14, 3.8),
        new THREE.MeshStandardMaterial({ color: 0x2c6150, roughness: 0.86 }),
      );
      apAwning.position.set(-73.4, apY + 2.35, 96);
      apAwning.rotation.z = -0.25;
      const vat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.38, 0.9, 8),
        new THREE.MeshStandardMaterial({ color: 0x4d6b5e, roughness: 0.8 }),
      );
      vat.position.set(-73.6, apY + 0.45, 98.4);
      this.skagenTownGroup.add(herbBox, herbFoliage, apAwning, vat);
    }

    // 6. COMPLETE CONNECTED WOODEN FENCES (with solid wall collision rects!)
    const addFence = (x1: number, z1: number, x2: number, z2: number) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 1.5) return;
      const mxF = (x1 + x2) * 0.5;
      const mzF = (z1 + z2) * 0.5;
      const f = buildFenceSegment(len, this.textures);
      f.position.set(mxF, islandHeightAt(skagen, mxF, mzF) - 0.05, mzF);
      f.rotation.y = -Math.atan2(dz, dx);
      this.skagenTownGroup.add(f);
      // Add axis-aligned solid wall box for fence collision (no phasing through fences!)
      const minX = Math.min(x1, x2) - 0.38;
      const maxX = Math.max(x1, x2) + 0.38;
      const minZ = Math.min(z1, z2) - 0.38;
      const maxZ = Math.max(z1, z2) + 0.38;
      this.solidRects.push({ minX, maxX, minZ, maxZ });
    };

    // Dedicated ENCLOSED Player Homestead Fence (x: [-107, -35], z: [-18, 52], East Gate z = 14..26)
    addFence(-107, -18, -35, -18);
    addFence(-107, 52, -35, 52);
    addFence(-107, -18, -107, 52);
    addFence(-35, -18, -35, 14);
    addFence(-35, 26, -35, 52);

    // Wide KINGSROAD expanded westward to the Homestead & Tavern line (x: -35..14, z: -24..86)
    addFence(-14.0, 192, -14.0, 162);
    addFence(-14.0, 142, -14.0, 124);
    addFence(-14.0, 112, -14.0, 104);
    addFence(-35, -24, -35, -18);
    addFence(-35, 52, -35, 86);
    addFence(14.0, 192, 14.0, 162);
    addFence(14.0, 142, 14.0, 124);
    addFence(14.0, 112, 14.0, 100);
    addFence(14.0, 92, 14.0, 84);
    addFence(14.0, 72, 14.0, 26);
    addFence(14.0, 12, 14.0, -24);

    // 6B. THE BROTHERS' ESTATE (Directly opposite Player Farm across Kingsroad: x = [18, 86], z = [-18, 52])
    {
      // Estate perimeter fence connecting to open Kingsroad gate at x = 14, z = 12..26
      addFence(14, -18, 86, -18);
      addFence(14, 52, 86, 52);
      addFence(86, -18, 86, 52);

      // Walkable compacted gravel courtyard & connecting path from Kingsroad gate
      const yardMat = new THREE.MeshStandardMaterial({ color: 0x9b8662, roughness: 0.96 });
      const estateYard = new THREE.Mesh(new THREE.BoxGeometry(36, 0.14, 42), yardMat);
      const yardY = islandHeightAt(skagen, 44, 18);
      estateYard.position.set(44, yardY - 0.02, 18);
      estateYard.receiveShadow = true;
      this.skagenTownGroup.add(estateYard);

      const gatePath = new THREE.Mesh(new THREE.BoxGeometry(16, 0.13, 12), yardMat);
      gatePath.position.set(22, islandHeightAt(skagen, 22, 19) - 0.01, 19);
      gatePath.receiveShadow = true;
      this.skagenTownGroup.add(gatePath);

      // 3 Estate Buildings: Manor House (walk-in!), Grand Hay Barn, Stone Granary
      // (1) Brothers' Manor House (open doorway facing west toward the courtyard)
      const manorX = 68;
      const manorZ = 18;
      const manorY = islandHeightAt(skagen, manorX, manorZ);
      const manor = buildVillagerHouse(this.textures, 0x3f4c63);
      manor.group.position.set(manorX, manorY - 0.08, manorZ);
      manor.group.scale.set(1.38, 1.25, 1.38);
      manor.group.rotation.y = -Math.PI * 0.5;
      this.skagenTownGroup.add(manor.group);
      this.nightWindowMats.push(...manor.windowMats);
      this.nightLights.push(...manor.lanternLights);
      addSolidRect(manorX + 3.1, manorZ, 0.65, 8.6);
      addSolidRect(manorX, manorZ - 4.0, 6.8, 0.65);
      addSolidRect(manorX, manorZ + 4.0, 6.8, 0.65);
      addSolidRect(manorX - 3.1, manorZ - 2.75, 0.65, 2.9);
      addSolidRect(manorX - 3.1, manorZ + 2.75, 0.65, 2.9);

      // (2) Grand Hay Barn (north flank)
      const barnX = 50;
      const barnZ = -4;
      const barnY = islandHeightAt(skagen, barnX, barnZ);
      const barn = buildStableBuilding(this.textures);
      barn.group.position.set(barnX, barnY - 0.08, barnZ);
      barn.group.scale.set(1.12, 1.08, 1.1);
      this.skagenTownGroup.add(barn.group);
      addSolidRect(barnX, barnZ, 9.2, 6.6);

      // (3) Stone Granary / Storehouse (south flank)
      const granX = 54;
      const granZ = 40;
      const granY = islandHeightAt(skagen, granX, granZ);
      const gran = buildVillagerHouse(this.textures, 0x6e4f2e);
      gran.group.position.set(granX, granY - 0.08, granZ);
      gran.group.scale.set(0.95, 0.92, 0.95);
      gran.group.rotation.y = Math.PI;
      this.skagenTownGroup.add(gran.group);
      this.nightWindowMats.push(...gran.windowMats);
      addSolidRect(granX, granZ + 2.2, 5.9, 0.5);
      addSolidRect(granX - 2.8, granZ, 0.5, 4.7);
      addSolidRect(granX + 2.8, granZ, 0.5, 4.7);

      // Estate Farm Plots (rich golden wheat, barley & pumpkin strips)
      const plotTypes: CropType[] = ['wheat', 'barley', 'carrot', 'pumpkin', 'tomato', 'wheat', 'barley', 'carrot'];
      let pIdx = 0;
      for (const pz of [2, 8, 28, 34]) {
        for (const px of [28, 34]) {
          const py = islandHeightAt(skagen, px, pz);
          const rig = buildFarmPlot();
          rig.group.position.set(px, py + 0.02, pz);
          rig.setStage(pIdx % 3 === 0 ? 'ready' : 'watered', 0.72 + (pIdx % 3) * 0.14, plotTypes[pIdx % plotTypes.length]);
          this.skagenTownGroup.add(rig.group);
          pIdx++;
        }
      }

      // Horse Paddock with 4 Estate Horses
      const horseSpecs: { x: number; z: number; yaw: number; coat: number }[] = [
        { x: 64, z: -6, yaw: 0.7, coat: 0x5c3e26 },
        { x: 70, z: -8, yaw: -0.4, coat: 0x2a2320 },
        { x: 76, z: -5, yaw: 1.9, coat: 0x8f673f },
        { x: 72, z: 2, yaw: -1.5, coat: 0xd9d2c5 },
      ];
      for (const hs of horseSpecs) {
        const hRig = buildHorse(this.textures, hs.coat);
        hRig.group.position.set(hs.x, islandHeightAt(skagen, hs.x, hs.z), hs.z);
        hRig.group.rotation.y = hs.yaw;
        this.skagenTownGroup.add(hRig.group);
      }

      // Abundant Estate Livestock (cows, sheep, pigs, goats)
      this.brothersAnimals = [];
      const estateLivestockSpecs: { species: LivestockSpecies; x: number; z: number; yaw: number }[] = [
        { species: 'cow', x: 42, z: 12, yaw: 0.4 },
        { species: 'cow', x: 46, z: 15, yaw: -0.8 },
        { species: 'cow', x: 44, z: 23, yaw: 1.2 },
        { species: 'sheep', x: 40, z: 32, yaw: 2.1 },
        { species: 'sheep', x: 44, z: 34, yaw: 0.6 },
        { species: 'sheep', x: 47, z: 31, yaw: -1.2 },
        { species: 'pig', x: 66, z: 32, yaw: 0.9 },
        { species: 'pig', x: 71, z: 34, yaw: -0.5 },
        { species: 'pig', x: 74, z: 30, yaw: 1.8 },
        { species: 'goat', x: 76, z: 42, yaw: 0.3 },
        { species: 'goat', x: 80, z: 40, yaw: -1.4 },
        { species: 'goat', x: 78, z: 36, yaw: 2.4 },
      ];
      estateLivestockSpecs.forEach((ls, idx) => {
        const rig = buildLivestock(this.textures, ls.species);
        const by = islandHeightAt(skagen, ls.x, ls.z);
        rig.group.position.set(ls.x, by, ls.z);
        rig.group.rotation.y = ls.yaw;
        this.skagenTownGroup.add(rig.group);
        this.brothersAnimals.push({ rig, baseY: by, baseYaw: ls.yaw, phase: idx * 1.1 });
      });

      // Estate chickens pecking around the granary
      for (let ci = 0; ci < 6; ci++) {
        const cx = 60 + (ci % 3) * 2.1;
        const cz = 41 + Math.floor(ci / 3) * 2.2;
        const bird = buildBirdMesh('chicken');
        bird.position.set(cx, islandHeightAt(skagen, cx, cz), cz);
        bird.rotation.y = ci * 1.2;
        this.skagenTownGroup.add(bird);
      }

      // Roaming Estate Farmhands actively tending plots & livestock
      this.brothersFarmhands = [];
      const handSpecs = [
        { x: 31, z: 6, rx: 5.5, rz: 4.5, speed: 0.42 },
        { x: 31, z: 30, rx: 5.0, rz: 5.0, speed: 0.36 },
        { x: 52, z: 18, rx: 6.5, rz: 8.0, speed: 0.31 },
        { x: 70, z: 28, rx: 5.0, rz: 4.0, speed: 0.38 },
      ];
      handSpecs.forEach((hs, idx) => {
        const rig = buildStickmanWarrior(this.textures, {
          faction: 'player',
          helmet: 'none',
          weapon: idx % 2 === 0 ? 'spear' : 'unarmed',
          hasShield: false,
          scale: 0.94,
        });
        rig.group.position.set(hs.x, islandHeightAt(skagen, hs.x, hs.z), hs.z);
        this.skagenTownGroup.add(rig.group);
        this.brothersFarmhands.push({ rig, baseX: hs.x, baseZ: hs.z, radiusX: hs.rx, radiusZ: hs.rz, phase: idx * 1.7, speed: hs.speed });
      });

      // Estate hay bales & courtyard lantern posts
      const hayMat = new THREE.MeshStandardMaterial({ color: 0xd4b65e, roughness: 0.92 });
      for (const [hx, hz] of [[42, -2], [58, -2], [62, 10], [62, 26]]) {
        const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.1, 8), hayMat);
        bale.rotation.z = Math.PI * 0.5;
        bale.position.set(hx, islandHeightAt(skagen, hx, hz) + 0.55, hz);
        bale.castShadow = true;
        this.skagenTownGroup.add(bale);
      }
      for (const [tx, tz] of [[24, 13], [24, 25], [56, 12], [56, 24]]) {
        const tObj = buildStreetTorch(false);
        tObj.group.position.set(tx, islandHeightAt(skagen, tx, tz), tz);
        this.skagenTownGroup.add(tObj.group);
      }
    }

    // EXPANDED FORTIFIED ENCLOSURE: Earl's Town House + Enlarged Barracks in ONE wide compound
    // Outer bounds: x = [-86, 56], z = [-96, -24]. Grand Kingsroad Gate stays centered at x = -14.0..14.0, z = -24!
    const addCompoundWall = (x1: number, z1: number, x2: number, z2: number) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 1.5) return;
      const mxW = (x1 + x2) * 0.5;
      const mzW = (z1 + z2) * 0.5;
      const pw = buildPalisadeWall(len + 0.6, this.textures);
      pw.position.set(mxW, islandHeightAt(skagen, mxW, mzW) - 0.12, mzW);
      pw.rotation.y = -Math.atan2(dz, dx);
      this.skagenTownGroup.add(pw);
      const minX = Math.min(x1, x2) - 0.72;
      const maxX = Math.max(x1, x2) + 0.72;
      const minZ = Math.min(z1, z2) - 0.72;
      const maxZ = Math.max(z1, z2) + 0.72;
      this.solidRects.push({ minX, maxX, minZ, maxZ });
    };
    // North wall split around Barracks Back Doorway (x = -48.6 .. -41.4, z = -96)
    addCompoundWall(-86, -96, -48.6, -96);
    addCompoundWall(-41.4, -96, 56, -96);
    addCompoundWall(-86, -96, -86, -24);   // Expanded West wall
    addCompoundWall(56, -96, 56, -24);     // Expanded East wall
    addCompoundWall(-86, -24, -14.0, -24); // Sealed South-West wall
    addCompoundWall(14.0, -24, 56, -24);   // Sealed South-East wall

    // Barracks Back Doorway timber frame, banner, sconces & stone path to Hunter's Cabin
    {
      const backGatePostMat = new THREE.MeshStandardMaterial({ color: 0x3a2617, roughness: 0.9, metalness: 0.02 });
      const backGateBannerMat = new THREE.MeshStandardMaterial({ color: 0x21547c, roughness: 0.82, side: THREE.DoubleSide });
      const bgy = islandHeightAt(skagen, -45, -96);
      for (const gx of [-48.6, -41.4]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.7, 0.75), backGatePostMat);
        post.position.set(gx, bgy + 2.3, -96);
        post.castShadow = true;
        const torchFlame = new THREE.Mesh(
          new THREE.ConeGeometry(0.18, 0.42, 6),
          new THREE.MeshBasicMaterial({ color: 0xffa638 }),
        );
        torchFlame.position.set(gx, bgy + 3.25, -95.4);
        this.skagenTownGroup.add(post, torchFlame);
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.48, 0.62), backGatePostMat);
      lintel.position.set(-45, bgy + 4.45, -96);
      lintel.castShadow = true;
      const backBanner = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.65, 0.08), backGateBannerMat);
      backBanner.position.set(-45, bgy + 3.85, -95.6);
      this.skagenTownGroup.add(lintel, backBanner);

      // Stone footpath from rear of barracks through doorway north toward forest clearing & west spur to Hunter's Cabin
      const trailMat = new THREE.MeshStandardMaterial({ color: 0x6f695f, roughness: 0.95, map: this.textures.stone });
      const backPath = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.1, 46), trailMat);
      backPath.position.set(-45, bgy - 0.03, -88.0);
      backPath.receiveShadow = true;
      const cabinSpur = new THREE.Mesh(new THREE.BoxGeometry(15, 0.1, 3.4), trailMat);
      cabinSpur.position.set(-51.5, bgy - 0.03, -106.5);
      cabinSpur.receiveShadow = true;
      this.skagenTownGroup.add(backPath, cabinSpur);
    }

    // Hunter's Cabin — smaller, rotated to face NORTH into the forest, tucked LEFT of the barracks doorway against the fence (-58, -99.2)
    // Directly beneath the High Archer Outpost at (-58, -90.5) inside the compound wall!
    {
      const hcX = this.huntersCabinPos.x;
      const hcZ = this.huntersCabinPos.z;
      const hcY = islandHeightAt(skagen, hcX, hcZ);
      const hcScale = 0.76;
      const huntersCabin = buildHuntersCabin(this.textures);
      huntersCabin.group.scale.setScalar(hcScale);
      huntersCabin.group.rotation.y = Math.PI;
      huntersCabin.group.position.set(hcX, hcY - 0.08, hcZ);
      this.skagenTownGroup.add(huntersCabin.group);
      this.huntersCabinPos.y = hcY;
      this.nightWindowMats.push(...huntersCabin.windowMats);
      this.nightLights.push(...huntersCabin.lanternLights);
      addSolidRect(hcX, hcZ, 8.2 * hcScale, 5.9 * hcScale);              // Scaled cabin body
      addSolidRect(hcX + 5.6 * hcScale, hcZ, 1.2 * hcScale, 2.9 * hcScale);  // Flipped pelt drying rack (east side)
      addSolidRect(hcX - 5.35 * hcScale, hcZ, 1.3 * hcScale, 2.9 * hcScale); // Flipped firewood & stump (west side)
    }

    // Wide stone parade apron across the expanded Earl compound courtyard
    const courtyardMat = new THREE.MeshStandardMaterial({ color: 0x7b756c, roughness: 0.94, map: this.textures.stone });
    const earlApron = new THREE.Mesh(new THREE.BoxGeometry(118, 0.1, 40), courtyardMat);
    earlApron.position.set(-14, islandHeightAt(skagen, -14, -46) - 0.03, -46);
    earlApron.receiveShadow = true;
    this.skagenTownGroup.add(earlApron);

    // Gatehouse flanking posts & wide crossbeam spanning the Kingsroad entrance
    const gatePostMat = new THREE.MeshStandardMaterial({ color: 0x3a2617, roughness: 0.9, metalness: 0.02 });
    const gateBannerMat = new THREE.MeshStandardMaterial({ color: 0x21547c, roughness: 0.82, metalness: 0.04, side: THREE.DoubleSide });
    const gyGate = islandHeightAt(skagen, 0, -24);
    for (const gx of [-14.0, 14.0]) {
      const gp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.6, 0.95), gatePostMat);
      gp.position.set(gx, gyGate + 2.7, -24);
      gp.castShadow = true;
      const gb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.4, 0.08), gateBannerMat);
      gb.position.set(gx, gyGate + 3.6, -23.4);
      this.skagenTownGroup.add(gp, gb);
    }
    const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(29.2, 0.6, 0.75), gatePostMat);
    gateBeam.position.set(0, gyGate + 5.3, -24);
    gateBeam.castShadow = true;
    this.skagenTownGroup.add(gateBeam);

    // Tavern yard fence (West Mid-Town)
    addFence(-57, 86, -27, 86);
    addFence(-57, 86, -57, 110);
    addFence(-57, 110, -27, 110);

    // Blacksmith yard fence (East Mid-Town, pushed forward toward Kingsroad)
    addFence(26, 62, 50, 62);
    addFence(50, 62, 50, 88);
    addFence(26, 88, 50, 88);

    // Gunnar's Stable yard fence
    addFence(31, 108, 55, 108);
    addFence(55, 108, 55, 128);
    addFence(31, 128, 55, 128);

    // Outer harbor shoreline fence linking wide Kingsroad edge cleanly
    addFence(-14.0, 192, -59, 186);
    addFence(14.0, 192, 59, 186);

    // 7. OUTER TIMBER PALISADE WALLS pushed north to z = -112 (open clearing at x = -67..-34 in front of Hunter's Cabin & Barracks Back Gate!)
    const palSegments: [number, number, number][] = [
      [-126, -112, 48], [-84, -112, 34], [-22, -112, 24], [34, -112, 48], [78, -112, 48], [126, -112, 48],
    ];
    for (const [px, pz, len] of palSegments) {
      const pw = buildPalisadeWall(len, this.textures);
      pw.position.set(px, islandHeightAt(skagen, px, pz) - 0.15, pz);
      this.skagenTownGroup.add(pw);
      addSolidRect(px, pz, len, 1.35);
    }

    // 8. SOLID BUILDING WALL COLLIDERS (Safe House & Earl's Hall leave doorway porch cleanly open!)
    addSolidRect(-96.4, 18, 9.2, 11.4);   // Safe House main body (east door proxy at -88, 18 stays open!)
    addSolidRect(this.playerHorseStablePos.x, this.playerHorseStablePos.z, 10.6, 6.4);
    addSolidRect(this.coopPos.x, this.coopPos.z, 6.4, 4.8);
    addSolidRect(this.tavernPos.x, this.tavernPos.z, 11.6, 8.6);
    addSolidRect(this.stablePos.x, this.stablePos.z, 8.2, 6.0);
    addSolidRect(this.smithPos.x + 0.6, this.smithPos.z, 10.6, 14.2);
    addSolidRect(this.earlHallPos.x, this.earlHallPos.z - 0.6, 20.5, 11.8); // Earl's Hall walls (front door porch +6.4 stays open!)
    addSolidRect(this.barracksPos.x, this.barracksPos.z - 6.5, 24.4, 10.4); // Enlarged Barracks hall (parade yard stays open!)
    addSolidRect(this.barracksPos.x + 11.4, this.barracksPos.z + 4.9, 1.1, 9.2); // Barracks east weapon racks
    addSolidRect(this.barracksPos.x - 11.2, this.barracksPos.z + 4.0, 1.3, 8.0); // Barracks west training dummies
    addSolidRect(this.marketPos.x, this.marketPos.z, 3.6, 2.6);
    addSolidRect(43, 154, 3.6, 2.6);
    addSolidRect(this.livestockMarketPos.x, this.livestockMarketPos.z, 3.4, 2.6);
    addSolidRect(this.livestockDisplayPenPos.x, this.livestockDisplayPenPos.z, 10.4, 9.2);
    addSolidRect(this.butcherPos.x, this.butcherPos.z, 4.8, 3.6);

    // 9. MINEABLE IRON ORE & WOODPILES (north nodes moved beyond z = -112 palisade!)
    this.oreNodes = [];
    const oreCoords: [number, number][] = [
      [-32, -124], [26, -122], [62, -134], [-64, -128], [88, -124],
    ];
    oreCoords.forEach(([ox, oz], idx) => {
      const oy = islandHeightAt(skagen, ox, oz);
      const node = buildOreNode(this.textures);
      node.position.set(ox, oy - 0.12, oz);
      node.rotation.y = idx * 1.1;
      this.skagenTownGroup.add(node);
      this.oreNodes.push({ id: `ore_${idx}`, mesh: node, pos: new THREE.Vector3(ox, oy, oz), respawnTimer: 0 });
    });

    this.woodNodes = [];
    const woodCoords: [number, number][] = [
      [-47, -4], [18, -122],
    ];
    woodCoords.forEach(([wx2, wz2], idx) => {
      const wy2 = islandHeightAt(skagen, wx2, wz2);
      const wp = buildWoodpile(this.textures);
      wp.position.set(wx2, wy2 - 0.08, wz2);
      wp.rotation.y = idx === 0 ? 0.3 : -0.6;
      this.skagenTownGroup.add(wp);
      this.woodNodes.push({ id: `wood_${idx}`, mesh: wp, pos: new THREE.Vector3(wx2, wy2, wz2), respawnTimer: 0 });
    });

    // Register solid circular obstacles (Well, Harbor Well, Pond, Campfires, Trees, Rocks)
    this.homesteadObstacles = [
      { x: this.wellPos.x, z: this.wellPos.z, r: 1.7, kind: 'rock' },
      { x: this.harborWellPos.x, z: this.harborWellPos.z, r: 1.7, kind: 'rock' },
      { x: this.homesteadCampfirePos.x, z: this.homesteadCampfirePos.z, r: 1.15, kind: 'rock' },
      { x: this.villageCampfirePos.x, z: this.villageCampfirePos.z, r: 1.15, kind: 'rock' },
      { x: this.pondPos.x, z: this.pondPos.z, r: 6.6, kind: 'pond' },
      { x: -95, z: 18, r: 5.5, kind: 'building' }, // Safe House backup circle for dogs/wagons
      { x: this.playerHorseStablePos.x, z: this.playerHorseStablePos.z, r: 5.8, kind: 'building' },
      { x: this.coopPos.x, z: this.coopPos.z, r: 4.5, kind: 'building' },
      { x: this.tavernPos.x, z: this.tavernPos.z, r: 7.2, kind: 'building' },
      { x: this.stablePos.x, z: this.stablePos.z, r: 6.0, kind: 'building' },
      { x: this.smithPos.x, z: this.smithPos.z, r: 8.4, kind: 'building' },
      { x: this.earlHallPos.x, z: this.earlHallPos.z - 0.6, r: 7.4, kind: 'building' },
      { x: this.barracksPos.x, z: this.barracksPos.z - 6.5, r: 6.2, kind: 'building' },
      { x: this.marketPos.x, z: this.marketPos.z, r: 2.6, kind: 'building' },
      { x: 43, z: 154, r: 2.6, kind: 'building' },
      { x: this.livestockMarketPos.x, z: this.livestockMarketPos.z, r: 2.5, kind: 'building' },
      { x: this.livestockDisplayPenPos.x, z: this.livestockDisplayPenPos.z, r: 6.2, kind: 'building' },
      { x: this.butcherPos.x, z: this.butcherPos.z, r: 3.2, kind: 'building' },
    ];
    for (const ft of this.forestTrees) {
      this.homesteadObstacles.push({ x: ft.pos.x, z: ft.pos.z, r: 1.05 * ft.scale, kind: 'tree' });
    }
    for (const rc of this.forestRockColliders) {
      this.homesteadObstacles.push({ x: rc.x, z: rc.z, r: rc.r, kind: 'rock' });
    }

    // KINGSROAD TORCHES & HARBOR DOCK LANTERNS (lining east side at x = 12.8 & expanded west edge at x = -33.2)
    const torchCoords: [number, number][] = [
      [-12.8, 188], [12.8, 188], [-12.8, 158], [12.8, 158], [-12.8, 128], [12.8, 128],
      [-12.8, 106], [12.8, 92], [-33.2, 82], [-33.2, 52], [12.8, 52],
      [-33.2, 28], [-33.2, 12], [12.8, 10], [-33.2, -18],
      [-12.8, -20], [12.8, -20], [-85, 20], [27, 146], [63, 78], [-53, -12],
    ];
    this.streetTorches = [];
    this.streetTorchPositions = [];
    for (let ti = 0; ti < torchCoords.length; ti++) {
      const [tx, tz] = torchCoords[ti];
      const ty = Math.max(0.9, islandHeightAt(skagen, tx, tz));
      const tr = buildStreetTorch(ti % 2 === 0);
      tr.group.position.set(tx, ty - 0.06, tz);
      this.skagenTownGroup.add(tr.group);
      this.streetTorches.push({ flameMat: tr.flameMat, light: tr.light });
      this.streetTorchPositions.push(new THREE.Vector3(tx, ty, tz));
    }

    // VISITING NPC BOAT arriving periodically at Skagen south harbor jetty
    this.visitorBoat = buildVisitorBoat(this.textures);
    this.visitorBoat.position.set(-14, 0, this.visitorBoatZ);
    this.visitorBoat.rotation.y = Math.PI;
    this.visitorBoat.visible = false;
    this.scene.add(this.visitorBoat);

    // ORIK'S DEDICATED MERCHANT SHIP (arrives every 3 in-game days)
    this.orikShip = buildNpcHarborShip(this.textures, 'merchant_orik');
    this.orikShip.position.set(14, 0, this.orikShipZ);
    this.orikShip.rotation.y = Math.PI;
    this.orikShip.visible = this.merchantHere;
    this.scene.add(this.orikShip);

    // 4 ADDITIONAL DISTINCT NPC HARBOR SHIP CLASSES moored around Skagen harbor
    const harborFleet: Array<{ kind: 'fishing_smack' | 'cargo_cog' | 'patrol_knarr' | 'heavy_longship'; x: number; z: number; rotY: number; amp: number; phase: number }> = [
      { kind: 'fishing_smack', x: -34, z: 224, rotY: 0.55, amp: 0.16, phase: 0.4 },
      { kind: 'cargo_cog', x: -56, z: 232, rotY: 1.15, amp: 0.11, phase: 1.8 },
      { kind: 'patrol_knarr', x: 36, z: 226, rotY: -0.62, amp: 0.13, phase: 3.1 },
      { kind: 'heavy_longship', x: 62, z: 234, rotY: -1.25, amp: 0.12, phase: 4.5 },
    ];
    this.npcHarborShips = harborFleet.map((cfg) => {
      const grp = buildNpcHarborShip(this.textures, cfg.kind);
      grp.position.set(cfg.x, 0, cfg.z);
      grp.rotation.y = cfg.rotY;
      this.scene.add(grp);
      return { group: grp, baseX: cfg.x, baseZ: cfg.z, phase: cfg.phase, amp: cfg.amp };
    });

    // NAMED VILLAGE NPCs & TRAVELING MERCHANT CART (Skip earl_hakon outdoors — Earl stays strictly inside!)
    this.npcRigs = [];
    for (const npc of VILLAGE_NPCS) {
      if (npc.id === 'earl_hakon') continue;
      const rig = buildNpcCharacter(npc);
      if (npc.id.startsWith('hunter_')) {
        const bowMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.8 });
        const bow = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 5, 10, Math.PI * 1.15), bowMat);
        bow.position.set(-0.22, 1.28, -0.32);
        bow.rotation.set(0.12, Math.PI * 0.5, -0.55);
        const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.52, 6), bowMat);
        quiver.position.set(0.14, 1.36, -0.3);
        quiver.rotation.z = -0.35;
        rig.group.add(bow, quiver);
      }
      const ny = walkSurfaceHeightAt(skagen, npc.x, npc.z);
      rig.group.position.set(npc.x, ny, npc.z);
      rig.group.rotation.y = npc.rotY;
      this.skagenTownGroup.add(rig.group);
      const hx = npc.homeX ?? npc.x;
      const hz = npc.homeZ ?? npc.z;
      this.npcRigs.push({
        id: npc.id,
        name: npc.name,
        level: npc.level,
        rig,
        pos: new THREE.Vector3(npc.x, ny, npc.z),
        basePos: new THREE.Vector3(npc.x, ny, npc.z),
        homePos: new THREE.Vector3(hx, walkSurfaceHeightAt(skagen, hx, hz), hz),
        isTraveling: Boolean(npc.isTraveling),
      });
      if (npc.isTraveling) {
        const cart = buildTravelingMerchantCart(this.textures);
        cart.position.set(npc.x - 2.8, ny - 0.06, npc.z - 1.2);
        cart.rotation.y = 0.2;
        this.skagenTownGroup.add(cart);
        this.merchantCart = cart;
      }
    }

    // ENTERABLE PLAYER HOUSE INTERIOR (isolated cozy cabin room at y: 80 — HIDDEN when outside!)
    this.houseInterior = buildHouseInterior(this.textures);
    this.houseInterior.group.position.set(0, this.houseOriginY, 0);
    this.houseInterior.group.visible = false;
    this.scene.add(this.houseInterior.group);
    this.houseInterior.exitDoorHit.userData.interact = {
      key: 'Tap',
      label: 'Exit House',
      shortLabel: 'Exit',
      action: 'exit_house',
      maxDist: 5.5,
    };
    this.houseInterior.sleepMatHit.userData.interact = {
      key: 'Tap',
      label: 'Sleep on Straw Mat',
      shortLabel: 'Sleep',
      action: 'sleep_bed',
      maxDist: 5.5,
    };

    // ENTERABLE EARL'S TOWN HOUSE INTERIOR (isolated grand hall at y: 120 — HIDDEN when outside!)
    this.earlHallInterior = buildEarlHallInterior(this.textures);
    this.earlHallInterior.group.position.set(0, this.earlHallOriginY, 0);
    this.earlHallInterior.group.visible = false;
    this.scene.add(this.earlHallInterior.group);
    this.earlHallInterior.exitDoorHit.userData.interact = {
      key: 'Tap', label: 'Exit Earl’s Hall', shortLabel: 'Exit Hall', action: 'exit_earl_hall', maxDist: 6.0,
    };
    this.earlHallInterior.earlHit.userData.interact = {
      key: 'Tap', label: 'Speak with Earl Hakon', shortLabel: 'Earl Hakon', action: 'talk_npc', targetId: 'earl_hakon', maxDist: 7.0,
    };
    this.earlHallInterior.ledgerHit.userData.interact = {
      key: 'Tap', label: 'Tax Ledger & Standing', shortLabel: 'Tax Ledger', action: 'talk_npc', targetId: 'earl_hakon', maxDist: 6.2,
    };
    this.earlHallInteractables = [
      this.earlHallInterior.exitDoorHit,
      this.earlHallInterior.earlHit,
      this.earlHallInterior.ledgerHit,
    ];
    // Place indoor Earl Hakon + 2 ARMED GUARD SOLDIERS flanking him INSIDE earlHallInterior.group!
    const earlIndoorDef = VILLAGE_NPCS.find((n) => n.id === 'earl_hakon');
    if (earlIndoorDef) {
      const earlIndoorRig = buildNpcCharacter(earlIndoorDef);
      earlIndoorRig.group.position.set(0, 0.52, -4.4);
      earlIndoorRig.group.rotation.y = 0;
      this.earlHallInterior.group.add(earlIndoorRig.group);
      this.earlIndoorRig = earlIndoorRig;
    }
    const innerGuardL = buildStickmanWarrior(this.textures, { ...SKAGEN_GUARD_UNIFORM });
    innerGuardL.group.position.set(-3.1, 0.52, -3.9);
    innerGuardL.group.rotation.y = 0.15;
    this.earlHallInterior.group.add(innerGuardL.group);
    const innerGuardR = buildStickmanWarrior(this.textures, { ...SKAGEN_GUARD_UNIFORM });
    innerGuardR.group.position.set(3.1, 0.52, -3.9);
    innerGuardR.group.rotation.y = -0.15;
    this.earlHallInterior.group.add(innerGuardR.group);

    // ENTERABLE 2-STORY TAVERN & UPSTAIRS INN INTERIOR (isolated at y: 160 — HIDDEN when outside!)
    this.tavernInterior = buildTavernInterior(this.textures);
    this.tavernInterior.group.position.set(0, this.tavernOriginY, 0);
    this.tavernInterior.group.visible = false;
    this.tavernInterior.innFloorGroup.visible = Boolean(this.save.tavernInnBuilt);
    this.scene.add(this.tavernInterior.group);
    this.tavernInterior.exitDoorHit.userData.interact = {
      key: 'Tap', label: 'Exit Tavern', shortLabel: 'Exit', action: 'exit_tavern', maxDist: 6.0,
    };
    this.tavernInterior.barLedgerHit.userData.interact = {
      key: 'Tap', label: 'Tavern Bar — Ale & Hot Meals (Dine-In)', shortLabel: 'Ale & Meals', action: 'open_tavern_dine', maxDist: 7.5,
    };
    this.tavernInterior.roomHits.forEach((hit, idx) => {
      hit.userData.interact = {
        key: 'Tap', label: `Manage Guest Room ${idx + 1}`, shortLabel: `Room ${idx + 1}`, action: 'tavern', maxDist: 5.5,
      };
    });
    this.tavernInteractables = [
      this.tavernInterior.exitDoorHit,
      this.tavernInterior.barLedgerHit,
      ...this.tavernInterior.roomHits,
    ];
    this.syncEmployeeEntities();
    this.syncInnRoomSigns();

    this.scene.add(this.ghostGroup);
    this.ghostGroup.visible = false;
    this.rebuildHouseFurniture();

    // REGISTER ALL OUTDOOR RAYCAST INTERACTABLES (Absolute Crosshair Targeting!)
    this.interactables = [];
    const addHitProxy = (
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number,
      data: ContextPrompt & { maxDist: number },
    ) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(sx, sy, sz),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      m.position.set(x, y + sy * 0.5, z);
      m.userData.interact = data;
      this.scene.add(m);
      this.interactables.push(m);
      return m;
    };

    // Farm plot proxies
    this.farmPlots.forEach((fp) => {
      addHitProxy(fp.pos.x, fp.pos.y, fp.pos.z, 2.8, 1.35, 2.8, {
        key: 'Tap',
        label: 'Tend Crop',
        shortLabel: 'Crop',
        action: 'plant',
        plotIndex: fp.index,
        maxDist: 6.2,
      });
    });

    addHitProxy(this.wellPos.x, this.wellPos.y, this.wellPos.z, 2.4, 2.3, 2.4, {
      key: 'Tap',
      label: 'Drink Water',
      shortLabel: 'Drink Water',
      action: 'drink_well',
      maxDist: 6.5,
    });

    addHitProxy(this.harborWellPos.x, this.harborWellPos.y, this.harborWellPos.z, 2.4, 2.3, 2.4, {
      key: 'Tap',
      label: 'Drink Water',
      shortLabel: 'Drink Water',
      action: 'drink_well',
      maxDist: 6.5,
    });

    addHitProxy(this.homesteadCampfirePos.x, this.homesteadCampfirePos.y, this.homesteadCampfirePos.z, 2.6, 2.1, 2.6, {
      key: 'Tap',
      label: 'Campfire — Cook Food',
      shortLabel: 'Cook',
      action: 'open_cooking',
      maxDist: 6.5,
    });

    addHitProxy(this.villageCampfirePos.x, this.villageCampfirePos.y, this.villageCampfirePos.z, 2.6, 2.1, 2.6, {
      key: 'Tap',
      label: 'Campfire — Cook Food',
      shortLabel: 'Cook',
      action: 'open_cooking',
      maxDist: 6.5,
    });

    addHitProxy(0, 0.4, 214, 7.5, 2.2, 6.0, {
      key: 'Tap',
      label: 'Fish off Pier (Common Fish)',
      shortLabel: 'Pier Fish',
      action: 'pier_fish',
      maxDist: 9.5,
    });

    // Starter House Door proxy (enterable cabin!)
    addHitProxy(this.safeHousePos.x, this.safeHousePos.y, this.safeHousePos.z, 3.0, 3.0, 2.6, {
      key: 'Tap',
      label: 'Enter House',
      shortLabel: 'Enter',
      action: 'enter_house',
      maxDist: 6.8,
    });

    // Pen unbuilt outline proxy (only active while !penBuilt)
    addHitProxy(this.penPos.x, this.penPos.y, this.penPos.z, 5.5, 1.8, 4.5, {
      key: 'Tap',
      label: `Build Pen (${PEN_BUILD_COST}g)`,
      shortLabel: `Pen ${PEN_BUILD_COST}g`,
      action: 'build_pen',
      maxDist: 8.5,
    });

    // Manual Water & Feed trough proxies
    this.troughsRig.waterTroughHit.userData.interact = {
      key: 'Tap',
      label: 'Fill Water Trough',
      shortLabel: 'Water Trough',
      action: 'fill_trough_water',
      maxDist: 6.4,
    };
    this.troughsRig.feedTroughHit.userData.interact = {
      key: 'Tap',
      label: 'Fill Feed Trough',
      shortLabel: 'Feed Herd',
      action: 'fill_trough_feed',
      maxDist: 6.4,
    };
    this.interactables.push(this.troughsRig.waterTroughHit, this.troughsRig.feedTroughHit);

    // Fish Pond proxy (generous bank & vertical bounds so looking anywhere at the pond triggers prompt)
    addHitProxy(this.pondPos.x, this.pondPos.y, this.pondPos.z, 11.2, 3.4, 10.2, {
      key: 'Tap',
      label: 'Fish Pond',
      shortLabel: 'Pond',
      action: 'build_pond',
      maxDist: 11.5,
    });

    // Market, Livestock, Blacksmith proxies
    addHitProxy(this.marketPos.x, this.marketPos.y, this.marketPos.z, 4.6, 2.8, 3.2, {
      key: 'Tap',
      label: 'Village Market',
      shortLabel: 'Market',
      action: 'market',
      maxDist: 8.2,
    });
    addHitProxy(this.livestockMarketPos.x, this.livestockMarketPos.y, this.livestockMarketPos.z, 4.2, 2.8, 2.8, {
      key: 'Tap',
      label: 'Livestock Dealer',
      shortLabel: 'Animals',
      action: 'livestock',
      maxDist: 8.0,
    });
    addHitProxy(this.butcherPos.x, this.butcherPos.y, this.butcherPos.z, 5.4, 3.2, 4.0, {
      key: 'Tap',
      label: 'Butcher Store',
      shortLabel: 'Butcher',
      action: 'butcher',
      maxDist: 8.5,
    });
    addHitProxy(this.stablePos.x, this.stablePos.y, this.stablePos.z, 8.6, 3.8, 6.2, {
      key: 'Tap',
      label: 'Horse & Wagon Stable',
      shortLabel: 'Stable',
      action: 'stable',
      maxDist: 10.5,
    });
    addHitProxy(this.tavernPos.x, this.tavernPos.y, this.tavernPos.z, 12.6, 5.0, 9.0, {
      key: 'Tap',
      label: this.save.ownsTavern ? 'Enter Your Tavern' : 'Enter Mead Hall Tavern (Ale & Meals)',
      shortLabel: 'Enter Tavern',
      action: 'enter_tavern',
      maxDist: 12.0,
    });
    addHitProxy(this.coopPos.x, this.coopPos.y, this.coopPos.z, 6.8, 2.2, 5.4, {
      key: 'Tap',
      label: this.save.coopBuilt ? 'Chicken Coop' : `Build Chicken Coop (${COOP_BUILD_COST}g)`,
      shortLabel: this.save.coopBuilt ? 'Coop' : `Coop ${COOP_BUILD_COST}g`,
      action: this.save.coopBuilt ? 'coop_manage' : 'build_coop',
      maxDist: 8.5,
    });
    this.coopRig.waterHit.userData.interact = {
      key: 'Tap', label: 'Fill Coop Water', shortLabel: 'Coop Water', action: 'coop_water', maxDist: 6.5,
    };
    this.coopRig.feedHit.userData.interact = {
      key: 'Tap', label: 'Fill Coop Feed', shortLabel: 'Coop Feed', action: 'coop_feed', maxDist: 6.5,
    };
    this.coopRig.eggsHit.userData.interact = {
      key: 'Tap', label: 'Collect Eggs', shortLabel: 'Eggs', action: 'coop_eggs', maxDist: 6.5,
    };
    this.interactables.push(this.coopRig.waterHit, this.coopRig.feedHit, this.coopRig.eggsHit);
    this.cropBasketRig.hitProxy.userData.interact = {
      key: 'Tap', label: 'Crop Harvest Basket', shortLabel: 'Crop Basket', action: 'crop_basket', maxDist: 5.8,
    };
    this.eggBasketRig.hitProxy.userData.interact = {
      key: 'Tap', label: 'Straw Egg Basket', shortLabel: 'Egg Basket', action: 'egg_basket', maxDist: 5.8,
    };
    this.interactables.push(this.cropBasketRig.hitProxy, this.eggBasketRig.hitProxy);
    addHitProxy(this.smithPos.x, this.smithPos.y, this.smithPos.z, 12.6, 5.4, 15.8, {
      key: 'Tap',
      label: 'Blacksmith Compound',
      shortLabel: 'Smithy',
      action: 'smith',
      maxDist: 12.8,
    });
    // Earl's Town House door proxy (enterable hall!)
    addHitProxy(this.earlHallPos.x, this.earlHallPos.y, this.earlHallPos.z + 6.4, 4.8, 4.6, 2.8, {
      key: 'Tap',
      label: "Enter Earl's Town House",
      shortLabel: "Earl's Hall",
      action: 'enter_earl_hall',
      maxDist: 9.5,
    });

    // Iron Ore & Woodpile proxies
    for (const ore of this.oreNodes) {
      addHitProxy(ore.pos.x, ore.pos.y, ore.pos.z, 2.6, 2.1, 2.6, {
        key: 'Tap',
        label: 'Mine Iron Ore',
        shortLabel: 'Mine Ore',
        action: 'mine_ore',
        targetId: ore.id,
        maxDist: 6.4,
      });
    }
    for (const wood of this.woodNodes) {
      addHitProxy(wood.pos.x, wood.pos.y, wood.pos.z, 2.8, 1.8, 2.4, {
        key: 'Tap',
        label: 'Cut Timber',
        shortLabel: 'Cut Timber',
        action: 'chop_wood',
        targetId: wood.id,
        maxDist: 6.4,
      });
    }

    // Interactive Northern Forest Pine Trees (crosshair raycast with axe!)
    for (const ft of this.forestTrees) {
      this.interactables.push(ft.hitProxy);
    }

    // Player Horse Stable build & trough proxies
    addHitProxy(this.playerHorseStablePos.x, this.playerHorseStablePos.y, this.playerHorseStablePos.z, 10.6, 3.8, 6.6, {
      key: 'Tap',
      label: `Build Horse Stable (${HORSE_STABLE_BUILD_COST}g)`,
      shortLabel: `Stable ${HORSE_STABLE_BUILD_COST}g`,
      action: 'build_horse_stable',
      maxDist: 10.5,
    });
    this.playerHorseStableRig.waterHit.userData.interact = {
      key: 'Tap', label: 'Water Horses', shortLabel: 'Water Horses', action: 'horse_stable_water', maxDist: 6.8,
    };
    this.playerHorseStableRig.feedHit.userData.interact = {
      key: 'Tap', label: 'Feed Horses', shortLabel: 'Feed Horses', action: 'horse_stable_feed', maxDist: 6.8,
    };
    this.interactables.push(this.playerHorseStableRig.waterHit, this.playerHorseStableRig.feedHit);

    // Harbor Task Board raycast proxy
    addHitProxy(this.taskBoardPos.x, this.taskBoardPos.y, this.taskBoardPos.z, 3.2, 3.0, 1.8, {
      key: 'Tap',
      label: 'Harbor Task Board',
      shortLabel: 'Task Board',
      action: 'task_board',
      maxDist: 7.5,
    });

    // Wagon raycast hit proxy (attach horse / drive wagon / unhitch horse!)
    const wProxy = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 2.4, 4.6),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    wProxy.userData.interact = {
      key: 'Tap', label: 'Wagon', shortLabel: 'Wagon', action: 'drive_wagon', maxDist: 7.5,
    };
    this.scene.add(wProxy);
    this.wagonHitProxy = wProxy;
    this.interactables.push(wProxy);

    // Register existing horse & guard dog hit proxies
    for (const h of this.horseEntities) {
      this.interactables.push(h.hitProxy);
    }
    for (const le of this.livestockEntities) {
      if (le.hitProxy) this.interactables.push(le.hitProxy);
    }

    // Named Village NPC proxies
    for (const npc of this.npcRigs) {
      const def = VILLAGE_NPCS.find((v) => v.id === npc.id);
      if (!def) continue;
      const isCaptain = npc.id === 'captain_olaf';
      const m = addHitProxy(
        npc.pos.x,
        npc.pos.y,
        npc.pos.z,
        isCaptain ? 1.9 : 1.4,
        isCaptain ? 2.9 : 2.4,
        isCaptain ? 1.9 : 1.4,
        {
          key: 'Tap',
          label: `Talk to ${def.name}`,
          shortLabel: def.name,
          action: 'talk_npc',
          targetId: npc.id,
          maxDist: isCaptain ? 8.8 : 7.4,
        },
      );
      m.userData.npcId = npc.id;
    }

    // Barracks Training Yard interactive stations (crosshair raycast inside enlarged Barracks)
    const trainY = this.barracksPos.y;
    addHitProxy(this.barracksPos.x - 9.0, trainY, this.barracksPos.z + 8.6, 3.6, 2.8, 2.8, {
      key: 'Tap', label: 'Train Strength (Weighted Logs)', shortLabel: 'Train STR', action: 'train_str', maxDist: 7.5,
    });
    addHitProxy(this.barracksPos.x - 11.2, trainY, this.barracksPos.z + 4.0, 2.6, 2.8, 7.2, {
      key: 'Tap', label: 'Train Strength (Dummies)', shortLabel: 'Train STR', action: 'train_str', maxDist: 7.2,
    });
    addHitProxy(this.barracksPos.x - 5.6, trainY, this.barracksPos.z + 10.8, 4.0, 2.6, 3.6, {
      key: 'Tap', label: 'Train Defense (Shield Wall)', shortLabel: 'Train DEF', action: 'train_def', maxDist: 7.5,
    });
    addHitProxy(this.barracksPos.x + 2.8, trainY, this.barracksPos.z + 10.8, 7.4, 2.6, 2.8, {
      key: 'Tap', label: 'Train Speed (Agility Track)', shortLabel: 'Train SPD', action: 'train_spd', maxDist: 8.5,
    });
    addHitProxy(this.barracksPos.x + 10.2, trainY, this.barracksPos.z + 8.4, 3.2, 2.8, 2.6, {
      key: 'Tap', label: 'Train Dexterity (Target Rings)', shortLabel: 'Train DEX', action: 'train_dex', maxDist: 7.5,
    });
    // Weapon Mastery dedicated Barracks stations
    addHitProxy(this.barracksPos.x + 11.4, trainY, this.barracksPos.z + 4.9, 2.6, 2.8, 6.2, {
      key: 'Tap', label: 'Sword Mastery (Weapon Rack)', shortLabel: 'Sword Drill', action: 'train_sword', maxDist: 7.5,
    });
    addHitProxy(this.barracksPos.x - 9.9, trainY, this.barracksPos.z + 10.6, 5.2, 3.0, 2.8, {
      key: 'Tap', label: 'Archery Mastery (Straw Targets)', shortLabel: 'Bow Drill', action: 'train_archery', maxDist: 8.5,
    });
    addHitProxy(this.barracksPos.x - 7.8, trainY, this.barracksPos.z + 4.0, 2.8, 2.8, 3.4, {
      key: 'Tap', label: 'Shield Mastery (Sparring Post)', shortLabel: 'Shield Drill', action: 'train_shield', maxDist: 7.5,
    });

    // Watchtower climbable ladder crosshair hit proxies (ground base + top deck opening)
    for (const tw of this.watchtowers) {
      addHitProxy(tw.baseEntry.x, tw.baseEntry.y, tw.baseEntry.z, 2.4, Math.min(4.8, tw.platformY * 0.72), 2.4, {
        key: 'Tap',
        label: `Climb ${tw.name}`,
        shortLabel: 'Climb Up',
        action: 'climb_ladder',
        targetId: tw.id,
        maxDist: 6.2,
      });
      addHitProxy(tw.topOutside.x, tw.topDeck.y - 1.2, tw.topOutside.z, 2.4, 3.6, 2.4, {
        key: 'Tap',
        label: `Climb Down ${tw.name}`,
        shortLabel: 'Climb Down',
        action: 'descend_ladder',
        targetId: tw.id,
        maxDist: 6.0,
      });
    }

    // DEEP NORTHERN HUNTING FOREST — Pushed well north behind the z = -112 palisade (never enters town or Earl's compound!)
    this.forestCenter.set(0, 0, -148);
    const spawns: [AnimalKind, number, number][] = [
      ['deer', -38, -138],
      ['deer', 34, -142],
      ['deer', -12, -162],
      ['boar', -24, -132],
      ['boar', 22, -134],
      ['boar', 6, -156],
      ['wolf', -46, -152],
      ['wolf', 44, -156],
      ['bear', -32, -162],
      ['bear', 28, -158],
      ['bear', -6, -172],
    ];
    this.animals = [];
    for (const [kind, ax, az] of spawns) {
      const ay = islandHeightAt(skagen, ax, az);
      const rig = buildAnimal(this.textures, kind);
      rig.group.position.set(ax, ay, az);
      this.scene.add(rig.group);
      const maxHp = kind === 'bear' ? 165 : kind === 'deer' ? 42 : kind === 'boar' ? 62 : 74;
      const animalLevel = kind === 'bear' ? 14 : kind === 'deer' ? 2 : kind === 'boar' ? 4 : 6;
      const animalLabel = kind === 'bear' ? 'Bear' : kind === 'deer' ? 'Deer' : kind === 'boar' ? 'Boar' : 'Wolf';
      const initPlayerLv = this.getPlayerBattleLevel();
      const tc = getThreatColorInfo(initPlayerLv, animalLevel);
      const levelSprite = createLevelLabelSprite(animalLevel, tc.hex, animalLabel);
      levelSprite.position.set(0, kind === 'bear' ? 2.7 : kind === 'deer' ? 2.55 : 2.1, 0);
      rig.group.add(levelSprite);
      this.animals.push({
        id: this.nextEntityId++,
        kind,
        rig,
        pos: new THREE.Vector3(ax, ay, az),
        vel: new THREE.Vector3(),
        homePos: new THREE.Vector3(ax, ay, az),
        yaw: Math.random() * Math.PI * 2,
        hp: maxHp,
        maxHp,
        speed: kind === 'bear' ? 5.6 : kind === 'deer' ? 6.8 : kind === 'wolf' ? 6.4 : 4.2,
        aggressive: kind === 'wolf',
        attackTimer: 0,
        hitFlash: 0,
        wanderTimer: 1 + Math.random() * 2,
        wanderAngle: Math.random() * Math.PI * 2,
        walkPhase: Math.random() * 6,
        dead: false,
        respawnTimer: 0,
        level: animalLevel,
        levelSprite,
      });
    }

    // Skagen Deep Forest Cave Entrance (smallest layered cave, 6 layers)
    const caveY = islandHeightAt(skagen, this.skagenCaveEntrancePos.x, this.skagenCaveEntrancePos.z);
    this.skagenCaveEntrancePos.y = caveY;
    const skagenCaveMesh = buildCaveEntrance(this.textures, false);
    skagenCaveMesh.position.set(this.skagenCaveEntrancePos.x, caveY - 0.15, this.skagenCaveEntrancePos.z);
    this.skagenTownGroup.add(skagenCaveMesh);

    // Skagen Permanent Island Shrine (so ALL islands have shrines!)
    const shrineY = islandHeightAt(skagen, this.skagenShrinePos.x, this.skagenShrinePos.z);
    this.skagenShrinePos.y = shrineY;
    const skShrine = buildIslandShrineMesh(
      (this.save.lootedShrineIslandIds ?? []).includes('skagen') ? 0x38bdf8 : 0xd500f9,
    );
    skShrine.group.position.set(this.skagenShrinePos.x, shrineY - 0.12, this.skagenShrinePos.z);
    this.skagenTownGroup.add(skShrine.group);
    this.skagenShrineShard = skShrine.shard;

    // Hidden Ancient Magic Scroll Pedestal (revealed after 28 cumulative shrine prayer days!)
    const scrollY = islandHeightAt(skagen, this.magicScrollPos.x, this.magicScrollPos.z);
    this.magicScrollPos.y = scrollY;
    const scrollRig = buildMagicScrollMesh();
    scrollRig.group.position.set(this.magicScrollPos.x, scrollY - 0.05, this.magicScrollPos.z);
    scrollRig.group.visible = Boolean(this.save.magicScrollRevealed && !this.save.magicUnlocked);
    this.skagenTownGroup.add(scrollRig.group);
    this.magicScrollRig = scrollRig;

    // Giant Golden Eagle World Event: injured clearing spawn, farm Eagle Post, companion eagle, & gift boar
    const eClearY = islandHeightAt(skagen, this.eagleClearingPos.x, this.eagleClearingPos.z);
    this.eagleClearingPos.y = eClearY;
    const injRig = buildGoldenEagleRig();
    injRig.group.position.set(this.eagleClearingPos.x, eClearY + 0.04, this.eagleClearingPos.z);
    injRig.group.scale.setScalar(1.22);
    injRig.wingL.rotation.set(0.18, -0.14, 0.46);
    injRig.wingR.rotation.set(0.18, 0.14, -0.46);
    injRig.group.visible = false;
    this.skagenTownGroup.add(injRig.group);
    this.injuredEagleRig = injRig;

    const postY = islandHeightAt(skagen, this.eaglePostPos.x, this.eaglePostPos.z);
    this.eaglePostPos.y = postY;
    const postMesh = buildEaglePostMesh();
    postMesh.position.set(this.eaglePostPos.x, postY - 0.05, this.eaglePostPos.z);
    postMesh.visible = Boolean(this.save.eaglePostBuilt);
    this.skagenTownGroup.add(postMesh);
    this.eaglePostMesh = postMesh;

    const compRig = buildGoldenEagleRig();
    compRig.group.scale.setScalar(1.12);
    compRig.group.visible = false;
    this.scene.add(compRig.group);
    this.companionEagleRig = compRig;

    const boarMesh = buildWholeBoarMesh();
    boarMesh.visible = false;
    this.skagenTownGroup.add(boarMesh);
    this.eagleBoarMesh = boarMesh;

    this.syncEagleVisuals();
  }

  private buildSeaRocks(): void {
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x5d676d,
      roughness: 0.88,
      metalness: 0.05,
      flatShading: true,
    });
    const positions: [number, number, number][] = [
      [340, 140, 6.2],
      [-360, 165, 6.8],
      [385, -280, 6.6],
      [-405, -295, 7.2],
      [180, -560, 6.4],
      [-190, -590, 6.0],
      [620, -140, 7.4],
      [-640, -110, 6.8],
      [0, 520, 6.8],
      [740, 110, 7.8],
      [-760, -140, 7.2],
      [210, -840, 6.6],
      [-230, -860, 6.2],
    ];
    for (const [x, z, r] of positions) {
      const g = new THREE.Group();
      const main = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockMat);
      main.scale.set(1.15, 1.45, 0.95);
      main.position.y = r * 0.55;
      main.castShadow = true;
      main.receiveShadow = true;
      const side = new THREE.Mesh(new THREE.DodecahedronGeometry(r * 0.55, 0), rockMat);
      side.position.set(r * 0.8, r * 0.15, r * 0.35);
      g.add(main, side);
      g.position.set(x, -0.35, z);
      g.rotation.y = x * 0.2;
      this.scene.add(g);
      this.seaRocks.push({ x, z, r, mesh: g });
    }
  }

  private getTotalCrew(): number {
    const c = this.save?.crew;
    if (!c) return 0;
    return (c.shield ?? 0) + (c.berserker ?? 0) + (c.archer ?? 0) + (c.horseman ?? 0);
  }

  private getEffectiveStats(): { base: CombatStats; bonus: CombatStats; total: CombatStats } {
    const base: CombatStats = {
      str: this.save.stats?.str ?? INITIAL_COMBAT_STATS.str,
      def: this.save.stats?.def ?? INITIAL_COMBAT_STATS.def,
      spd: this.save.stats?.spd ?? INITIAL_COMBAT_STATS.spd,
      dex: this.save.stats?.dex ?? INITIAL_COMBAT_STATS.dex,
      int: this.save.stats?.int ?? INITIAL_COMBAT_STATS.int,
    };
    const bonus = computeEquipmentStatBonuses(this.save, this.weapon);
    return {
      base,
      bonus,
      total: {
        str: base.str + bonus.str,
        def: base.def + bonus.def,
        spd: base.spd + bonus.spd,
        dex: base.dex + bonus.dex,
        int: base.int + bonus.int,
      },
    };
  }

  private getMaxFocus(): number {
    const { total } = this.getEffectiveStats();
    return computeMaxFocus(total.int);
  }

  private getActiveShrineBlessing(): { kind: ShrineBlessingKind; daysLeft: number } | null {
    const kind = this.save.shrineBlessing;
    if (!kind) return null;
    const today = this.save.totalDaysPassed ?? 1;
    const daysLeft = Math.max(0, (this.save.shrineBlessingUntilDay ?? 0) - today);
    if (daysLeft <= 0) return null;
    return { kind, daysLeft };
  }

  private getEffectiveMaxCargo(): number {
    return getInventorySlotsMax(this.save);
  }

  private getMeatInventoryTotalValueSilver(): number {
    const inv = this.save.inventory;
    const bySp = inv.meatBySpecies ?? {};
    let total = 0;
    let typedSum = 0;
    for (const sp of MEAT_SPECIES_LIST) {
      const q = bySp[sp] ?? 0;
      if (q > 0) {
        total += q * MEAT_DEFS[sp].sellPrice;
        typedSum += q;
      }
    }
    const generic = Math.max(0, (inv.meat ?? 0) - typedSum);
    total += generic * MARKET_PRICES.meatSell;
    return total;
  }

  private syncMeatTotals(): void {
    const inv = this.save.inventory;
    if (!inv.meatBySpecies) return;
    const typedSum = MEAT_SPECIES_LIST.reduce((s, sp) => s + (inv.meatBySpecies?.[sp] ?? 0), 0);
    if ((inv.meat ?? 0) < typedSum) {
      inv.meat = typedSum;
    }
  }

  private addTypedMeat(species: MeatSpecies, qty: number): void {
    if (qty <= 0) return;
    if (!this.save.inventory.meatBySpecies) this.save.inventory.meatBySpecies = {};
    this.save.inventory.meatBySpecies[species] = (this.save.inventory.meatBySpecies[species] ?? 0) + qty;
    this.save.inventory.meat = (this.save.inventory.meat ?? 0) + qty;
  }

  private consumeAnyMeat(qty: number): void {
    let rem = qty;
    const bySp = this.save.inventory.meatBySpecies ?? {};
    // Consume cheapest cuts first so Bear & Wolf meat are preserved for high-value sales!
    for (const sp of MEAT_SPECIES_LIST) {
      if (rem <= 0) break;
      const have = bySp[sp] ?? 0;
      if (have > 0) {
        const take = Math.min(have, rem);
        bySp[sp] = have - take;
        rem -= take;
      }
    }
    this.save.inventory.meat = Math.max(0, (this.save.inventory.meat ?? 0) - qty);
  }

  private hasSlotForNewItem(alreadyOwnedQty: number): boolean {
    if (alreadyOwnedQty > 0) return true; // stacking into an existing slot never needs a new slot!
    return getInventorySlotsUsed(this.save) < getInventorySlotsMax(this.save);
  }

  private recomputePlayerStats(): void {
    const tier = computeTier(this.save);
    const tierHp =
      tier === 'King' ? 85 : tier === 'Jarl' ? 55 : tier === 'Captain' ? 30 : tier === 'Sailor' ? 15 : 0;
    const cloakHp = this.save.hasVarangianCloak ? 20 : 0;
    const { total } = this.getEffectiveStats();
    const defHp = Math.max(0, total.def - 10) * 2;
    this.playerMaxHp = 100 + tierHp + this.save.hpBonus + cloakHp + defHp;
    this.playerShipMaxHp = getShipMaxHp(this.save);
    if (this.playerShip) {
      const crewCount = Math.max(0, this.getTotalCrew());
      this.playerShip.updateShieldCount(Math.min(12, crewCount));
      this.playerShip.updateCrewCount(crewCount);
      const scale = this.save.hasShip ? SHIP_TIERS[this.save.shipLevel - 1].scale : 0.78;
      this.playerShip.group.scale.setScalar(scale);
      this.playerShip.updateShipUpgrades(
        this.save.shipLevel,
        this.save.shipHullUpgrade ?? 0,
        this.save.shipCargoUpgrade ?? 0,
        this.save.shipSailUpgrade ?? 0,
        this.save.shipCrewUpgrade ?? 0,
      );
    }
    if (this.playerRig) {
      const wantHorns = tier === 'Jarl';
      const wantCrown = tier === 'King';
      if (Boolean(this.playerRig.helmetHorns) !== wantHorns || Boolean(this.playerRig.crown) !== wantCrown) {
        this.rebuildPlayerRig();
      }
    }
  }

  private spawnIslandGarrison(isl: IslandRuntime): void {
    if (isl.spawnedGarrison || isl.def.isHome) return;
    isl.spawnedGarrison = true;
    const owner = this.save.islands[isl.def.id].owner;
    const fortBonus = this.save.islands[isl.def.id].fortLevel;

    for (let i = this.units.length - 1; i >= 0; i--) {
      if (this.units[i].islandId === isl.def.id && this.units[i].faction !== 'player') {
        this.removeUnitAt(i);
      }
    }

    if (owner === 'player') {
      const count = 2 + fortBonus;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const x = isl.def.x + Math.cos(a) * 6;
        const z = isl.def.z + Math.sin(a) * 6;
        const u = this.createUnit('player', i === 0 && fortBonus > 0 ? 'archer' : 'shield', x, z, isl.def.id);
        u.holdPos.set(x, islandHeightAt(isl.def, x, z), z);
      }
      return;
    }

    const types: MercType[] = [];
    (Object.keys(isl.def.garrison) as MercType[]).forEach((t) => {
      const n = isl.def.garrison[t] ?? 0;
      for (let k = 0; k < n; k++) types.push(t);
    });
    if (fortBonus > 0 && isl.def.tier >= 2) types.push('shield');

    types.forEach((t, idx) => {
      const a = isl.def.dockAngle + (idx / Math.max(1, types.length)) * Math.PI * 2;
      const r = 7 + (idx % 3) * 3.8;
      const x = isl.def.x + Math.cos(a) * r;
      const z = isl.def.z + Math.sin(a) * r;
      this.createUnit(owner, t, x, z, isl.def.id);
    });

    if (isl.def.tier >= 3) {
      this.createUnit(owner, 'boss', isl.def.x, isl.def.z + 2.5, isl.def.id);
    }
  }

  private createUnit(
    faction: Faction,
    type: MercType | 'boss',
    x: number,
    z: number,
    islandId: string | null,
    opts?: { level?: number; labelName?: string; isEarl?: boolean },
  ): UnitEntity {
    const isBoss = type === 'boss';
    const def = isBoss ? MERC_DEFS.shield : MERC_DEFS[type];
    const weaponMap: Record<MercType | 'boss', WeaponId> = {
      shield: 'sword',
      berserker: 'axe',
      archer: 'bow',
      horseman: 'spear',
      boss: 'axe',
    };
    const isKingdomBoss = isBoss && islandId === 'valgard';
    const isEarl = Boolean(opts?.isEarl);
    const islObj = islandId ? this.islands.find((i) => i.def.id === islandId) : null;
    const islTier = islObj?.def.tier ?? 1;

    // Assign true combat levels: Earl Lv. 520, regular guards/mercs Lv. 50-180, bosses scaled higher
    const computedLevel = opts?.level ?? (
      isEarl
        ? getNpcLevel('earl_hakon')
        : isBoss
          ? Math.min(360, 140 + islTier * 48)
          : faction === 'player'
            ? Math.min(180, 52 + (this.save.weaponLevel - 1) * 20 + Math.min(60, Math.floor((this.save.playerLevel ?? 1) * 0.6)))
            : Math.min(180, 50 + islTier * 26 + (type === 'horseman' ? 24 : type === 'berserker' ? 14 : 0))
    );
    const labelName = opts?.labelName ?? (
      isEarl
        ? 'Earl Hakon'
        : isBoss
          ? (isKingdomBoss ? 'High King' : 'War-Jarl')
          : faction === 'player'
            ? (type === 'shield' ? 'Shieldman' : type === 'berserker' ? 'Berserker' : type === 'archer' ? 'Archer' : 'Rider')
            : (type === 'shield' ? 'Guard' : type === 'berserker' ? 'Raider' : type === 'archer' ? 'Bowman' : 'Outrider')
    );

    const helmet = isKingdomBoss || isEarl
      ? 'crown'
      : isBoss
        ? 'horns'
        : type === 'archer'
          ? 'cap'
          : type === 'berserker'
            ? 'horns'
            : 'steel';
    const hasShield = type === 'shield' || type === 'horseman' || isBoss;

    const rig = buildStickmanWarrior(this.textures, {
      faction,
      helmet,
      weapon: weaponMap[type],
      hasShield,
      scale: isEarl ? 1.32 : isBoss ? 1.24 : type === 'berserker' ? 1.05 : 0.96,
    });

    let horseRig: HorseRig | undefined;
    if (type === 'horseman') {
      horseRig = buildHorse(this.textures, faction === 'player' ? 0x6b4b32 : 0x3b3836);
      rig.setMountedPose(true);
      horseRig.riderAnchor.add(rig.group);
      this.scene.add(horseRig.group);
    } else {
      this.scene.add(rig.group);
    }

    const root = horseRig ? horseRig.group : rig.group;
    let hpBar: THREE.Mesh | undefined;
    let hpBarFill: THREE.Mesh | undefined;
    if (faction !== 'player') {
      hpBar = new THREE.Mesh(
        new THREE.PlaneGeometry(isEarl ? 1.55 : 1.15, isEarl ? 0.17 : 0.14),
        new THREE.MeshBasicMaterial({ color: 0x16191e, side: THREE.DoubleSide }),
      );
      hpBar.position.set(0, isEarl ? 3.55 : isBoss ? 3.25 : 2.95, 0);
      hpBarFill = new THREE.Mesh(
        new THREE.PlaneGeometry(isEarl ? 1.44 : 1.06, isEarl ? 0.1 : 0.085),
        new THREE.MeshBasicMaterial({ color: isEarl ? 0xfbbf24 : isBoss ? 0xe0ae48 : 0xd44b3c, side: THREE.DoubleSide }),
      );
      hpBarFill.position.z = 0.01;
      hpBar.add(hpBarFill);
      root.add(hpBar);
    }

    const tc = getThreatColorInfo(this.getPlayerBattleLevel(), computedLevel);
    const levelSprite = createLevelLabelSprite(computedLevel, tc.hex, labelName);
    levelSprite.position.set(0, isEarl ? 4.08 : isBoss ? 3.72 : 3.38, 0);
    levelSprite.scale.set(isEarl ? 3.8 : 2.9, 0.7, 1);
    root.add(levelSprite);

    const y = islObj ? islandHeightAt(islObj.def, x, z) : 0;
    root.position.set(x, y, z);

    const scaled = computeScaledNpcCombat(computedLevel, isBoss, isEarl);
    const maxHp = faction === 'player'
      ? Math.round(scaled.maxHp * (1 + (this.save.weaponLevel - 1) * 0.14))
      : scaled.maxHp;
    const dmg = faction === 'player'
      ? Math.round(scaled.damage * (1 + (this.save.weaponLevel - 1) * 0.16 + (this.save.crewForgedCount ?? 0) * SMITH_CREW_BONUS_PER_WEAPON))
      : scaled.damage;

    const entity: UnitEntity = {
      id: this.nextEntityId++,
      faction,
      type,
      rig,
      horseRig,
      pos: new THREE.Vector3(x, y, z),
      vel: new THREE.Vector3(),
      yaw: 0,
      hp: maxHp,
      maxHp,
      damage: dmg,
      speed: isEarl ? 6.1 : isBoss ? 5.6 : def.speed,
      range: isEarl ? 3.8 : isBoss ? 3.4 : def.range,
      attackCd: isEarl ? 0.95 : isBoss ? 1.05 : def.attackCooldown,
      attackTimer: Math.random() * 0.4,
      swingAnim: 0,
      hitFlash: 0,
      hasShield,
      islandId,
      dead: false,
      ragdollTime: 0,
      ragdollRotVel: new THREE.Vector3(),
      walkPhase: Math.random() * Math.PI * 2,
      holdPos: new THREE.Vector3(x, y, z),
      hpBar,
      hpBarFill,
      level: computedLevel,
      defensePct: scaled.defensePct,
      labelName,
      levelSprite,
      isEarl,
    };
    this.units.push(entity);
    return entity;
  }

  private removeUnitAt(idx: number): void {
    const u = this.units[idx];
    const grp = u.horseRig ? u.horseRig.group : u.rig.group;
    this.scene.remove(grp);
    this.disposeObject3D(grp);
    this.units.splice(idx, 1);
  }

  private spawnPlayerCrewForRaid(isl: IslandRuntime): void {
    for (let i = this.units.length - 1; i >= 0; i--) {
      if (this.units[i].faction === 'player' && this.units[i].islandId !== isl.def.id) {
        this.removeUnitAt(i);
      }
    }
    const orderTypes: MercType[] = ['shield', 'berserker', 'archer', 'horseman'];
    let idx = 0;
    for (const t of orderTypes) {
      // Spawn up to 12 visible squad members representing larger crews cleanly on screen
      const count = Math.min(this.save.crew[t], 4);
      for (let k = 0; k < count; k++) {
        const offX = ((idx % 4) - 1.5) * 2.1;
        const offZ = Math.floor(idx / 4) * 2.1 + 1.8;
        const ux = isl.beachPos.x + offX;
        const uz = isl.beachPos.z + offZ;
        const u = this.createUnit('player', t, ux, uz, isl.def.id);
        u.holdPos.set(ux, islandHeightAt(isl.def, ux, uz), uz);
        idx++;
      }
    }
  }

  private spawnEnemyShip(pos: THREE.Vector3, targetIslandId: string | null): void {
    const rig = buildLongship(this.textures, false, targetIslandId ? 6 : 4);
    rig.group.position.copy(pos);
    this.scene.add(rig.group);
    this.enemyShips.push({
      id: this.nextEntityId++,
      rig,
      pos: pos.clone(),
      yaw: Math.random() * Math.PI * 2,
      hp: targetIslandId ? 130 : 85,
      maxHp: targetIslandId ? 130 : 85,
      targetIslandId,
      patrolCenter: pos.clone(),
      patrolAngle: Math.random() * Math.PI * 2,
      fireTimer: 2.5,
      dead: false,
      sinkTimer: 0,
    });
  }

  private spawnParticles(pos: THREE.Vector3, color: number, count: number, speed = 7, scale = 1): void {
    const maxParticles = 90;
    const allowed = Math.max(0, Math.min(count, maxParticles - this.particles.length));
    if (allowed <= 0) return;
    let mat = this.particleMats.get(color);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ color });
      this.particleMats.set(color, mat);
    }
    for (let i = 0; i < allowed; i++) {
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(pos);
      mesh.scale.setScalar(scale * (0.7 + Math.random() * 0.6));
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.4 + Math.random() * 0.7);
      this.particles.push({
        mesh,
        pos: pos.clone(),
        vel: new THREE.Vector3(Math.cos(a) * sp, 2.5 + Math.random() * speed * 0.75, Math.sin(a) * sp),
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        gravity: 16,
        scale0: mesh.scale.x,
      });
    }
  }

  private spawnBloodSpray(pos: THREE.Vector3, dir: THREE.Vector3, count: number, heavy = false): void {
    const maxParticles = 90;
    const allowed = Math.max(0, Math.min(count, maxParticles - this.particles.length));
    for (let i = 0; i < allowed; i++) {
      const mat = i % 3 === 0 ? this.bloodDarkMat : this.bloodBrightMat;
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(pos);
      const sc = (heavy ? 0.75 : 0.48) * (0.65 + Math.random() * 0.7);
      mesh.scale.setScalar(sc);
      this.scene.add(mesh);
      const spread = heavy ? 4.8 : 3.2;
      const vel = new THREE.Vector3(
        dir.x * (heavy ? 6.5 : 4.2) + (Math.random() - 0.5) * spread,
        1.8 + Math.random() * (heavy ? 4.8 : 3.1),
        dir.z * (heavy ? 6.5 : 4.2) + (Math.random() - 0.5) * spread,
      );
      this.particles.push({
        mesh,
        pos: pos.clone(),
        vel,
        life: 0,
        maxLife: (heavy ? 0.42 : 0.30) + Math.random() * 0.22,
        gravity: 19,
        scale0: sc,
      });
    }
  }

  private spawnBloodDecal(x: number, z: number, islDef: IslandDef | null): void {
    // Strict FIFO pool cap so mobile FPS stays locked
    if (this.bloodDecals.length >= 26) {
      const oldest = this.bloodDecals.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }
    const y = (islDef ? islandHeightAt(islDef, x, z) : 0) + 0.04;
    const mesh = new THREE.Mesh(this.bloodDecalGeo, this.bloodDecalMat);
    mesh.position.set(x + (Math.random() - 0.5) * 0.35, y, z + (Math.random() - 0.5) * 0.35);
    const s = 0.65 + Math.random() * 0.8;
    mesh.scale.set(s, 1, s * (0.8 + Math.random() * 0.4));
    this.scene.add(mesh);
    this.bloodDecals.push({ mesh, life: 45 });
  }

  private spawnSparks(pos: THREE.Vector3, count = 6): void {
    const allowed = Math.max(0, Math.min(count, 90 - this.particles.length));
    for (let i = 0; i < allowed; i++) {
      const mesh = new THREE.Mesh(this.particleGeo, this.sparkMat);
      mesh.position.copy(pos);
      const sc = 0.28 + Math.random() * 0.26;
      mesh.scale.setScalar(sc);
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2;
      const sp = 5.5 + Math.random() * 5.0;
      this.particles.push({
        mesh,
        pos: pos.clone(),
        vel: new THREE.Vector3(Math.cos(a) * sp, 2.2 + Math.random() * 4.5, Math.sin(a) * sp),
        life: 0,
        maxLife: 0.16 + Math.random() * 0.14,
        gravity: 22,
        scale0: sc,
      });
    }
  }

  private showBanner(text: string, tone: EventBanner['tone'] = 'gold', duration = 3.2): void {
    this.banner = { text, tone, id: this.bannerId++ };
    this.bannerTimer = duration;
    this.emitHud();
  }

  private addShake(strength: number, time = 0.2): void {
    this.shakeStrength = Math.max(this.shakeStrength, strength);
    this.shakeTime = Math.max(this.shakeTime, time);
  }

  // ---- PUBLIC CONTROLS FOR REACT / MOBILE UI ----
  public setJoystick(x: number, y: number): void {
    this.joyX = THREE.MathUtils.clamp(x, -1, 1);
    this.joyY = THREE.MathUtils.clamp(y, -1, 1);
  }

  public setBlockHeld(held: boolean): void {
    if (held && !this.blockHeld) {
      this.blockPressTimestamp = this.elapsed;
    }
    this.blockHeld = held;
  }

  public setBoostHeld(held: boolean): void {
    this.boostHeld = held;
  }

  public setSprintHeld(held: boolean): void {
    this.sprintHeld = held;
  }

  public toggleCameraMode(): void {
    // Strictly First-Person View everywhere — 3rd person removed.
    this.cameraMode = 'first';
    this.fpvHands.group.visible = this.mode === 'land' && this.phase === 'playing';
    this.playerRig.group.visible = false;
    this.playerHorseRig.group.visible = false;
  }

  public dodge(): void {
    if (this.phase !== 'playing' || this.mode !== 'land' || this.dodgeCooldown > 0 || this.dodgeTimer > 0) return;
    const { total } = this.getEffectiveStats();
    const stamCost = Math.max(18, 32 - Math.floor(Math.max(0, total.dex - 10) / 4));
    if (this.playerStamina < stamCost) {
      this.showBanner('Low stamina — wait a moment', 'neutral', 1.4);
      return;
    }

    // Compute smooth directional sidestep/dash from joystick/WASD relative to camera!
    const keyF = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const keyR = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
    const moveF = THREE.MathUtils.clamp(keyF - this.joyY, -1, 1);
    const moveR = THREE.MathUtils.clamp(keyR + this.joyX, -1, 1);

    this.camera.getWorldDirection(_vecA);
    _vecA.y = 0;
    if (_vecA.lengthSq() < 0.001) _vecA.set(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));
    _vecA.normalize();
    _vecB.crossVectors(_vecA, THREE.Object3D.DEFAULT_UP).normalize();

    _vecC.set(0, 0, 0).addScaledVector(_vecA, moveF).addScaledVector(_vecB, moveR);
    if (_vecC.lengthSq() > 0.02) {
      _vecC.normalize();
      this.dodgeTiltSign = moveR < -0.15 ? 1 : moveR > 0.15 ? -1 : 0;
    } else {
      // No input held -> crisp back-right evade step
      _vecC.copy(_vecB).multiplyScalar(0.85).addScaledVector(_vecA, -0.52).normalize();
      this.dodgeTiltSign = -1;
    }

    this.dodgeDirX = _vecC.x;
    this.dodgeDirZ = _vecC.z;
    this.dodgeDuration = 0.28;
    this.dodgeTimer = this.dodgeDuration;
    this.dodgeCooldown = Math.max(0.42, 0.62 - Math.min(0.18, Math.max(0, total.spd - 10) * 0.004));
    this.playerStamina = Math.max(0, this.playerStamina - stamCost);
    this.combatDodges++;
    this.audio.playSwordSwing(false);
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.25, 0)), 0xc7bc9c, 6, 3.8, 0.65);
  }

  public eatMeat(): boolean {
    if (this.save.inventory.meat <= 0) return false;
    this.audio.playHit(false);
    this.showBanner('Raw meat cannot be eaten! Cook it at a campfire or hearth first.', 'danger', 2.8);
    return false;
  }

  public startGame(continueSave: boolean): void {
    this.audio.unlock();
    if (!continueSave) {
      this.save = createInitialSave();
      this.hasExistingSave = false;
      this.resetWorldToSave();
    }
    this.phase = 'playing';
    this.syncOrikScheduleFromSave();
    this.recomputePlayerStats();
    this.playerHp = this.playerMaxHp;
    this.playerShipHp = this.playerShipMaxHp;
    const eqCrafted = this.save.equippedCraftedId
      ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId)
      : undefined;
    if (eqCrafted) {
      this.weapon = eqCrafted.weaponType;
    } else {
      this.weapon = this.save.unlockedWeapons.includes(this.weapon)
        ? this.weapon
        : this.save.unlockedWeapons[this.save.unlockedWeapons.length - 1] ?? 'unarmed';
    }
    this.rebuildPlayerRig();
    this.placePlayerAtSkagenFarm();
    if (!continueSave) {
      // Spawn New Game right inside the cozy starter cabin facing hearth, chest & straw sleeping mat
      this.enterHouse();
      this.playerPos.set(0, this.houseOriginY, 2.2);
      this.playerYaw = Math.PI;
    }
    this.audio.playWarHorn();
    if (!this.save.hasShip) {
      if (!continueSave) {
        this.showBanner('Welcome home! Use your Sleeping Mat, Chest & check the Harbor Task Board', 'gold', 5.2);
      } else {
        this.showBanner('Welcome back! Visit the Harbor Task Board for extra coin', 'neutral', 4.0);
      }
    } else {
      this.showBanner('Welcome back to Skagen! Visit the dock to sail', 'neutral', 3.4);
    }
    this.emitHud();
  }

  private resetWorldToSave(): void {
    for (const u of this.units) {
      const grp = u.horseRig ? u.horseRig.group : u.rig.group;
      this.scene.remove(grp);
      this.disposeObject3D(grp);
    }
    this.units = [];
    for (const es of this.enemyShips) {
      this.scene.remove(es.rig.group);
      this.disposeObject3D(es.rig.group);
    }
    this.enemyShips = [];
    for (const v of this.visitorNpcs) {
      this.scene.remove(v.rig.group);
      this.disposeObject3D(v.rig.group);
    }
    this.visitorNpcs = [];
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    for (const sa of this.stuckArrows) this.scene.remove(sa.mesh);
    this.stuckArrows = [];
    this.clearThrownSpear(false);
    this.farmPlots.forEach((fp, idx) => {
      const s = this.save.farmPlots[idx] ?? { stage: 'empty', progress: 0 };
      fp.rig.setStage(s.stage, s.progress);
    });
    for (const isl of this.islands) {
      const s = this.save.islands[isl.def.id];
      isl.banner.setOwner(s.owner);
      isl.wallsGroup.visible = s.fortLevel > 0;
      isl.spawnedGarrison = false;
      isl.underAttack = false;
      isl.chests.forEach((c, idx) => {
        c.collected = idx >= s.chestsLeft;
        c.group.visible = !c.collected;
      });
    }
    this.spawnEnemyShip(new THREE.Vector3(380, 0, -190), null);
    this.spawnEnemyShip(new THREE.Vector3(-410, 0, -220), null);
    this.weapon = 'unarmed';
    this.mounted = false;
    this.drivingWagon = false;
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = false;
    this.earlChallengeActive = false;
    this.armyMoralePlayer = 100;
    this.armyMoraleEnemy = 100;
    this.enemyRouting = false;
    this.inShieldWallStance = false;
    this.bloodFlash = 0;
    const initRank = computeVikingRankInfo(this.save);
    this.lastRankId = initRank.id;
    this.lastRankInfo = initRank;
    this.rankUpMilestone = null;
    for (const d of this.bloodDecals) this.scene.remove(d.mesh);
    this.bloodDecals = [];
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.streamIslandTown('skagen');
    this.placingFurniture = null;
    this.talkingNpcId = null;
    this.fishingState = 'idle';
    this.fishingTimer = 0;
    this.ghostGroup.visible = false;
    this.cameraMode = 'first';
    if (this.fpvHands) {
      this.fpvHands.setWeapon('unarmed');
      this.fpvHands.setDrivingReins(false);
      this.fpvHands.group.visible = this.mode === 'land';
    }
    if (this.penRig) {
      this.penRig.setBuilt(this.save.penBuilt);
      this.penRig.setTier(getPenTier(this.save));
    }
    if (this.coopRig) {
      this.coopRig.setBuilt(this.save.coopBuilt);
      this.coopRig.setTier(getCoopTier(this.save));
      this.coopRig.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, getCoopBarrelMax(this.save));
    }
    if (this.cropBasketRig) {
      this.cropBasketRig.setBuilt(Boolean(this.save.cropBasketBuilt));
      this.cropBasketRig.setCount(getCropBasketTotal(this.save), BASKET_MAX_ITEMS);
    }
    if (this.eggBasketRig) {
      this.eggBasketRig.setBuilt(Boolean(this.save.eggBasketBuilt));
      this.eggBasketRig.setCount(this.save.eggBasketCount ?? 0, BASKET_MAX_ITEMS);
    }
    if (this.playerHorseStableRig) this.playerHorseStableRig.setBuilt(this.save.horseStableBuilt);
    if (this.troughsRig) {
      this.troughsRig.setTier(getPenTier(this.save));
      this.troughsRig.setLevels(this.save.penWater, this.save.penFeed, getPenBarrelMax(this.save));
    }
    if (this.pondRig) {
      this.pondRig.setBuilt(this.save.pondBuilt);
      this.pondRig.setTier(getPondTier(this.save));
      this.pondRig.setPondFish(this.save.pondFish);
    }
    this.lastPenTier = getPenTier(this.save);
    this.lastCoopTier = getCoopTier(this.save);
    this.lastPondTier = getPondTier(this.save);
    this.rebuildHouseFurniture();
    this.syncLivestockMeshes();
    this.syncHorseMeshes();
  }

  public setMuted(m: boolean): void {
    this.audio.setMuted(m);
    this.emitHud();
  }

  public selectWeapon(w: WeaponId, opts?: { keepCrafted?: boolean }): void {
    if (w === 'spear' && this.thrownSpear) {
      this.showBanner('Your spear is stuck out there — retrieve it manually!', 'danger', 2.2);
      return;
    }
    const allowedByCrafted = Boolean(opts?.keepCrafted && this.save.equippedCraftedId);
    const matchingCrafted =
      !opts?.keepCrafted && !this.save.unlockedWeapons.includes(w)
        ? this.save.craftedWeapons.find((c) => c.weaponType === w && (c.durability ?? 1) > 0)
        : undefined;
    if (!this.save.unlockedWeapons.includes(w) && !allowedByCrafted && !matchingCrafted) return;
    if (matchingCrafted) {
      this.save.equippedCraftedId = matchingCrafted.id;
    } else if (!opts?.keepCrafted) {
      this.save.equippedCraftedId = null;
    }
    this.weapon = w;
    this.playerRig.setWeapon(w);
    this.playerRig.setShieldVisible(w === 'sword');
    this.fpvHands.setWeapon(w);
    if (w !== 'bow') {
      this.arrowIgnitingTimer = 0;
      this.fpvHands.bowArrowFlame.setVisible(false);
    }
    if (w !== 'spear') {
      this.cancelSpearThrowCharge();
    }
    this.emitHud();
  }

  public setOrder(order: BattleOrder): void {
    this.audio.unlock();
    this.order = order;
    this.audio.playWarHorn();
    if (this.mode === 'land') {
      this.commandRing.position.set(this.playerPos.x, this.playerPos.y + 0.14, this.playerPos.z);
      this.commandRingTimer = 1.6;
      if (order === 'hold') {
        for (const u of this.units) {
          if (u.faction === 'player' && !u.dead) u.holdPos.copy(u.pos);
        }
      }
      this.showBanner(
        order === 'follow' ? 'Order: Follow' : order === 'charge' ? 'Order: Charge' : 'Order: Hold',
        'neutral',
        1.8,
      );
    }
    this.emitHud();
  }

  public setFormation(formation: BattleFormation): void {
    this.audio.unlock();
    this.formation = formation;
    this.audio.playWarHorn();
    if (this.mode === 'land') {
      this.commandRing.position.set(this.playerPos.x, this.playerPos.y + 0.14, this.playerPos.z);
      this.commandRingTimer = 1.4;
      const label =
        formation === 'shield_wall'
          ? 'Skjaldborg · Shield Wall!'
          : formation === 'wedge'
            ? 'Svínfylking · Boar Wedge!'
            : 'Loose Skirmish!';
      this.showBanner(label, 'neutral', 1.9);
    }
    this.emitHud();
  }

  public triggerContextAction(action?: ContextPrompt['action']): void {
    this.audio.unlock();
    // Always allow reliable wagon Step Down / Unhitch without requiring crosshair raycast hit!
    if (action === 'drive_wagon' && this.drivingWagon) {
      this.stepDownFromWagon();
      return;
    }
    if (action === 'unhitch_horse' && this.save.hitchedHorseId) {
      this.unhitchHorseFromWagon();
      return;
    }
    const prompt = action ? this.findPromptByAction(action) : this.getContextPrompts().primary;
    if (!prompt) return;

    if (prompt.action === 'plant' && prompt.plotIndex !== undefined) {
      const plot = this.save.farmPlots[prompt.plotIndex];
      const seedType: CropType = this.getActiveSeed();
      const haveSeed = this.save.inventory.seedsByCrop?.[seedType] ?? 0;
      if (haveSeed <= 0) {
        this.showBanner(`No seeds! Buy seeds at Astrid's Market by the harbor`, 'danger', 2.4);
        return;
      }
      this.save.inventory.seedsByCrop[seedType]--;
      this.syncSeedTotals();
      plot.stage = 'planted';
      plot.progress = 0;
      plot.cropType = seedType;
      this.farmPlots[prompt.plotIndex].rig.setStage('planted', 0, seedType);
      this.spawnParticles(this.farmPlots[prompt.plotIndex].pos.clone().add(new THREE.Vector3(0, 0.4, 0)), 0x6ba644, 5, 4, 0.65);
      this.audio.playHit(false);
      this.showBanner(`Planted ${CROP_DEFS[seedType].name}! Water it to grow`, 'neutral', 2.0);
      this.persistSave();
      this.emitHud();
    } else if (prompt.action === 'water' && prompt.plotIndex !== undefined) {
      if (this.save.inventory.waterCharges <= 0) {
        this.showBanner('Bucket empty! Refill at the stone Well', 'danger', 2.4);
        return;
      }
      this.save.inventory.waterCharges--;
      const plot = this.save.farmPlots[prompt.plotIndex];
      plot.stage = 'watered';
      plot.progress = 0.05;
      this.farmPlots[prompt.plotIndex].rig.setStage('watered', 0.05, plot.cropType ?? 'wheat');
      this.spawnParticles(this.farmPlots[prompt.plotIndex].pos.clone().add(new THREE.Vector3(0, 0.6, 0)), 0x52b6e6, 8, 5, 0.7);
      this.audio.playSplash();
      this.persistSave();
      this.emitHud();
    } else if (prompt.action === 'harvest' && prompt.plotIndex !== undefined) {
      const plot = this.save.farmPlots[prompt.plotIndex];
      const cropType: CropType = plot.cropType ?? 'wheat';
      const cropDef = CROP_DEFS[cropType];
      if (!this.hasSlotForNewItem(this.save.inventory.cropsByType[cropType] ?? 0)) {
        this.showBanner('Bag is full! Every item slot is occupied — store or sell goods.', 'danger', 2.6);
        return;
      }
      plot.stage = 'empty';
      plot.progress = 0;
      this.farmPlots[prompt.plotIndex].rig.setStage('empty', 0, cropType);
      const blessing = this.getActiveShrineBlessing();
      const harvestQty = blessing?.kind === 'harvest' ? 3 : 2;
      this.save.inventory.cropsByType[cropType] = (this.save.inventory.cropsByType[cropType] ?? 0) + harvestQty;
      this.syncCropTotals();
      this.save.renown += 2;
      this.spawnParticles(this.farmPlots[prompt.plotIndex].pos.clone().add(new THREE.Vector3(0, 0.8, 0)), cropDef.color, 10, 6, 0.8);
      this.audio.playCoin();
      this.showBanner(`Harvested ${harvestQty} ${cropDef.name}${blessing?.kind === 'harvest' ? ' (Harvest Blessing!)' : ''}!`, 'gold', 2.6);
      this.persistSave();
      this.emitHud();
    } else if (prompt.action === 'well' || prompt.action === 'drink_well') {
      this.drinkWell();
    } else if (prompt.action === 'fill_water') {
      this.fillWaterContainer();
    } else if (prompt.action === 'inspect') {
      // Read-only crosshair inspection target (do nothing on tap)
      return;
    } else if (prompt.action === 'open_cooking') {
      this.openCooking();
    } else if (prompt.action === 'pier_fish') {
      this.openPierFishing();
    } else if (prompt.action === 'train_str') {
      this.trainStat('str');
    } else if (prompt.action === 'train_def') {
      this.trainStat('def');
    } else if (prompt.action === 'train_spd') {
      this.trainStat('spd');
    } else if (prompt.action === 'train_dex') {
      this.trainStat('dex');
    } else if (prompt.action === 'train_sword') {
      this.trainMastery('sword');
    } else if (prompt.action === 'train_archery') {
      this.trainMastery('archery');
    } else if (prompt.action === 'train_shield') {
      this.trainMastery('shield');
    } else if (prompt.action === 'climb_ladder' && prompt.targetId) {
      this.startLadderClimb(prompt.targetId, 'up');
    } else if (prompt.action === 'descend_ladder' && prompt.targetId) {
      this.startLadderClimb(prompt.targetId, 'down');
    } else if (prompt.action === 'pickup_arrow' && prompt.targetId) {
      this.pickupStuckArrow(prompt.targetId);
    } else if (prompt.action === 'pickup_spear') {
      this.retrieveThrownSpear();
    } else if (prompt.action === 'market') {
      this.openVillage(this.activeIslandId ?? 'skagen', 'market');
    } else if (prompt.action === 'livestock') {
      this.openVillage('skagen', 'livestock');
    } else if (prompt.action === 'butcher') {
      this.openVillage(this.activeIslandId ?? 'skagen', 'butcher');
    } else if (prompt.action === 'stable') {
      this.openVillage('skagen', 'stable');
    } else if (prompt.action === 'tavern') {
      this.openVillage(this.activeIslandId ?? 'skagen', 'tavern');
    } else if (prompt.action === 'open_tavern_dine') {
      this.openTavernDine();
    } else if (prompt.action === 'build_coop') {
      this.buildChickenCoopAction();
    } else if (prompt.action === 'upgrade_coop') {
      this.upgradeChickenCoop();
    } else if (prompt.action === 'coop_water') {
      this.fillCoopWater();
    } else if (prompt.action === 'coop_feed') {
      this.fillCoopFeed();
    } else if (prompt.action === 'coop_eggs') {
      this.collectCoopEggs();
    } else if (prompt.action === 'coop_manage') {
      this.openVillage('skagen', 'coop');
    } else if (prompt.action === 'crop_basket') {
      this.collectCropBasket();
    } else if (prompt.action === 'egg_basket') {
      this.collectEggBasket();
    } else if (prompt.action === 'buy_crop_basket') {
      this.buyCropBasket();
    } else if (prompt.action === 'buy_egg_basket') {
      this.buyEggBasket();
    } else if (prompt.action === 'smith') {
      this.openVillage(this.activeIslandId ?? 'skagen', 'smith');
    } else if (prompt.action === 'mine_ore' && prompt.targetId) {
      this.mineOreNode(prompt.targetId);
    } else if (prompt.action === 'chop_wood' && prompt.targetId) {
      this.chopWoodNode(prompt.targetId);
    } else if (prompt.action === 'cut_tree' && prompt.targetId) {
      this.cutForestTree(prompt.targetId);
    } else if (prompt.action === 'feed_dog' && prompt.targetId) {
      this.feedGuardDog(prompt.targetId);
    } else if (prompt.action === 'build_horse_stable') {
      this.buildPlayerHorseStableAction();
    } else if (prompt.action === 'horse_stable_water') {
      this.fillHorseStableWater();
    } else if (prompt.action === 'horse_stable_feed') {
      this.fillHorseStableFeed();
    } else if (prompt.action === 'mount_horse' && prompt.targetId) {
      this.mountHorse(prompt.targetId);
    } else if (prompt.action === 'lead_horse' && prompt.targetId) {
      this.toggleLeadHorse(prompt.targetId);
    } else if (prompt.action === 'send_horse_home') {
      this.sendHorseHome(prompt.targetId);
    } else if (prompt.action === 'hitch_horse') {
      this.hitchLeadingHorseToWagon();
    } else if (prompt.action === 'unhitch_horse') {
      this.unhitchHorseFromWagon();
    } else if (prompt.action === 'drive_wagon') {
      this.toggleDriveWagon();
    } else if (prompt.action === 'build_pen') {
      this.buildAnimalPen();
    } else if (prompt.action === 'upgrade_pen') {
      this.upgradeAnimalPen();
    } else if (prompt.action === 'manage_pen') {
      this.openVillage('skagen', 'pen');
    } else if (prompt.action === 'unload_animals') {
      this.unloadAnimalsAtPen();
    } else if (prompt.action === 'fill_trough_water') {
      this.fillWaterTrough();
    } else if (prompt.action === 'fill_trough_feed') {
      this.fillFeedTrough();
    } else if (prompt.action === 'build_pond') {
      this.buildFishPondAction();
    } else if (prompt.action === 'upgrade_pond') {
      this.upgradeFishPond();
    } else if (prompt.action === 'stock_pond') {
      this.stockFishPond();
    } else if (prompt.action === 'feed_pond') {
      this.feedFishPond();
    } else if (prompt.action === 'harvest_pond') {
      this.harvestFishPond();
    } else if (prompt.action === 'cast_fish') {
      this.castFishingLine();
    } else if (prompt.action === 'reel_fish') {
      this.reelFishingLine();
    } else if (prompt.action === 'talk_npc' && prompt.targetId) {
      this.talkToNpc(prompt.targetId as NpcId);
    } else if (prompt.action === 'talk_employee' && prompt.targetId) {
      this.openEmployeeDialog(prompt.targetId);
    } else if (prompt.action === 'enter_house') {
      this.enterHouse();
    } else if (prompt.action === 'exit_house') {
      this.exitHouse();
    } else if (prompt.action === 'enter_earl_hall') {
      this.enterEarlHall();
    } else if (prompt.action === 'exit_earl_hall') {
      this.exitEarlHall();
    } else if (prompt.action === 'enter_tavern') {
      this.enterTavern();
    } else if (prompt.action === 'exit_tavern') {
      this.exitTavern();
    } else if (prompt.action === 'sleep_bed') {
      this.sleepInBed();
    } else if (prompt.action === 'rest_chair') {
      this.waitHours(2);
    } else if (prompt.action === 'cook_hearth') {
      this.openCooking();
    } else if (prompt.action === 'house_rack') {
      this.openVillage('skagen', 'house');
    } else if (prompt.action === 'pickup_furniture' && prompt.targetId) {
      this.pickupHouseFurniture(prompt.targetId);
    } else if (prompt.action === 'stash') {
      this.openVillage('skagen', 'stash');
    } else if (prompt.action === 'wagon_storage') {
      window.dispatchEvent(new CustomEvent('fjordfall:open-transfer', { detail: 'wagon' }));
    } else if (prompt.action === 'pickup_bundle' && prompt.targetId) {
      this.pickupDroppedBundle(prompt.targetId);
    } else if (prompt.action === 'task_board') {
      window.dispatchEvent(new CustomEvent('fjordfall:open-task-board'));
    } else if (prompt.action === 'land' && prompt.targetId) {
      this.landOnIsland(prompt.targetId, false);
    } else if (prompt.action === 'board_earl_raid') {
      this.departEarlRaid();
    } else if (prompt.action === 'dock_ship' && prompt.targetId) {
      this.dockShipAtIsland(prompt.targetId);
    } else if (prompt.action === 'dock' && prompt.targetId) {
      this.openVillage(prompt.targetId, 'shipyard');
    } else if (prompt.action === 'board') {
      if (!this.save.hasShip) {
        this.openVillage('skagen', 'shipyard');
        return;
      }
      this.boardShip();
    } else if (prompt.action === 'mount') {
      this.toggleMount();
    } else if (prompt.action === 'claim' && prompt.targetId) {
      this.claimIsland(prompt.targetId);
    } else if (prompt.action === 'collect_tax' && prompt.targetId) {
      this.collectTax(prompt.targetId);
    } else if (prompt.action === 'trigger_raid') {
      this.launchRaidOnCurrentIsland();
    } else if (prompt.action === 'loot_shrine' && prompt.targetId) {
      this.lootHiddenShrine(prompt.targetId);
    } else if (prompt.action === 'pray_shrine' && prompt.targetId) {
      this.prayAtShrine(prompt.targetId);
    } else if (prompt.action === 'read_magic_scroll') {
      this.readHiddenMagicScroll();
    } else if (prompt.action === 'hunter_storage') {
      window.dispatchEvent(new CustomEvent('fjordfall:open-hunter-storage'));
    } else if (prompt.action === 'tend_eagle') {
      this.tendInjuredEagle();
    } else if (prompt.action === 'harvest_eagle_boar') {
      this.harvestEagleBoar();
    } else if (prompt.action === 'build_eagle_post') {
      this.buildEaglePost();
    } else if (prompt.action === 'eagle_perch_menu') {
      this.openEagleMenu();
    } else if (prompt.action === 'enter_cave') {
      this.enterCave(prompt.targetId ?? this.activeIslandId ?? 'skagen');
    } else if (prompt.action === 'exit_cave') {
      this.exitCave();
    } else if (prompt.action === 'next_cave_layer') {
      this.advanceCaveLayer();
    } else if (prompt.action === 'loot_cave_chest') {
      this.lootCaveChest();
    } else if (prompt.action === 'light_torch') {
      this.lightTorchAtSource();
    } else if (prompt.action === 'ignite_arrow') {
      this.igniteEquippedArrow();
    } else if (prompt.action === 'pickup_torch') {
      this.togglePlantTorch();
    }
  }

  public buildAnimalPen(): boolean {
    if (this.save.penBuilt) return false;
    if (this.save.gold < PEN_BUILD_COST) {
      this.showBanner(`Need ${PEN_BUILD_COST}g to build the wooden animal pen`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= PEN_BUILD_COST;
    this.save.penBuilt = true;
    this.save.penTier = 1;
    this.penRig?.setBuilt(true);
    this.penRig?.setTier(1);
    this.lastPenTier = 1;
    this.spawnParticles(this.penPos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xd6b87c, 16, 6.5, 0.9);
    this.audio.playVictoryFanfare();
    this.showBanner('Animal pen built! Buy livestock at the village market', 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public upgradeAnimalPen(): boolean {
    if (!this.save.penBuilt) return this.buildAnimalPen();
    const curTier = getPenTier(this.save);
    if (curTier >= 4) {
      this.showBanner('Animal Pen is already at maximum Tier 4!', 'neutral', 2.2);
      return false;
    }
    const nextTier = (curTier + 1) as 2 | 3 | 4;
    const def = PEN_UPGRADES[nextTier];
    const costSilver = def.costGold * 100;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${def.costGold.toLocaleString()}g to upgrade to ${def.name} (Tier ${nextTier})`, 'danger', 2.8);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.penTier = nextTier;
    this.penRig?.setTier(nextTier);
    this.troughsRig?.setTier(nextTier);
    this.troughsRig?.setLevels(this.save.penWater, this.save.penFeed, def.barrelCapacityPct);
    this.lastPenTier = nextTier;
    this.spawnParticles(this.penPos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xf2c14e, 24, 8, 1.0);
    this.audio.playVictoryFanfare();
    this.showBanner(`Upgraded Pen → Tier ${nextTier}: ${def.name} (${def.capacity} livestock · ${def.barrelCapacityPct}% barrels)!`, 'gold', 3.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyLivestock(species: LivestockSpecies, sex: AnimalSex): boolean {
    const def = LIVESTOCK_DEFS[species];
    if (!this.save.penBuilt) {
      this.showBanner('Build the wooden animal pen on your land first!', 'danger', 2.8);
      return false;
    }
    const penCount = this.save.livestock.filter((a) => a.species !== 'dog').length;
    const dogCount = this.save.livestock.filter((a) => a.species === 'dog').length;
    const maxPen = getMaxPenAnimals(this.save);
    if (species === 'dog' && dogCount >= MAX_GUARD_DOGS) {
      this.showBanner(`Maximum ${MAX_GUARD_DOGS} guard dogs on homestead`, 'neutral', 2.4);
      return false;
    }
    if (species !== 'dog' && penCount >= maxPen) {
      this.showBanner(`Pen is full (${penCount}/${maxPen})! Upgrade your pen or sell animals`, 'danger', 2.6);
      return false;
    }
    const costSilver = getAnimalMarketPriceSilver(def.buySilver, species, this.save.animalMarket);
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} for a young ${def.name}`, 'danger', 2.4);
      return false;
    }
    this.spendSilver(costSilver);
    const newId = `${species}_${Date.now()}_${Math.floor(Math.random() * 999)}`;
    const wagonCap = WAGON_TIERS[this.save.wagonTier ?? 0]?.animalSlots ?? 0;
    const wagonAtDealer = wagonCap > 0 && this.isWagonNear(this.livestockMarketPos, 24);
    const hasWagonRoom = (this.save.wagonAnimalIds ?? []).length < wagonCap;
    const shouldLoadWagon = species !== 'dog' && wagonAtDealer && hasWagonRoom;
    const leadIds = this.getLeadingAnimalIds();
    this.save.livestock.push({
      id: newId,
      species,
      sex,
      stage: 'baby',
      ageProgress: 0,
      breedCooldown: 0,
      transit: shouldLoadWagon ? 'in_wagon' : 'leading',
      transitPurpose: 'to_pen',
    });
    if (shouldLoadWagon) {
      this.save.wagonAnimalIds.push(newId);
    } else {
      leadIds.push(newId);
      this.setLeadingAnimalIds(leadIds);
    }
    this.syncLivestockMeshes();
    this.audio.playCoin();
    const babyLabel = `${sex} ${def.babyName}`;
    if (shouldLoadWagon) {
      this.showBanner(`Bought a ${babyLabel} — loaded on your wagon! Drive it to your pen.`, 'gold', 3.4);
    } else if (wagonCap > 0 && !wagonAtDealer) {
      this.showBanner(`Bought a ${babyLabel} — tied to your rope! Lead it home or park your wagon near Freya.`, 'gold', 3.6);
    } else {
      this.showBanner(`Bought a ${babyLabel} — tied to your rope! Lead it home to your pen.`, 'gold', 3.4);
    }
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellLivestock(id: string): boolean {
    const idx = this.save.livestock.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    const item = this.save.livestock[idx];
    const def = LIVESTOCK_DEFS[item.species];
    const baseSilver = item.stage === 'adult' ? def.sellAdultSilver : def.sellBabySilver;
    const valueSilver = getAnimalMarketPriceSilver(baseSilver, item.species, this.save.animalMarket);
    this.save.livestock.splice(idx, 1);
    this.addSilver(valueSilver);
    this.syncLivestockMeshes();
    this.audio.playCoin();
    this.showBanner(`Sold ${item.stage === 'adult' ? def.name : def.babyName} to Bjorn for ${formatMoney(valueSilver)}`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public butcherLivestock(id: string): boolean {
    const idx = this.save.livestock.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    const item = this.save.livestock[idx];
    const def = LIVESTOCK_DEFS[item.species];
    if (def.butcherMeat <= 0) return false;
    const inWagon = this.save.wagonAnimalIds.includes(id);
    const isLed = this.getLeadingAnimalIds().includes(id);
    if (inWagon && !this.isWagonNear(this.butcherPos, 24)) {
      this.showBanner(`Drive your wagon closer to Bjorn's Butcher first!`, 'danger', 2.8);
      return false;
    }
    if (isLed && !this.isPlayerNear(this.butcherPos, 22)) {
      this.showBanner(`Lead ${item.stage === 'adult' ? def.name : def.babyName} to Bjorn's Butcher first!`, 'danger', 2.8);
      return false;
    }
    if (!inWagon && !isLed) {
      this.showBanner(`Load ${item.stage === 'adult' ? def.name : def.babyName} into your wagon at the pen or lead it here first!`, 'danger', 2.8);
      return false;
    }
    const stageMult = item.stage === 'adult' ? 1 : 0.4;
    const meatGain = Math.max(1, Math.round(def.butcherMeat * stageMult));
    const hideGain = Math.max(1, Math.round(def.butcherHides * stageMult));
    const fee = 5; // 5 Silver (-20% from 6s)
    if (this.getTotalSilver() < fee) {
      this.showBanner(`Need ${formatMoney(fee)} butchering fee`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(fee);
    this.save.livestock.splice(idx, 1);
    this.setLeadingAnimalIds(this.getLeadingAnimalIds().filter((lid) => lid !== id));
    this.save.wagonAnimalIds = this.save.wagonAnimalIds.filter((wid) => wid !== id);
    const meatSpecies: MeatSpecies =
      item.species === 'goat' || item.species === 'cow' || item.species === 'pig' || item.species === 'sheep'
        ? item.species
        : 'cow';
    this.addTypedMeat(meatSpecies, meatGain);
    this.save.inventory.hides += hideGain;
    this.syncLivestockMeshes();
    this.audio.playHit(false);
    this.showBanner(`Butchered ${item.stage === 'adult' ? def.name : def.babyName}: +${meatGain} ${MEAT_DEFS[meatSpecies].label}, +${hideGain} Hide`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellButcherGoods(): number {
    const meat = this.save.inventory.meat;
    const hides = this.save.inventory.hides;
    const plucked = this.save.inventory.pluckedChickens ?? 0;
    const earnSilver =
      this.getMeatInventoryTotalValueSilver() +
      hides * MARKET_PRICES.hideSell +
      plucked * MARKET_PRICES.pluckedChickenSell;
    if (earnSilver <= 0) return 0;
    this.save.inventory.meat = 0;
    this.save.inventory.meatBySpecies = {};
    this.save.inventory.hides = 0;
    this.save.inventory.pluckedChickens = 0;
    this.addSilver(earnSilver);
    this.audio.playCoin();
    this.showBanner(`Sold meat, poultry & hides to Bjorn for +${formatMoney(earnSilver)}`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return earnSilver;
  }

  private syncLivestockMeshes(): void {
    const skagen = this.islands[0]?.def;
    if (!skagen) return;
    const validIds = new Set(this.save.livestock.map((l) => l.id));

    for (let i = this.livestockEntities.length - 1; i >= 0; i--) {
      if (!validIds.has(this.livestockEntities[i].id)) {
        const removed = this.livestockEntities[i];
        this.scene.remove(removed.rig.group);
        if (removed.hitProxy) {
          this.scene.remove(removed.hitProxy);
          this.interactables = this.interactables.filter((o) => o !== removed.hitProxy);
        }
        this.livestockEntities.splice(i, 1);
      }
    }

    const existing = new Set(this.livestockEntities.map((e) => e.id));
    this.save.livestock.forEach((item, idx) => {
      if (existing.has(item.id)) return;
      const rig = buildLivestock(this.textures, item.species);
      const isDog = item.species === 'dog';
      const angle = (idx / Math.max(1, this.save.livestock.length)) * Math.PI * 2;
      const r = isDog ? 7.6 : this.save.penBuilt ? 2.6 : 1.4;
      let ax = this.penPos.x + Math.cos(angle) * r;
      let az = this.penPos.z + Math.sin(angle) * r;
      if (item.transit === 'at_dealer') {
        ax = this.livestockDisplayPenPos.x + (Math.random() - 0.5) * 4.0;
        az = this.livestockDisplayPenPos.z + (Math.random() - 0.5) * 3.0;
      } else if (item.transit === 'leading') {
        const backOff = 2.4 + (this.getLeadingAnimalIds().indexOf(item.id) >= 0 ? this.getLeadingAnimalIds().indexOf(item.id) * 2.0 : 0);
        ax = this.playerPos.x - Math.sin(this.playerYaw) * backOff;
        az = this.playerPos.z - Math.cos(this.playerYaw) * backOff;
      } else if (item.transit === 'in_wagon') {
        ax = this.wagonPos.x;
        az = this.wagonPos.z;
      }
      const ay = islandHeightAt(skagen, ax, az);
      rig.group.position.set(ax, ay, az);
      const fedBonus = isDog ? (item.fedPower ?? 0) * 0.22 : 0;
      const scale = item.stage === 'adult' ? 1.0 + fedBonus : 0.42 + item.ageProgress * 0.58 + fedBonus * 0.5;
      rig.group.scale.setScalar(scale);
      this.scene.add(rig.group);
      // Create inspectable hitProxy for ALL livestock (pigs, goats, sheep, cows, and guard dogs)
      const hitSize = item.species === 'cow' ? [1.7, 1.8, 2.5] : isDog ? [1.5, 1.4, 1.9] : [1.3, 1.3, 1.7];
      const hitProxy = new THREE.Mesh(
        new THREE.BoxGeometry(hitSize[0], hitSize[1], hitSize[2]),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitProxy.position.set(ax, ay + hitSize[1] * 0.5, az);
      hitProxy.userData.interact = isDog
        ? {
            key: 'Tap',
            label: 'Feed Meat (Grow Dog)',
            shortLabel: 'Feed Dog',
            action: 'feed_dog',
            targetId: item.id,
            maxDist: 6.2,
          }
        : {
            key: 'Inspect',
            label: LIVESTOCK_DEFS[item.species].name,
            shortLabel: LIVESTOCK_DEFS[item.species].name,
            action: 'inspect',
            targetId: item.id,
            maxDist: 6.2,
          };
      this.scene.add(hitProxy);
      this.interactables.push(hitProxy);
      this.livestockEntities.push({
        id: item.id,
        species: item.species,
        rig,
        pos: new THREE.Vector3(ax, ay, az),
        yaw: Math.random() * Math.PI * 2,
        wanderTimer: 1 + Math.random() * 2,
        wanderAngle: Math.random() * Math.PI * 2,
        walkPhase: Math.random() * 6,
        attackTimer: 0,
        hitProxy,
      });
    });
  }

  private getHorseStallPosition(slot: number): THREE.Vector3 {
    const skagen = this.islands[0]?.def;
    const offsets = [-4.0, -1.35, 1.35, 4.0];
    const x = this.playerHorseStablePos.x + (offsets[slot % 4] ?? 0);
    const z = this.playerHorseStablePos.z - 0.55;
    const y = skagen ? islandHeightAt(skagen, x, z) + 0.24 : 0.24;
    return new THREE.Vector3(x, y, z);
  }

  private syncHorseMeshes(): void {
    const validIds = new Set((this.save.horses ?? []).map((h) => h.id));
    for (let i = this.horseEntities.length - 1; i >= 0; i--) {
      const ent = this.horseEntities[i];
      if (!validIds.has(ent.id)) {
        this.scene.remove(ent.rig.group);
        this.scene.remove(ent.hitProxy);
        this.interactables = this.interactables.filter((o) => o !== ent.hitProxy);
        this.horseEntities.splice(i, 1);
      }
    }
    const existing = new Set(this.horseEntities.map((h) => h.id));
    for (const h of this.save.horses ?? []) {
      if (existing.has(h.id)) continue;
      const rig = buildHorse(this.textures, h.coatColor);
      const stallPos = this.getHorseStallPosition(h.homeSlot);
      rig.group.position.copy(stallPos);
      rig.group.visible = true; // ALWAYS visible in world (never hidden in FPV!)
      this.scene.add(rig.group);
      const hitProxy = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 2.2, 2.8),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitProxy.position.set(stallPos.x, stallPos.y + 1.1, stallPos.z);
      hitProxy.userData.interact = {
        key: 'Tap',
        label: `Mount ${h.name}`,
        shortLabel: 'Mount',
        action: 'mount_horse',
        targetId: h.id,
        maxDist: 6.4,
      };
      this.scene.add(hitProxy);
      this.interactables.push(hitProxy);
      this.horseEntities.push({
        id: h.id,
        rig,
        pos: stallPos.clone(),
        yaw: 0,
        walkPhase: 0,
        hitProxy,
      });
    }
  }

  public buildPlayerHorseStableAction(): boolean {
    if (this.save.horseStableBuilt) return false;
    if (this.save.gold < HORSE_STABLE_BUILD_COST) {
      this.showBanner(`Need ${HORSE_STABLE_BUILD_COST}g to build the Horse Stable`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= HORSE_STABLE_BUILD_COST;
    this.save.horseStableBuilt = true;
    this.playerHorseStableRig?.setBuilt(true);
    this.spawnParticles(this.playerHorseStablePos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xd6b87c, 18, 6.5, 0.9);
    this.audio.playVictoryFanfare();
    this.showBanner('Horse Stable built! Buy horses from Gunnar or keep them fed & watered here', 'gold', 3.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public fillHorseStableWater(): void {
    if (!this.save.horseStableBuilt) return;
    if (this.save.inventory.waterCharges <= 0) {
      this.showBanner('Water bucket empty — refill at the well first!', 'danger', 2.4);
      return;
    }
    this.save.inventory.waterCharges--;
    for (const h of this.save.horses) {
      h.water = Math.min(100, h.water + 48);
      h.health = Math.min(100, h.health + 12);
    }
    this.audio.playSplash();
    this.spawnParticles(this.playerHorseStablePos.clone().add(new THREE.Vector3(-3.2, 0.9, 3.8)), 0x4fb8eb, 12, 4.5, 0.7);
    this.showBanner('Watered your horses in the stable', 'gold', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public fillHorseStableFeed(): void {
    if (!this.save.horseStableBuilt) return;
    if ((this.save.inventory.feed ?? 0) <= 0) {
      this.showBanner('Need Animal Feed — buy sacks at the market!', 'danger', 2.4);
      return;
    }
    this.save.inventory.feed--;
    for (const h of this.save.horses) {
      h.feed = Math.min(100, h.feed + 55);
      h.stamina = Math.min(100, h.stamina + 35);
      h.health = Math.min(100, h.health + 15);
    }
    this.audio.playCoin();
    this.spawnParticles(this.playerHorseStablePos.clone().add(new THREE.Vector3(3.2, 0.9, 3.8)), 0xdcb85a, 12, 4.5, 0.7);
    this.showBanner('Fed hay & grain to your horses', 'gold', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public feedGuardDog(dogId: string): void {
    const item = this.save.livestock.find((l) => l.id === dogId && l.species === 'dog');
    if (!item) return;
    if ((this.save.inventory.meat ?? 0) <= 0) {
      this.showBanner('Need 1 Meat to feed your guard dog!', 'danger', 2.4);
      return;
    }
    this.save.inventory.meat--;
    item.hunger = Math.min(100, (item.hunger ?? 60) + 45);
    item.fedPower = Math.min(1, (item.fedPower ?? 0) + 0.25);
    if (item.stage === 'baby') {
      item.ageProgress = Math.min(1, item.ageProgress + 0.34);
      if (item.ageProgress >= 1) {
        item.stage = 'adult';
        this.showBanner('Your well-fed pup grew into a full-grown Guard Dog!', 'gold', 3.4);
      } else {
        this.showBanner(`Fed pup meat! Growth ${Math.round(item.ageProgress * 100)}%`, 'gold', 2.4);
      }
    } else {
      this.showBanner('Fed your guard dog! Bite strength increased', 'gold', 2.4);
    }
    const ent = this.livestockEntities.find((e) => e.id === dogId);
    if (ent) {
      this.spawnParticles(ent.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xf2c96b, 10, 4.0, 0.7);
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
  }

  public cutForestTree(treeId: string): void {
    const tree = this.forestTrees.find((t) => t.id === treeId);
    if (!tree || tree.felled) return;
    const ownsAxe = this.save.unlockedWeapons.includes('axe');
    if (!ownsAxe) {
      this.showBanner('Buy or forge a Dane Axe to cut forest trees!', 'danger', 2.8);
      return;
    }
    if (this.weapon !== 'axe') {
      this.selectWeapon('axe');
    }
    if (!this.hasSlotForNewItem(this.save.inventory.wood ?? 0)) {
      this.showBanner('Bag is full! Free an item slot before chopping timber.', 'danger', 2.4);
      return;
    }
    this.playerSwingAnim = 1.0;
    this.audio.playHit(false);
    tree.hp--;
    tree.shakeTimer = 0.28;
    // Wood chip burst particles
    this.spawnParticles(tree.pos.clone().add(new THREE.Vector3(0, 1.6, 0)), 0xb08048, 10, 5.2, 0.65);
    this.spawnParticles(tree.pos.clone().add(new THREE.Vector3(0, 2.8, 0)), 0x3b6e35, 6, 4.0, 0.55);

    if (tree.hp <= 0) {
      tree.felled = true;
      tree.fallProgress = 0;
      tree.respawnTimer = 110;
      tree.stump.visible = true;
      const gained = 4;
      this.save.inventory.wood = (this.save.inventory.wood ?? 0) + gained;
      this.showBanner(`Timber! Felled pine tree (+${gained} wood logs)`, 'gold', 2.6);
      this.persistSave();
    } else {
      this.showBanner(`Chop! (${tree.hp} hit${tree.hp > 1 ? 's' : ''} left)`, 'neutral', 1.2);
    }
    this.emitHud();
  }

  public openVillage(islandId?: string, tab: HudSnapshot['initialTab'] = 'market'): void {
    const targetId =
      islandId ??
      this.activeIslandId ??
      this.islands.find((i) => this.save.islands[i.def.id].owner === 'player')?.def.id ??
      'skagen';
    const isOwned = this.save.islands[targetId]?.owner === 'player';
    const isPeaceful = Boolean(this.islandPeaceful.get(targetId));
    if (!isOwned && !isPeaceful) {
      this.showBanner('Town is hostile! End the raid or dock peacefully to trade.', 'danger', 2.4);
      return;
    }
    if (this.phase !== 'village') {
      this.villageReturnIslandId = this.activeIslandId;
    }
    this.activeIslandId = targetId;
    this.initialTab = tab;
    this.phase = 'village';
    this.playerShipSpeed = 0;
    this.keys.clear();
    this.mouseDownLeft = false;
    this.mouseDownRight = false;
    this.joyX = 0;
    this.joyY = 0;
    this.emitHud();
  }

  public depositToSafeHouse(item: StashItemKey, qty = 1): boolean {
    if (item === 'pluckedChickens') {
      return this.depositPluckedChicken('chest', qty);
    }
    const have = this.save.inventory[item] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxStore = getHouseMaxStorage(this.save);
    const alreadyInChest = (this.save.safeHouse[item] ?? 0) > 0;
    if (!alreadyInChest && getStashSlotsUsed(this.save.safeHouse) >= maxStore) {
      this.showBanner(`House chest is full (${maxStore} slots)! Buy another chest for ${EXTRA_CHEST_COST.toLocaleString()}g`, 'danger', 2.6);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory[item] = have - moved;
    this.save.safeHouse[item] = (this.save.safeHouse[item] ?? 0) + moved;
    if (item === 'meat' && this.save.inventory.meat === 0) {
      this.save.inventory.meatBySpecies = {};
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawFromSafeHouse(item: StashItemKey, qty = 1): boolean {
    if (item === 'pluckedChickens') {
      return this.withdrawPluckedChicken('chest', qty);
    }
    const have = this.save.safeHouse[item] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const alreadyInBag = (this.save.inventory[item] ?? 0) > 0;
    if (!alreadyInBag && !this.hasSlotForNewItem(0)) {
      this.showBanner('Your bag is full! Free a slot or buy a Leather Bag', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.safeHouse[item] = have - moved;
    this.save.inventory[item] = (this.save.inventory[item] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositPluckedChicken(target: 'chest' | 'wagon', qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = this.save.inventory.pluckedChickens ?? 0;
    if (have <= 0) return false;
    const alreadyStored = (t.store.pluckedChickens ?? 0) > 0;
    if (!alreadyStored && getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory.pluckedChickens = have - moved;
    t.store.pluckedChickens = (t.store.pluckedChickens ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawPluckedChicken(target: 'chest' | 'wagon', qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = t.store.pluckedChickens ?? 0;
    if (have <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory.pluckedChickens ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    t.store.pluckedChickens = have - moved;
    this.save.inventory.pluckedChickens = (this.save.inventory.pluckedChickens ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositAllToSafeHouse(): number {
    let moved = 0;
    const maxStore = getHouseMaxStorage(this.save);
    const keys: Exclude<StashItemKey, 'pluckedChickens'>[] = ['crops', 'meat', 'hides', 'eggs', 'feed', 'fish', 'ore', 'wood', 'plunder'];
    for (const k of keys) {
      const have = this.save.inventory[k] ?? 0;
      if (have <= 0) continue;
      if ((this.save.safeHouse[k] ?? 0) <= 0 && getStashSlotsUsed(this.save.safeHouse) >= maxStore) continue;
      this.save.inventory[k] = 0;
      this.save.safeHouse[k] = (this.save.safeHouse[k] ?? 0) + have;
      if (k === 'meat') this.save.inventory.meatBySpecies = {};
      moved += have;
    }
    const plucked = this.save.inventory.pluckedChickens ?? 0;
    if (plucked > 0 && ((this.save.safeHouse.pluckedChickens ?? 0) > 0 || getStashSlotsUsed(this.save.safeHouse) < maxStore)) {
      this.save.inventory.pluckedChickens = 0;
      this.save.safeHouse.pluckedChickens = (this.save.safeHouse.pluckedChickens ?? 0) + plucked;
      moved += plucked;
    }
    if (this.save.inventory.seedsByCrop) {
      if (!this.save.safeHouse.seedsByCrop) this.save.safeHouse.seedsByCrop = {};
      for (const ct of CROP_TYPES_LIST) {
        const have = this.save.inventory.seedsByCrop[ct] ?? 0;
        if (have <= 0) continue;
        if ((this.save.safeHouse.seedsByCrop[ct] ?? 0) <= 0 && getStashSlotsUsed(this.save.safeHouse) >= maxStore) continue;
        this.save.inventory.seedsByCrop[ct] = 0;
        this.save.safeHouse.seedsByCrop[ct] = (this.save.safeHouse.seedsByCrop[ct] ?? 0) + have;
        moved += have;
      }
      this.syncSeedTotals();
    }
    if (moved > 0) {
      this.audio.playCoin();
      this.showBanner(`Stored ${moved} items inside your house chest`, 'gold', 2.2);
      this.persistSave();
      this.emitHud();
    }
    return moved;
  }

  public depositToWagon(item: StashItemKey, qty = 1): boolean {
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner("Buy a wagon at Gunnar's Stable first", 'danger', 2.4);
      return false;
    }
    if (item === 'pluckedChickens') {
      return this.depositPluckedChicken('wagon', qty);
    }
    const have = this.save.inventory[item] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxWagon = getWagonStorageMax(this.save);
    const alreadyInWagon = (this.save.wagonStorage[item] ?? 0) > 0;
    if (!alreadyInWagon && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) {
      this.showBanner(`Wagon storage is full (${maxWagon} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory[item] = have - moved;
    this.save.wagonStorage[item] = (this.save.wagonStorage[item] ?? 0) + moved;
    if (item === 'meat' && this.save.inventory.meat === 0) {
      this.save.inventory.meatBySpecies = {};
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawFromWagon(item: StashItemKey, qty = 1): boolean {
    if (item === 'pluckedChickens') {
      return this.withdrawPluckedChicken('wagon', qty);
    }
    const have = this.save.wagonStorage[item] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory[item] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.wagonStorage[item] = have - moved;
    this.save.inventory[item] = (this.save.inventory[item] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositAllToWagon(): number {
    if ((this.save.wagonTier ?? 0) <= 0) return 0;
    let moved = 0;
    const maxWagon = getWagonStorageMax(this.save);
    const keys: Exclude<StashItemKey, 'pluckedChickens'>[] = ['crops', 'meat', 'hides', 'eggs', 'feed', 'fish', 'ore', 'wood', 'plunder'];
    for (const k of keys) {
      const have = this.save.inventory[k] ?? 0;
      if (have <= 0) continue;
      if ((this.save.wagonStorage[k] ?? 0) <= 0 && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) continue;
      this.save.inventory[k] = 0;
      this.save.wagonStorage[k] = (this.save.wagonStorage[k] ?? 0) + have;
      if (k === 'meat') this.save.inventory.meatBySpecies = {};
      moved += have;
    }
    const plucked = this.save.inventory.pluckedChickens ?? 0;
    if (plucked > 0 && ((this.save.wagonStorage.pluckedChickens ?? 0) > 0 || getStashSlotsUsed(this.save.wagonStorage) < maxWagon)) {
      this.save.inventory.pluckedChickens = 0;
      this.save.wagonStorage.pluckedChickens = (this.save.wagonStorage.pluckedChickens ?? 0) + plucked;
      moved += plucked;
    }
    if (this.save.inventory.seedsByCrop) {
      if (!this.save.wagonStorage.seedsByCrop) this.save.wagonStorage.seedsByCrop = {};
      for (const ct of CROP_TYPES_LIST) {
        const have = this.save.inventory.seedsByCrop[ct] ?? 0;
        if (have <= 0) continue;
        if ((this.save.wagonStorage.seedsByCrop[ct] ?? 0) <= 0 && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) continue;
        this.save.inventory.seedsByCrop[ct] = 0;
        this.save.wagonStorage.seedsByCrop[ct] = (this.save.wagonStorage.seedsByCrop[ct] ?? 0) + have;
        moved += have;
      }
      this.syncSeedTotals();
    }
    if (moved > 0) {
      this.audio.playCoin();
      this.showBanner(`Loaded ${moved} items into your wagon`, 'gold', 2.2);
      this.persistSave();
      this.emitHud();
    }
    return moved;
  }

  public depositSeedToSafeHouse(crop: CropType, qty = 1): boolean {
    const have = this.save.inventory.seedsByCrop?.[crop] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxStore = getHouseMaxStorage(this.save);
    if (!this.save.safeHouse.seedsByCrop) this.save.safeHouse.seedsByCrop = {};
    if ((this.save.safeHouse.seedsByCrop[crop] ?? 0) <= 0 && getStashSlotsUsed(this.save.safeHouse) >= maxStore) {
      this.showBanner(`House chest is full (${maxStore} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory.seedsByCrop[crop] = have - moved;
    this.save.safeHouse.seedsByCrop[crop] = (this.save.safeHouse.seedsByCrop[crop] ?? 0) + moved;
    this.syncSeedTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawSeedFromSafeHouse(crop: CropType, qty = 1): boolean {
    const have = this.save.safeHouse.seedsByCrop?.[crop] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory.seedsByCrop?.[crop] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.safeHouse.seedsByCrop![crop] = have - moved;
    this.save.inventory.seedsByCrop[crop] = (this.save.inventory.seedsByCrop[crop] ?? 0) + moved;
    this.syncSeedTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositSeedToWagon(crop: CropType, qty = 1): boolean {
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner("Buy a wagon at Gunnar's Stable first", 'danger', 2.4);
      return false;
    }
    const have = this.save.inventory.seedsByCrop?.[crop] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxWagon = getWagonStorageMax(this.save);
    if (!this.save.wagonStorage.seedsByCrop) this.save.wagonStorage.seedsByCrop = {};
    if ((this.save.wagonStorage.seedsByCrop[crop] ?? 0) <= 0 && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) {
      this.showBanner(`Wagon storage is full (${maxWagon} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory.seedsByCrop[crop] = have - moved;
    this.save.wagonStorage.seedsByCrop[crop] = (this.save.wagonStorage.seedsByCrop[crop] ?? 0) + moved;
    this.syncSeedTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawSeedFromWagon(crop: CropType, qty = 1): boolean {
    const have = this.save.wagonStorage.seedsByCrop?.[crop] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory.seedsByCrop?.[crop] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.wagonStorage.seedsByCrop![crop] = have - moved;
    this.save.inventory.seedsByCrop[crop] = (this.save.inventory.seedsByCrop[crop] ?? 0) + moved;
    this.syncSeedTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  private syncFingerlingTotals(): void {
    const fbs = this.save.inventory.fingerlingsBySpecies;
    this.save.inventory.fingerlings = FISH_SPECIES_LIST.reduce((sum, sp) => sum + (fbs[sp] ?? 0), 0);
  }

  public depositFryToSafeHouse(species: FishSpecies, qty = 1): boolean {
    const have = this.save.inventory.fingerlingsBySpecies?.[species] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.save.safeHouse.fingerlingsBySpecies) this.save.safeHouse.fingerlingsBySpecies = {};
    const maxStore = getHouseMaxStorage(this.save);
    if ((this.save.safeHouse.fingerlingsBySpecies[species] ?? 0) <= 0 && getStashSlotsUsed(this.save.safeHouse) >= maxStore) {
      this.showBanner(`House chest is full (${maxStore} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory.fingerlingsBySpecies[species] = have - moved;
    this.save.safeHouse.fingerlingsBySpecies[species] = (this.save.safeHouse.fingerlingsBySpecies[species] ?? 0) + moved;
    this.syncFingerlingTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawFryFromSafeHouse(species: FishSpecies, qty = 1): boolean {
    const have = this.save.safeHouse.fingerlingsBySpecies?.[species] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory.fingerlingsBySpecies?.[species] ?? 0)) {
      this.showBanner('Your bag has no free item slots!', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.safeHouse.fingerlingsBySpecies![species] = have - moved;
    this.save.inventory.fingerlingsBySpecies[species] = (this.save.inventory.fingerlingsBySpecies[species] ?? 0) + moved;
    this.syncFingerlingTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositFryToWagon(species: FishSpecies, qty = 1): boolean {
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner("Buy a wagon at Gunnar's Stable first", 'danger', 2.4);
      return false;
    }
    const have = this.save.inventory.fingerlingsBySpecies?.[species] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.save.wagonStorage.fingerlingsBySpecies) this.save.wagonStorage.fingerlingsBySpecies = {};
    const maxWagon = getWagonStorageMax(this.save);
    if ((this.save.wagonStorage.fingerlingsBySpecies[species] ?? 0) <= 0 && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) {
      this.showBanner(`Wagon storage is full (${maxWagon} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.inventory.fingerlingsBySpecies[species] = have - moved;
    this.save.wagonStorage.fingerlingsBySpecies[species] = (this.save.wagonStorage.fingerlingsBySpecies[species] ?? 0) + moved;
    this.syncFingerlingTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawFryFromWagon(species: FishSpecies, qty = 1): boolean {
    const have = this.save.wagonStorage.fingerlingsBySpecies?.[species] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory.fingerlingsBySpecies?.[species] ?? 0)) {
      this.showBanner('Your bag has no free item slots!', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.wagonStorage.fingerlingsBySpecies![species] = have - moved;
    this.save.inventory.fingerlingsBySpecies[species] = (this.save.inventory.fingerlingsBySpecies[species] ?? 0) + moved;
    this.syncFingerlingTotals();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositMiscToSafeHouse(key: MiscStashKey, qty = 1): boolean {
    const have = this.save[key] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxStore = getHouseMaxStorage(this.save);
    if ((this.save.safeHouse[key] ?? 0) <= 0 && getStashSlotsUsed(this.save.safeHouse) >= maxStore) {
      this.showBanner(`House chest is full (${maxStore} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save[key] = have - moved;
    this.save.safeHouse[key] = (this.save.safeHouse[key] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawMiscFromSafeHouse(key: MiscStashKey, qty = 1): boolean {
    const have = this.save.safeHouse[key] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save[key] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.safeHouse[key] = have - moved;
    this.save[key] = (this.save[key] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositMiscToWagon(key: MiscStashKey, qty = 1): boolean {
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner("Buy a wagon at Gunnar's Stable first", 'danger', 2.4);
      return false;
    }
    const have = this.save[key] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    const maxWagon = getWagonStorageMax(this.save);
    if ((this.save.wagonStorage[key] ?? 0) <= 0 && getStashSlotsUsed(this.save.wagonStorage) >= maxWagon) {
      this.showBanner(`Wagon storage is full (${maxWagon} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save[key] = have - moved;
    this.save.wagonStorage[key] = (this.save.wagonStorage[key] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawMiscFromWagon(key: MiscStashKey, qty = 1): boolean {
    const have = this.save.wagonStorage[key] ?? 0;
    if (have <= 0 || qty <= 0) return false;
    if (!this.hasSlotForNewItem(this.save[key] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.wagonStorage[key] = have - moved;
    this.save[key] = (this.save[key] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  private getStashTarget(target: 'chest' | 'wagon'): { store: StashState; max: number; label: string } | null {
    if (target === 'wagon') {
      if ((this.save.wagonTier ?? 0) <= 0) {
        this.showBanner("Buy a wagon at Gunnar's Stable first", 'danger', 2.4);
        return null;
      }
      if (!this.save.wagonStorage) {
        this.save.wagonStorage = { crops: 0, meat: 0, hides: 0, eggs: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 };
      }
      return { store: this.save.wagonStorage, max: getWagonStorageMax(this.save), label: 'Wagon storage' };
    }
    return { store: this.save.safeHouse, max: getHouseMaxStorage(this.save), label: 'House chest' };
  }

  public depositCraftedWeapon(target: 'chest' | 'wagon', weaponId: string): boolean {
    const t = this.getStashTarget(target);
    if (!t) return false;
    if (this.save.equippedCraftedId === weaponId) {
      this.showBanner('Unequip this weapon first before storing it!', 'danger', 2.4);
      return false;
    }
    const idx = this.save.craftedWeapons.findIndex((c) => c.id === weaponId);
    if (idx < 0) return false;
    const item = this.save.craftedWeapons[idx];
    if (getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    if (!Array.isArray(t.store.weapons)) t.store.weapons = [];
    this.save.craftedWeapons.splice(idx, 1);
    t.store.weapons.push({ ...item });
    this.audio.playCoin();
    this.showBanner(`Stored ${item.name} in ${t.label.toLowerCase()}`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawCraftedWeapon(target: 'chest' | 'wagon', weaponId: string): boolean {
    const t = this.getStashTarget(target);
    if (!t || !Array.isArray(t.store.weapons)) return false;
    const idx = t.store.weapons.findIndex((c) => c.id === weaponId);
    if (idx < 0) return false;
    const item = t.store.weapons[idx];
    if (!this.hasSlotForNewItem(0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    t.store.weapons.splice(idx, 1);
    this.save.craftedWeapons.push({ ...item });
    this.audio.playCoin();
    this.showBanner(`Took ${item.name} into your bag`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositStandardWeapon(target: 'chest' | 'wagon', wId: WeaponId): boolean {
    if (wId === 'unarmed') return false;
    const t = this.getStashTarget(target);
    if (!t) return false;
    if (this.weapon === wId && !this.save.equippedCraftedId) {
      this.showBanner('Unequip this weapon first before storing it!', 'danger', 2.4);
      return false;
    }
    const idx = this.save.unlockedWeapons.indexOf(wId);
    if (idx < 0) return false;
    if (getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    if (!Array.isArray(t.store.standardWeapons)) t.store.standardWeapons = [];
    this.save.unlockedWeapons.splice(idx, 1);
    if (!t.store.standardWeapons.includes(wId)) t.store.standardWeapons.push(wId);
    this.audio.playCoin();
    this.showBanner(`Stored ${WEAPONS[wId].name} in ${t.label.toLowerCase()}`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawStandardWeapon(target: 'chest' | 'wagon', wId: WeaponId): boolean {
    const t = this.getStashTarget(target);
    if (!t || !Array.isArray(t.store.standardWeapons)) return false;
    const idx = t.store.standardWeapons.indexOf(wId);
    if (idx < 0) return false;
    if (!this.hasSlotForNewItem(0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    t.store.standardWeapons.splice(idx, 1);
    if (!this.save.unlockedWeapons.includes(wId)) this.save.unlockedWeapons.push(wId);
    this.audio.playCoin();
    this.showBanner(`Took ${WEAPONS[wId].name} into your bag`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositSupply(target: 'chest' | 'wagon', key: StashSupplyKey, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = key === 'arrows' ? (this.save.inventory.arrows ?? 0) : (this.save[key] ?? 0);
    if (have <= 0) return false;
    if ((t.store[key] ?? 0) <= 0 && getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    if (key === 'arrows') this.save.inventory.arrows = have - moved;
    else this.save[key] = have - moved;
    t.store[key] = (t.store[key] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawSupply(target: 'chest' | 'wagon', key: StashSupplyKey, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = t.store[key] ?? 0;
    if (have <= 0) return false;
    const bagHave = key === 'arrows' ? (this.save.inventory.arrows ?? 0) : (this.save[key] ?? 0);
    if (!this.hasSlotForNewItem(bagHave)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    t.store[key] = have - moved;
    if (key === 'arrows') this.save.inventory.arrows = bagHave + moved;
    else this.save[key] = bagHave + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositCookedFood(target: 'chest' | 'wagon', foodId: CookedFoodId, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = this.save.cookedFoods?.[foodId] ?? 0;
    if (have <= 0) return false;
    if (!t.store.cookedFoods) t.store.cookedFoods = {};
    if ((t.store.cookedFoods[foodId] ?? 0) <= 0 && getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.cookedFoods![foodId] = have - moved;
    t.store.cookedFoods[foodId] = (t.store.cookedFoods[foodId] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawCookedFood(target: 'chest' | 'wagon', foodId: CookedFoodId, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = t.store.cookedFoods?.[foodId] ?? 0;
    if (have <= 0) return false;
    if (!this.save.cookedFoods) {
      this.save.cookedFoods = {
        roasted_meat: 0,
        grilled_fish: 0,
        carrot_soup: 0,
        pumpkin_broth: 0,
        viking_stew: 0,
        seafood_chowder: 0,
        boiled_eggs: 0,
        egg_omelette: 0,
        roast_chicken: 0,
        chicken_stew: 0,
      };
    }
    if (!this.hasSlotForNewItem(this.save.cookedFoods[foodId] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    t.store.cookedFoods![foodId] = have - moved;
    this.save.cookedFoods[foodId] = (this.save.cookedFoods[foodId] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositBakeryItem(target: 'chest' | 'wagon', itemId: BakeryItemId, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = this.save.bakeryItems?.[itemId] ?? 0;
    if (have <= 0) return false;
    if (!t.store.bakeryItems) t.store.bakeryItems = {};
    if ((t.store.bakeryItems[itemId] ?? 0) <= 0 && getStashSlotsUsed(t.store) >= t.max) {
      this.showBanner(`${t.label} is full (${t.max} slots)!`, 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    this.save.bakeryItems![itemId] = have - moved;
    t.store.bakeryItems[itemId] = (t.store.bakeryItems[itemId] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawBakeryItem(target: 'chest' | 'wagon', itemId: BakeryItemId, qty = 1): boolean {
    const t = this.getStashTarget(target);
    if (!t || qty <= 0) return false;
    const have = t.store.bakeryItems?.[itemId] ?? 0;
    if (have <= 0) return false;
    if (!this.save.bakeryItems) this.save.bakeryItems = createEmptyBakeryItems();
    if (!this.hasSlotForNewItem(this.save.bakeryItems[itemId] ?? 0)) {
      this.showBanner('Your bag is full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    const moved = Math.min(have, qty);
    t.store.bakeryItems![itemId] = have - moved;
    this.save.bakeryItems[itemId] = (this.save.bakeryItems[itemId] ?? 0) + moved;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyLeatherBag(): boolean {
    const owned = Math.min(MAX_EXTRA_LEATHER_BAGS, this.save.extraLeatherBags ?? 0);
    if (owned >= MAX_EXTRA_LEATHER_BAGS) {
      this.showBanner('You can only carry 1 personal bag on foot! Attach up to 2 Saddlebags to a horse.', 'neutral', 2.8);
      return false;
    }
    if (this.save.gold < LEATHER_BAG_COST) {
      this.showBanner(`Need ${LEATHER_BAG_COST}g for a Player Leather Bag`, 'danger', 2.2);
      return false;
    }
    this.save.gold -= LEATHER_BAG_COST;
    this.save.extraLeatherBags = 1;
    this.audio.playCoin();
    this.showBanner(
      `Bought Leather Pack! +${LEATHER_BAG_BONUS_SLOTS} bag slots`,
      'gold',
      2.8,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyHorseSaddlebag(): boolean {
    if ((this.save.horses?.length ?? 0) <= 0 && !this.save.hasHorse) {
      this.showBanner('Own a Horse first to attach Saddlebags!', 'danger', 2.6);
      return false;
    }
    const owned = Math.min(MAX_HORSE_SADDLEBAGS, this.save.horseSaddlebags ?? 0);
    if (owned >= MAX_HORSE_SADDLEBAGS) {
      this.showBanner('Maximum 2 Horse Saddlebags already attached!', 'neutral', 2.4);
      return false;
    }
    if (this.save.gold < SADDLEBAG_COST) {
      this.showBanner(`Need ${SADDLEBAG_COST}g for a Horse Saddlebag`, 'danger', 2.2);
      return false;
    }
    this.save.gold -= SADDLEBAG_COST;
    this.save.horseSaddlebags = owned + 1;
    this.audio.playCoin();
    this.showBanner(
      `Attached Horse Saddlebag ${owned + 1}/2! +${SADDLEBAG_BONUS_SLOTS} bag slots`,
      'gold',
      3.0,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public getTaskBoardProgress(task: TaskBoardEntry): number {
    const inv = this.save.inventory;
    switch (task.kind) {
      case 'wood': return inv.wood;
      case 'ore': return inv.ore;
      case 'fish': return inv.fish;
      case 'crops': return inv.crops;
      case 'hides': return inv.hides;
      case 'meat': return inv.meat;
      case 'exotic_spice': return this.save.exoticSpices ?? 0;
      case 'sky_ingot': return this.save.exoticIngots ?? 0;
      case 'rare_fish': {
        const bySp = inv.fishBySpecies ?? {};
        return (bySp.char ?? 0) + (bySp.pike ?? 0) + (bySp.sturgeon ?? 0) + (bySp.moonfin ?? 0);
      }
      case 'hunts': return this.save.huntsWon;
    }
  }

  public completeBoardTask(taskId: string): boolean {
    if ((this.save.reputation ?? 0) < TASK_BOARD_UNLOCK_REPUTATION) {
      this.showBanner(`Requires ${TASK_BOARD_UNLOCK_REPUTATION} Reputation to use the Taskboard.`, 'danger', 2.8);
      return false;
    }
    const task = TASK_BOARD_POOL.find((t) => t.id === taskId);
    if (!task) return false;
    if ((this.save.completedBoardTasks ?? []).includes(taskId)) return false;
    const progress = this.getTaskBoardProgress(task);
    if (progress < task.target) {
      this.showBanner(`Need ${task.target - progress} more for "${task.title}"`, 'danger', 2.4);
      return false;
    }
    const inv = this.save.inventory;
    if (task.kind === 'wood') inv.wood -= task.target;
    else if (task.kind === 'ore') inv.ore -= task.target;
    else if (task.kind === 'fish') inv.fish -= task.target;
    else if (task.kind === 'crops') inv.crops -= task.target;
    else if (task.kind === 'hides') inv.hides -= task.target;
    else if (task.kind === 'meat') inv.meat -= task.target;
    else if (task.kind === 'exotic_spice') this.save.exoticSpices = Math.max(0, (this.save.exoticSpices ?? 0) - task.target);
    else if (task.kind === 'sky_ingot') this.save.exoticIngots = Math.max(0, (this.save.exoticIngots ?? 0) - task.target);
    else if (task.kind === 'rare_fish') {
      const spList: FishSpecies[] = ['char', 'pike', 'sturgeon', 'moonfin'];
      let left = task.target;
      for (const sp of spList) {
        const have = inv.fishBySpecies[sp] ?? 0;
        if (have > 0 && left > 0) {
          const take = Math.min(have, left);
          inv.fishBySpecies[sp] -= take;
          inv.fish = Math.max(0, inv.fish - take);
          left -= take;
        }
      }
    }
    this.save.gold += task.rewardGold;
    this.save.renown += Math.round(task.rewardRep * 0.4);
    this.save.reputation = (this.save.reputation ?? 0) + task.rewardRep;
    this.save.completedBoardTasks = [...(this.save.completedBoardTasks ?? []), taskId];
    // Rotate in a fresh uncompleted task so the board stays lively
    const active = (this.save.activeBoardTaskIds ?? []).filter((id) => id !== taskId);
    const replacement = TASK_BOARD_POOL.find(
      (t) => !active.includes(t.id) && !this.save.completedBoardTasks.includes(t.id),
    );
    if (replacement) active.push(replacement.id);
    this.save.activeBoardTaskIds = active;
    const xpRes = this.grantPlayerXp(Math.round(55 + task.rewardRep * 0.12), `Task: ${task.title}`);
    this.audio.playCoin();
    this.showBanner(
      `Completed "${task.title}"! +${task.rewardGold}g · +${task.rewardRep} Rep · +${xpRes.xpGained} XP${xpRes.levelsGained > 0 ? ` · LEVEL UP (+${xpRes.pointsGained} Stat Pts)!` : ''}`,
      'gold',
      4.0,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public getEarlTaskProgress(task: EarlTaskDef): number {
    const inv = this.save.inventory;
    switch (task.kind) {
      case 'wood': return inv.wood;
      case 'ore': return inv.ore;
      case 'fish': return inv.fish;
      case 'crops': return inv.crops;
      case 'hides': return inv.hides;
      case 'meat': return inv.meat;
      case 'eggs': return inv.eggs ?? 0;
      case 'plunder': return inv.plunder;
      case 'exotic_spice': return this.save.exoticSpices ?? 0;
      case 'sky_ingot': return this.save.exoticIngots ?? 0;
      case 'cooked_food': {
        const cf = this.save.cookedFoods ?? { roasted_meat: 0, grilled_fish: 0, carrot_soup: 0, pumpkin_broth: 0, seafood_chowder: 0, viking_stew: 0 };
        return Object.values(cf).reduce((sum, n) => sum + (n ?? 0), 0);
      }
      case 'rare_fish': {
        const bySp = inv.fishBySpecies ?? {};
        return (bySp.char ?? 0) + (bySp.pike ?? 0) + (bySp.sturgeon ?? 0) + (bySp.moonfin ?? 0);
      }
      case 'hunts':
        return this.save.activeEarlTaskId === task.id
          ? Math.max(0, (this.save.huntsWon ?? 0) - (this.save.earlTaskStartCount ?? 0))
          : 0;
      case 'raids':
        return this.save.activeEarlTaskId === task.id
          ? Math.max(0, ((this.save.raidsWon ?? 0) + (this.save.earlRaidsCompleted ?? 0)) - (this.save.earlTaskStartCount ?? 0))
          : 0;
    }
  }

  public acceptEarlTask(taskId: string): boolean {
    const task = EARL_TASKS.find((t) => t.id === taskId);
    if (!task) return false;
    if ((this.save.completedEarlTaskIds ?? []).includes(taskId)) {
      this.showBanner('You already completed this royal commission.', 'neutral', 2.2);
      return false;
    }
    if (task.requiresBoat && !this.save.hasShip) {
      this.showBanner('Requires a boat! Buy a ship at the harbor first.', 'danger', 2.8);
      return false;
    }
    this.save.activeEarlTaskId = task.id;
    if (task.kind === 'hunts') {
      this.save.earlTaskStartCount = this.save.huntsWon ?? 0;
    } else if (task.kind === 'raids') {
      this.save.earlTaskStartCount = (this.save.raidsWon ?? 0) + (this.save.earlRaidsCompleted ?? 0);
    } else {
      this.save.earlTaskStartCount = 0;
    }
    this.audio.playWarHorn();
    this.showBanner(`Accepted Earl's Task: "${task.title}" (${task.rewardGold}g reward)`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public abandonEarlTask(): void {
    if (!this.save.activeEarlTaskId) return;
    this.save.activeEarlTaskId = null;
    this.save.earlTaskStartCount = 0;
    this.showBanner("Abandoned the Earl's active commission.", 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public completeEarlTask(): boolean {
    const activeId = this.save.activeEarlTaskId;
    if (!activeId) return false;
    const task = EARL_TASKS.find((t) => t.id === activeId);
    if (!task) return false;
    const progress = this.getEarlTaskProgress(task);
    if (progress < task.target) {
      this.showBanner(`Need ${task.target - progress} more for "${task.title}"`, 'danger', 2.4);
      return false;
    }
    const inv = this.save.inventory;
    if (task.kind === 'wood') inv.wood = Math.max(0, inv.wood - task.target);
    else if (task.kind === 'ore') inv.ore = Math.max(0, inv.ore - task.target);
    else if (task.kind === 'fish') inv.fish = Math.max(0, inv.fish - task.target);
    else if (task.kind === 'crops') inv.crops = Math.max(0, inv.crops - task.target);
    else if (task.kind === 'hides') inv.hides = Math.max(0, inv.hides - task.target);
    else if (task.kind === 'meat') inv.meat = Math.max(0, inv.meat - task.target);
    else if (task.kind === 'eggs') inv.eggs = Math.max(0, (inv.eggs ?? 0) - task.target);
    else if (task.kind === 'plunder') inv.plunder = Math.max(0, inv.plunder - task.target);
    else if (task.kind === 'exotic_spice') this.save.exoticSpices = Math.max(0, (this.save.exoticSpices ?? 0) - task.target);
    else if (task.kind === 'sky_ingot') this.save.exoticIngots = Math.max(0, (this.save.exoticIngots ?? 0) - task.target);
    else if (task.kind === 'cooked_food') {
      let left = task.target;
      const cf = this.save.cookedFoods;
      for (const key of Object.keys(cf) as (keyof typeof cf)[]) {
        const have = cf[key] ?? 0;
        if (have > 0 && left > 0) {
          const take = Math.min(have, left);
          cf[key] = have - take;
          left -= take;
        }
      }
    } else if (task.kind === 'rare_fish') {
      const spList: FishSpecies[] = ['char', 'pike', 'sturgeon', 'moonfin'];
      let left = task.target;
      for (const sp of spList) {
        const have = inv.fishBySpecies[sp] ?? 0;
        if (have > 0 && left > 0) {
          const take = Math.min(have, left);
          inv.fishBySpecies[sp] -= take;
          inv.fish = Math.max(0, inv.fish - take);
          left -= take;
        }
      }
    }

    this.save.gold += task.rewardGold;
    this.save.renown = (this.save.renown ?? 0) + Math.round(task.rewardRep * 0.5);
    this.addReputation(task.rewardRep, `Earl Task: ${task.title}`);
    this.save.completedEarlTaskIds = [...(this.save.completedEarlTaskIds ?? []), task.id];
    this.save.activeEarlTaskId = null;
    this.save.earlTaskStartCount = 0;
    const xpRes = this.grantPlayerXp(Math.round(90 + task.rewardRep * 0.14), `Earl Task: ${task.title}`);
    this.audio.playVictoryFanfare();
    this.showBanner(
      `Earl's Task Complete: "${task.title}"! +${task.rewardGold}g · +${task.rewardRep} Rep · +${xpRes.xpGained} XP${xpRes.levelsGained > 0 ? ` · LEVEL UP (+${xpRes.pointsGained} Stat Pts)!` : ''}`,
      'gold',
      4.4,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public equipOffHand(id: OffHandItemId): void {
    if (id === 'fishing_rod' && (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0)) {
      this.showBanner("No fishing rod! Buy one at Astrid's Market (48s · 20 uses).", 'danger', 2.6);
      this.emitHud();
      return;
    }
    this.save.offHand = id;
    this.audio.playHit(false);
    this.persistSave();
    this.emitHud();
  }

  public unequipGear(slot: 'weapon' | 'armor' | 'helmet' | 'boots' | 'gauntlets' | 'offHand'): void {
    if (slot === 'weapon') {
      this.weapon = 'unarmed';
      this.save.equippedCraftedId = null;
      this.playerRig?.setWeapon('unarmed');
      this.playerRig?.setShieldVisible(false);
      this.fpvHands?.setWeapon('unarmed');
    } else if (slot === 'armor') {
      this.save.armor = 'none';
    } else if (slot === 'helmet') {
      this.save.helmet = 'none';
    } else if (slot === 'boots') {
      this.save.boots = 'none';
    } else if (slot === 'gauntlets') {
      this.save.gauntlets = 'none';
      this.fpvHands?.setGauntlets('none');
      this.playerRig?.setGauntlets('none');
    } else if (slot === 'offHand') {
      this.save.offHand = 'none';
    }
    this.rebuildPlayerRig();
    this.recomputePlayerStats();
    this.audio.playHit(false);
    this.persistSave();
    this.emitHud();
  }

  public setHotbarSlot(index: number, slot: HotbarSlotConfig): void {
    if (index < 0 || index >= 4) return;
    if (!Array.isArray(this.save.hotbarSlots) || this.save.hotbarSlots.length !== 4) {
      this.save.hotbarSlots = DEFAULT_HOTBAR_SLOTS.map((s) => ({ ...s }));
    }
    this.save.hotbarSlots[index] = { ...slot };
    this.persistSave();
    this.emitHud();
  }

  public drinkFromWaterskin(): boolean {
    if ((this.save.inventory.waterCharges ?? 0) > 0) {
      this.save.inventory.waterCharges--;
      this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + 38);
      this.audio.playSplash();
      this.showBanner('Drank from waterskin (+38% Thirst)', 'gold', 1.6);
      this.persistSave();
      this.emitHud();
      return true;
    }
    this.showBanner('Waterskin empty — refill at the stone Well', 'danger', 2.0);
    return false;
  }

  public useHotbarSlot(index: number): void {
    if (this.phase !== 'playing' || this.mode !== 'land') return;
    const slots = this.save.hotbarSlots ?? DEFAULT_HOTBAR_SLOTS;
    const slot = slots[index];
    if (!slot || slot.kind === 'empty') return;

    if (slot.kind === 'tool' && slot.id === 'axe') {
      if (this.save.unlockedWeapons.includes('axe')) {
        this.selectWeapon('axe');
        this.showBanner('Equipped Axe', 'neutral', 1.2);
      } else {
        this.showBanner('Buy an Axe at Torvald\'s Blacksmith', 'danger', 2.0);
      }
    } else if (slot.kind === 'tool' && slot.id === 'fishing_rod') {
      if (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0) {
        this.showBanner("No fishing rod! Buy one at Astrid's Market (48s · 20 uses).", 'danger', 2.6);
        this.emitHud();
        return;
      }
      this.save.offHand = 'fishing_rod';
      const onPier =
        !this.insideHouse &&
        !this.insideEarlHall &&
        !this.insideTavern &&
        this.activeIslandId === 'skagen' &&
        skagenPierDeckY(this.playerPos.x, this.playerPos.z) !== null;
      if (onPier) {
        this.openPierFishing();
      } else {
        this.showBanner(`Fishing Rod ready (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} uses) — head to the Harbor Pier!`, 'neutral', 2.2);
      }
      this.emitHud();
    } else if (slot.kind === 'weapon') {
      if (slot.id === 'best') {
        const order: WeaponId[] = ['sword', 'spear', 'bow', 'axe'];
        const pick = order.find((w) => this.save.unlockedWeapons.includes(w));
        if (pick) {
          this.selectWeapon(pick);
          this.showBanner(`Equipped ${WEAPONS[pick].shortName}`, 'neutral', 1.2);
        } else {
          this.showBanner('No weapons owned yet — visit the Blacksmith', 'neutral', 2.0);
        }
      } else if (this.save.unlockedWeapons.includes(slot.id as WeaponId)) {
        this.selectWeapon(slot.id as WeaponId);
      }
    } else if (slot.kind === 'water') {
      if ((this.save.inventory.waterCharges ?? 0) > 0) {
        this.save.inventory.waterCharges--;
        this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + 38);
        this.audio.playSplash();
        this.showBanner('Drank from waterskin (+38% Thirst)', 'gold', 1.6);
        this.persistSave();
        this.emitHud();
      } else {
        this.showBanner('Waterskin empty — refill at the stone Well', 'danger', 2.0);
      }
    } else if (slot.kind === 'food') {
      if (slot.id !== 'best' && (this.save.cookedFoods?.[slot.id as CookedFoodId] ?? 0) > 0) {
        this.consumeCookedFood(slot.id as CookedFoodId);
        return;
      }
      // Otherwise consume the best available cooked meal
      const priority: CookedFoodId[] = ['viking_stew', 'seafood_chowder', 'pumpkin_broth', 'carrot_soup', 'roasted_meat', 'grilled_fish'];
      const avail = priority.find((f) => (this.save.cookedFoods?.[f] ?? 0) > 0);
      if (avail) {
        this.consumeCookedFood(avail);
      } else if ((this.save.inventory.waterCharges ?? 0) > 0 && (this.save.thirst ?? 100) < 85) {
        this.save.inventory.waterCharges--;
        this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + 38);
        this.audio.playSplash();
        this.showBanner('Drank from waterskin (+38% Thirst)', 'gold', 1.6);
        this.persistSave();
        this.emitHud();
      } else {
        this.showBanner('No cooked meals left — cook over a campfire!', 'danger', 2.0);
      }
    }
  }

  private createDroppedBundleMesh(label: string, colorHex: number): THREE.Group {
    const g = new THREE.Group();
    // Burlap sack / crate low-poly bundle
    const sackMat = new THREE.MeshStandardMaterial({ color: 0xa08256, roughness: 0.92, metalness: 0.04 });
    const tieMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.65 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.55, side: THREE.DoubleSide });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.52), sackMat);
    body.position.y = 0.22;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.14), tieMat);
    strap.position.y = 0.26;
    g.add(strap);

    const topKnot = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.22, 6), sackMat);
    topKnot.position.y = 0.52;
    g.add(topKnot);

    const ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.46, 16), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    g.add(ring);

    g.userData.bundleLabel = label;
    return g;
  }

  private syncDroppedBundleMeshes(): void {
    const items = this.save.droppedItems ?? [];
    if (items.length === 0 && this.droppedMeshes.size === 0) return;
    const aliveIds = new Set(items.map((d) => d.id));
    for (const [id, mesh] of this.droppedMeshes) {
      if (!aliveIds.has(id)) {
        this.scene.remove(mesh);
        this.disposeObject3D(mesh);
        this.droppedMeshes.delete(id);
      }
    }
    for (const d of items) {
      let mesh = this.droppedMeshes.get(d.id);
      if (!mesh) {
        const color =
          d.itemKey === 'ore' ? 0x64748b :
          d.itemKey === 'wood' ? 0x854d0e :
          d.itemKey === 'meat' ? 0xb91c1c :
          d.itemKey === 'fish' ? 0x0ea5e9 :
          d.itemKey === 'hides' ? 0x78350f :
          d.itemKey.startsWith('cooked:') ? 0xea580c :
          0xd97706;
        mesh = this.createDroppedBundleMesh(d.label, color);
        this.scene.add(mesh);
        this.droppedMeshes.set(d.id, mesh);
      }
      mesh.position.set(d.x, d.y, d.z);
      const sameZone =
        d.insideHouse === this.insideHouse &&
        d.insideEarlHall === this.insideEarlHall &&
        (this.insideHouse || this.insideEarlHall || d.islandId === this.activeIslandId);
      mesh.visible = sameZone;
    }
  }

  public dropItem(itemKey: DroppableItemKey, qty = 1): boolean {
    if (qty <= 0) return false;
    let label = String(itemKey);
    let droppedQty = 0;

    if (itemKey.startsWith('cooked:')) {
      const foodId = itemKey.slice(7) as CookedFoodId;
      const have = this.save.cookedFoods?.[foodId] ?? 0;
      if (have <= 0) return false;
      droppedQty = Math.min(have, qty);
      this.save.cookedFoods[foodId] = have - droppedQty;
      const rec = COOKING_RECIPES.find((r) => r.id === foodId);
      label = rec ? rec.name : foodId;
    } else {
      const k = itemKey as StashItemKey;
      const have = this.save.inventory[k] ?? 0;
      if (have <= 0) return false;
      droppedQty = Math.min(have, qty);
      this.save.inventory[k] = have - droppedQty;
      const names: Record<StashItemKey, string> = {
        crops: 'Crops',
        meat: 'Raw Meat',
        hides: 'Animal Hides',
        eggs: 'Eggs',
        feed: 'Animal Feed',
        fish: 'Fish',
        ore: 'Iron Ore',
        wood: 'Timber Wood',
        plunder: 'Plunder Goods',
        pluckedChickens: 'Plucked Chicken',
      };
      label = names[k] ?? k;
    }

    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);
    const dropX = this.playerPos.x + fwdX * 1.9;
    const dropZ = this.playerPos.z + fwdZ * 1.9;
    const dropY = this.insideHouse
      ? this.houseOriginY
      : this.insideEarlHall
        ? this.earlHallOriginY
        : this.playerPos.y;

    const entry: DroppedItemSave = {
      id: `drop_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      itemKey,
      label,
      qty: droppedQty,
      x: dropX,
      y: dropY,
      z: dropZ,
      islandId: this.activeIslandId,
      insideHouse: this.insideHouse,
      insideEarlHall: this.insideEarlHall,
    };
    if (!Array.isArray(this.save.droppedItems)) this.save.droppedItems = [];
    this.save.droppedItems.push(entry);
    this.syncDroppedBundleMeshes();
    this.audio.playHit(false);
    this.showBanner(`Dropped ${droppedQty}× ${label} on the ground`, 'neutral', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public pickupDroppedBundle(bundleId: string): boolean {
    const idx = (this.save.droppedItems ?? []).findIndex((d) => d.id === bundleId);
    if (idx < 0) return false;
    const b = this.save.droppedItems[idx];
    if (b.itemKey.startsWith('cooked:')) {
      const foodId = b.itemKey.slice(7) as CookedFoodId;
      this.save.cookedFoods[foodId] = (this.save.cookedFoods[foodId] ?? 0) + b.qty;
    } else {
      const k = b.itemKey as StashItemKey;
      this.save.inventory[k] = (this.save.inventory[k] ?? 0) + b.qty;
    }
    this.save.droppedItems.splice(idx, 1);
    this.syncDroppedBundleMeshes();
    this.audio.playCoin();
    this.showBanner(`Picked up ${b.qty}× ${b.label}`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  // ---- MANUAL ANIMAL CARE, FISH POND, SEA FISHING, NPCS, HOUSE & FURNITURE ----
  private getTotalSilver(): number {
    return calcTotalSilver(this.save);
  }

  private addSilver(amount: number): void {
    const add = Math.max(0, Math.round(amount));
    if (add <= 0) return;
    this.save.silver = (this.save.silver ?? 0) + add;
    normalizeWallet(this.save);
  }

  private spendSilver(amount: number): boolean {
    const cost = Math.max(0, Math.round(amount));
    const total = this.getTotalSilver();
    if (total < cost) return false;
    const remaining = total - cost;
    this.save.gold = Math.floor(remaining / SILVER_PER_GOLD);
    this.save.silver = remaining % SILVER_PER_GOLD;
    return true;
  }

  public buyMarketExtra(kind: 'feed' | 'fingerlings', qty = 3): boolean {
    const priceSilver = (kind === 'feed' ? MARKET_PRICES.feedBuy : MARKET_PRICES.fingerlingBuy) * qty;
    if (this.getTotalSilver() < priceSilver) {
      this.showBanner(`Need ${formatMoney(priceSilver)} for ${qty} ${kind}`, 'danger', 2.2);
      return false;
    }
    if (!this.hasSlotForNewItem(this.save.inventory[kind] ?? 0)) {
      this.showBanner('Bag full! Free an item slot before buying', 'danger', 2.4);
      return false;
    }
    this.spendSilver(priceSilver);
    this.save.inventory[kind] = (this.save.inventory[kind] ?? 0) + qty;
    this.audio.playCoin();
    this.showBanner(`Bought ${qty} ${kind === 'feed' ? 'Animal Feed' : 'Fingerlings'} (${formatMoney(priceSilver)})`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyFishingRod(): boolean {
    if (this.save.hasFishingRod && (this.save.fishingRodDurability ?? 0) > 0) {
      this.showBanner(
        `You already have a fishing rod (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} uses left).`,
        'neutral',
        2.2,
      );
      return false;
    }
    if (this.getTotalSilver() < FISHING_ROD_COST_SILVER) {
      this.showBanner(`Need ${formatMoney(FISHING_ROD_COST_SILVER)} to buy a fishing rod.`, 'danger', 2.4);
      return false;
    }
    this.spendSilver(FISHING_ROD_COST_SILVER);
    this.save.hasFishingRod = true;
    this.save.fishingRodDurability = FISHING_ROD_MAX_USES;
    this.audio.playCoin();
    this.showBanner(`Bought Harbor Fishing Rod (${FISHING_ROD_MAX_USES} uses).`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private consumeFishingRodUse(): boolean {
    const next = Math.max(0, (this.save.fishingRodDurability ?? 0) - 1);
    this.save.fishingRodDurability = next;
    if (next <= 0) {
      this.save.hasFishingRod = false;
      this.save.fishingRodDurability = 0;
      if (this.save.offHand === 'fishing_rod') this.save.offHand = 'waterskin';
      return true;
    }
    return false;
  }

  public buyFingerling(species: FishSpecies, qty = 2): boolean {
    const def = FISH_DEFS[species];
    if (def.fishingZone === 'ocean' || def.isRare || !isEverydaySilverFish(species)) {
      this.showBanner(`${def.name} is a rare ocean fish — catch it in the deep ocean!`, 'danger', 2.8);
      return false;
    }
    const costSilver = def.fingerlingCost * qty;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} for ${qty} ${def.fingerlingName}s`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.inventory.fingerlingsBySpecies[species] = (this.save.inventory.fingerlingsBySpecies[species] ?? 0) + qty;
    this.syncFishTotals();
    this.audio.playCoin();
    this.showBanner(`Bought ${qty} ${def.fingerlingName}s for ${formatMoney(costSilver)}`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private syncFishTotals(): void {
    this.save.inventory.fish = FISH_SPECIES_LIST.reduce(
      (sum, sp) => sum + (this.save.inventory.fishBySpecies[sp] ?? 0),
      0,
    );
    this.save.inventory.fingerlings = FISH_SPECIES_LIST.reduce(
      (sum, sp) => sum + (this.save.inventory.fingerlingsBySpecies[sp] ?? 0),
      0,
    );
  }

  public sellFishSpecies(species: FishSpecies): number {
    const count = this.save.inventory.fishBySpecies[species] ?? 0;
    if (count <= 0) return 0;
    const def = FISH_DEFS[species];
    const mult = this.merchantHere ? this.merchantPriceMult : 1;
    const unitSilver = isEverydaySilverFish(species)
      ? Math.round(def.sellPrice * mult)
      : Math.round(def.sellPrice * mult) * SILVER_PER_GOLD;
    const earnSilver = count * unitSilver;
    this.save.inventory.fishBySpecies[species] = 0;
    this.syncFishTotals();
    this.addSilver(earnSilver);
    this.audio.playCoin();
    this.showBanner(`Sold ${count} ${def.name} for +${formatMoney(earnSilver)}`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return earnSilver;
  }

  public sellFish(): number {
    let earnSilver = 0;
    const mult = this.merchantHere ? this.merchantPriceMult : 1;
    for (const sp of FISH_SPECIES_LIST) {
      const cnt = this.save.inventory.fishBySpecies[sp] ?? 0;
      if (cnt > 0) {
        const unitSilver = isEverydaySilverFish(sp)
          ? Math.round(FISH_DEFS[sp].sellPrice * mult)
          : Math.round(FISH_DEFS[sp].sellPrice * mult) * SILVER_PER_GOLD;
        earnSilver += cnt * unitSilver;
        this.save.inventory.fishBySpecies[sp] = 0;
      }
    }
    if (earnSilver <= 0) return 0;
    this.syncFishTotals();
    this.addSilver(earnSilver);
    this.audio.playCoin();
    this.showBanner(`Sold fresh catch for +${formatMoney(earnSilver)}`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return earnSilver;
  }

  public eatFishSpecies(species: FishSpecies): boolean {
    if ((this.save.inventory.fishBySpecies[species] ?? 0) <= 0) return false;
    this.audio.playHit(false);
    this.showBanner(`Raw ${FISH_DEFS[species].name} must be cooked at a campfire or hearth!`, 'danger', 2.8);
    return false;
  }

  public eatFish(): boolean {
    const sp = FISH_SPECIES_LIST.find((s) => (this.save.inventory.fishBySpecies[s] ?? 0) > 0);
    if (!sp) return false;
    return this.eatFishSpecies(sp);
  }

  public buyFromMerchant(kind: ExoticItemId): boolean {
    if (!this.merchantHere) return false;
    const def = EXOTIC_GOODS.find((g) => g.id === kind);
    if (!def) return false;
    const cost = Math.max(32, Math.round(def.baseCost * (1.5 - this.merchantPriceMult * 0.5)));
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost}g for ${def.name}`, 'danger', 2.4);
      return false;
    }

    if (kind === 'runic_scroll') {
      if (this.save.hasRunicBlueprint || (this.save.ownedBlueprintIds ?? []).includes('sunblade')) {
        this.showBanner('You already own the Sunfire Runeblade Scroll!', 'neutral', 2.0);
        return false;
      }
      this.save.gold -= cost;
      this.save.hasRunicBlueprint = true;
      if (!this.save.ownedBlueprintIds) this.save.ownedBlueprintIds = [];
      if (!this.save.ownedBlueprintIds.includes('sunblade')) {
        this.save.ownedBlueprintIds.push('sunblade');
      }
      this.audio.playVictoryFanfare();
      this.showBanner('Unlocked Sunfire Runeblade blueprint at the forge!', 'gold', 3.4);
    } else if (kind === 'varangian_cloak') {
      if (this.save.hasVarangianCloak) {
        this.showBanner('You already wear the Gilded Varangian Mantle!', 'neutral', 2.0);
        return false;
      }
      this.save.gold -= cost;
      this.save.hasVarangianCloak = true;
      this.recomputePlayerStats();
      this.audio.playVictoryFanfare();
      this.showBanner('Equipped Gilded Varangian Mantle (+20 Max HP)!', 'gold', 3.4);
    } else if (kind === 'amber_brazier') {
      this.save.gold -= cost;
      if (!this.save.ownedHouseFurniture.includes('amber_brazier')) {
        this.save.ownedHouseFurniture.push('amber_brazier');
      }
      this.audio.playCoin();
      this.showBanner('Bought Baltic Amber Brazier! Place it in your cabin', 'gold', 3.2);
    } else if (kind === 'relic_saber') {
      this.save.gold -= cost;
      const rarity = Math.random() < 0.25 ? 'Rare' : 'Uncommon';
      const rDef = WEAPON_RARITY_DEFS[rarity];
      const saber: CraftedWeaponItem = {
        id: `relic_${Date.now()}_${Math.floor(Math.random() * 999)}`,
        blueprintId: 'sword',
        name: `${rarity} Varangian Saber`,
        weaponType: 'sword',
        quality: 'Masterwork',
        rarity,
        damage: Math.round(30 * rDef.dmgMult),
        sellValue: Math.round(280 * rDef.sellMult),
        weight: 3,
        durability: rDef.durability,
        maxDurability: rDef.durability,
      };
      this.save.craftedWeapons.unshift(saber);
      this.audio.playVictoryFanfare();
      this.showBanner(`Acquired ${saber.name} (${saber.damage} DMG)!`, 'gold', 3.4);
    } else if (kind === 'sky_ingot') {
      this.save.gold -= cost;
      this.save.exoticIngots = (this.save.exoticIngots ?? 0) + 1;
      this.audio.playCoin();
      this.showBanner('Bought Sky-Iron Ingot (boosts next forge rarity odds)!', 'gold', 2.8);
    } else if (kind === 'exotic_spice') {
      this.save.gold -= cost;
      this.save.exoticSpices = (this.save.exoticSpices ?? 0) + 1;
      this.audio.playCoin();
      this.showBanner('Bought Saffron & Silk Dyes luxury cargo!', 'gold', 2.6);
    }

    this.addReputation(350, `Exotic trade: ${def.name}`);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyMerchantStaple(id: 'firewood' | 'rations'): boolean {
    if (!this.merchantHere) return false;
    const def = MERCHANT_STAPLE_ITEMS.find((s) => s.id === id);
    if (!def) return false;
    const cost = Math.max(10, Math.round(def.baseCost * (1.35 - this.merchantPriceMult * 0.35)));
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost}g for ${def.name}`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= cost;
    if (id === 'firewood') {
      this.save.inventory.wood = (this.save.inventory.wood ?? 0) + 5;
      this.showBanner('Bought Tinder & Firewood (×5 Wood)!', 'gold', 2.4);
    } else {
      if (!this.save.cookedFoods) {
        this.save.cookedFoods = {
          roasted_meat: 0,
          grilled_fish: 0,
          carrot_soup: 0,
          pumpkin_broth: 0,
          viking_stew: 0,
          seafood_chowder: 0,
          boiled_eggs: 0,
          egg_omelette: 0,
          roast_chicken: 0,
          chicken_stew: 0,
        };
      }
      this.save.cookedFoods.roasted_meat = (this.save.cookedFoods.roasted_meat ?? 0) + 2;
      this.showBanner('Bought Voyage Rations (×2 Roasted Meat)!', 'gold', 2.4);
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyMerchantOreBundle(): boolean {
    if (!this.merchantHere || !this.merchantStock.oreBundleAvailable || this.merchantStock.oreBundleSold) return false;
    const cost = Math.max(20, Math.round(this.merchantStock.oreBundleCost * (1.35 - this.merchantPriceMult * 0.35)));
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost}g for the Iron Ore bundle`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= cost;
    this.save.inventory.ore = (this.save.inventory.ore ?? 0) + this.merchantStock.oreBundleQty;
    this.merchantStock.oreBundleSold = true;
    this.audio.playCoin();
    this.showBanner(`Bought Iron Ore bundle (+${this.merchantStock.oreBundleQty} Ore)!`, 'gold', 2.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyMerchantGearOffer(offerId: string): boolean {
    if (!this.merchantHere) return false;
    const offer = this.merchantStock.gearOffers.find((o) => o.id === offerId && !o.sold);
    if (!offer) return false;
    const cost = Math.max(40, Math.round(offer.costGold * (1.35 - this.merchantPriceMult * 0.35)));
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost.toLocaleString()}g for ${offer.name}`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= cost;
    offer.sold = true;
    const rDef = WEAPON_RARITY_DEFS[offer.rarity];
    const item: CraftedWeaponItem = {
      id: `mgear_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      blueprintId: offer.weaponType,
      name: offer.name,
      weaponType: offer.weaponType,
      quality: offer.rarity === 'Legendary' ? 'Masterwork' : 'Standard',
      rarity: offer.rarity,
      damage: offer.damage,
      sellValue: Math.round(offer.costGold * 0.65),
      weight: 3,
      durability: rDef.durability,
      maxDurability: rDef.durability,
      origin: 'Traveling Merchant Orik',
    };
    this.save.craftedWeapons.unshift(item);
    this.audio.playVictoryFanfare();
    this.showBanner(`Bought ${item.name} (${item.damage} DMG)!`, 'gold', 3.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyBlueprintFromMerchant(blueprintId: BlueprintId): boolean {
    if (!this.merchantHere) return false;
    const bp = FORGE_BLUEPRINTS.find((b) => b.id === blueprintId && b.merchantSold);
    if (!bp) return false;
    if (!this.merchantStock.blueprintIds.includes(bp.id)) {
      this.showBanner(`Orik isn't carrying the ${bp.name} blueprint on this visit.`, 'neutral', 2.4);
      return false;
    }
    if (!this.save.ownedBlueprintIds) this.save.ownedBlueprintIds = [];
    if (this.save.ownedBlueprintIds.includes(bp.id) || (bp.id === 'sunblade' && this.save.hasRunicBlueprint)) {
      this.showBanner(`You already own the ${bp.name} blueprint!`, 'neutral', 2.0);
      return false;
    }
    if (this.save.ownedBlueprintIds.length >= MAX_MERCHANT_BLUEPRINTS) {
      this.showBanner(`Blueprint archive full (${MAX_MERCHANT_BLUEPRINTS}/${MAX_MERCHANT_BLUEPRINTS})!`, 'neutral', 2.2);
      return false;
    }
    const cost = getBlueprintMerchantPrice(bp.merchantCost ?? 240, this.merchantPriceMult);
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost.toLocaleString()}g for ${bp.name} blueprint`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= cost;
    this.save.ownedBlueprintIds.push(bp.id);
    if (bp.id === 'sunblade') this.save.hasRunicBlueprint = true;
    this.audio.playVictoryFanfare();
    this.showBanner(
      `Bought ${bp.name} blueprint — output tier scales with your Blacksmithing skill!`,
      'gold',
      3.4,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellToMerchant(kind: 'plunder' | 'exotic_spice'): boolean {
    if (!this.merchantHere) return false;
    if (kind === 'exotic_spice') {
      const qty = this.save.exoticSpices ?? 0;
      if (qty <= 0) return false;
      const unit = Math.round(185 * Math.max(1.0, this.merchantPriceMult));
      const earn = qty * unit;
      this.save.exoticSpices = 0;
      this.save.gold += earn;
      this.audio.playCoin();
      this.showBanner(`Sold ${qty} Saffron & Silk Dyes for +${earn}g`, 'gold', 2.6);
      this.persistSave();
      this.emitHud();
      return true;
    }
    const count = this.save.inventory.plunder ?? 0;
    if (count <= 0) return false;
    const unit = Math.max(
      MARKET_PRICES.plunderSell,
      Math.round(MARKET_PRICES.plunderSell * Math.max(1.1, this.merchantPriceMult + 0.18)),
    );
    const earn = count * unit;
    this.save.inventory.plunder = 0;
    this.save.gold += earn;
    this.audio.playCoin();
    this.showBanner(`Sold ${count} exotic plunder to Orik for +${earn}g`, 'gold', 2.6);
    this.addReputation(350, 'Exotic plunder sold to Orik');
    this.persistSave();
    this.emitHud();
    return true;
  }

  public fillWaterTrough(): void {
    if (this.save.inventory.waterCharges <= 0) {
      this.showBanner('Bucket empty! Refill at the stone Well first', 'danger', 2.6);
      return;
    }
    const maxCap = getPenBarrelMax(this.save);
    const used = Math.min(this.save.inventory.waterCharges, 2);
    this.save.inventory.waterCharges -= used;
    this.save.penWater = Math.min(maxCap, this.save.penWater + used * 35);
    this.troughsRig?.setLevels(this.save.penWater, this.save.penFeed, maxCap);
    this.audio.playSplash();
    this.spawnParticles(new THREE.Vector3(this.penPos.x - 1.7, 2.2, this.penPos.z + 5.2), 0x4db8e8, 10, 4.5, 0.7);
    this.showBanner(`Water barrel filled (${Math.round(this.save.penWater)}/${maxCap}%)`, 'neutral', 2.0);
    this.persistSave();
    this.emitHud();
  }

  public fillFeedTrough(): void {
    if ((this.save.inventory.feed ?? 0) <= 0) {
      this.showBanner('No animal feed! Buy feed at the village Market', 'danger', 2.6);
      return;
    }
    const maxCap = getPenBarrelMax(this.save);
    this.save.inventory.feed--;
    this.save.penFeed = Math.min(maxCap, this.save.penFeed + 45);
    this.troughsRig?.setLevels(this.save.penWater, this.save.penFeed, maxCap);
    this.audio.playHit(false);
    this.spawnParticles(new THREE.Vector3(this.penPos.x + 1.7, 2.2, this.penPos.z + 5.2), 0xe6be53, 10, 4.5, 0.7);
    this.showBanner(`Feed barrel filled (${Math.round(this.save.penFeed)}/${maxCap}%)`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
  }

  public buildFishPondAction(): void {
    if (this.save.pondBuilt) return;
    if (this.save.gold < POND_BUILD_COST) {
      this.showBanner(`Need ${POND_BUILD_COST}g to dig a Fish Pond`, 'danger', 2.6);
      return;
    }
    this.save.gold -= POND_BUILD_COST;
    this.save.pondBuilt = true;
    this.save.pondTier = 1;
    this.save.pondFeed = 55;
    this.pondRig?.setBuilt(true);
    this.pondRig?.setTier(1);
    this.lastPondTier = 1;
    this.audio.playSplash();
    this.spawnParticles(this.pondPos.clone().add(new THREE.Vector3(0, 0.8, 0)), 0x4db8e8, 18, 6, 0.9);
    this.showBanner('Fish Pond built! Buy fingerlings at the market to stock it', 'gold', 3.4);
    this.persistSave();
    this.emitHud();
  }

  public upgradeFishPond(): boolean {
    if (!this.save.pondBuilt) {
      this.buildFishPondAction();
      return this.save.pondBuilt;
    }
    const curTier = getPondTier(this.save);
    if (curTier >= 4) {
      this.showBanner('Fish Pond is already at maximum Tier 4!', 'neutral', 2.2);
      return false;
    }
    const nextTier = (curTier + 1) as 2 | 3 | 4;
    const def = POND_UPGRADES[nextTier];
    const costSilver = def.costGold * 100;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${def.costGold.toLocaleString()}g to upgrade to ${def.name} (Tier ${nextTier})`, 'danger', 2.8);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.pondTier = nextTier;
    this.pondRig?.setTier(nextTier);
    this.lastPondTier = nextTier;
    this.spawnParticles(this.pondPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0x5db6db, 24, 7.5, 1.0);
    this.audio.playVictoryFanfare();
    this.showBanner(`Upgraded Pond → Tier ${nextTier}: ${def.name} (${def.capacity} fish · ${def.bonus}x growth · ${def.barrelCapacityPct}% barrel)!`, 'gold', 3.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public stockFishPond(species?: FishSpecies): void {
    if (!this.save.pondBuilt) return;
    const maxFish = getMaxPondFish(this.save);
    if (this.save.pondFish.length >= maxFish) {
      this.showBanner(`Pond is full (${this.save.pondFish.length}/${maxFish})! Upgrade your pond for more capacity`, 'neutral', 2.4);
      return;
    }
    const chosen =
      species && (this.save.inventory.fingerlingsBySpecies[species] ?? 0) > 0
        ? species
        : FISH_SPECIES_LIST.find((s) => (this.save.inventory.fingerlingsBySpecies[s] ?? 0) > 0);
    if (!chosen) {
      this.showBanner('Buy fingerling species at Astrid’s Market first', 'danger', 2.5);
      return;
    }
    this.save.inventory.fingerlingsBySpecies[chosen]--;
    this.syncFishTotals();
    this.save.pondFish.push({
      id: `pfish_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      species: chosen,
      progress: 0,
      stage: 'fingerling',
    });
    this.pondRig?.setPondFish(this.save.pondFish);
    this.audio.playSplash();
    this.showBanner(`Stocked a ${FISH_DEFS[chosen].fingerlingName} (${this.save.pondFish.length}/${maxFish})`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
  }

  public feedFishPond(): void {
    if (!this.save.pondBuilt) return;
    if ((this.save.inventory.feed ?? 0) <= 0) {
      this.showBanner('Need Animal Feed from Astrid’s Market to feed your pond', 'danger', 2.5);
      return;
    }
    const maxCap = getPondBarrelMax(this.save);
    this.save.inventory.feed--;
    this.save.pondFeed = Math.min(maxCap, this.save.pondFeed + 50);
    this.audio.playSplash();
    this.showBanner(`Pond feed barrel filled (${Math.round(this.save.pondFeed)}/${maxCap}%)`, 'neutral', 2.0);
    this.persistSave();
    this.emitHud();
  }

  public harvestFishPond(): void {
    const idx = this.save.pondFish.findIndex((f) => f.stage === 'grown');
    if (idx === -1) return;
    const spPreview: FishSpecies = this.save.pondFish[idx].species ?? 'trout';
    if (!this.hasSlotForNewItem(this.save.inventory.fishBySpecies?.[spPreview] ?? 0)) {
      this.showBanner('Bag full! Sell or store fish first', 'danger', 2.4);
      return;
    }
    const [caught] = this.save.pondFish.splice(idx, 1);
    const sp: FishSpecies = caught.species ?? 'trout';
    this.save.inventory.fishBySpecies[sp] = (this.save.inventory.fishBySpecies[sp] ?? 0) + 1;
    this.syncFishTotals();
    this.pondRig?.setPondFish(this.save.pondFish);
    this.audio.playCoin();
    this.showBanner(`Harvested a grown ${FISH_DEFS[sp].name}!`, 'gold', 2.5);
    this.persistSave();
    this.emitHud();
  }

  public castFishingLine(): void {
    if (this.mode !== 'sail' || this.fishingState !== 'idle') return;
    if (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0) {
      this.showBanner(`Need a fishing rod! Buy one at Astrid's Market (${formatMoney(FISHING_ROD_COST_SILVER)} · ${FISHING_ROD_MAX_USES} uses).`, 'danger', 2.8);
      this.emitHud();
      return;
    }
    this.fishingState = 'casting';
    this.fishingTimer = 2.8 + Math.random() * 2.8;
    this.audio.playSplash();
    this.showBanner(`Fishing line cast (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} rod uses left)...`, 'neutral', 2.4);
    this.emitHud();
  }

  public reelFishingLine(): void {
    if (this.fishingState !== 'bite') return;
    this.fishingState = 'idle';
    if (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0) {
      this.showBanner("No fishing rod! Buy one at Astrid's Market.", 'danger', 2.4);
      this.emitHud();
      return;
    }
    // Deep ocean sailing yields RARE ocean species exclusively!
    const r = Math.random();
    const sp: FishSpecies =
      r < 0.42 ? 'char'
        : r < 0.74 ? 'pike'
          : r < 0.92 ? 'sturgeon'
            : 'moonfin';
    if (!this.hasSlotForNewItem(this.save.inventory.fishBySpecies?.[sp] ?? 0)) {
      this.showBanner('Bag full! Free an item slot before fishing', 'danger', 2.4);
      this.emitHud();
      return;
    }
    this.save.inventory.fishBySpecies[sp] = (this.save.inventory.fishBySpecies[sp] ?? 0) + 1;
    this.syncFishTotals();
    const broke = this.consumeFishingRodUse();
    if (Math.random() < 0.25) {
      const bonus = 25 + Math.floor(Math.random() * 45);
      this.save.gold += bonus;
      this.showBanner(
        broke
          ? `Caught ${FISH_DEFS[sp].name} + ${bonus}g — your fishing rod snapped after ${FISHING_ROD_MAX_USES} uses!`
          : `Rare deep-sea catch: ${FISH_DEFS[sp].name} + ${bonus}g salvage!`,
        broke ? 'danger' : 'gold',
        broke ? 3.8 : 3.0,
      );
    } else {
      this.showBanner(
        broke
          ? `Caught ${FISH_DEFS[sp].name} — your fishing rod snapped after ${FISHING_ROD_MAX_USES} uses!`
          : `Rare deep-sea catch: ${FISH_DEFS[sp].name}! (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} rod left)`,
        broke ? 'danger' : 'gold',
        broke ? 3.8 : 2.6,
      );
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
  }

  public talkToNpc(npcId: NpcId): void {
    this.talkingNpcId = npcId;
    this.audio.unlock();
    if (npcId === 'earl_hakon' && this.save.earlCaveSummonsPending) {
      this.save.earlCaveSummonsPending = false;
      const islandId = this.save.earlCavePendingIslandId;
      this.save.earlCavePendingIslandId = null;
      if (islandId) {
        if (!this.save.earlCaveRewardedIslandIds) this.save.earlCaveRewardedIslandIds = [];
        if (!this.save.earlCaveRewardedIslandIds.includes(islandId)) {
          this.save.earlCaveRewardedIslandIds.push(islandId);
        }
      }
      this.save.gold += 1000;
      this.addReputation(2000, 'Cave Conquest Commendation from Earl Hakon');
      this.audio.playVictoryFanfare();
      this.showBanner('Earl Hakon honors your cave victory! +1,000g Gift & +2,000 Reputation!', 'gold', 5.5);
      this.persistSave();
    }
    this.emitHud();
  }

  public closeNpcDialog(): void {
    this.talkingNpcId = null;
    this.emitHud();
  }

  public fulfillNpcRequest(): boolean {
    const req = this.save.activeRequest;
    if (!req) return false;
    let ready = false;
    if (req.kind === 'hides') ready = this.save.inventory.hides >= req.target;
    else if (req.kind === 'fish') ready = (this.save.inventory.fish ?? 0) >= req.target;
    else if (req.kind === 'crops') ready = this.save.inventory.crops >= req.target;
    else if (req.kind === 'ore') ready = (this.save.inventory.ore ?? 0) >= req.target;
    else if (req.kind === 'wolves' || req.kind === 'craft') ready = req.progress >= req.target;
    if (!ready) {
      this.showBanner('You have not finished this request yet', 'neutral', 2.2);
      return false;
    }
    if (req.kind === 'hides') this.save.inventory.hides -= req.target;
    else if (req.kind === 'fish') this.save.inventory.fish -= req.target;
    else if (req.kind === 'crops') this.save.inventory.crops -= req.target;
    else if (req.kind === 'ore') this.save.inventory.ore -= req.target;

    this.save.gold += req.rewardGold;
    this.save.renown += req.rewardRenown;
    this.addReputation(1800, `Fulfilled request: ${req.title}`);
    this.save.activeRequest = null;
    this.save.nextRequestCooldown = 120 + Math.random() * 90;
    this.audio.playVictoryFanfare();
    this.showBanner(`Request completed! +${req.rewardGold}g · +${req.rewardRenown} Renown`, 'gold', 3.4);
    this.talkingNpcId = null;
    this.persistSave();
    this.emitHud();
    return true;
  }

  public addReputation(baseAmount: number, source: string): void {
    const gained = Math.max(1, Math.round(baseAmount * REPUTATION_GAIN_MULT));
    this.save.reputation = (this.save.reputation ?? 0) + gained;
    if (!Array.isArray(this.save.reputationLog)) this.save.reputationLog = [];
    this.save.reputationLog.unshift({
      id: `rep_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
      source,
      amount: gained,
      day: this.save.totalDaysPassed ?? 1,
    });
    if (this.save.reputationLog.length > 12) this.save.reputationLog.length = 12;
  }

  public challengeEarl(): boolean {
    if (this.save.ownsSkagenTitle) return false;
    if ((this.save.reputation ?? 0) < EARL_CHALLENGE_REPUTATION) {
      this.showBanner(`Need ${EARL_CHALLENGE_REPUTATION.toLocaleString()} Reputation to challenge Earl Hakon!`, 'danger', 3.2);
      return false;
    }
    if (this.earlChallengeActive) return false;

    const skagen = this.islands[0];
    this.talkingNpcId = null;
    if (this.insideEarlHall) this.exitEarlHall();
    this.earlChallengeActive = true;
    this.armyMoralePlayer = 100;
    this.armyMoraleEnemy = 100;
    this.enemyRouting = false;

    // Move player into Earl's joined courtyard facing the Earl's Hall steps & garrison
    this.playerPos.set(0, islandHeightAt(skagen.def, 0, -34), -34);
    this.playerYaw = Math.PI;

    // Clear any leftover Skagen enemies
    for (let i = this.units.length - 1; i >= 0; i--) {
      if (this.units[i].islandId === 'skagen' && this.units[i].faction !== 'player') {
        this.removeUnitAt(i);
      }
    }

    // Spawn scaled Earl garrison army (Lv. 110-165) + Earl Hakon (Lv. 520) inside the courtyard!
    const roster: MercType[] = ['shield', 'shield', 'shield', 'berserker', 'berserker', 'archer', 'archer', 'horseman'];
    roster.forEach((t, idx) => {
      const a = (idx / roster.length) * Math.PI - Math.PI * 0.5;
      const gx = Math.sin(a) * 11;
      const gz = -43 - Math.cos(a) * 2.5;
      const guardLv = t === 'horseman' ? 165 : t === 'berserker' ? 135 : t === 'archer' ? 110 : 125;
      this.createUnit('kingdom', t, gx, gz, 'skagen', { level: guardLv, labelName: t === 'horseman' ? 'Earl Rider' : 'Earl Guard' });
    });
    this.createUnit('kingdom', 'boss', 0, -45, 'skagen', {
      level: getNpcLevel('earl_hakon'),
      labelName: 'Earl Hakon',
      isEarl: true,
    });

    this.audio.playWarHorn();
    this.showBanner('Earl Hakon summons his garrison! Defeat them to claim Skagen!', 'danger', 4.8);
    this.emitHud();
    return true;
  }

  public enterHouse(): void {
    if (this.insideHouse) return;
    this.savedOutsidePos.copy(this.playerPos);
    this.savedOutsideYaw = this.playerYaw;
    this.insideHouse = true;
    this.insideEarlHall = false;
    this.insideTavern = false;
    if (this.houseInterior) this.houseInterior.group.visible = true;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.mounted = false;
    this.cameraMode = 'first';
    this.playerPos.set(0, this.houseOriginY, 3.0);
    this.playerYaw = Math.PI; // face into room toward hearth & chest!
    this.fpvPitch = -0.05;
    this.audio.playHit(false);
    this.rebuildHouseFurniture();
    this.emitHud();
  }

  public exitHouse(): void {
    if (!this.insideHouse) return;
    this.insideHouse = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    this.placingFurniture = null;
    this.ghostGroup.visible = false;
    this.playerPos.copy(this.savedOutsidePos);
    this.playerYaw = this.savedOutsideYaw;
    this.fpvPitch = 0;
    this.audio.playHit(false);
    this.emitHud();
  }

  public enterEarlHall(): void {
    if (this.insideEarlHall) return;
    this.savedOutsidePos.copy(this.playerPos);
    this.savedOutsideYaw = this.playerYaw;
    this.insideHouse = false;
    this.insideEarlHall = true;
    this.insideTavern = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = true;
    this.mounted = false;
    this.drivingWagon = false;
    this.cameraMode = 'first';
    this.playerPos.set(0, this.earlHallOriginY, 5.0);
    this.playerYaw = Math.PI;
    this.fpvPitch = -0.04;
    this.audio.playHit(false);
    this.showBanner("Entered Earl Hakon's Town House", 'neutral', 2.2);
    this.emitHud();
  }

  public exitEarlHall(): void {
    if (!this.insideEarlHall) return;
    this.insideEarlHall = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    this.talkingNpcId = null;
    this.playerPos.copy(this.savedOutsidePos);
    this.playerYaw = this.savedOutsideYaw;
    this.fpvPitch = 0;
    this.audio.playHit(false);
    this.emitHud();
  }

  public enterTavern(): void {
    if (this.insideTavern) return;
    this.savedOutsidePos.copy(this.playerPos);
    this.savedOutsideYaw = this.playerYaw;
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = true;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) {
      this.tavernInterior.group.visible = true;
      this.tavernInterior.innFloorGroup.visible = Boolean(this.save.tavernInnBuilt);
    }
    this.syncInnRoomSigns();
    this.mounted = false;
    this.drivingWagon = false;
    this.cameraMode = 'first';
    this.playerPos.set(0, this.tavernOriginY, 5.1);
    this.playerYaw = Math.PI;
    this.fpvPitch = -0.04;
    this.audio.playHit(false);
    this.showBanner(this.save.tavernInnBuilt ? 'Entered Your Tavern & Upstairs Inn' : 'Entered the Mead Hall Tavern', 'neutral', 2.2);
    this.emitHud();
  }

  public exitTavern(): void {
    if (!this.insideTavern) return;
    this.insideTavern = false;
    this.tavernDineOpen = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.playerPos.copy(this.savedOutsidePos);
    this.playerYaw = this.savedOutsideYaw;
    this.fpvPitch = 0;
    this.audio.playHit(false);
    this.emitHud();
  }

  public openTavernDine(): void {
    if (!this.insideTavern) return;
    this.tavernDineOpen = true;
    this.emitHud();
  }

  public closeTavernDine(): void {
    this.tavernDineOpen = false;
    this.emitHud();
  }

  public dineAtTavern(itemId: TavernDineItemId): boolean {
    if (!this.insideTavern) {
      this.showBanner('Step inside the Mead Hall Tavern to drink or eat here.', 'danger', 2.4);
      return false;
    }
    const item = TAVERN_DINE_MENU.find((i) => i.id === itemId);
    if (!item) return false;
    if (this.getTotalSilver() < item.priceSilver) {
      this.showBanner(`Need ${formatMoney(item.priceSilver)} for ${item.name}`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(item.priceSilver);
    this.save.hunger = Math.min(100, (this.save.hunger ?? 100) + item.hungerRestore);
    this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + item.thirstRestore);
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + item.hpRestore);
    this.playerStamina = Math.min(this.playerMaxStamina, this.playerStamina + item.staminaRestore);
    if (item.vigorSeconds > 0) {
      this.save.vigorTimer = Math.max(this.save.vigorTimer ?? 0, item.vigorSeconds);
    }
    this.save.tavernTotalServed = (this.save.tavernTotalServed ?? 0) + 1;
    if (this.save.ownsTavern) {
      // Owner gets a small hospitality discount back into the till
      this.save.tavernGoldBank = Number(((this.save.tavernGoldBank ?? 0) + (item.priceSilver * 0.5) / SILVER_PER_GOLD).toFixed(2));
    }
    this.audio.playCoin();
    const verb = item.category === 'drink' ? 'Drank' : 'Ate';
    const vigorTxt = item.vigorSeconds > 0 ? ` · ${item.vigorSeconds}s Vigor` : '';
    this.showBanner(
      `${verb} ${item.name} (+${item.hpRestore} HP, +${item.hungerRestore} Food, +${item.thirstRestore} Drink${vigorTxt})`,
      'gold',
      2.8,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public rentTavernRoom(days: 1 | 3 | 7): boolean {
    const opt = TAVERN_LODGING_OPTIONS.find((o) => o.days === days);
    if (!opt) return false;
    const islDef = this.activeIslandId ? this.islands.find((i) => i.def.id === this.activeIslandId)?.def : undefined;
    const priceMult = islDef?.regionalPriceMult ?? 1.0;
    const costSilver = Math.max(10, Math.round(opt.costSilver * priceMult));
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} to rent a room for ${opt.label}.`, 'danger', 2.4);
      return false;
    }
    this.spendSilver(costSilver);
    this.sleepFade = 1.0;
    this.sleepFadeHold = 0.45;
    this.playerHp = this.playerMaxHp;
    this.playerStamina = this.playerMaxStamina;
    this.save.hunger = Math.min(100, Math.max(this.save.hunger ?? 100, 88));
    this.save.thirst = Math.min(100, Math.max(this.save.thirst ?? 100, 88));
    this.save.timeOfDay = 0.28; // Wake refreshed at dawn
    for (let d = 0; d < days; d++) {
      this.advanceInGameDay(true);
    }
    this.save.lastSleptDay = this.save.totalDaysPassed ?? 0;
    this.tavernDineOpen = false;
    this.audio.playVictoryFanfare();
    const townName = islDef?.name ?? 'Skagen';
    this.showBanner(
      `Rested ${opt.label} at ${townName} Inn (-${formatMoney(costSilver)}) · Full HP & Stamina!`,
      'gold',
      3.4,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public getMonthlyTaxRate(): number {
    if (this.save.ownsSkagenTitle) return 0;
    let rate = 35;
    if (this.save.penBuilt) rate += 20;
    if (this.save.coopBuilt) rate += 15;
    if (this.save.pondBuilt) rate += 15;
    if (this.save.horseStableBuilt) rate += 20;
    if (this.save.ownsBlacksmith) rate += 45;
    if (this.save.ownsTavern) rate += 75;
    return Math.round(rate * 1.1);
  }

  public payMonthlyTax(): boolean {
    const owed = Math.max(0, Math.round(this.save.taxOwed ?? 0));
    if (owed <= 0) {
      this.showBanner('Your monthly taxes are paid in full', 'neutral', 2.0);
      return false;
    }
    if (this.save.gold < owed) {
      this.showBanner(`Need ${owed}g to settle your owed taxes`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= owed;
    this.save.taxOwed = 0;
    this.save.taxDueDays = 0;
    this.save.taxPaidMonths = (this.save.taxPaidMonths ?? 0) + 1;
    this.save.renown += 8;
    this.audio.playCoin();
    this.showBanner(`Paid ${owed}g tax to Earl Hakon (+8 Renown)`, 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public claimEarlship(): boolean {
    if (this.save.ownsSkagenTitle) return false;
    if ((this.save.taxOwed ?? 0) > 0) {
      this.showBanner('Settle your owed taxes before claiming Earlship!', 'danger', 2.8);
      return false;
    }
    if (this.save.renown < EARLSHIP_RENOWN_REQ) {
      this.showBanner(`Need ${EARLSHIP_RENOWN_REQ} Renown to claim Skagen`, 'danger', 2.8);
      return false;
    }
    if (this.save.gold < EARLSHIP_GOLD_COST) {
      this.showBanner(`Need ${EARLSHIP_GOLD_COST.toLocaleString()}g to buy the Earlship of Skagen`, 'danger', 3.0);
      return false;
    }
    this.save.gold -= EARLSHIP_GOLD_COST;
    this.save.ownsSkagenTitle = true;
    this.save.taxOwed = 0;
    this.save.taxDueDays = 0;
    this.save.renown += 120;
    this.audio.playVictoryFanfare();
    this.showBanner('Hail! You are now Earl of Skagen — tax-free forever!', 'gold', 5.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private getSleepEligibility(): { mode: 'overnight' | 'nap' | 'blocked'; reason: string } {
    const tod = this.save.timeOfDay ?? 0.34;
    const isEveningOrNight = tod >= 0.75 || tod < 0.25;
    const lowStamina = this.playerStamina <= this.playerMaxStamina * 0.42;
    const curDay = this.save.totalDaysPassed ?? 1;
    if (isEveningOrNight) {
      if (tod < 0.25 && (this.save.lastSleptDay ?? 0) === curDay) {
        return { mode: 'blocked', reason: 'Already rested tonight — sleep after 6:00 PM.' };
      }
      return { mode: 'overnight', reason: 'Sleep until 06:00 AM' };
    }
    if (lowStamina) {
      return { mode: 'nap', reason: 'Short Nap (4h — Low Stamina)' };
    }
    return { mode: 'blocked', reason: 'Not tired yet — sleep after 6:00 PM or when tired.' };
  }

  private applyTimeSkipSimulation(hours: number): void {
    const realEqSec = hours * (this.dayLengthSeconds / 24);
    if ((this.save.vigorTimer ?? 0) > 0) {
      this.save.vigorTimer = Math.max(0, (this.save.vigorTimer ?? 0) - realEqSec);
    }
    // Advance boat/merchant/tavern pacing timers cleanly
    this.visitorBoatTimer = Math.max(1, this.visitorBoatTimer - Math.min(realEqSec, 120));
    this.tavernPatronTimer = Math.max(1, this.tavernPatronTimer - Math.min(realEqSec, 60));
    // Accumulate modest outpost tax income across skipped hours
    const taxMinutes = realEqSec / 60;
    for (const isl of this.islands) {
      const s = this.save.islands[isl.def.id];
      if (s.owner === 'player' && !isl.def.isHome) {
        const cap = 150 + isl.def.tier * 90 + s.fortLevel * 80;
        s.taxBank = Math.min(cap, s.taxBank + isl.def.taxPerMin * taxMinutes * 0.25);
      }
    }
  }

  public waitHours(rawHours: number): boolean {
    if (this.phase !== 'playing') return false;
    const activeEnemies = this.activeIslandId
      ? this.units.some((u) => u.islandId === this.activeIslandId && u.faction !== 'player' && !u.dead)
      : false;
    if (this.earlChallengeActive || activeEnemies) {
      this.showBanner('Cannot rest during an active battle!', 'danger', 2.4);
      return false;
    }
    const hours = Math.max(1, Math.min(4, Math.round(rawHours)));
    const prevTod = this.save.timeOfDay ?? 0.34;
    const nextTod = (prevTod + hours / 24) % 1;
    const crossedMidnight = nextTod < prevTod;

    this.save.timeOfDay = nextTod;
    this.applyTimeSkipSimulation(hours);
    if (crossedMidnight) {
      this.advanceInGameDay(true);
    }

    const hungerDrain = Math.round(hours * 1.3);
    const thirstDrain = Math.round(hours * 1.7);
    this.save.hunger = Math.max(10, Math.round((this.save.hunger ?? 100) - hungerDrain));
    this.save.thirst = Math.max(10, Math.round((this.save.thirst ?? 100) - thirstDrain));
    this.playerStamina = Math.min(this.playerMaxStamina, this.playerStamina + hours * 18);
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + hours * 5);

    this.sleepFade = 0.78;
    this.sleepFadeHold = 0.18;
    const h = Math.floor(nextTod * 24);
    const m = Math.floor(((nextTod * 24) - h) * 60);
    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    this.showBanner(
      `Rested ${hours}h · Now ${timeStr} (-${hungerDrain} Hunger, -${thirstDrain} Thirst)${crossedMidnight ? ' · New day!' : ''}`,
      'neutral',
      3.2,
    );
    this.updateDayNightCycle(0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sleepInBed(): void {
    const activeEnemies = this.activeIslandId
      ? this.units.some((u) => u.islandId === this.activeIslandId && u.faction !== 'player' && !u.dead)
      : false;
    if (this.earlChallengeActive || activeEnemies) {
      this.showBanner('Cannot sleep while enemies are attacking!', 'danger', 2.6);
      return;
    }
    const status = this.getSleepEligibility();
    if (status.mode === 'blocked') {
      this.showBanner(status.reason, 'neutral', 3.0);
      return;
    }
    if (status.mode === 'nap') {
      this.waitHours(4);
      this.playerStamina = this.playerMaxStamina;
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + Math.round(this.playerMaxHp * 0.2));
      this.showBanner('Took a 4h nap — Stamina restored!', 'gold', 3.0);
      this.persistSave();
      this.emitHud();
      return;
    }

    const prevTod = this.save.timeOfDay ?? 0.34;
    const hoursSlept = prevTod >= 0.75 ? (1 - prevTod) * 24 + 6 : Math.max(1, (0.25 - prevTod) * 24);
    const roundedHours = Math.max(1, Math.round(hoursSlept));

    this.applyTimeSkipSimulation(hoursSlept);
    this.save.timeOfDay = 0.25; // crisp 06:00 AM morning

    // Advance calendar day ONCE when sleeping before midnight (after midnight, rollover already fired at 00:00)
    if (prevTod >= 0.75) {
      this.advanceInGameDay(true);
    }
    this.save.lastSleptDay = this.save.totalDaysPassed ?? 1;

    // Slight realistic overnight Hunger & Thirst drain (never fatal overnight)
    const hungerDrain = Math.round(Math.min(18, Math.max(8, hoursSlept * 1.45)));
    const thirstDrain = Math.round(Math.min(22, Math.max(10, hoursSlept * 1.85)));
    this.save.hunger = Math.max(15, Math.round((this.save.hunger ?? 100) - hungerDrain));
    this.save.thirst = Math.max(15, Math.round((this.save.thirst ?? 100) - thirstDrain));

    this.playerHp = this.playerMaxHp;
    this.playerStamina = this.playerMaxStamina;

    this.sleepFade = 1.0;
    this.sleepFadeHold = 0.36;
    this.audio.playVictoryFanfare();
    this.updateDayNightCycle(0);
    this.showBanner(
      `Morning (06:00) · Slept ${roundedHours}h · -${hungerDrain} Hunger, -${thirstDrain} Thirst · Full HP, Stamina & Training!`,
      'gold',
      4.4,
    );
    this.persistSave();
    this.emitHud();
  }

  private applyEnlistKit(kit: EnlistKitId): EnlistKitDef {
    const chosen = ENLIST_STARTER_KITS.find((k) => k.id === kit) ?? ENLIST_STARTER_KITS[1];
    this.save.enlistKit = chosen.id;
    this.save.enlistArmorBonus = Math.max(this.save.enlistArmorBonus ?? 0, ENLIST_ARMOR_BONUS);
    if (!this.save.normalWeaponDurability) this.save.normalWeaponDurability = {};
    for (const wId of chosen.weapons) {
      if (!this.save.unlockedWeapons.includes(wId)) {
        this.save.unlockedWeapons.push(wId);
      }
      if (!this.save.normalWeaponDurability[wId] || this.save.normalWeaponDurability[wId] <= 0) {
        this.save.normalWeaponDurability[wId] = WEAPON_RARITY_DEFS.Common.durability;
      }
    }
    if (chosen.arrows > 0) {
      this.save.inventory.arrows = Math.min(MAX_ARROWS, (this.save.inventory.arrows ?? 0) + chosen.arrows);
    }
    if (chosen.weapons.length > 0) {
      this.selectWeapon(chosen.weapons[0]);
    }
    this.rebuildPlayerRig();
    this.recomputePlayerStats();
    return chosen;
  }

  public enlistBarracks(kit?: EnlistKitId): void {
    if (this.save.enlisted) {
      if (!this.save.enlistKit) {
        if (kit) {
          this.claimEnlistKit(kit);
        } else {
          this.showBanner('Choose your ONE starter weapon kit from Captain Olaf!', 'gold', 3.0);
        }
        return;
      }
      this.showBanner('You are already enlisted in the Skagen Garrison.', 'neutral', 2.2);
      return;
    }
    const prevRank = this.lastRankId;
    this.save.enlisted = true;
    this.save.enlistKit = null;
    this.save.enlistArmorBonus = ENLIST_ARMOR_BONUS;
    this.save.renown = (this.save.renown ?? 0) + 10;

    if (kit) {
      const chosen = this.applyEnlistKit(kit);
      if (prevRank === computeVikingRankInfo(this.save).id) {
        this.audio.playVictoryFanfare();
      }
      this.persistSave();
      this.showBanner(
        `Enlisted! Issued ${chosen.title} & +${ENLIST_ARMOR_BONUS} Armor. Salary: 5g–80g/mo.`,
        'gold',
        4.4,
      );
      this.emitHud();
      return;
    }

    this.recomputePlayerStats();
    if (prevRank === computeVikingRankInfo(this.save).id) {
      this.audio.playVictoryFanfare();
    }
    this.persistSave();
    this.showBanner(
      `Enlisted! +${ENLIST_ARMOR_BONUS} Armor & 5g–80g/mo salary. Now choose your ONE starter weapon kit!`,
      'gold',
      4.4,
    );
    this.emitHud();
  }

  public claimEnlistKit(kit: EnlistKitId): void {
    if (!this.save.enlisted) {
      this.showBanner('Enlist with Captain Olaf first to claim a starter weapon kit.', 'neutral', 2.4);
      return;
    }
    if (this.save.enlistKit) {
      this.showBanner('You have already claimed your enlistment weapon kit.', 'neutral', 2.2);
      return;
    }
    const chosen = this.applyEnlistKit(kit);
    this.audio.playVictoryFanfare();
    this.persistSave();
    this.showBanner(
      `Issued ${chosen.title}${chosen.arrows > 0 ? ` (+${chosen.arrows} Arrows)` : ''} & equipped!`,
      'gold',
      3.8,
    );
    this.emitHud();
  }

  private getTrainingBlockReason(stat: CombatStatKey): string | null {
    if (!this.save.enlisted) return 'Enlist with Captain Olaf to train';
    if ((this.save.trainingSessionsToday ?? 0) >= MAX_DAILY_TRAINING_TOTAL) {
      return 'Muscles exhausted — rest until tomorrow to train again.';
    }
    if ((this.save.trainedStatsToday ?? []).includes(stat)) {
      return `Already trained ${STAT_META[stat].short} today — try another stat or rest.`;
    }
    if ((this.save.hunger ?? 100) < TRAINING_MIN_NEED_PCT || (this.save.thirst ?? 100) < TRAINING_MIN_NEED_PCT) {
      return 'Too hungry/thirsty to train — eat cooked food and drink water first.';
    }
    if (this.playerStamina < 25) {
      return 'Too winded to train — catch your breath first.';
    }
    return null;
  }

  private grantStatXp(stat: CombatStatKey, rawAmount: number): { xpGained: number; levelsGained: number } {
    if (!this.save.stats) this.save.stats = { ...INITIAL_COMBAT_STATS };
    if (!this.save.statXp) this.save.statXp = { str: 0, def: 0, spd: 0, dex: 0, int: 0 };
    // Deprecated direct stat XP path kept only as a small helper; primary progression uses XP -> Level -> Stat Points
    const xpGained = Math.max(0, Math.round(rawAmount));
    if (xpGained <= 0) return { xpGained: 0, levelsGained: 0 };
    if (this.save.stats[stat] >= MAX_STAT_LEVEL) return { xpGained: 0, levelsGained: 0 };
    this.save.statXp[stat] = (this.save.statXp[stat] ?? 0) + xpGained;
    return { xpGained, levelsGained: 0 };
  }

  public grantPlayerXp(
    rawAmount: number,
    _reason?: string,
  ): { xpGained: number; levelsGained: number; pointsGained: number } {
    const xpGained = Math.max(0, Math.round(rawAmount));
    if (xpGained <= 0) return { xpGained: 0, levelsGained: 0, pointsGained: 0 };
    this.save.playerLevel = Math.max(1, this.save.playerLevel ?? 1);
    this.save.playerXp = (this.save.playerXp ?? 0) + xpGained;
    this.save.statPoints = this.save.statPoints ?? 0;

    let levelsGained = 0;
    let pointsGained = 0;
    while (levelsGained < 50) {
      const need = playerLevelXpForNext(this.save.playerLevel);
      if (this.save.playerXp < need) break;
      this.save.playerXp -= need;
      this.save.playerLevel++;
      levelsGained++;
      const pts = statPointsForLevel(this.save.playerLevel);
      this.save.statPoints += pts;
      pointsGained += pts;
    }
    if (levelsGained > 0) {
      this.recomputePlayerStats();
      this.playerHp = this.playerMaxHp;
      this.playerStamina = this.playerMaxStamina;
      this.playerFocus = this.getMaxFocus();
      this.audio.playVictoryFanfare();
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xfbbf24, 18, 7.5, 1.0);
    }
    return { xpGained, levelsGained, pointsGained };
  }

  public allocateStatPoint(stat: CombatStatKey, amount = 1): boolean {
    if (!this.save.stats) this.save.stats = { ...INITIAL_COMBAT_STATS };
    const avail = Math.max(0, Math.floor(this.save.statPoints ?? 0));
    const cur = this.save.stats[stat] ?? 10;
    const room = Math.max(0, MAX_STAT_LEVEL - cur);
    const spend = Math.min(avail, room, Math.max(1, Math.floor(amount)));
    if (spend <= 0) return false;
    this.save.stats[stat] = cur + spend;
    this.save.statPoints = avail - spend;
    this.recomputePlayerStats();
    if (stat === 'int') {
      this.playerFocus = Math.min(this.getMaxFocus(), this.playerFocus + spend * 5);
    }
    this.audio.playCoin();
    this.showBanner(`+${spend} ${STAT_META[stat].short} (${this.save.stats[stat]}) · ${this.save.statPoints} pts left`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public castNorseRitual(ritualId: NorseRitualId): boolean {
    if (!this.save.magicUnlocked) {
      const days = this.save.shrinePrayDays ?? 0;
      this.showBanner(
        days >= 28
          ? 'Find and read the Hidden Scroll in the northern ruins to unlock magic.'
          : `Magic locked — pray at Spirit Shrines (${days}/28 days) to uncover the Hidden Scroll.`,
        'neutral',
        3.4,
      );
      return false;
    }
    const def = NORSE_RITUAL_DEFS[ritualId];
    if (!def) return false;
    const maxFocus = this.getMaxFocus();
    if (this.playerFocus < def.focusCost) {
      this.showBanner(`Need ${def.focusCost} Mana (${Math.round(this.playerFocus)}/${maxFocus}). Raise Intelligence to expand Mana.`, 'danger', 2.8);
      return false;
    }
    const { total } = this.getEffectiveStats();
    const backfireChance = computeRitualBackfireChance(total.int, def.baseBackfirePct);
    this.playerFocus = Math.max(0, this.playerFocus - def.focusCost);
    const potency = 1 + Math.max(0, total.int - 10) * 0.04;

    if (Math.random() < backfireChance) {
      const dmg = Math.max(6, Math.round(18 - Math.min(10, total.int * 0.12)));
      this.playerHp = Math.max(1, this.playerHp - dmg);
      this.addShake(0.32, 0.2);
      this.audio.playHit(false);
      this.showBanner(
        `${def.school} backfired! (-${dmg} HP · ${Math.round(backfireChance * 100)}% risk — raise INT)`,
        'danger',
        3.2,
      );
      this.emitHud();
      return false;
    }

    if (ritualId === 'seidr') {
      const heal = Math.round(28 * potency);
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + heal);
      this.playerStamina = Math.min(this.playerMaxStamina, this.playerStamina + Math.round(32 * potency));
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0x34d399, 14, 5.5, 0.9);
      this.showBanner(`Seiðr Mending: +${heal} HP & Stamina restored!`, 'gold', 2.8);
    } else if (ritualId === 'galdr') {
      this.save.vigorTimer = Math.max(this.save.vigorTimer ?? 0, Math.round(35 * potency));
      this.armyMoralePlayer = Math.min(100, this.armyMoralePlayer + Math.round(18 * potency));
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xa78bfa, 16, 6.2, 0.95);
      this.showBanner(`Galdr War-Verse: Combat vigor & warband morale surged!`, 'gold', 2.8);
    } else {
      this.runicWardTimer = Math.max(this.runicWardTimer, Math.round(25 * potency));
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.45, 0)), 0x38bdf8, 16, 6.0, 0.95);
      this.showBanner(`Protection Rune active (${Math.round(this.runicWardTimer)}s · -35% damage taken)!`, 'gold', 3.0);
    }
    this.audio.playShrineChime();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public readHiddenMagicScroll(): void {
    if (!this.save.magicScrollRevealed || this.save.magicUnlocked) return;
    this.save.magicUnlocked = true;
    this.playerFocus = this.getMaxFocus();
    if (this.magicScrollRig) {
      this.magicScrollRig.group.visible = false;
    }
    this.audio.playVictoryFanfare();
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0x818cf8, 28, 7.5, 1.2);
    this.showBanner('Ancient Scroll Learned! Seiðr, Galdr & Rune spells unlocked in the Weapon Dial · Mana bar revealed!', 'gold', 5.2);
    this.persistSave();
    this.emitHud();
  }

  public rentHunterStorage(): boolean {
    const monthlyCost = 10;
    const today = this.save.totalDaysPassed ?? 1;
    if (this.save.hunterStorageRented && !this.save.hunterStorageOverdue) {
      return true;
    }
    if (this.save.gold < monthlyCost) {
      this.showBanner(`Need ${monthlyCost}g to rent the Hunter's Cabin storage locker.`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= monthlyCost;
    this.save.hunterStorageRented = true;
    this.save.hunterStorageOverdue = false;
    this.save.hunterStorageNextDueDay = today + 28;
    this.audio.playCoin();
    this.showBanner(`Hunter's Storage rented! (${monthlyCost}g every 28 days · Meat & Hides locker unlocked)`, 'gold', 3.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public depositHunterStorage(kind: 'meat' | 'hides', qty: number): boolean {
    if (!this.save.hunterStorageRented || this.save.hunterStorageOverdue) {
      this.showBanner('Rent or pay overdue Hunter\'s Storage (10g/28d) before depositing.', 'danger', 2.8);
      return false;
    }
    const maxCap = 120;
    const curMeat = this.save.hunterStorageMeat ?? 0;
    const curHides = this.save.hunterStorageHides ?? 0;
    const used = curMeat + curHides;
    const avail = kind === 'meat' ? (this.save.inventory.meat ?? 0) : (this.save.inventory.hides ?? 0);
    const space = Math.max(0, maxCap - used);
    const move = Math.min(Math.max(1, Math.floor(qty)), avail, space);
    if (move <= 0) {
      this.showBanner(space <= 0 ? 'Hunter\'s locker is full (120/120).' : `No ${kind} in your pack.`, 'danger', 2.2);
      return false;
    }
    if (kind === 'meat') {
      this.save.inventory.meat -= move;
      this.save.hunterStorageMeat = curMeat + move;
    } else {
      this.save.inventory.hides -= move;
      this.save.hunterStorageHides = curHides + move;
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawHunterStorage(kind: 'meat' | 'hides', qty: number): boolean {
    const curMeat = this.save.hunterStorageMeat ?? 0;
    const curHides = this.save.hunterStorageHides ?? 0;
    const stored = kind === 'meat' ? curMeat : curHides;
    const move = Math.min(Math.max(1, Math.floor(qty)), stored);
    if (move <= 0) return false;
    if (!this.hasSlotForNewItem(this.save.inventory[kind] ?? 0)) {
      this.showBanner('Pack is full — free an item slot first.', 'danger', 2.2);
      return false;
    }
    const take = move;
    if (kind === 'meat') {
      this.save.hunterStorageMeat = curMeat - take;
      this.save.inventory.meat += take;
    } else {
      this.save.hunterStorageHides = curHides - take;
      this.save.inventory.hides += take;
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  private grantFormationXp(rawAmount: number): { xpGained: number; levelsGained: number } {
    const xpGained = Math.max(0, Math.round(rawAmount));
    if (xpGained <= 0) return { xpGained: 0, levelsGained: 0 };
    this.save.formationLevel = Math.max(1, this.save.formationLevel ?? 1);
    this.save.formationXp = (this.save.formationXp ?? 0) + xpGained;
    let levelsGained = 0;
    while (this.save.formationLevel < 100 && levelsGained < 10) {
      const need = formationXpForNext(this.save.formationLevel);
      if (this.save.formationXp < need) break;
      this.save.formationXp -= need;
      this.save.formationLevel++;
      levelsGained++;
    }
    return { xpGained, levelsGained };
  }

  /**
   * Repurposed "Train with the Army": grants Weapon Mastery XP, Formation XP,
   * and minor Garrison Reputation — never free raw stats or replacing hunting/XP leveling!
   */
  public trainStat(stat: CombatStatKey): void {
    const blocked = this.getTrainingBlockReason(stat);
    if (blocked) {
      this.showBanner(blocked, 'danger', 2.8);
      return;
    }

    const mappedMastery: WeaponMasteryKey =
      stat === 'str' ? 'sword' : stat === 'dex' ? 'archery' : 'shield';
    const mRes = this.grantMasteryXp(mappedMastery, 26 + Math.floor(Math.random() * 8));
    const fRes = this.grantFormationXp(32 + Math.floor(Math.random() * 10));
    const repGain = 10;
    this.addReputation(repGain, 'Garrison Army Drill');

    this.save.trainingSessionsToday = (this.save.trainingSessionsToday ?? 0) + 1;
    this.save.trainedStatsToday = [...(this.save.trainedStatsToday ?? []), stat];
    this.save.lastTrainedStat = stat;

    // Real survival & time cost (2.5 hours, stamina, hunger, thirst)
    this.playerStamina = Math.max(0, this.playerStamina - TRAINING_STAMINA_COST);
    this.save.hunger = Math.max(0, (this.save.hunger ?? 100) - TRAINING_HUNGER_COST);
    this.save.thirst = Math.max(0, (this.save.thirst ?? 100) - TRAINING_THIRST_COST);

    const prevTod = this.save.timeOfDay ?? 0.34;
    const nextTod = (prevTod + TRAINING_HOURS_COST / 24) % 1;
    this.save.timeOfDay = nextTod;
    if (nextTod < prevTod) {
      this.advanceInGameDay();
    }

    this.audio.playSwordSwing(stat === 'str');
    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.3, 0)), 0xf2c14e, 10, 5.5, 0.8);
    const fNote = fRes.levelsGained > 0 ? ` · Formation Lv.${this.save.formationLevel}!` : '';
    const mNote = mRes.levelsGained > 0 ? ` · ${MASTERY_META[mappedMastery].short} Lv.${this.save.mastery[mappedMastery]}!` : '';
    this.showBanner(
      `Army Drill: +${mRes.xpGained} ${MASTERY_META[mappedMastery].short} XP · +${fRes.xpGained} Formation XP · +${repGain} Rep${fNote}${mNote} (${this.save.trainingSessionsToday}/${MAX_DAILY_TRAINING_TOTAL} today)`,
      fRes.levelsGained > 0 || mRes.levelsGained > 0 ? 'gold' : 'neutral',
      4.2,
    );
    this.persistSave();
    this.emitHud();
  }

  private getMasteryTrainingBlockReason(mastery: WeaponMasteryKey): string | null {
    if (!this.save.enlisted) return 'Enlist with Captain Olaf to train';
    if ((this.save.trainingSessionsToday ?? 0) >= MAX_DAILY_TRAINING_TOTAL) {
      return 'Muscles exhausted — rest until tomorrow to train again.';
    }
    if ((this.save.trainedMasteriesToday ?? []).includes(mastery)) {
      return `Already drilled ${MASTERY_META[mastery].short} today — try another station or rest.`;
    }
    if ((this.save.hunger ?? 100) < TRAINING_MIN_NEED_PCT || (this.save.thirst ?? 100) < TRAINING_MIN_NEED_PCT) {
      return 'Too hungry/thirsty to train — eat cooked food and drink water first.';
    }
    if (this.playerStamina < 25) {
      return 'Too winded to train — catch your breath first.';
    }
    return null;
  }

  private grantMasteryXp(mastery: WeaponMasteryKey, rawAmount: number): { xpGained: number; levelsGained: number } {
    if (!this.save.mastery) this.save.mastery = { ...INITIAL_MASTERY_LEVELS };
    if (!this.save.masteryXp) this.save.masteryXp = { sword: 0, archery: 0, shield: 0 };
    const xpGained = Math.max(0, Math.round(rawAmount));
    if (xpGained <= 0) return { xpGained: 0, levelsGained: 0 };
    if (this.save.mastery[mastery] >= MAX_MASTERY_LEVEL) return { xpGained: 0, levelsGained: 0 };

    this.save.masteryXp[mastery] += xpGained;
    let levelsGained = 0;
    while (this.save.mastery[mastery] < MAX_MASTERY_LEVEL && levelsGained < MAX_MASTERY_LEVEL) {
      const need = masteryXpForNext(this.save.mastery[mastery]);
      if (!Number.isFinite(need) || need <= 0 || this.save.masteryXp[mastery] < need) break;
      this.save.masteryXp[mastery] -= need;
      this.save.mastery[mastery]++;
      levelsGained++;
    }
    return { xpGained, levelsGained };
  }

  public trainMastery(mastery: WeaponMasteryKey): void {
    const blocked = this.getMasteryTrainingBlockReason(mastery);
    if (blocked) {
      this.showBanner(blocked, 'danger', 2.8);
      return;
    }

    const baseXp = 34 + Math.floor(Math.random() * 10);
    const res = this.grantMasteryXp(mastery, baseXp);
    const fRes = this.grantFormationXp(20 + Math.floor(Math.random() * 8));
    this.addReputation(12, 'Garrison Mastery Drill');

    this.save.trainingSessionsToday = (this.save.trainingSessionsToday ?? 0) + 1;
    this.save.trainedMasteriesToday = [...(this.save.trainedMasteriesToday ?? []), mastery];

    this.playerStamina = Math.max(0, this.playerStamina - TRAINING_STAMINA_COST);
    this.save.hunger = Math.max(0, (this.save.hunger ?? 100) - TRAINING_HUNGER_COST);
    this.save.thirst = Math.max(0, (this.save.thirst ?? 100) - TRAINING_THIRST_COST);

    const prevTod = this.save.timeOfDay ?? 0.34;
    const nextTod = (prevTod + TRAINING_HOURS_COST / 24) % 1;
    this.save.timeOfDay = nextTod;
    if (nextTod < prevTod) this.advanceInGameDay();

    if (mastery === 'archery') this.audio.playBowShot();
    else if (mastery === 'shield') this.audio.playShieldBlock();
    else this.audio.playSwordSwing(false);

    this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.35, 0)), 0xf2c14e, 10, 5.5, 0.8);
    const meta = MASTERY_META[mastery];
    const lvlNote = res.levelsGained > 0 ? ` · ${meta.label} rose to Lv. ${this.save.mastery[mastery]}!` : '';
    const fNote = fRes.levelsGained > 0 ? ` · Formation Lv.${this.save.formationLevel}!` : '';
    this.showBanner(
      `${meta.label} Drill: +${res.xpGained} XP · +${fRes.xpGained} Formation · +12 Rep${lvlNote}${fNote} (${this.save.trainingSessionsToday}/${MAX_DAILY_TRAINING_TOTAL} today)`,
      res.levelsGained > 0 || fRes.levelsGained > 0 ? 'gold' : 'neutral',
      4.0,
    );
    this.persistSave();
    this.emitHud();
  }

  public buyArrows(): boolean {
    const have = this.save.inventory.arrows ?? 0;
    if (have >= MAX_ARROWS) {
      this.showBanner(`Quiver is already full (${have}/${MAX_ARROWS})`, 'neutral', 2.2);
      return false;
    }
    if (this.getTotalSilver() < ARROW_BUNDLE_SILVER) {
      this.showBanner(`Need ${formatMoney(ARROW_BUNDLE_SILVER)} for ${ARROW_BUNDLE_SIZE} arrows`, 'danger', 2.4);
      return false;
    }
    this.spendSilver(ARROW_BUNDLE_SILVER);
    const next = Math.min(MAX_ARROWS, have + ARROW_BUNDLE_SIZE);
    this.save.inventory.arrows = next;
    this.audio.playCoin();
    this.showBanner(`Bought ${next - have} arrows (Quiver: ${next}/${MAX_ARROWS})`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private startLadderClimb(towerId: string, dir: 'up' | 'down'): void {
    if (this.activeLadderClimb || this.mounted || this.drivingWagon) {
      if (this.mounted || this.drivingWagon) {
        this.showBanner('Dismount before climbing the ladder', 'neutral', 2.0);
      }
      return;
    }
    const tower = this.watchtowers.find((t) => t.id === towerId);
    if (!tower) return;
    this.activeLadderClimb = { tower, dir, progress: 0 };
    this.playerVel.set(0, 0, 0);
    this.playerGrounded = false;
    this.audio.playHit(false);
    this.emitHud();
  }

  private stickArrowAt(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    retrievable: boolean,
    isTarget: boolean,
    opts?: { arrowType?: ArrowType; isFireArrow?: boolean },
  ): void {
    if (this.stuckArrows.length >= 45) {
      const oldest = this.stuckArrows.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }
    const arrowGroup = new THREE.Group();
    const arrowType = opts?.arrowType ?? 'standard';
    const shaft = new THREE.Mesh(this.arrowGeo, this.arrowMat);
    const tipHex = opts?.isFireArrow ? 0xff6a00 : ARROW_TYPE_DEFS[arrowType].hex;
    const tip = new THREE.Mesh(
      this.arrowTipGeo,
      opts?.isFireArrow || arrowType !== 'standard'
        ? new THREE.MeshBasicMaterial({ color: tipHex })
        : this.arrowTipMat,
    );
    tip.position.set(0, 0, 0.68);
    // Feathered fletching tail (crossed cream vanes + subtle red index vane)
    const fletchA = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchMat);
    fletchA.position.set(0, 0, -0.52);
    const fletchB = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchMat);
    fletchB.position.set(0, 0, -0.52);
    fletchB.rotation.z = Math.PI / 2;
    const nockWrap = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchAccentMat);
    nockWrap.scale.set(0.32, 1.35, 0.36);
    nockWrap.position.set(0, 0, -0.62);
    arrowGroup.add(shaft, tip, fletchA, fletchB, nockWrap);

    arrowGroup.position.copy(pos);
    const dir = vel.lengthSq() > 0.001 ? vel.clone().normalize() : new THREE.Vector3(0, -1, 0.25).normalize();
    if (!isTarget) {
      // Embed tip downward so the feathered tail rises cleanly above the ground
      dir.y = Math.min(dir.y, -0.45);
      dir.normalize();
    }
    arrowGroup.lookAt(_vecA.copy(pos).add(dir));
    arrowGroup.translateZ(isTarget ? -0.22 : -0.34);
    this.scene.add(arrowGroup);
    this.stuckArrows.push({
      id: `arrow_${this.nextStuckArrowId++}`,
      mesh: arrowGroup,
      pos: arrowGroup.position.clone(),
      retrievable,
      age: 0,
      isTarget,
    });
  }

  private pickupStuckArrow(arrowId: string): void {
    const idx = this.stuckArrows.findIndex((a) => a.id === arrowId);
    if (idx < 0) return;
    const sa = this.stuckArrows[idx];
    const have = this.save.inventory.arrows ?? 0;
    if (have >= MAX_ARROWS) {
      this.showBanner(`Quiver full (${have}/${MAX_ARROWS})`, 'neutral', 1.8);
      return;
    }
    this.scene.remove(sa.mesh);
    this.stuckArrows.splice(idx, 1);
    this.save.inventory.arrows = have + 1;
    this.audio.playCoin();
    this.showBanner(`Retrieved arrow (${this.save.inventory.arrows}/${MAX_ARROWS})`, 'neutral', 1.6);
    this.persistSave();
    this.emitHud();
  }

  private buildThrownSpearMesh(relicId?: string): THREE.Group {
    const group = new THREE.Group();
    if (relicId === 'gungnir') {
      const gungnir = buildGungnirMesh();
      // Rotate so spearhead points along +Z for projectile lookAt alignment
      gungnir.rotation.x = Math.PI / 2;
      group.add(gungnir);
      return group;
    }
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0x6b4728, roughness: 0.78 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.92 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd9e1ea, metalness: 0.85, roughness: 0.22 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a03d, metalness: 0.78, roughness: 0.3 });

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 2.35, 8), shaftMat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(0, 0, -0.05);
    shaft.castShadow = true;
    group.add(shaft);

    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 8), gripMat);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(0, 0, -0.18);
    group.add(grip);

    const buttCap = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.16, 6), steelMat);
    buttCap.rotation.x = -Math.PI / 2;
    buttCap.position.set(0, 0, -1.28);
    group.add(buttCap);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.14, 8), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0, 1.06);
    group.add(collar);

    const wingGeo = new THREE.BoxGeometry(0.24, 0.028, 0.06);
    const wings = new THREE.Mesh(wingGeo, goldMat);
    wings.position.set(0, 0, 1.08);
    group.add(wings);

    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.56, 4), steelMat);
    blade.rotation.x = Math.PI / 2;
    blade.scale.set(1.0, 1.0, 0.36);
    blade.position.set(0, 0, 1.38);
    blade.castShadow = true;
    group.add(blade);

    return group;
  }

  public startSpearThrowCharge(): void {
    if (this.phase !== 'playing' || this.mode !== 'land' || this.drivingWagon || this.activeLadderClimb) return;
    if (this.weapon !== 'spear') {
      this.showBanner('Equip a spear to throw it!', 'neutral', 1.8);
      return;
    }
    if (this.thrownSpear) {
      this.showBanner('Your spear is already out there — retrieve it manually!', 'danger', 2.2);
      return;
    }
    if (this.playerStamina < 10) {
      this.showBanner('Low stamina — catch your breath!', 'neutral', 1.4);
      return;
    }
    if (this.spearChargeActive) return;
    this.audio.unlock();
    this.spearChargeActive = true;
    this.spearChargeTime = 0;
    this.spearChargePct = 0;
    this.emitHud();
  }

  public releaseSpearThrow(): void {
    if (!this.spearChargeActive) return;
    const charge = Math.max(0.25, this.spearChargePct);
    this.spearChargeActive = false;
    this.spearChargeTime = 0;
    this.spearChargePct = 0;
    this.throwSpear(charge);
  }

  public cancelSpearThrowCharge(): void {
    if (!this.spearChargeActive && this.spearChargePct <= 0) return;
    this.spearChargeActive = false;
    this.spearChargeTime = 0;
    this.spearChargePct = 0;
    this.emitHud();
  }

  public throwSpear(chargePower = 1.0): void {
    if (this.phase !== 'playing' || this.mode !== 'land' || this.drivingWagon || this.activeLadderClimb) return;
    if (this.weapon !== 'spear') {
      this.showBanner('Equip a spear to throw it!', 'neutral', 1.8);
      return;
    }
    if (this.thrownSpear) {
      this.showBanner('Your spear is already out there — retrieve it manually!', 'danger', 2.2);
      return;
    }
    const pwr = THREE.MathUtils.clamp(chargePower, 0.25, 1.0);
    const stamCost = Math.round(10 + pwr * 8);
    if (this.playerStamina < Math.min(stamCost, 10)) {
      this.showBanner('Low stamina — catch your breath!', 'neutral', 1.4);
      return;
    }
    this.audio.unlock();
    this.playerStamina = Math.max(0, this.playerStamina - stamCost);

    const def = WEAPONS.spear;
    const { total } = this.getEffectiveStats();
    const strAbove = Math.max(0, total.str - 10);
    const dexAbove = Math.max(0, total.dex - 10);
    const equippedCrafted = this.save.equippedCraftedId
      ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId && c.weaponType === 'spear')
      : undefined;
    const rDef = WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted?.rarity)];
    const relicId = equippedCrafted && !equippedCrafted.sealed ? equippedCrafted.relicId : undefined;

    const baseDmg = equippedCrafted ? equippedCrafted.damage : def.damage;
    const durMult = equippedCrafted
      ? getWeaponDurabilityDamageMult(equippedCrafted.durability ?? rDef.durability, equippedCrafted.maxDurability ?? rDef.durability)
      : 1.0;
    // Throw damage scales directly with BOTH Strength, Dexterity, AND wind-up momentum (0.55x..1.30x)
    const statMult = 1 + strAbove * 0.045 + dexAbove * 0.038;
    const momentumMult = 0.55 + pwr * 0.75;
    const critChance = Math.min(0.6, 0.08 + rDef.critBonus + dexAbove * 0.014 + (pwr > 0.9 ? 0.1 : 0));
    const isCrit = Math.random() < critChance;
    const throwDmg = Math.round(
      baseDmg *
        durMult *
        (1 + (this.save.weaponLevel - 1) * 0.24 + this.save.damageBonus) *
        statMult *
        momentumMult *
        (this.mounted ? def.horseBonus : 1) *
        (isCrit ? 1.5 : 1.0),
    );
    const throwSpeed = 18 + pwr * 20 + Math.min(18, strAbove * 0.55 + dexAbove * 0.65);
    const throwGravity = Math.max(6.8, 18.5 - pwr * 6.5 - dexAbove * 0.14);

    // Apply normal weapon wear before removing from hand
    this.applyEquippedWeaponWear(1);

    const savedCraftedId = equippedCrafted?.id ?? null;
    this.camera.getWorldDirection(_vecA);
    const targetPt = this.camera.position.clone().addScaledVector(_vecA, 32);
    const origin = this.camera.position.clone().addScaledVector(_vecA, 1.15);
    origin.y -= 0.1;
    const dir = targetPt.sub(origin).normalize();
    const vel = dir.multiplyScalar(throwSpeed);

    const spearMesh = this.buildThrownSpearMesh(relicId);
    const trailMat = this.arrowTrailMat.clone();
    trailMat.color.setHex(relicId === 'gungnir' ? 0xfbbf24 : isCrit ? 0xfde68a : 0xe2e8f0);
    trailMat.opacity = 0.52;
    const trailMesh = new THREE.Mesh(this.arrowTrailGeo, trailMat);
    trailMesh.scale.set(1.5, 1.5, 1.85);
    trailMesh.position.set(0, 0, -1.65);
    spearMesh.add(trailMesh);
    spearMesh.position.copy(origin);
    spearMesh.lookAt(_vecA.copy(origin).add(vel));
    this.scene.add(spearMesh);

    this.thrownSpear = {
      inFlight: true,
      lodged: false,
      mesh: null,
      glowRing: null,
      pos: origin.clone(),
      zone: this.getTorchZoneKey(),
      age: 0,
      craftedId: savedCraftedId,
      relicId,
      damage: throwDmg,
    };

    // Empty the player's hand until manually retrieved
    this.save.equippedCraftedId = null;
    this.weapon = 'unarmed';
    this.playerRig.setWeapon('unarmed');
    this.playerRig.setShieldVisible(false);
    this.fpvHands.setWeapon('unarmed');
    this.playerAttackTimer = 0.42;
    this.playerSwingAnim = 1.0;

    this.projectiles.push({
      mesh: spearMesh,
      trailMesh,
      pos: origin,
      vel,
      faction: 'player',
      damage: throwDmg,
      life: 4.5,
      maxLife: 4.5,
      gravity: throwGravity,
      isPlayerShot: true,
      drawPower: 1.0,
      isThrownSpear: true,
      thrownSpearRelicId: relicId,
      thrownSpearCrit: isCrit,
    });

    this.audio.playSwordSwing(true);
    const momPct = Math.round(pwr * 100);
    this.showBanner(`Spear thrown! (${momPct}% power · ${throwDmg} DMG · STR+DEX) — Retrieve it manually!`, isCrit || pwr > 0.9 ? 'gold' : 'neutral', 2.4);
    this.emitHud();
  }

  private lodgeThrownSpearAt(pos: THREE.Vector3, vel: THREE.Vector3, keepHeight = false): void {
    if (!this.thrownSpear) return;
    if (this.thrownSpear.mesh) {
      this.scene.remove(this.thrownSpear.mesh);
      this.disposeObject3D(this.thrownSpear.mesh);
    }
    if (this.thrownSpear.glowRing) {
      this.scene.remove(this.thrownSpear.glowRing);
      this.thrownSpear.glowRing.geometry.dispose();
      (this.thrownSpear.glowRing.material as THREE.Material).dispose();
    }

    const lodgePos = pos.clone();
    let surfaceY = this.playerPos.y;
    const activeIsl = this.islands.find((i) => i.def.id === this.activeIslandId) ?? this.islands[0];
    if (!this.inCave && !this.insideHouse && !this.insideEarlHall && !this.insideTavern && activeIsl) {
      const groundY = walkSurfaceHeightAt(activeIsl.def, lodgePos.x, lodgePos.z);
      surfaceY = groundY > 0.05 ? groundY : 0.06;
      lodgePos.y = keepHeight ? Math.max(lodgePos.y, surfaceY + 0.08) : surfaceY + 0.08;
    } else if (this.inCave || this.insideHouse || this.insideEarlHall || this.insideTavern) {
      surfaceY = this.playerPos.y;
      lodgePos.y = keepHeight ? Math.max(lodgePos.y, surfaceY + 0.08) : surfaceY + 0.08;
    }

    const mesh = this.buildThrownSpearMesh(this.thrownSpear.relicId);
    mesh.position.copy(lodgePos);
    const dir = vel.lengthSq() > 0.01 ? vel.clone().normalize() : new THREE.Vector3(0, -1, 0.25).normalize();
    if (!keepHeight) {
      // Embed visibly tip-down into ground/water so the shaft angles upward cleanly
      dir.y = Math.min(dir.y, -0.58);
      dir.normalize();
    }
    const lookTarget = lodgePos.clone().add(dir);
    mesh.lookAt(lookTarget);
    mesh.translateZ(keepHeight ? -0.45 : -0.95);
    this.scene.add(mesh);

    const ringGeo = new THREE.RingGeometry(0.32, 0.45, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: this.thrownSpear.relicId === 'gungnir' ? 0xfbbf24 : 0xf5c86b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const glowRing = new THREE.Mesh(ringGeo, ringMat);
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.set(lodgePos.x, surfaceY + 0.06, lodgePos.z);
    this.scene.add(glowRing);

    this.thrownSpear.inFlight = false;
    this.thrownSpear.lodged = true;
    this.thrownSpear.mesh = mesh;
    this.thrownSpear.glowRing = glowRing;
    this.thrownSpear.pos.copy(lodgePos);
    this.thrownSpear.zone = this.getTorchZoneKey();
    this.thrownSpear.age = 0;
    this.audio.playArrowStick();
    this.emitHud();
  }

  public retrieveThrownSpear(): void {
    if (!this.thrownSpear || !this.thrownSpear.lodged) return;
    if (this.thrownSpear.zone !== this.getTorchZoneKey()) return;
    const savedCraftedId = this.thrownSpear.craftedId;
    this.clearThrownSpear(false);
    const ownedCrafted = savedCraftedId
      ? this.save.craftedWeapons.find((c) => c.id === savedCraftedId && c.weaponType === 'spear' && (c.durability ?? 1) > 0)
      : undefined;
    if (ownedCrafted) {
      this.save.equippedCraftedId = ownedCrafted.id;
      this.selectWeapon('spear', { keepCrafted: true });
    } else {
      this.selectWeapon('spear');
    }
    this.audio.playArrowStick();
    this.audio.playCoin();
    this.showBanner('Retrieved your spear!', 'gold', 1.9);
    this.emitHud();
  }

  private clearThrownSpear(returnToHand: boolean): void {
    if (!this.thrownSpear) return;
    const savedCraftedId = this.thrownSpear.craftedId;
    if (this.thrownSpear.mesh) {
      this.scene.remove(this.thrownSpear.mesh);
      this.disposeObject3D(this.thrownSpear.mesh);
    }
    if (this.thrownSpear.glowRing) {
      this.scene.remove(this.thrownSpear.glowRing);
      this.thrownSpear.glowRing.geometry.dispose();
      (this.thrownSpear.glowRing.material as THREE.Material).dispose();
    }
    this.thrownSpear = null;
    if (returnToHand) {
      const ownedCrafted = savedCraftedId
        ? this.save.craftedWeapons.find((c) => c.id === savedCraftedId && c.weaponType === 'spear' && (c.durability ?? 1) > 0)
        : undefined;
      if (ownedCrafted) {
        this.save.equippedCraftedId = ownedCrafted.id;
        this.selectWeapon('spear', { keepCrafted: true });
      } else if (this.save.unlockedWeapons.includes('spear')) {
        this.selectWeapon('spear');
      }
    }
  }

  private awardBattleXp(
    enemyRating: number,
    label: string,
    suppressBanner = false,
  ): { xpGained: number; levelsGained: number; pointsGained: number } {
    const xpAmount = Math.max(15, Math.round(enemyRating * 2.8));
    this.combatMeleeHits = 0;
    this.combatBlocks = 0;
    this.combatHitsTaken = 0;
    this.combatDodges = 0;
    const res = this.grantPlayerXp(xpAmount, label);
    if (!suppressBanner) {
      this.showBanner(
        res.levelsGained > 0
          ? `${label}! +${res.xpGained} XP · LEVEL ${this.save.playerLevel}! (+${res.pointsGained} Stat Points)`
          : `${label}! +${res.xpGained} XP`,
        'gold',
        res.levelsGained > 0 ? 4.4 : 2.8,
      );
    }
    return res;
  }

  public isEligibleForEarlRaid(): boolean {
    const { total } = this.getEffectiveStats();
    return (
      Boolean(this.save.enlisted) &&
      (this.save.age ?? 16) >= EARL_RAID_MIN_AGE &&
      total.str >= EARL_RAID_REQ_STATS.str &&
      total.def >= EARL_RAID_REQ_STATS.def &&
      total.spd >= EARL_RAID_REQ_STATS.spd &&
      total.dex >= EARL_RAID_REQ_STATS.dex
    );
  }

  public joinEarlRaidingParty(): void {
    if (!this.isEligibleForEarlRaid()) {
      this.showBanner('Meet enlistment, Age 18, and combat stat requirements first!', 'danger', 3.0);
      return;
    }
    this.save.joinedEarlParty = true;
    this.save.renown += 25;
    this.audio.playVictoryFanfare();
    this.showBanner("Sworn into Earl Hakon's Raiding Party! Sail when ready.", 'gold', 3.8);
    this.persistSave();
    this.emitHud();
  }

  public departEarlRaid(): void {
    if (this.earlVoyage?.active) return;
    if (!this.save.joinedEarlParty) {
      if (!this.isEligibleForEarlRaid()) {
        this.showBanner('You do not meet the requirements to join the raiding party.', 'danger', 2.8);
        return;
      }
      this.save.joinedEarlParty = true;
    }
    if ((this.save.earlRaidCooldownDays ?? 0) > 0) {
      this.showBanner(`Raiding party is refitting — ready in ${this.save.earlRaidCooldownDays}d`, 'neutral', 2.8);
      return;
    }
    if ((this.save.hunger ?? 100) < 30 || (this.save.thirst ?? 100) < 30) {
      this.showBanner('Eat cooked food and drink water before departing on a month-long raid!', 'danger', 3.0);
      return;
    }

    const targets = ['Linden Coast', 'Ironfjord Outpost', 'Birka Sound', 'Ravenrock Sea-Fort', 'Eastern Valgard Cove'];
    const raidCount = this.save.earlRaidsCompleted ?? 0;
    const targetName = targets[raidCount % targets.length];
    const totalDays =
      EARL_RAID_DURATION_MIN_DAYS +
      Math.floor(Math.random() * (EARL_RAID_DURATION_MAX_DAYS - EARL_RAID_DURATION_MIN_DAYS + 1));

    const lead = this.earlWarships[0];
    const escort = this.earlWarships[1];
    this.earlVoyage = {
      active: true,
      targetName,
      totalDays,
      realElapsed: 0,
      realDuration: 20,
      daysApplied: 0,
      startX: lead ? lead.pos.x : 38,
      startZ: lead ? lead.pos.z : 236,
      startYaw: lead ? lead.yaw : 0,
      escortStartX: escort ? escort.pos.x : -44,
      escortStartZ: escort ? escort.pos.z : 240,
      escortStartYaw: escort ? escort.yaw : 0,
    };

    // Put player aboard Njord's Pride (50 men aboard each of the 2 warships = 100 men total!)
    this.talkingNpcId = null;
    this.mode = 'sail';
    this.walkingOnShip = true;
    this.shipDeckLocalX = 0;
    this.shipDeckLocalZ = -1.6;
    this.camYawOffset = 0;
    this.fpvPitch = -0.05;
    this.mouseDownLeft = false;
    this.attackHoldActive = false;
    this.bowDrawPct = 0;
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = false;
    this.tavernDineOpen = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.fpvHands.group.visible = false;
    this.playerRig.group.visible = false;
    this.playerHorseRig.group.visible = false;
    for (const h of this.horseEntities) {
      h.rig.group.visible = false;
      h.hitProxy.visible = false;
    }

    this.audio.playSplash();
    this.showBanner(`Sailing for ${targetName} with Earl Hakon — 100 men across 2 ships (50 each)! Walk the deck freely.`, 'gold', 4.6);
    this.persistSave();
    this.emitHud();
  }

  public completeEarlVoyageNow(): void {
    const v = this.earlVoyage;
    if (!v || !v.active) return;

    const remainingDays = Math.max(0, v.totalDays - v.daysApplied);
    if (remainingDays > 0) {
      this.advanceMultipleDays(remainingDays);
      v.daysApplied = v.totalDays;
    }

    const raidCount = this.save.earlRaidsCompleted ?? 0;
    const tierScale = 1 + Math.min(1.2, raidCount * 0.16);
    const gold = Math.round((460 + Math.random() * 240) * tierScale);
    const plunder = Math.round((55 + Math.random() * 45) * tierScale);
    const ore = 3 + Math.floor(Math.random() * 4);
    const hides = 3 + Math.floor(Math.random() * 3);
    const repGain = Math.round((7500 + Math.random() * 4500) * tierScale);

    this.save.gold += gold;
    this.save.inventory.plunder += plunder;
    this.save.inventory.ore = (this.save.inventory.ore ?? 0) + ore;
    this.save.inventory.hides = (this.save.inventory.hides ?? 0) + hides;
    this.save.renown += 45;
    this.save.raidsWon++;
    this.save.earlRaidsCompleted = raidCount + 1;
    this.save.earlRaidCooldownDays = EARL_RAID_COOLDOWN_DAYS;
    this.addReputation(repGain, `Earl's Raid: ${v.targetName}`);

    let exoticFound: string | null = null;
    if (Math.random() < 0.55) {
      this.save.exoticIngots = (this.save.exoticIngots ?? 0) + 1;
      exoticFound = '1 Sky-Iron Ingot';
    } else {
      this.save.exoticSpices = (this.save.exoticSpices ?? 0) + 1;
      exoticFound = '1 Saffron & Silk Dyes';
    }

    const raidXp = Math.round(220 + raidCount * 60 + Math.random() * 80);
    this.grantPlayerXp(raidXp, `Earl's Raid: ${v.targetName}`);
    const strXp = Math.round(58 + Math.random() * 26);
    const defXp = Math.round(48 + Math.random() * 22);
    const spdXp = Math.round(34 + Math.random() * 16);
    const dexXp = Math.round(38 + Math.random() * 18);

    // Return warships cleanly to their Skagen Harbor moorings
    if (this.earlWarships[0]) {
      this.earlWarships[0].pos.set(v.startX, 0, v.startZ);
      this.earlWarships[0].yaw = v.startYaw;
      this.earlWarships[0].rig.group.position.copy(this.earlWarships[0].pos);
      this.earlWarships[0].rig.group.rotation.y = v.startYaw;
    }
    if (this.earlWarships[1]) {
      this.earlWarships[1].pos.set(v.escortStartX, 0, v.escortStartZ);
      this.earlWarships[1].yaw = v.escortStartYaw;
      this.earlWarships[1].rig.group.position.copy(this.earlWarships[1].pos);
      this.earlWarships[1].rig.group.rotation.y = v.escortStartYaw;
    }

    const targetName = v.targetName;
    const daysTaken = v.totalDays;
    this.earlVoyage = null;
    this.walkingOnShip = false;
    this.mode = 'land';
    this.activeIslandId = 'skagen';
    this.streamIslandTown('skagen');
    this.skagenTownGroup.visible = true;
    this.playerPos.set(0, walkSurfaceHeightAt(this.islands[0].def, 0, 198), 198);
    this.playerYaw = Math.PI;
    this.playerHp = this.playerMaxHp;
    this.playerStamina = this.playerMaxStamina;
    this.save.hunger = 78;
    this.save.thirst = 78;
    this.save.timeOfDay = 0.32;
    this.syncHorseMeshes();

    this.lastEarlRaidReport = {
      targetName,
      daysTaken,
      gold,
      plunder,
      ore,
      hides,
      reputation: repGain,
      exoticFound,
      statXp: { str: raidXp, def: 0, spd: 0, dex: 0, int: 0 },
    };
    this.audio.playVictoryFanfare();
    this.showBanner(`Returned from ${targetName} (${daysTaken}d voyage)! +${gold}g & heavy combat XP`, 'gold', 5.0);
    this.persistSave();
    this.emitHud();
  }

  public clearEarlRaidReport(): void {
    this.lastEarlRaidReport = null;
    this.emitHud();
  }

  public clearRankUpMilestone(): void {
    this.rankUpMilestone = null;
    this.emitHud();
  }

  public buyOrEquipGear(slot: 'helmet' | 'boots' | 'gauntlets', id: string): boolean {
    if (slot === 'helmet') {
      const hId = id as HelmetId;
      const def = HELMET_DEFS[hId];
      if (!def) return false;
      if (!this.save.ownedHelmets.includes(hId)) {
        if (this.save.gold < def.cost) return false;
        this.save.gold -= def.cost;
        this.save.ownedHelmets.push(hId);
        this.audio.playCoin();
        this.showBanner(`Purchased & equipped ${def.name}`, 'gold', 2.4);
      }
      this.save.helmet = hId;
    } else if (slot === 'boots') {
      const bId = id as BootsId;
      const def = BOOTS_DEFS[bId];
      if (!def) return false;
      if (!this.save.ownedBoots.includes(bId)) {
        if (this.save.gold < def.cost) return false;
        this.save.gold -= def.cost;
        this.save.ownedBoots.push(bId);
        this.audio.playCoin();
        this.showBanner(`Purchased & equipped ${def.name}`, 'gold', 2.4);
      }
      this.save.boots = bId;
    } else {
      const gId = id as GauntletsId;
      const def = GAUNTLETS_DEFS[gId];
      if (!def) return false;
      if (!this.save.ownedGauntlets.includes(gId)) {
        if (this.save.gold < def.cost) return false;
        this.save.gold -= def.cost;
        this.save.ownedGauntlets.push(gId);
        this.audio.playCoin();
        this.showBanner(`Purchased & equipped ${def.name}`, 'gold', 2.4);
      }
      this.save.gauntlets = gId;
      this.fpvHands?.setGauntlets(gId);
      this.playerRig?.setGauntlets(gId);
    }
    this.recomputePlayerStats();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public cookAtHearth(): void {
    this.openCooking();
  }

  public openCooking(): void {
    this.cookingOpen = true;
    this.emitHud();
  }

  public closeCooking(): void {
    this.cookingOpen = false;
    this.emitHud();
  }

  public drinkWell(): void {
    this.save.thirst = 100;
    this.audio.playSplash();
    const nearHarbor = this.playerPos.distanceTo(this.harborWellPos) < this.playerPos.distanceTo(this.wellPos);
    const fxPos = (nearHarbor ? this.harborWellPos : this.wellPos).clone().add(new THREE.Vector3(0, 1.3, 0));
    this.spawnParticles(fxPos, 0x62c1ec, 10, 5, 0.75);
    this.showBanner('Drank fresh well water (Thirst 100%)', 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public fillWaterContainer(): void {
    const cur = this.save.inventory.waterCharges ?? 0;
    if (cur >= 6) {
      this.showBanner('Water container is already full (6/6)', 'neutral', 1.8);
      return;
    }
    this.save.inventory.waterCharges = 6;
    this.audio.playSplash();
    const nearHarbor = this.playerPos.distanceTo(this.harborWellPos) < this.playerPos.distanceTo(this.wellPos);
    const fxPos = (nearHarbor ? this.harborWellPos : this.wellPos).clone().add(new THREE.Vector3(0, 1.3, 0));
    this.spawnParticles(fxPos, 0x38bdf8, 12, 5.5, 0.85);
    this.showBanner('Filled water container (6/6 charges)', 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public cookRecipe(id: CookedFoodId): boolean {
    const recipe = COOKING_RECIPES.find((r) => r.id === id);
    if (!recipe) return false;
    if (recipe.needsMeat && (this.save.inventory.meat ?? 0) < recipe.needsMeat) {
      this.showBanner(`Need ${recipe.needsMeat} raw meat`, 'danger', 2.0);
      return false;
    }
    if (recipe.needsFish && (this.save.inventory.fish ?? 0) < recipe.needsFish) {
      this.showBanner(`Need ${recipe.needsFish} raw fish`, 'danger', 2.0);
      return false;
    }
    if (recipe.needsEggs && (this.save.inventory.eggs ?? 0) < recipe.needsEggs) {
      this.showBanner(`Need ${recipe.needsEggs} fresh eggs`, 'danger', 2.0);
      return false;
    }
    if (recipe.needsPluckedChicken && (this.save.inventory.pluckedChickens ?? 0) < recipe.needsPluckedChicken) {
      this.showBanner(`Need ${recipe.needsPluckedChicken} plucked chicken (pluck an adult bird in Coop!)`, 'danger', 2.4);
      return false;
    }
    if (recipe.needsWater && (this.save.inventory.waterCharges ?? 0) < recipe.needsWater) {
      this.showBanner(`Need water from the Well (${recipe.needsWater} charge)`, 'danger', 2.2);
      return false;
    }
    if (recipe.needsCrops) {
      for (const [ct, qty] of Object.entries(recipe.needsCrops)) {
        if (qty && (this.save.inventory.cropsByType[ct as CropType] ?? 0) < qty) {
          this.showBanner(`Need ${qty} ${CROP_DEFS[ct as CropType].name}`, 'danger', 2.0);
          return false;
        }
      }
    }

    if (recipe.needsMeat) this.consumeAnyMeat(recipe.needsMeat);
    if (recipe.needsFish) {
      let rem = recipe.needsFish;
      for (const sp of FISH_SPECIES_LIST) {
        if (rem <= 0) break;
        const have = this.save.inventory.fishBySpecies[sp] ?? 0;
        if (have > 0) {
          const take = Math.min(have, rem);
          this.save.inventory.fishBySpecies[sp] -= take;
          rem -= take;
        }
      }
      this.syncFishTotals();
    }
    if (recipe.needsEggs) this.save.inventory.eggs = Math.max(0, (this.save.inventory.eggs ?? 0) - recipe.needsEggs);
    if (recipe.needsPluckedChicken) {
      this.save.inventory.pluckedChickens = Math.max(0, (this.save.inventory.pluckedChickens ?? 0) - recipe.needsPluckedChicken);
    }
    if (recipe.needsWater) this.save.inventory.waterCharges -= recipe.needsWater;
    if (recipe.needsCrops) {
      for (const [ct, qty] of Object.entries(recipe.needsCrops)) {
        if (qty) this.save.inventory.cropsByType[ct as CropType] -= qty;
      }
      this.syncCropTotals();
    }

    if (!this.save.cookedFoods) {
      this.save.cookedFoods = {
        roasted_meat: 0,
        grilled_fish: 0,
        carrot_soup: 0,
        pumpkin_broth: 0,
        viking_stew: 0,
        seafood_chowder: 0,
        boiled_eggs: 0,
        egg_omelette: 0,
        roast_chicken: 0,
        chicken_stew: 0,
      };
    }
    this.save.cookedFoods[id] = (this.save.cookedFoods[id] ?? 0) + 1;
    this.audio.playSplash();
    this.showBanner(`Cooked ${recipe.name}!`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public consumeCookedFood(id: CookedFoodId): boolean {
    const qty = this.save.cookedFoods?.[id] ?? 0;
    if (qty <= 0) return false;
    const recipe = COOKING_RECIPES.find((r) => r.id === id);
    if (!recipe) return false;
    this.save.cookedFoods[id]--;
    this.save.hunger = Math.min(100, (this.save.hunger ?? 100) + recipe.hungerRestore);
    this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + recipe.thirstRestore);
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + recipe.hpRestore);
    this.playerStamina = this.playerMaxStamina;
    if (recipe.vigorSeconds > 0) {
      this.save.vigorTimer = Math.max(this.save.vigorTimer ?? 0, recipe.vigorSeconds);
    }
    this.audio.playCoin();
    const vigorTxt = recipe.vigorSeconds > 0 ? ` · Vigor ${recipe.vigorSeconds}s` : '';
    this.showBanner(`Ate ${recipe.name} (+${recipe.hpRestore} HP, +${recipe.hungerRestore} Hunger${vigorTxt})`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyBakeryItem(itemId: BakeryItemId, eatNow = false): boolean {
    const item = BAKERY_ITEMS.find((b) => b.id === itemId);
    if (!item) return false;
    if (this.getTotalSilver() < item.priceSilver) {
      this.showBanner(`Need ${formatMoney(item.priceSilver)} for ${item.name}`, 'danger', 2.2);
      return false;
    }
    if (!eatNow) {
      if (!this.save.bakeryItems) this.save.bakeryItems = createEmptyBakeryItems();
      const alreadyOwned = (this.save.bakeryItems[itemId] ?? 0) > 0;
      const slotsUsed = getInventorySlotsUsed(this.save);
      const slotsMax = getInventorySlotsMax(this.save);
      if (!alreadyOwned && slotsUsed >= slotsMax) {
        this.showBanner(`Bag full (${slotsUsed}/${slotsMax} slots)! Eat or stow items first.`, 'danger', 2.6);
        return false;
      }
      this.spendSilver(item.priceSilver);
      this.save.bakeryItems[itemId] = (this.save.bakeryItems[itemId] ?? 0) + 1;
      this.audio.playCoin();
      this.showBanner(`Packed ${item.name} into your bag!`, 'gold', 2.4);
      this.persistSave();
      this.emitHud();
      return true;
    }
    this.spendSilver(item.priceSilver);
    this.save.hunger = Math.min(100, (this.save.hunger ?? 100) + item.hungerRestore);
    this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + item.thirstRestore);
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + item.hpRestore);
    this.playerStamina = this.playerMaxStamina;
    if (item.vigorSeconds > 0) {
      this.save.vigorTimer = Math.max(this.save.vigorTimer ?? 0, item.vigorSeconds);
    }
    this.audio.playCoin();
    const vigorTxt = item.vigorSeconds > 0 ? ` · Vigor ${item.vigorSeconds}s` : '';
    this.showBanner(
      `Bought & ate ${item.name} (+${item.hpRestore} HP, +${item.hungerRestore} Hunger${vigorTxt})`,
      'gold',
      2.8,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public eatBakeryItem(itemId: BakeryItemId): boolean {
    const item = BAKERY_ITEMS.find((b) => b.id === itemId);
    if (!item) return false;
    const qty = this.save.bakeryItems?.[itemId] ?? 0;
    if (qty <= 0) return false;
    if (!this.save.bakeryItems) this.save.bakeryItems = createEmptyBakeryItems();
    this.save.bakeryItems[itemId] = qty - 1;
    this.save.hunger = Math.min(100, (this.save.hunger ?? 100) + item.hungerRestore);
    this.save.thirst = Math.min(100, (this.save.thirst ?? 100) + item.thirstRestore);
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + item.hpRestore);
    this.playerStamina = this.playerMaxStamina;
    if (item.vigorSeconds > 0) {
      this.save.vigorTimer = Math.max(this.save.vigorTimer ?? 0, item.vigorSeconds);
    }
    this.audio.playCoin();
    const vigorTxt = item.vigorSeconds > 0 ? ` · Vigor ${item.vigorSeconds}s` : '';
    this.showBanner(
      `Ate ${item.name} (+${item.hpRestore} HP, +${item.hungerRestore} Hunger${vigorTxt})`,
      'gold',
      2.6,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public openPierFishing(): void {
    if (this.mode !== 'land' || this.insideHouse || this.insideEarlHall) return;
    if (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0) {
      this.showBanner(`No fishing rod! Buy one at Astrid's Market (${formatMoney(FISHING_ROD_COST_SILVER)} · ${FISHING_ROD_MAX_USES} uses).`, 'danger', 2.8);
      this.emitHud();
      return;
    }
    this.save.offHand = 'fishing_rod';
    this.pierFishingOpen = true;
    this.emitHud();
  }

  public closePierFishing(): void {
    this.pierFishingOpen = false;
    this.emitHud();
  }

  public completePierCatch(): FishSpecies | null {
    if (!this.save.hasFishingRod || (this.save.fishingRodDurability ?? 0) <= 0) {
      this.pierFishingOpen = false;
      this.showBanner("No fishing rod! Buy one at Astrid's Market.", 'danger', 2.6);
      this.emitHud();
      return null;
    }
    // Pier fishing strictly yields COMMON coastal species (perch, trout, salmon)
    const r = Math.random();
    const sp: FishSpecies = r < 0.45 ? 'perch' : r < 0.8 ? 'trout' : 'salmon';
    if (!this.hasSlotForNewItem(this.save.inventory.fishBySpecies?.[sp] ?? 0)) {
      this.showBanner('Bag full! Free an item slot first', 'danger', 2.4);
      this.emitHud();
      return null;
    }
    this.save.inventory.fishBySpecies[sp] = (this.save.inventory.fishBySpecies[sp] ?? 0) + 1;
    this.syncFishTotals();
    const broke = this.consumeFishingRodUse();
    this.audio.playCoin();
    this.showBanner(
      broke
        ? `Caught ${FISH_DEFS[sp].name} — your fishing rod snapped after ${FISHING_ROD_MAX_USES} uses!`
        : `Caught a fresh ${FISH_DEFS[sp].name}! (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} rod left)`,
      broke ? 'danger' : 'gold',
      broke ? 3.8 : 2.6,
    );
    this.persistSave();
    this.emitHud();
    return sp;
  }

  public toggleHorseGait(): void {
    this.horseGait = this.horseGait === 'gallop' ? 'walk' : 'gallop';
    this.showBanner(this.horseGait === 'gallop' ? 'Horse gait: Gallop' : 'Horse gait: Walk', 'neutral', 1.4);
    this.emitHud();
  }

  private getActiveSeed(): CropType {
    const cur = this.save.selectedSeed ?? 'wheat';
    if ((this.save.inventory.seedsByCrop?.[cur] ?? 0) > 0) return cur;
    const owned = CROP_TYPES_LIST.find((ct) => (this.save.inventory.seedsByCrop?.[ct] ?? 0) > 0);
    if (owned) {
      this.save.selectedSeed = owned;
      return owned;
    }
    return cur;
  }

  private resolveSolidCollision(pos: THREE.Vector3, radius: number): void {
    const onSkagen = !this.activeIslandId || this.activeIslandId === 'skagen';
    if (onSkagen) {
      for (const r of this.solidRects) {
        const cx = THREE.MathUtils.clamp(pos.x, r.minX, r.maxX);
        const cz = THREE.MathUtils.clamp(pos.z, r.minZ, r.maxZ);
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          if (distSq > 0.000001) {
            const dist = Math.sqrt(distSq);
            pos.x = cx + (dx / dist) * radius;
            pos.z = cz + (dz / dist) * radius;
          } else {
            // Inside rect: push out along nearest edge
            const penL = pos.x - r.minX;
            const penR = r.maxX - pos.x;
            const penT = pos.z - r.minZ;
            const penB = r.maxZ - pos.z;
            const minP = Math.min(penL, penR, penT, penB);
            if (minP === penL) pos.x = r.minX - radius;
            else if (minP === penR) pos.x = r.maxX + radius;
            else if (minP === penT) pos.z = r.minZ - radius;
            else pos.z = r.maxZ + radius;
          }
        }
      }
      for (const obs of this.homesteadObstacles) {
        const ox = pos.x - obs.x;
        const oz = pos.z - obs.z;
        const od = Math.hypot(ox, oz);
        const minD = obs.r + radius;
        if (od < minD && od > 0.0001) {
          pos.x = obs.x + (ox / od) * minD;
          pos.z = obs.z + (oz / od) * minD;
        }
      }
    } else if (this.streamedColliders.length > 0) {
      for (const r of this.streamedColliders) {
        const cx = THREE.MathUtils.clamp(pos.x, r.minX, r.maxX);
        const cz = THREE.MathUtils.clamp(pos.z, r.minZ, r.maxZ);
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          if (distSq > 0.000001) {
            const dist = Math.sqrt(distSq);
            pos.x = cx + (dx / dist) * radius;
            pos.z = cz + (dz / dist) * radius;
          } else {
            const penL = pos.x - r.minX;
            const penR = r.maxX - pos.x;
            const penT = pos.z - r.minZ;
            const penB = r.maxZ - pos.z;
            const minP = Math.min(penL, penR, penT, penB);
            if (minP === penL) pos.x = r.minX - radius;
            else if (minP === penR) pos.x = r.maxX + radius;
            else if (minP === penT) pos.z = r.minZ - radius;
            else pos.z = r.maxZ + radius;
          }
        }
      }
    }
  }

  public depositGoldToVault(amount: number): void {
    const move = Math.min(amount, this.save.gold);
    if (move <= 0) return;
    this.save.gold -= move;
    this.save.houseGoldVault = (this.save.houseGoldVault ?? 0) + move;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
  }

  public withdrawGoldFromVault(amount: number): void {
    const move = Math.min(amount, this.save.houseGoldVault ?? 0);
    if (move <= 0) return;
    this.save.houseGoldVault -= move;
    this.save.gold += move;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
  }

  public buyHouseFurniture(type: HouseFurnitureType): boolean {
    const def = HOUSE_FURNITURE_DEFS[type];
    if (this.save.gold < def.cost) {
      this.showBanner(`Need ${def.cost.toLocaleString()}g for ${def.name}`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= def.cost;
    this.save.ownedHouseFurniture.push(type);
    this.audio.playCoin();
    this.showBanner(`Bought ${def.name}! Enter your house to place it`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public startPlacingFurniture(type: HouseFurnitureType): void {
    if (!this.insideHouse) this.enterHouse();
    if (!this.save.ownedHouseFurniture.includes(type)) return;
    this.placingFurniture = type;
    this.ghostRotY = 0;
    this.phase = 'playing';
    while (this.ghostGroup.children.length > 0) this.ghostGroup.remove(this.ghostGroup.children[0]);
    const mesh = buildHouseFurnitureMesh(this.textures, type);
    mesh.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.material = new THREE.MeshBasicMaterial({ color: 0x5ce08a, transparent: true, opacity: 0.45, wireframe: false });
      }
    });
    this.ghostGroup.add(mesh);
    this.ghostGroup.visible = true;
    this.emitHud();
  }

  public rotatePlacingFurniture(): void {
    this.ghostRotY = (this.ghostRotY + Math.PI / 2) % (Math.PI * 2);
  }

  public cancelPlacingFurniture(): void {
    this.placingFurniture = null;
    this.ghostGroup.visible = false;
    this.emitHud();
  }

  public confirmPlaceFurniture(): boolean {
    if (!this.placingFurniture || !this.insideHouse || !this.ghostValid) return false;
    const type = this.placingFurniture;
    const idx = this.save.ownedHouseFurniture.indexOf(type);
    if (idx === -1) return false;
    this.save.ownedHouseFurniture.splice(idx, 1);
    this.save.houseItems.push({
      id: `item_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      type,
      x: this.ghostPos.x,
      z: this.ghostPos.z,
      rotY: this.ghostRotY,
    });
    this.placingFurniture = null;
    this.ghostGroup.visible = false;
    this.rebuildHouseFurniture();
    this.audio.playHit(false);
    this.showBanner(`Placed ${HOUSE_FURNITURE_DEFS[type].name}!`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public pickupHouseFurniture(id: string): void {
    const idx = this.save.houseItems.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const item = this.save.houseItems[idx];
    if (item.type === 'chest' && this.save.houseItems.filter((i) => i.type === 'chest').length <= 1) {
      this.showBanner('You must keep at least 1 starter chest inside your house', 'neutral', 2.4);
      return;
    }
    this.save.houseItems.splice(idx, 1);
    this.save.ownedHouseFurniture.push(item.type);
    this.rebuildHouseFurniture();
    this.audio.playHit(false);
    this.showBanner(`Picked up ${HOUSE_FURNITURE_DEFS[item.type].name}`, 'neutral', 2.0);
    this.persistSave();
    this.emitHud();
  }

  private rebuildHouseFurniture(): void {
    if (!this.houseInterior) return;
    while (this.houseInterior.furnitureGroup.children.length > 0) {
      this.houseInterior.furnitureGroup.remove(this.houseInterior.furnitureGroup.children[0]);
    }
    this.houseInteractables = [this.houseInterior.exitDoorHit, this.houseInterior.sleepMatHit];
    for (const item of this.save.houseItems ?? []) {
      const def = HOUSE_FURNITURE_DEFS[item.type];
      const mesh = buildHouseFurnitureMesh(this.textures, item.type);
      mesh.position.set(item.x, 0, item.z);
      mesh.rotation.y = item.rotY;
      this.houseInterior.furnitureGroup.add(mesh);

      const hit = new THREE.Mesh(
        new THREE.BoxGeometry(item.type === 'rug' ? 2.6 : 1.7, item.type === 'shield_wall' ? 1.8 : 1.5, item.type === 'rug' ? 1.8 : 1.5),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hit.position.set(item.x, item.type === 'shield_wall' ? 1.9 : 0.85, item.z);
      if (item.type === 'chest') {
        hit.userData.interact = { key: 'Tap', label: 'Open Storage Chest', shortLabel: 'Chest', action: 'stash', targetId: item.id, maxDist: 5.5 };
      } else if (item.type === 'bed') {
        hit.userData.interact = { key: 'Tap', label: 'Sleep Until Morning', shortLabel: 'Sleep', action: 'sleep_bed', targetId: item.id, maxDist: 5.5 };
      } else if (item.type === 'hearth_pot') {
        hit.userData.interact = { key: 'Tap', label: 'Cook at Hearth', shortLabel: 'Cook', action: 'cook_hearth', targetId: item.id, maxDist: 5.5 };
      } else if (item.type === 'weapon_rack') {
        hit.userData.interact = { key: 'Tap', label: 'Weapon Rack & Build', shortLabel: 'Weapons', action: 'house_rack', targetId: item.id, maxDist: 5.5 };
      } else if (item.type === 'chair') {
        hit.userData.interact = { key: 'Tap', label: 'Rest 2 Hours on Stool', shortLabel: 'Wait 2h', action: 'rest_chair', targetId: item.id, maxDist: 5.5 };
      } else {
        hit.userData.interact = { key: 'Tap', label: `Move ${def.name}`, shortLabel: 'Pick Up', action: 'pickup_furniture', targetId: item.id, maxDist: 5.5 };
      }
      this.houseInterior.furnitureGroup.add(hit);
      this.houseInteractables.push(hit);
    }
  }

  public closeVillage(): void {
    this.phase = 'playing';
    this.activeIslandId = this.mode === 'sail' ? null : (this.villageReturnIslandId ?? this.activeIslandId);
    if (this.mode === 'land' && this.activeIslandId) {
      this.streamIslandTown(this.activeIslandId);
    }
    this.emitHud();
  }

  public startAttackHold(): void {
    this.audio.unlock();
    if (this.phase !== 'playing') return;
    if (this.mode === 'sail') {
      this.fireShipArrow();
      return;
    }
    if (this.weapon === 'bow' && (this.save.inventory.arrows ?? 0) <= 0) {
      this.showBanner('Out of arrows! Retrieve stuck arrows or buy a bundle in town.', 'danger', 2.4);
      return;
    }
    this.attackHoldActive = true;
    this.attackHoldTime = 0;
    this.bowDrawSfxPlayed = false;
  }

  public endAttackHold(): void {
    if (!this.attackHoldActive) return;
    const heldSec = this.attackHoldTime;
    this.attackHoldActive = false;
    this.attackHoldTime = 0;
    const drawPct = this.bowDrawPct;
    const chargePct = this.swordChargePct;
    this.bowDrawPct = 0;
    this.swordChargePct = 0;
    this.bowDrawSfxPlayed = false;

    if (this.phase !== 'playing' || this.mode !== 'land') return;
    if (this.weapon === 'bow') {
      const power = THREE.MathUtils.clamp(0.26 + drawPct * 0.74, 0.26, 1.0);
      this.bowLastShotDraw = Math.max(0.18, drawPct);
      this.playerAttack({ drawPower: power });
    } else if (this.weapon === 'sword' || this.weapon === 'axe' || this.weapon === 'spear') {
      const isHeavy = heldSec >= 0.34 || chargePct >= 0.55;
      this.playerAttack({ isHeavy });
    } else {
      this.playerAttack();
    }
  }

  public performAttack(): void {
    this.audio.unlock();
    if (this.phase !== 'playing') return;
    if (this.mode === 'sail') this.fireShipArrow();
    else this.playerAttack(this.weapon === 'bow' ? { drawPower: 0.48 } : undefined);
  }

  private syncSeedTotals(): void {
    const sbc = this.save.inventory.seedsByCrop;
    this.save.inventory.seeds = CROP_TYPES_LIST.reduce((sum, ct) => sum + (sbc[ct] ?? 0), 0);
  }

  private syncCropTotals(): void {
    const cbt = this.save.inventory.cropsByType;
    this.save.inventory.crops = CROP_TYPES_LIST.reduce((sum, ct) => sum + (cbt[ct] ?? 0), 0);
  }

  public selectSeed(crop: CropType): void {
    this.save.selectedSeed = crop;
    this.persistSave();
    this.emitHud();
  }

  public buySeeds(count = 3): boolean {
    return this.buyCropSeeds('wheat', count);
  }

  public buyCropSeeds(crop: CropType, count = 3): boolean {
    const def = CROP_DEFS[crop];
    const costSilver = count * def.seedCost;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} for ${count} ${def.seedName}`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.inventory.seedsByCrop[crop] = (this.save.inventory.seedsByCrop[crop] ?? 0) + count;
    this.save.selectedSeed = crop;
    this.syncSeedTotals();
    this.audio.playCoin();
    this.showBanner(`Bought ${count} ${def.seedName} (${formatMoney(costSilver)})`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private createConsignment(store: 'market' | 'butcher', label: string, fullValueSilver: number): void {
    const days = 5 + Math.floor(Math.random() * 10); // 5..14 in-game days
    this.save.consignments.push({
      id: `cons_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      store,
      label,
      fullValue: Math.round(fullValueSilver / SILVER_PER_GOLD),
      fullValueSilver: Math.round(fullValueSilver),
      daysLeft: days,
      totalDays: days,
      createdDay: this.save.totalDaysPassed ?? 1,
    });
    this.showBanner(`Consigned ${label} for ${formatMoney(fullValueSilver)} — pays out in ${days} days`, 'gold', 3.4);
  }

  public sellAllGoods(consign = false): number {
    const inv = this.save.inventory;
    let cropSilver = 0;
    const parts: string[] = [];
    for (const ct of CROP_TYPES_LIST) {
      const q = inv.cropsByType?.[ct] ?? 0;
      if (q > 0) {
        cropSilver += q * CROP_DEFS[ct].sellPrice;
        parts.push(`${q} ${CROP_DEFS[ct].name}`);
      }
    }
    const eggsSilver = (inv.eggs ?? 0) * MARKET_PRICES.eggSell;
    if ((inv.eggs ?? 0) > 0) parts.push(`${inv.eggs} Eggs`);
    const plunderSilver = inv.plunder * MARKET_PRICES.plunderSell * SILVER_PER_GOLD;
    if (inv.plunder > 0) parts.push(`Plunder`);
    const islDef = this.activeIslandId ? this.islands.find((i) => i.def.id === this.activeIslandId)?.def : undefined;
    const regionMult = islDef?.regionalPriceMult ?? 1.0;
    const fullSilver = Math.round((cropSilver + eggsSilver + plunderSilver) * regionMult);
    if (fullSilver <= 0) return 0;

    for (const ct of CROP_TYPES_LIST) inv.cropsByType[ct] = 0;
    inv.crops = 0;
    inv.eggs = 0;
    inv.plunder = 0;

    const regionTag = regionMult !== 1.0 ? ` (${Math.round(regionMult * 100)}% ${islDef?.name} rate)` : '';
    if (consign) {
      this.createConsignment('market', parts.join(', '), fullSilver);
    } else {
      const instantSilver = Math.max(1, Math.round(fullSilver * 0.8));
      this.addSilver(instantSilver);
      this.showBanner(`Instant sale${regionTag}: +${formatMoney(instantSilver)} (full ${formatMoney(fullSilver)})`, 'gold', 2.8);
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return consign ? fullSilver : Math.max(1, Math.round(fullSilver * 0.8));
  }

  public sellButcherGoodsMode(consign = false): number {
    const meat = this.save.inventory.meat;
    const hides = this.save.inventory.hides;
    const plucked = this.save.inventory.pluckedChickens ?? 0;
    const fullSilver =
      this.getMeatInventoryTotalValueSilver() +
      hides * MARKET_PRICES.hideSell +
      plucked * MARKET_PRICES.pluckedChickenSell;
    if (fullSilver <= 0) return 0;
    const label = [
      meat > 0 ? `${meat} Meat` : '',
      plucked > 0 ? `${plucked} Plucked Chicken` : '',
      hides > 0 ? `${hides} Hides` : '',
    ].filter(Boolean).join(', ');
    this.save.inventory.meat = 0;
    this.save.inventory.meatBySpecies = {};
    this.save.inventory.hides = 0;
    this.save.inventory.pluckedChickens = 0;
    if (consign) {
      this.createConsignment('butcher', label, fullSilver);
    } else {
      const instantSilver = Math.max(1, Math.round(fullSilver * 0.8));
      this.addSilver(instantSilver);
      this.showBanner(`Instant butcher sale (-20%): +${formatMoney(instantSilver)}`, 'gold', 2.6);
    }
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return fullSilver;
  }

  public buyButcherItem(kind: 'meat' | 'hide'): boolean {
    const costSilver = kind === 'meat' ? MARKET_PRICES.meatBuy : MARKET_PRICES.hideBuy;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)}`, 'danger', 2.0);
      return false;
    }
    const existingQty = kind === 'meat' ? (this.save.inventory.meat ?? 0) : (this.save.inventory.hides ?? 0);
    if (!this.hasSlotForNewItem(existingQty)) {
      this.showBanner('Bag full! Free an item slot before buying', 'danger', 2.2);
      return false;
    }
    this.spendSilver(costSilver);
    if (kind === 'meat') this.addTypedMeat('cow', 1);
    else this.save.inventory.hides++;
    this.audio.playCoin();
    this.showBanner(`Bought 1 ${kind === 'meat' ? 'Raw Meat Cut' : 'Animal Hide'} (${formatMoney(costSilver)})`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellLivestockMode(id: string, consign = false): boolean {
    const idx = this.save.livestock.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    const inWagon = (this.save.wagonAnimalIds ?? []).includes(id);
    const isLed = this.getLeadingAnimalIds().includes(id);
    if (inWagon && !this.isWagonNear(this.butcherPos, 24)) {
      this.showBanner("Drive your wagon closer to Bjorn's Butcher to sell!", 'danger', 2.8);
      return false;
    }
    if (isLed && !this.isPlayerNear(this.butcherPos, 22)) {
      this.showBanner("Lead this animal to Bjorn's Butcher to sell!", 'danger', 2.8);
      return false;
    }
    if (!inWagon && !isLed) {
      this.showBanner('Load this animal onto your wagon at the pen or lead it here on foot!', 'danger', 2.8);
      return false;
    }
    const item = this.save.livestock[idx];
    const def = LIVESTOCK_DEFS[item.species];
    const baseSilver = item.stage === 'adult' ? def.sellAdultSilver : def.sellBabySilver;
    const fullSilver = getAnimalMarketPriceSilver(baseSilver, item.species, this.save.animalMarket);
    const label = `${item.stage === 'adult' ? def.name : def.babyName}`;
    this.save.livestock.splice(idx, 1);
    this.save.wagonAnimalIds = (this.save.wagonAnimalIds ?? []).filter((aid) => aid !== id);
    this.setLeadingAnimalIds(this.getLeadingAnimalIds().filter((lid) => lid !== id));
    if (consign) {
      this.createConsignment('butcher', label, fullSilver);
    } else {
      const instantSilver = Math.max(1, Math.round(fullSilver * 0.8));
      this.addSilver(instantSilver);
      this.showBanner(`Sold ${label} instant (-20%): +${formatMoney(instantSilver)}`, 'gold', 2.4);
    }
    this.syncLivestockMeshes();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  // ---- HORSE, WAGON & PHYSICAL ANIMAL HAULING ----
  public buyWagon(tier: 1 | 2): boolean {
    if (!this.save.hasHorse) {
      this.showBanner('Buy a Horse first to pull a wagon!', 'danger', 2.4);
      return false;
    }
    const def = WAGON_TIERS[tier];
    if (this.save.wagonTier >= tier || this.save.gold < def.cost) return false;
    this.save.gold -= def.cost;
    this.save.wagonTier = tier;
    this.wagonRig?.setState(tier, 0, this.save.wagonAnimalIds.length);
    this.audio.playVictoryFanfare();
    this.showBanner(`Purchased ${def.name}! +${def.cargoBonus} hauling & ${def.animalSlots} animal slots`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private getLeadingAnimalIds(): string[] {
    if (!Array.isArray(this.save.leadingAnimalIds)) {
      this.save.leadingAnimalIds = this.save.leadingAnimalId ? [this.save.leadingAnimalId] : [];
    }
    return this.save.leadingAnimalIds;
  }

  private setLeadingAnimalIds(ids: string[]): void {
    const unique = Array.from(new Set(ids));
    this.save.leadingAnimalIds = unique;
    this.save.leadingAnimalId = unique[0] ?? null;
  }

  private isWagonNear(pos: THREE.Vector3, maxDist = 24): boolean {
    if ((this.save.wagonTier ?? 0) <= 0 || this.activeIslandId !== 'skagen') return false;
    return Math.hypot(this.wagonPos.x - pos.x, this.wagonPos.z - pos.z) <= maxDist;
  }

  private isPlayerNear(pos: THREE.Vector3, maxDist = 20): boolean {
    if (this.activeIslandId !== 'skagen') return false;
    return Math.hypot(this.playerPos.x - pos.x, this.playerPos.z - pos.z) <= maxDist;
  }

  private hideCaravanRopes(): void {
    for (let i = 0; i < this.caravanRopeMeshes.length; i++) {
      this.caravanRopeMeshes[i].visible = false;
    }
  }

  private getAnimalsToUnloadAtPen(): LivestockSave[] {
    const wagonIds = this.save.wagonAnimalIds ?? [];
    const leadIds = this.getLeadingAnimalIds();
    const wagonNear = this.isWagonNear(this.penPos, 24);
    const playerNear = this.isPlayerNear(this.penPos, 22);
    return this.save.livestock.filter((a) => {
      if (a.transitPurpose !== 'to_pen') return false;
      if (wagonIds.includes(a.id)) return wagonNear;
      if (leadIds.includes(a.id)) return playerNear;
      return false;
    });
  }

  public unloadAnimalsAtPen(): number {
    const ready = this.getAnimalsToUnloadAtPen();
    if (ready.length === 0) {
      const hasToPen = this.save.livestock.some((a) => a.transitPurpose === 'to_pen' && (a.transit === 'in_wagon' || a.transit === 'leading'));
      if (hasToPen) {
        this.showBanner('Bring your wagon or led animals closer to your pen to unload!', 'neutral', 2.4);
      }
      return 0;
    }
    const removeIds = new Set(ready.map((a) => a.id));
    this.save.wagonAnimalIds = (this.save.wagonAnimalIds ?? []).filter((id) => !removeIds.has(id));
    this.setLeadingAnimalIds(this.getLeadingAnimalIds().filter((id) => !removeIds.has(id)));
    const skagen = this.islands[0]?.def;
    ready.forEach((a, idx) => {
      a.transit = 'at_pen';
      a.transitPurpose = undefined;
      const ent = this.livestockEntities.find((e) => e.id === a.id);
      if (ent && skagen) {
        const ang = (idx / Math.max(1, ready.length)) * Math.PI * 2;
        const r = a.species === 'dog' ? 7.2 : 2.1;
        ent.pos.set(this.penPos.x + Math.cos(ang) * r, 0, this.penPos.z + Math.sin(ang) * r);
        ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z);
        ent.rig.group.position.copy(ent.pos);
      }
    });
    this.spawnParticles(_vecA.copy(this.penPos).setY(this.penPos.y + 1.1), 0xf2d16b, 14, 5, 0.85);
    this.audio.playCoin();
    this.showBanner(`Delivered ${ready.length} animal${ready.length === 1 ? '' : 's'} into your pen!`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return ready.length;
  }

  public toggleLeadAnimal(id: string): void {
    const item = this.save.livestock.find((l) => l.id === id);
    if (!item) return;
    const def = LIVESTOCK_DEFS[item.species];
    const leadIds = this.getLeadingAnimalIds();
    if (leadIds.includes(id)) {
      if (this.isPlayerNear(this.penPos, 24)) {
        this.setLeadingAnimalIds(leadIds.filter((lid) => lid !== id));
        item.transit = 'at_pen';
        item.transitPurpose = undefined;
        const ent = this.livestockEntities.find((e) => e.id === id);
        const skagen = this.islands[0]?.def;
        if (ent && skagen) {
          ent.pos.set(this.penPos.x + (Math.random() - 0.5) * 3.5, 0, this.penPos.z + (Math.random() - 0.5) * 2.5);
          ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z);
        }
        this.showBanner(`Returned ${def.name} to your pen`, 'neutral', 2.2);
      } else {
        this.showBanner('Walk back to your pen to release this animal safely!', 'danger', 2.5);
        return;
      }
    } else {
      const fromWagon = (this.save.wagonAnimalIds ?? []).includes(id);
      if (fromWagon && !this.isWagonNear(this.playerPos, 18)) {
        this.showBanner('Walk closer to your wagon to untie this animal!', 'danger', 2.4);
        return;
      }
      if (!fromWagon && item.transit !== 'at_dealer' && !this.isPlayerNear(this.penPos, 24)) {
        this.showBanner('Go to your animal pen to tie this animal to your rope!', 'danger', 2.4);
        return;
      }
      if (fromWagon) {
        this.save.wagonAnimalIds = this.save.wagonAnimalIds.filter((aid) => aid !== id);
      }
      leadIds.push(id);
      this.setLeadingAnimalIds(leadIds);
      item.transit = 'leading';
      item.transitPurpose = item.transitPurpose === 'to_pen' ? 'to_pen' : 'to_butcher';
      const dest = item.transitPurpose === 'to_pen' ? 'your pen' : "Bjorn's Butcher";
      this.showBanner(`Tied ${def.name} to rope (${leadIds.length} chained) — lead to ${dest}!`, 'gold', 2.8);
    }
    this.persistSave();
    this.emitHud();
  }

  public toggleWagonAnimal(id: string): void {
    const cap = WAGON_TIERS[this.save.wagonTier ?? 0]?.animalSlots ?? 0;
    if (cap <= 0) {
      this.showBanner('Buy a wagon from Gunnar at the Stable first!', 'danger', 2.4);
      return;
    }
    const item = this.save.livestock.find((l) => l.id === id);
    if (!item) return;
    if (this.save.wagonAnimalIds.includes(id)) {
      if (this.isWagonNear(this.penPos, 24)) {
        this.save.wagonAnimalIds = this.save.wagonAnimalIds.filter((aid) => aid !== id);
        item.transit = 'at_pen';
        item.transitPurpose = undefined;
        const ent = this.livestockEntities.find((e) => e.id === id);
        const skagen = this.islands[0]?.def;
        if (ent && skagen) {
          ent.pos.set(this.penPos.x + (Math.random() - 0.5) * 3.5, 0, this.penPos.z + (Math.random() - 0.5) * 2.5);
          ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z);
        }
        this.showBanner('Unloaded animal into your pen', 'gold', 2.0);
      } else {
        this.showBanner('Drive your wagon back to your pen to unload animals!', 'danger', 2.6);
        return;
      }
    } else {
      if (this.save.wagonAnimalIds.length >= cap) {
        this.showBanner(`Wagon full (${cap}/${cap} animals)`, 'danger', 2.2);
        return;
      }
      const isLed = this.getLeadingAnimalIds().includes(id);
      if (isLed && !this.isWagonNear(this.playerPos, 18)) {
        this.showBanner('Bring your wagon closer to load your led animal!', 'danger', 2.5);
        return;
      }
      if (!isLed && item.transit === 'at_dealer' && !this.isWagonNear(this.livestockMarketPos, 24)) {
        this.showBanner('Park your wagon near Freya to load this animal!', 'danger', 2.5);
        return;
      }
      if (!isLed && item.transit !== 'at_dealer' && !this.isWagonNear(this.penPos, 24)) {
        this.showBanner('Drive your wagon to your pen to load animals!', 'danger', 2.5);
        return;
      }
      this.setLeadingAnimalIds(this.getLeadingAnimalIds().filter((lid) => lid !== id));
      this.save.wagonAnimalIds.push(id);
      item.transit = 'in_wagon';
      item.transitPurpose = item.transitPurpose === 'to_pen' ? 'to_pen' : 'to_butcher';
      const dest = item.transitPurpose === 'to_pen' ? 'your pen' : "Bjorn's Butcher";
      this.showBanner(`Loaded into wagon (${this.save.wagonAnimalIds.length}/${cap}) — drive to ${dest}!`, 'gold', 2.6);
    }
    this.persistSave();
    this.emitHud();
  }

  // ---- CHICKEN COOP (CHICKENS, TURKEYS & EGGS) ----
  public buildChickenCoopAction(): boolean {
    if (this.save.coopBuilt) return false;
    if (this.save.gold < COOP_BUILD_COST) {
      this.showBanner(`Need ${COOP_BUILD_COST}g to build the Chicken Coop`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= COOP_BUILD_COST;
    this.save.coopBuilt = true;
    this.save.coopTier = 1;
    this.coopRig?.setBuilt(true);
    this.coopRig?.setTier(1);
    this.lastCoopTier = 1;
    this.audio.playVictoryFanfare();
    this.showBanner('Chicken Coop built! Buy chickens or turkeys to collect eggs', 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public upgradeChickenCoop(): boolean {
    if (!this.save.coopBuilt) return this.buildChickenCoopAction();
    const curTier = getCoopTier(this.save);
    if (curTier >= 4) {
      this.showBanner('Chicken Coop is already at maximum Tier 4!', 'neutral', 2.2);
      return false;
    }
    const nextTier = (curTier + 1) as 2 | 3 | 4;
    const def = COOP_UPGRADES[nextTier];
    const costSilver = def.costGold * 100;
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${def.costGold.toLocaleString()}g to upgrade to ${def.name} (Tier ${nextTier})`, 'danger', 2.8);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.coopTier = nextTier;
    this.coopRig?.setTier(nextTier);
    this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, def.barrelCapacityPct);
    this.lastCoopTier = nextTier;
    this.spawnParticles(this.coopPos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xf7d87c, 22, 7.5, 1.0);
    this.audio.playVictoryFanfare();
    this.showBanner(`Upgraded Coop → Tier ${nextTier}: ${def.name} (${def.capacity} birds · ${def.barrelCapacityPct}% barrels)!`, 'gold', 3.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public fillCoopWater(): void {
    if (!this.save.coopBuilt) return;
    if (this.save.inventory.waterCharges <= 0) {
      this.showBanner('Bucket empty! Refill at the stone Well', 'danger', 2.2);
      return;
    }
    const maxCap = getCoopBarrelMax(this.save);
    this.save.inventory.waterCharges--;
    this.save.coopWater = Math.min(maxCap, this.save.coopWater + 50);
    this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, maxCap);
    this.audio.playSplash();
    this.showBanner(`Coop water barrel filled (${Math.round(this.save.coopWater)}/${maxCap}%)`, 'neutral', 1.8);
    this.persistSave();
    this.emitHud();
  }

  public fillCoopFeed(): void {
    if (!this.save.coopBuilt) return;
    if ((this.save.inventory.feed ?? 0) <= 0) {
      this.showBanner('Need Animal Feed from Astrid’s Market', 'danger', 2.2);
      return;
    }
    const maxCap = getCoopBarrelMax(this.save);
    this.save.inventory.feed--;
    this.save.coopFeed = Math.min(maxCap, this.save.coopFeed + 50);
    this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, maxCap);
    this.audio.playHit(false);
    this.showBanner(`Coop feed barrel filled (${Math.round(this.save.coopFeed)}/${maxCap}%)`, 'neutral', 1.8);
    this.persistSave();
    this.emitHud();
  }

  public collectCoopEggs(): void {
    if (this.save.coopEggs <= 0) {
      this.showBanner('No eggs in the nesting boxes yet', 'neutral', 2.0);
      return;
    }
    if (!this.hasSlotForNewItem(this.save.inventory.eggs ?? 0)) {
      this.showBanner('Bag full! Free an item slot first', 'danger', 2.2);
      return;
    }
    const take = this.save.coopEggs;
    this.save.coopEggs -= take;
    this.save.inventory.eggs = (this.save.inventory.eggs ?? 0) + take;
    this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs);
    this.audio.playCoin();
    this.showBanner(`Collected ${take} fresh Egg${take > 1 ? 's' : ''}!`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public buyCoopBird(species: BirdSpecies, sex: AnimalSex): boolean {
    const def = BIRD_DEFS[species];
    if (!this.save.coopBuilt) {
      this.showBanner('Build the Chicken Coop first!', 'danger', 2.4);
      return false;
    }
    const maxBirds = getMaxCoopBirds(this.save);
    if (this.save.coopBirds.length >= maxBirds) {
      this.showBanner(`Coop is full (${this.save.coopBirds.length}/${maxBirds})! Upgrade your coop`, 'danger', 2.4);
      return false;
    }
    const costSilver = getAnimalMarketPriceSilver(def.buySilver, species, this.save.animalMarket);
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} for a ${def.babyName}`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(costSilver);
    this.save.coopBirds.push({
      id: `${species}_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      species,
      sex,
      stage: 'baby',
      ageProgress: 0,
      eggTimer: def.eggSeconds,
    });
    this.syncBirdMeshes();
    this.audio.playCoin();
    this.showBanner(`Bought a ${sex} ${def.babyName} for ${formatMoney(costSilver)}!`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellCoopBird(id: string): boolean {
    const idx = this.save.coopBirds.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    const bird = this.save.coopBirds[idx];
    const def = BIRD_DEFS[bird.species];
    const baseSilver = bird.stage === 'adult' ? def.sellAdultSilver : def.sellBabySilver;
    const marketSilver = getAnimalMarketPriceSilver(baseSilver, bird.species, this.save.animalMarket);
    const payoutSilver = Math.max(1, Math.round(marketSilver * 0.8));
    this.save.coopBirds.splice(idx, 1);
    this.addSilver(payoutSilver);
    this.syncBirdMeshes();
    this.audio.playCoin();
    this.showBanner(`Sold ${bird.stage === 'adult' ? def.name : def.babyName} for ${formatMoney(payoutSilver)}`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public pluckCoopBird(id: string): boolean {
    const idx = this.save.coopBirds.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    const bird = this.save.coopBirds[idx];
    if (bird.stage !== 'adult') {
      this.showBanner('Wait until the bird matures before plucking!', 'danger', 2.2);
      return false;
    }
    const curPlucked = this.save.inventory.pluckedChickens ?? 0;
    if (!this.hasSlotForNewItem(curPlucked)) {
      this.showBanner('Bag is full! Free a slot before plucking.', 'danger', 2.2);
      return false;
    }
    const yieldQty = bird.species === 'turkey' ? 2 : 1;
    this.save.coopBirds.splice(idx, 1);
    this.save.inventory.pluckedChickens = curPlucked + yieldQty;
    this.syncBirdMeshes();
    this.audio.playHit(false);
    this.showBanner(`Plucked ${BIRD_DEFS[bird.species].name} → +${yieldQty} Plucked Chicken (ready to cook!)`, 'gold', 2.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private syncBirdMeshes(): void {
    const skagen = this.islands[0]?.def;
    if (!skagen) return;
    const valid = new Set(this.save.coopBirds.map((b) => b.id));
    for (let i = this.birdEntities.length - 1; i >= 0; i--) {
      if (!valid.has(this.birdEntities[i].id)) {
        const rem = this.birdEntities[i];
        this.scene.remove(rem.mesh);
        if (rem.hitProxy) {
          this.scene.remove(rem.hitProxy);
          this.interactables = this.interactables.filter((o) => o !== rem.hitProxy);
        }
        this.birdEntities.splice(i, 1);
      }
    }
    for (const b of this.save.coopBirds) {
      if (this.birdEntities.some((e) => e.id === b.id)) continue;
      const mesh = buildBirdMesh(b.species);
      const bx = this.coopPos.x + (Math.random() - 0.5) * 4.5;
      const bz = this.coopPos.z + (Math.random() - 0.5) * 3.0;
      const by = islandHeightAt(skagen, bx, bz);
      mesh.position.set(bx, by, bz);
      this.scene.add(mesh);
      const hitProxy = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.95, 0.95),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitProxy.position.set(bx, by + 0.5, bz);
      hitProxy.userData.interact = {
        key: 'Inspect',
        label: BIRD_DEFS[b.species].name,
        shortLabel: BIRD_DEFS[b.species].name,
        action: 'inspect',
        targetId: `bird:${b.id}`,
        maxDist: 6.2,
      };
      this.scene.add(hitProxy);
      this.interactables.push(hitProxy);
      this.birdEntities.push({
        id: b.id,
        species: b.species,
        mesh,
        pos: new THREE.Vector3(bx, by, bz),
        yaw: Math.random() * Math.PI * 2,
        wanderTimer: 1 + Math.random() * 2,
        wanderAngle: Math.random() * Math.PI * 2,
        hitProxy,
      });
    }
  }

  // ---- 30,000g OWNABLE TAVERN ----
  public buyTavern(): boolean {
    if (this.save.ownsTavern) return false;
    if (this.save.gold < TAVERN_BUY_COST) {
      this.showBanner(`Need ${TAVERN_BUY_COST.toLocaleString()}g to buy the Mead Hall Tavern`, 'danger', 2.8);
      return false;
    }
    this.save.gold -= TAVERN_BUY_COST;
    this.save.ownsTavern = true;
    this.save.tavernAle = 6;
    this.save.tavernFood = 6;
    this.audio.playVictoryFanfare();
    this.showBanner('You bought the Mead Hall Tavern! Stock Ale & Food to earn steady gold', 'gold', 4.5);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public stockTavern(kind: 'ale' | 'food', qty = 4): boolean {
    if (!this.save.ownsTavern) return false;
    const maxStock = getTavernMaxStock(this.save);
    const costSilver = qty * (kind === 'ale' ? TAVERN_PRICES.aleBuy : TAVERN_PRICES.foodBuy);
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} to stock ${kind}`, 'danger', 2.0);
      return false;
    }
    if (kind === 'ale' && this.save.tavernAle >= maxStock) return false;
    if (kind === 'food' && this.save.tavernFood >= maxStock) return false;
    this.spendSilver(costSilver);
    if (kind === 'ale') this.save.tavernAle = Math.min(maxStock, this.save.tavernAle + qty);
    else this.save.tavernFood = Math.min(maxStock, this.save.tavernFood + qty);
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public brewTavernAle(): boolean {
    if (!this.save.ownsTavern) return false;
    const maxStock = getTavernMaxStock(this.save);
    const grain: 'barley' | 'wheat' | null =
      (this.save.inventory.cropsByType?.barley ?? 0) >= 2
        ? 'barley'
        : (this.save.inventory.cropsByType?.wheat ?? 0) >= 2
          ? 'wheat'
          : null;
    if (!grain) {
      this.showBanner('Need 2 Barley or 2 Wheat to brew Ale', 'danger', 2.2);
      return false;
    }
    this.save.inventory.cropsByType[grain] -= 2;
    this.syncCropTotals();
    this.save.tavernAle = Math.min(maxStock, this.save.tavernAle + 3);
    this.audio.playSplash();
    this.showBanner(`Brewed +3 Ale from 2 ${CROP_DEFS[grain].name}!`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public cookTavernFood(): boolean {
    if (!this.save.ownsTavern) return false;
    const maxStock = getTavernMaxStock(this.save);
    if (this.save.inventory.meat >= 1) {
      this.save.inventory.meat--;
    } else if ((this.save.inventory.eggs ?? 0) >= 2) {
      this.save.inventory.eggs -= 2;
    } else if ((this.save.inventory.fish ?? 0) >= 1) {
      this.save.inventory.fish--;
    } else {
      this.showBanner('Need 1 Meat, 1 Fish, or 2 Eggs to cook Tavern meals', 'danger', 2.4);
      return false;
    }
    this.save.tavernFood = Math.min(maxStock, this.save.tavernFood + 3);
    this.audio.playSplash();
    this.showBanner('Cooked +3 hearty Tavern Meals!', 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public collectTavernGold(): void {
    const totalSilver = Math.round((this.save.tavernGoldBank ?? 0) * SILVER_PER_GOLD);
    if (totalSilver <= 0) return;
    this.save.tavernGoldBank = 0;
    this.addSilver(totalSilver);
    this.audio.playCoin();
    this.showBanner(`Collected +${formatMoney(totalSilver)} from the Tavern till!`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
  }

  public upgradeTavernStorage(): boolean {
    if (!this.save.ownsTavern) return false;
    const curTier = this.save.tavernStorageTier ?? 0;
    const next = TAVERN_STORAGE_TIERS[curTier + 1];
    if (!next) {
      this.showBanner('Tavern storage is already at maximum capacity', 'neutral', 2.2);
      return false;
    }
    if (this.save.gold < next.costGold || (this.save.inventory.wood ?? 0) < next.costWood) {
      this.showBanner(`Need ${next.costGold.toLocaleString()}g and ${next.costWood} Timber to upgrade storage`, 'danger', 2.8);
      return false;
    }
    this.save.gold -= next.costGold;
    this.save.inventory.wood -= next.costWood;
    this.save.tavernStorageTier = next.tier;
    this.audio.playVictoryFanfare();
    this.showBanner(`Upgraded Tavern Storage to ${next.maxStock} Food & ${next.maxStock} Ale!`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buildTavernInn(): boolean {
    if (!this.save.ownsTavern || this.save.tavernInnBuilt) return false;
    if (this.save.gold < TAVERN_INN_UPGRADE_COST) {
      this.showBanner(`Need ${TAVERN_INN_UPGRADE_COST.toLocaleString()}g to construct the Upstairs Inn`, 'danger', 3.0);
      return false;
    }
    this.save.gold -= TAVERN_INN_UPGRADE_COST;
    this.save.tavernInnBuilt = true;
    if (!Array.isArray(this.save.innRooms) || this.save.innRooms.length !== 4) {
      this.save.innRooms = createInitialInnRooms();
    }
    if (this.tavernInterior) {
      this.tavernInterior.innFloorGroup.visible = true;
    }
    this.syncInnRoomSigns();
    this.audio.playVictoryFanfare();
    this.showBanner('Built the 2nd-floor Inn! 4 guest rooms are now open upstairs.', 'gold', 4.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public furnishInnRoom(roomId: string, patch: { bed?: InnBedTier; decor?: InnDecorKey }): boolean {
    if (!this.save.ownsTavern || !this.save.tavernInnBuilt) return false;
    const room = (this.save.innRooms ?? []).find((r) => r.id === roomId);
    if (!room) return false;
    let cost = 0;
    let label = '';
    if (patch.bed) {
      if (room.bed === patch.bed) return false;
      const bedDef = INN_BED_DEFS[patch.bed];
      if (!bedDef) return false;
      cost = bedDef.cost;
      label = bedDef.label;
      if (this.save.gold < cost) {
        this.showBanner(`Need ${cost}g for ${label}`, 'danger', 2.4);
        return false;
      }
      this.save.gold -= cost;
      room.bed = patch.bed;
    } else if (patch.decor) {
      if (room[patch.decor]) return false;
      const dDef = INN_DECOR_DEFS[patch.decor];
      cost = dDef.cost;
      label = dDef.label;
      if (this.save.gold < cost) {
        this.showBanner(`Need ${cost}g for ${label}`, 'danger', 2.4);
        return false;
      }
      this.save.gold -= cost;
      room[patch.decor] = true;
    } else {
      return false;
    }
    const newRate = computeInnRoomRate(room);
    if (room.guest) {
      room.guest.nightlyRate = newRate;
    }
    this.audio.playCoin();
    this.showBanner(`Added ${label} to ${room.name} (${newRate}g/night)`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public getMonthlyPayroll(): number {
    return (this.save.employees ?? []).reduce(
      (sum, e) => sum + (EMPLOYEE_DEFS[e.role]?.monthlySalary ?? 0),
      0,
    );
  }

  public hireEmployee(role: EmployeeRole, preferredName?: string, viaBroker = false): boolean {
    if (role === 'farmhand' || role === 'tender') {
      if (!viaBroker && this.talkingNpcId !== WORKER_BROKER_NPC_ID) {
        this.showBanner('Speak with Halvor (Labor Broker) in Skagen to hire Farmhands or Livestock Tenders.', 'danger', 3.0);
        return false;
      }
    } else if ((this.save.reputation ?? 0) < EMPLOYEE_UNLOCK_REPUTATION) {
      this.showBanner(`Need ${EMPLOYEE_UNLOCK_REPUTATION.toLocaleString()} Reputation to hire a Barkeep`, 'danger', 2.8);
      return false;
    }
    if (role === 'barkeep' && !this.save.ownsTavern) {
      this.showBanner('Buy the Mead Hall Tavern before hiring a Barkeep', 'danger', 2.6);
      return false;
    }
    const maxByRole: Record<EmployeeRole, number> = { farmhand: 2, tender: 2, barkeep: 1 };
    const existing = (this.save.employees ?? []).filter((e) => e.role === role).length;
    if (existing >= maxByRole[role]) {
      this.showBanner(`Already hired maximum ${EMPLOYEE_DEFS[role].name}s (${maxByRole[role]})`, 'neutral', 2.4);
      return false;
    }
    const def = EMPLOYEE_DEFS[role];
    if (this.save.gold < def.signFee) {
      this.showBanner(`Need ${def.signFee}g signing fee to hire a ${def.name}`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= def.signFee;
    const usedNames = new Set((this.save.employees ?? []).map((e) => e.name));
    const chosenName =
      preferredName && !usedNames.has(preferredName)
        ? preferredName
        : EMPLOYEE_NAMES.find((n) => !usedNames.has(n)) ?? `${def.name} ${existing + 1}`;
    if (!Array.isArray(this.save.employees)) this.save.employees = [];
    this.save.employees.push({
      id: `emp_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      name: chosenName,
      role,
      hiredDay: this.save.totalDaysPassed ?? 1,
      active: true,
      unpaidMonths: 0,
    });
    this.syncEmployeeEntities();
    this.audio.playVictoryFanfare();
    this.showBanner(`Hired ${chosenName} as ${def.name} (${def.monthlySalary}g/month)`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public fireEmployee(id: string): boolean {
    const idx = (this.save.employees ?? []).findIndex((e) => e.id === id);
    if (idx < 0) return false;
    const [removed] = this.save.employees.splice(idx, 1);
    this.syncEmployeeEntities();
    this.showBanner(`Dismissed ${removed.name} (${EMPLOYEE_DEFS[removed.role].name})`, 'neutral', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public payEmployeeWages(): boolean {
    const owed = Math.max(0, Math.round(this.save.wagesOwed ?? 0));
    if (owed <= 0) {
      this.showBanner('All employee wages are paid in full', 'neutral', 2.0);
      return false;
    }
    if (this.save.gold < owed) {
      this.showBanner(`Need ${owed.toLocaleString()}g to pay back wages`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= owed;
    this.save.wagesOwed = 0;
    for (const e of this.save.employees ?? []) {
      e.active = true;
      e.unpaidMonths = 0;
    }
    this.syncEmployeeEntities();
    this.audio.playCoin();
    this.showBanner(`Paid ${owed.toLocaleString()}g in employee wages — staff back on duty!`, 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyCropBasket(): boolean {
    if (this.save.cropBasketBuilt) {
      this.showBanner('Crop Harvest Basket already placed by your crops', 'neutral', 2.0);
      return false;
    }
    if (this.save.gold < CROP_BASKET_COST) {
      this.showBanner(`Need ${CROP_BASKET_COST}g for the Crop Harvest Basket`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= CROP_BASKET_COST;
    this.save.cropBasketBuilt = true;
    this.save.cropBasketItems = this.save.cropBasketItems ?? {};
    this.cropBasketRig?.setBuilt(true);
    this.cropBasketRig?.setCount(getCropBasketTotal(this.save), BASKET_MAX_ITEMS);
    this.spawnParticles(this.cropBasketPos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0x9b6d38, 12, 4.5, 0.7);
    this.audio.playCoin();
    this.showBanner(`Placed Crop Basket near your crops (max ${BASKET_MAX_ITEMS} crops)!`, 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyEggBasket(): boolean {
    if (this.save.eggBasketBuilt) {
      this.showBanner('Straw Egg Basket already placed near the coop', 'neutral', 2.0);
      return false;
    }
    if (this.save.gold < EGG_BASKET_COST) {
      this.showBanner(`Need ${EGG_BASKET_COST}g for the Straw Egg Basket`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= EGG_BASKET_COST;
    this.save.eggBasketBuilt = true;
    this.save.eggBasketCount = this.save.eggBasketCount ?? 0;
    this.eggBasketRig?.setBuilt(true);
    this.eggBasketRig?.setCount(this.save.eggBasketCount, BASKET_MAX_ITEMS);
    this.spawnParticles(this.eggBasketPos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xe5c158, 12, 4.5, 0.7);
    this.audio.playCoin();
    this.showBanner(`Placed Straw Egg Basket near your coop (max ${BASKET_MAX_ITEMS} eggs)!`, 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public collectCropBasket(): void {
    if (!this.save.cropBasketBuilt) return;
    const totalInBasket = getCropBasketTotal(this.save);
    if (totalInBasket <= 0) {
      this.showBanner(`Crop Basket is empty (0/${BASKET_MAX_ITEMS})`, 'neutral', 1.8);
      return;
    }
    let collected = 0;
    let remainingSlots = Math.max(0, getInventorySlotsMax(this.save) - getInventorySlotsUsed(this.save));
    const bag = this.save.cropBasketItems ?? {};
    for (const ct of CROP_TYPES_LIST) {
      const avail = bag[ct] ?? 0;
      if (avail <= 0) continue;
      const alreadyOwned = (this.save.inventory.cropsByType[ct] ?? 0) > 0;
      if (!alreadyOwned && remainingSlots <= 0) continue;
      if (!alreadyOwned) remainingSlots -= 1;
      delete bag[ct];
      this.save.inventory.cropsByType[ct] = (this.save.inventory.cropsByType[ct] ?? 0) + avail;
      collected += avail;
    }
    this.syncCropTotals();
    const left = getCropBasketTotal(this.save);
    this.cropBasketRig?.setCount(left, BASKET_MAX_ITEMS);
    if (collected <= 0) {
      this.showBanner('Bag is full! Make space before collecting crops.', 'danger', 2.4);
      return;
    }
    this.audio.playCoin();
    this.showBanner(
      left > 0
        ? `Collected +${collected} crops (${left}/${BASKET_MAX_ITEMS} left in basket)`
        : `Collected +${collected} crops from basket!`,
      'gold',
      2.4,
    );
    this.persistSave();
    this.emitHud();
  }

  public collectEggBasket(): void {
    if (!this.save.eggBasketBuilt) return;
    const avail = Math.floor(this.save.eggBasketCount ?? 0);
    if (avail <= 0) {
      this.showBanner(`Straw Egg Basket is empty (0/${BASKET_MAX_ITEMS})`, 'neutral', 1.8);
      return;
    }
    if (!this.hasSlotForNewItem(this.save.inventory.eggs ?? 0)) {
      this.showBanner('Bag is full! Make space before collecting eggs.', 'danger', 2.4);
      return;
    }
    const take = avail;
    this.save.eggBasketCount = 0;
    this.save.inventory.eggs = (this.save.inventory.eggs ?? 0) + take;
    this.eggBasketRig?.setCount(this.save.eggBasketCount, BASKET_MAX_ITEMS);
    this.audio.playCoin();
    this.showBanner(
      this.save.eggBasketCount > 0
        ? `Collected +${take} eggs (${this.save.eggBasketCount}/${BASKET_MAX_ITEMS} left in basket)`
        : `Collected +${take} eggs from straw basket!`,
      'gold',
      2.4,
    );
    this.persistSave();
    this.emitHud();
  }

  public giveStaffFund(goldAmount: number): boolean {
    const amt = Math.max(0, Math.floor(goldAmount));
    if (amt <= 0) return false;
    if (this.save.gold < amt) {
      this.showBanner(`Need ${amt}g to fund your hired help`, 'danger', 2.2);
      return false;
    }
    this.save.gold -= amt;
    this.save.staffFundSilver = Math.max(0, Math.round(this.save.staffFundSilver ?? 0)) + amt * SILVER_PER_GOLD;
    this.audio.playCoin();
    this.showBanner(`Gave +${amt}g to hired help (Fund: ${formatMoney(this.save.staffFundSilver)})`, 'gold', 2.5);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawStaffFund(): boolean {
    const availSilver = Math.max(0, Math.round(this.save.staffFundSilver ?? 0));
    if (availSilver <= 0) {
      this.showBanner('Staff Feed Fund is empty', 'neutral', 1.8);
      return false;
    }
    this.save.staffFundSilver = 0;
    const totalSilver = this.getTotalSilver() + availSilver;
    this.save.gold = Math.floor(totalSilver / SILVER_PER_GOLD);
    this.save.silver = totalSilver % SILVER_PER_GOLD;
    this.audio.playCoin();
    this.showBanner(`Withdrew ${formatMoney(availSilver)} from Staff Feed Fund`, 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private syncInnRoomSigns(): void {
    if (!this.tavernInterior) return;
    (this.save.innRooms ?? []).forEach((room, i) => {
      const sign = this.tavernInterior.roomSigns[i];
      if (!sign) return;
      const mat = sign.material as THREE.MeshBasicMaterial;
      mat.color.setHex(room.guest ? 0x34d399 : 0xe6b85c);
    });
  }

  public openEmployeeDialog(id: string): void {
    const emp = (this.save.employees ?? []).find((e) => e.id === id && e.active);
    if (!emp) return;
    this.activeEmployeeId = id;
    this.emitHud();
  }

  public closeEmployeeDialog(): void {
    if (this.activeEmployeeId === null) return;
    this.activeEmployeeId = null;
    this.emitHud();
  }

  public setFarmhandOrder(id: string, order: FarmhandOrder, targetCrop?: CropType): void {
    const emp = (this.save.employees ?? []).find((e) => e.id === id);
    if (!emp) return;
    emp.order = order;
    if (order === 'plant_only_crop') {
      emp.targetCrop = targetCrop ?? emp.targetCrop ?? 'wheat';
    }
    const label =
      order === 'harvest_only'
        ? 'Harvest Only'
        : order === 'plant_only_crop'
          ? `Plant Only ${CROP_DEFS[emp.targetCrop ?? 'wheat'].name}`
          : 'Plant Any Crop';
    this.showBanner(`${emp.name}: Order set to ${label}`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
  }

  public giveFarmhandMoney(id: string, silverAmount: number): boolean {
    const emp = (this.save.employees ?? []).find((e) => e.id === id);
    if (!emp) return false;
    const amt = Math.max(1, Math.round(silverAmount));
    if (this.getTotalSilver() < amt) {
      this.showBanner(`Need ${formatMoney(amt)} to give ${emp.name}`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(amt);
    emp.seedFundSilver = Math.max(0, Math.round(emp.seedFundSilver ?? 0)) + amt;
    this.audio.playCoin();
    this.showBanner(`Gave ${formatMoney(amt)} to ${emp.name} for seeds`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public withdrawFarmhandMoney(id: string): boolean {
    const emp = (this.save.employees ?? []).find((e) => e.id === id);
    if (!emp) return false;
    const amt = Math.max(0, Math.round(emp.seedFundSilver ?? 0));
    if (amt <= 0) return false;
    emp.seedFundSilver = 0;
    this.addSilver(amt);
    this.audio.playCoin();
    this.showBanner(`Took back ${formatMoney(amt)} from ${emp.name}`, 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private syncEmployeeEntities(): void {
    // Clear old farmhand/tender meshes & hitProxies
    for (const e of this.employeeNpcs) {
      this.scene.remove(e.rig.group);
      if (e.hitProxy) {
        this.scene.remove(e.hitProxy);
        this.interactables = this.interactables.filter((o) => o !== e.hitProxy);
      }
    }
    this.employeeNpcs = [];
    if (this.barkeepRig && this.tavernInterior) {
      this.tavernInterior.group.remove(this.barkeepRig.group);
      this.barkeepRig = null;
    }
    const skagen = this.islands[0]?.def;
    for (const emp of this.save.employees ?? []) {
      if (!emp.active) continue;
      const def = EMPLOYEE_DEFS[emp.role];
      const rig = buildNpcCharacter({
        id: 'orik',
        name: emp.name,
        role: def.name,
        x: 0,
        z: 0,
        rotY: 0,
        tunicColor: def.tunicColor,
        cloakColor: def.cloakColor,
        greeting: '',
      });
      if (emp.role === 'barkeep' && this.tavernInterior) {
        rig.group.position.copy(this.tavernInterior.barkeepAnchor);
        rig.group.rotation.y = 0;
        this.tavernInterior.group.add(rig.group);
        this.barkeepRig = rig;
      } else if (skagen) {
        const startX = emp.role === 'farmhand' ? -67 + (Math.random() - 0.5) * 8 : this.penPos.x + (Math.random() - 0.5) * 6;
        const startZ = emp.role === 'farmhand' ? 40 + (Math.random() - 0.5) * 8 : this.penPos.z + 4;
        const sy = walkSurfaceHeightAt(skagen, startX, startZ);
        rig.group.position.set(startX, sy, startZ);
        this.scene.add(rig.group);
        const hitProxy = new THREE.Mesh(
          new THREE.CylinderGeometry(0.9, 0.9, 2.3, 8),
          new THREE.MeshBasicMaterial({ visible: false }),
        );
        hitProxy.position.set(startX, sy + 1.15, startZ);
        hitProxy.userData = {
          action: 'talk_employee',
          targetId: emp.id,
          key: 'E',
          label: emp.role === 'farmhand' ? `Give Orders · ${emp.name}` : `Speak · ${emp.name}`,
          shortLabel: emp.role === 'farmhand' ? 'Orders' : emp.name,
          maxDist: 6.5,
        };
        this.scene.add(hitProxy);
        this.interactables.push(hitProxy);
        this.employeeNpcs.push({
          id: emp.id,
          role: emp.role,
          rig,
          pos: new THREE.Vector3(startX, sy, startZ),
          target: new THREE.Vector3(startX, sy, startZ),
          timer: 1,
          hitProxy,
        });
      }
    }
    // Always keep Maren (Tavern Host) behind the bar inside Mead Hall Tavern so players can drink & eat anytime
    if (!this.barkeepRig && this.tavernInterior) {
      const marenRig = buildNpcCharacter({
        id: 'maren',
        name: 'Maren',
        role: 'Tavern Host',
        x: 0,
        z: 0,
        rotY: 0,
        tunicColor: 0x7a3d22,
        cloakColor: 0xd4a442,
        greeting: '',
      });
      marenRig.group.position.copy(this.tavernInterior.barkeepAnchor);
      marenRig.group.rotation.y = 0;
      this.tavernInterior.group.add(marenRig.group);
      this.barkeepRig = marenRig;
    }
  }

  private hasActiveBarkeep(): boolean {
    return (this.save.employees ?? []).some((e) => e.role === 'barkeep' && e.active);
  }

  private updateEmployees(dt: number): void {
    const skagen = this.islands[0]?.def;
    if (!skagen || this.phase !== 'playing') return;

    // Gentle idle animation on Barkeep inside Tavern
    if (this.barkeepRig && this.insideTavern) {
      this.barkeepRig.setWalkAnim(false, this.elapsed);
    }

    // Move visible farmhands and livestock tenders around the homestead
    for (let i = 0; i < this.employeeNpcs.length; i++) {
      const ent = this.employeeNpcs[i];
      ent.timer -= dt;
      const dx = ent.target.x - ent.pos.x;
      const dz = ent.target.z - ent.pos.z;
      const d = Math.hypot(dx, dz);
      let moving = false;
      if (d > 0.65) {
        const step = Math.min(d, 2.3 * dt);
        ent.pos.x += (dx / d) * step;
        ent.pos.z += (dz / d) * step;
        ent.rig.group.rotation.y += angleDiff(ent.rig.group.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 8);
        moving = true;
      } else if (ent.timer <= 0) {
        ent.timer = 4.2 + Math.random() * 4.0;
        if (ent.role === 'farmhand' && this.farmPlots.length > 0) {
          if (this.save.cropBasketBuilt && Math.random() < 0.32) {
            ent.target.set(this.cropBasketPos.x + (Math.random() - 0.5) * 1.4, 0, this.cropBasketPos.z + (Math.random() - 0.5) * 1.4);
          } else {
            const emptyIdx = this.save.farmPlots.findIndex((p) => p.stage === 'empty' || p.stage === 'ready');
            const plot = emptyIdx >= 0 ? this.farmPlots[emptyIdx] : this.farmPlots[Math.floor(Math.random() * this.farmPlots.length)];
            ent.target.set(plot.pos.x + (Math.random() - 0.5) * 1.4, 0, plot.pos.z + (Math.random() - 0.5) * 1.4);
          }
        } else {
          const stops: [number, number][] = [
            [this.wellPos.x + 1.8, this.wellPos.z + 1.5],
            [this.penPos.x, this.penPos.z + 4.4],
            [this.coopPos.x, this.coopPos.z + 3.4],
            [this.playerHorseStablePos.x, this.playerHorseStablePos.z + 4.0],
          ];
          if (this.save.eggBasketBuilt) stops.push([this.eggBasketPos.x, this.eggBasketPos.z]);
          const s = stops[Math.floor(Math.random() * stops.length)];
          ent.target.set(s[0] + (Math.random() - 0.5) * 2.0, 0, s[1] + (Math.random() - 0.5) * 1.6);
        }
      }
      ent.pos.y = walkSurfaceHeightAt(skagen, ent.pos.x, ent.pos.z);
      ent.rig.group.position.copy(ent.pos);
      if (ent.hitProxy) {
        ent.hitProxy.position.set(ent.pos.x, ent.pos.y + 1.15, ent.pos.z);
      }
      ent.rig.setWalkAnim(moving, this.elapsed + i * 1.37, 0.95);
    }

    // Periodic automatic chores by active, PAID employees (unpaid staff stop all work!)
    this.employeeWorkTimer -= dt;
    if (this.employeeWorkTimer <= 0) {
      this.employeeWorkTimer = 6.0;
      if ((this.save.wagesOwed ?? 0) > 0) return;
      const farmhands = (this.save.employees ?? []).filter((e) => e.role === 'farmhand' && e.active);
      const hasTender = (this.save.employees ?? []).some((e) => e.role === 'tender' && e.active);
      let changed = false;

      if (farmhands.length > 0) {
        if (!this.save.cropBasketItems) this.save.cropBasketItems = {};
        if (!this.save.inventory.seedsByCrop) {
          this.save.inventory.seedsByCrop = { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 };
        }
        const fh = farmhands[0];
        const order: FarmhandOrder = fh.order ?? 'plant_any';
        const pickSeedToPlant = (): { crop: CropType; paidFromFund: boolean } | null => {
          if (order === 'harvest_only') return null;
          const candidates: CropType[] =
            order === 'plant_only_crop'
              ? [fh.targetCrop ?? 'wheat']
              : CROP_TYPES_LIST;
          // 1) Buy seeds using farmhand's own seed money if available
          const fund = Math.max(0, Math.round(fh.seedFundSilver ?? 0));
          for (const ct of candidates) {
            const cost = CROP_DEFS[ct].seedCost;
            if (fund >= cost) {
              fh.seedFundSilver = fund - cost;
              return { crop: ct, paidFromFund: true };
            }
          }
          // 2) Fallback to seeds in the player's bag
          for (const ct of candidates) {
            if ((this.save.inventory.seedsByCrop[ct] ?? 0) > 0) {
              this.save.inventory.seedsByCrop[ct] -= 1;
              this.syncSeedTotals();
              return { crop: ct, paidFromFund: false };
            }
          }
          return null;
        };

        let plantedThisTick = 0;
        const maxPlantsPerTick = Math.max(1, farmhands.length * 2);
        this.save.farmPlots.forEach((plot, idx) => {
          if (plot.stage === 'ready') {
            // Farmhands harvest crops into the placed Crop Basket (strictly crops, max 200 items)
            if (!this.save.cropBasketBuilt) return;
            const currentTotal = getCropBasketTotal(this.save);
            if (currentTotal >= BASKET_MAX_ITEMS) return;
            const space = BASKET_MAX_ITEMS - currentTotal;
            const harvestQty = Math.min(2, space);
            if (harvestQty <= 0) return;
            const ct = plot.cropType ?? 'wheat';
            this.save.cropBasketItems[ct] = (this.save.cropBasketItems[ct] ?? 0) + harvestQty;
            plot.stage = 'empty';
            plot.progress = 0;
            this.farmPlots[idx]?.rig.setStage('empty', 0, ct);
            this.cropBasketRig?.setCount(getCropBasketTotal(this.save), BASKET_MAX_ITEMS);
            changed = true;
          } else if (plot.stage === 'empty' && order !== 'harvest_only' && plantedThisTick < maxPlantsPerTick) {
            const choice = pickSeedToPlant();
            if (choice) {
              plot.cropType = choice.crop;
              plot.stage = 'planted';
              plot.progress = 0.05;
              this.farmPlots[idx]?.rig.setStage('planted', 0.05, choice.crop);
              plantedThisTick++;
              changed = true;
            }
          } else if (plot.stage === 'planted') {
            plot.stage = 'watered';
            this.farmPlots[idx]?.rig.setStage('watered', plot.progress, plot.cropType ?? 'wheat');
            changed = true;
          }
        });
      }

      if (hasTender) {
        const feedCostSilver = MARKET_PRICES.feedBuy; // Exact market feed cost deducted from Staff Fund
        const tryBuyFeedFor = (current: number, maxCap: number, fillAmount: number): number => {
          if (current >= maxCap * 0.85) return current;
          const fund = Math.max(0, Math.round(this.save.staffFundSilver ?? 0));
          if (fund < feedCostSilver) return current;
          this.save.staffFundSilver = fund - feedCostSilver;
          changed = true;
          return Math.min(maxCap, current + fillAmount);
        };

        // 1) Collect eggs from coop into the Straw Egg Basket (up to 200 eggs)
        if (this.save.coopBuilt && this.save.eggBasketBuilt && this.save.coopEggs > 0) {
          const curBasket = Math.floor(this.save.eggBasketCount ?? 0);
          if (curBasket < BASKET_MAX_ITEMS) {
            const take = Math.min(this.save.coopEggs, BASKET_MAX_ITEMS - curBasket);
            if (take > 0) {
              this.save.coopEggs -= take;
              this.save.eggBasketCount = curBasket + take;
              this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, getCoopBarrelMax(this.save));
              this.eggBasketRig?.setCount(this.save.eggBasketCount, BASKET_MAX_ITEMS);
              changed = true;
            }
          }
        }

        // 2) Animal Pen: fetch water from well (free) + buy feed from Staff Fund into barrel
        if (this.save.penBuilt) {
          const pMax = getPenBarrelMax(this.save);
          if (this.save.penWater < pMax * 0.85) {
            this.save.penWater = Math.min(pMax, this.save.penWater + 70);
            changed = true;
          }
          const nextPenFeed = tryBuyFeedFor(this.save.penFeed, pMax, 45);
          if (nextPenFeed !== this.save.penFeed) this.save.penFeed = nextPenFeed;
          this.troughsRig?.setLevels(this.save.penWater, this.save.penFeed, pMax);
        }

        // 3) Chicken Coop: fetch water from well (free) + buy feed from Staff Fund into barrel
        if (this.save.coopBuilt) {
          const cMax = getCoopBarrelMax(this.save);
          if (this.save.coopWater < cMax * 0.85) {
            this.save.coopWater = Math.min(cMax, this.save.coopWater + 60);
            changed = true;
          }
          const nextCoopFeed = tryBuyFeedFor(this.save.coopFeed, cMax, 50);
          if (nextCoopFeed !== this.save.coopFeed) this.save.coopFeed = nextCoopFeed;
          this.coopRig?.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, cMax);
        }

        // 4) Fish Pond: buy feed from Staff Fund into pond barrel
        if (this.save.pondBuilt) {
          const pondMax = getPondBarrelMax(this.save);
          const nextPondFeed = tryBuyFeedFor(this.save.pondFeed, pondMax, 50);
          if (nextPondFeed !== this.save.pondFeed) this.save.pondFeed = nextPondFeed;
        }

        // 5) Horse Stable: water from well (free) + buy feed from Staff Fund
        if (this.save.horseStableBuilt) {
          for (const h of this.save.horses ?? []) {
            if (h.water < 85) { h.water = 100; changed = true; }
            const nextHFeed = tryBuyFeedFor(h.feed, 100, 50);
            if (nextHFeed !== h.feed) h.feed = nextHFeed;
          }
        }
      }

      if (changed) {
        this.persistSave();
        this.emitHud();
      }
    }
  }

  private advanceInGameDay(silent = false): void {
    this.save.totalDaysPassed = (this.save.totalDaysPassed ?? 1) + 1;
    this.save.dayProgress = (this.save.dayProgress + 1 / DAYS_PER_YEAR) % 1;
    this.save.ageProgress = (Number.isFinite(this.save.ageProgress) ? this.save.ageProgress : 0) + 1 / DAYS_PER_YEAR;
    if (this.save.ageProgress >= 1) {
      while (this.save.ageProgress >= 1) {
        this.save.ageProgress -= 1;
        this.save.age = (this.save.age ?? 16) + 1;
      }
      if (!silent) {
        this.showBanner(`Happy Birthday! You turned Age ${this.save.age}`, 'gold', 3.2);
      }
      if (this.save.age >= 78) {
        this.deathCause = 'old age';
        this.diedOfOldAge = true;
        this.phase = 'dead';
        this.persistSave();
        this.emitHud();
        return;
      }
    }

    // Reset daily Barracks training cap & update consecutive-stat streak
    if ((this.save.trainedStatsToday ?? []).length > 0) {
      this.save.trainedYesterdayStat = this.save.lastTrainedStat ?? null;
    } else {
      // Resting a full day resets diminishing-return streak!
      this.save.trainedYesterdayStat = null;
      this.save.consecutiveSameStatDays = 0;
    }
    this.save.trainingSessionsToday = 0;
    this.save.trainedStatsToday = [];
    this.save.trainedMasteriesToday = [];
    if ((this.save.earlRaidCooldownDays ?? 0) > 0) {
      this.save.earlRaidCooldownDays = Math.max(0, this.save.earlRaidCooldownDays - 1);
    }

    // 13-month calendar crop growth (14 days wheat -> 84 days pumpkin)
    this.save.farmPlots.forEach((plot, idx) => {
      if (plot.stage === 'watered') {
        const ct = plot.cropType ?? 'wheat';
        plot.progress = Math.min(1, plot.progress + 1 / Math.max(1, CROP_DEFS[ct].growDays));
        if (plot.progress >= 1) {
          plot.stage = 'ready';
        }
        this.farmPlots[idx]?.rig.setStage(plot.stage, plot.progress, ct);
      }
    });

    // Track daily animal aging across all species (56 days chicken -> 168 days horse!)
    for (const lv of this.save.livestock) {
      lv.ageDays = (lv.ageDays ?? 0) + 1;
      const gDays = LIVESTOCK_DEFS[lv.species].growDays;
      if (lv.stage === 'baby' && (this.save.penWater > 1 && this.save.penFeed > 1)) {
        lv.ageProgress = Math.max(lv.ageProgress, Math.min(1, lv.ageDays / gDays));
        if (lv.ageProgress >= 1) {
          lv.stage = 'adult';
        }
      }
    }
    for (const cb of this.save.coopBirds ?? []) {
      cb.ageDays = (cb.ageDays ?? 0) + 1;
      const gDays = BIRD_DEFS[cb.species].growDays;
      if (cb.stage === 'baby' && (this.save.coopWater > 1 && this.save.coopFeed > 1)) {
        cb.ageProgress = Math.max(cb.ageProgress, Math.min(1, cb.ageDays / gDays));
        if (cb.ageProgress >= 1) {
          cb.stage = 'adult';
        }
      }
    }
    for (const hs of this.save.horses ?? []) {
      hs.ageDays = (hs.ageDays ?? HORSE_GROW_DAYS) + 1;
    }
    // Pond fish age & breed by in-game days (accelerated by Pond Tier growth multiplier!)
    if (this.save.pondBuilt && (this.save.pondFish?.length ?? 0) > 0 && this.save.pondFeed > 0.5) {
      const pondMult = getPondGrowthMult(this.save);
      for (const pf of this.save.pondFish) {
        pf.ageDays = (pf.ageDays ?? 0) + 1;
        if (typeof pf.breedCooldown === 'number' && pf.breedCooldown > 0) {
          pf.breedCooldown = Math.max(0, pf.breedCooldown - 1);
        }
        if (pf.stage === 'fingerling') {
          pf.progress = Math.min(1, pf.progress + (1 / Math.max(1, FISH_GROW_DAYS)) * pondMult);
          if (pf.progress >= 1) {
            pf.stage = 'grown';
            const def = FISH_DEFS[pf.species ?? 'trout'];
            if (!silent) {
              this.showBanner(`A ${def.name} in your pond is ready to harvest!`, 'gold', 3.0);
            }
          }
        }
      }
      // Fish breeding: 2+ grown fish of the same species off cooldown give birth to a baby fry!
      const maxPond = getMaxPondFish(this.save);
      if (this.save.pondFeed > 5 && this.save.pondFish.length < maxPond) {
        const readyBySpecies = new Map<FishSpecies, PondFishSave[]>();
        for (const pf of this.save.pondFish) {
          if (pf.stage === 'grown' && (pf.breedCooldown ?? 0) <= 0) {
            const sp = pf.species ?? 'trout';
            const arr = readyBySpecies.get(sp) ?? [];
            arr.push(pf);
            readyBySpecies.set(sp, arr);
          }
        }
        for (const [sp, parents] of readyBySpecies) {
          if (parents.length >= 2 && this.save.pondFish.length < maxPond) {
            parents[0].breedCooldown = 6;
            parents[1].breedCooldown = 6;
            this.save.pondFish.push({
              id: `pf_fry_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
              species: sp,
              progress: 0,
              ageDays: 0,
              breedCooldown: 0,
              stage: 'fingerling',
            });
            if (!silent) {
              this.showBanner(`A new ${FISH_DEFS[sp].fingerlingName} was born in your fish pond!`, 'gold', 3.0);
            }
          }
        }
      }
      this.pondRig?.setPondFish(this.save.pondFish);
    }

    // Process 5-14 day consignment ledger payouts!
    let paidOutSilver = 0;
    const paidLabels: string[] = [];
    for (let i = this.save.consignments.length - 1; i >= 0; i--) {
      const c = this.save.consignments[i];
      c.daysLeft--;
      if (c.daysLeft <= 0) {
        const valSilver = getConsignmentSilver(c);
        this.addSilver(valSilver);
        paidOutSilver += valSilver;
        paidLabels.push(c.label);
        this.save.consignments.splice(i, 1);
      }
    }
    if (paidOutSilver > 0) {
      if (paidOutSilver >= 200 * SILVER_PER_GOLD) {
        this.addReputation(150, `Major trade payout (${formatMoney(paidOutSilver)})`);
      }
      if (!silent) {
        this.audio.playVictoryFanfare();
        this.showBanner(`Consignment sold! +${formatMoney(paidOutSilver)} (${paidLabels.join(', ')})`, 'gold', 4.5);
      }
    }

    // Process Upstairs Inn room stays (1..56 days) & automatic check-ins
    if (this.save.ownsTavern && this.save.tavernInnBuilt) {
      const hasBarkeep = this.hasActiveBarkeep();
      let innIncome = 0;
      for (const room of this.save.innRooms ?? []) {
        if (room.guest) {
          const rate = computeInnRoomRate(room);
          room.guest.nightlyRate = rate;
          room.guest.paidTotal += rate;
          room.guest.daysLeft -= 1;
          innIncome += rate;
          if (room.guest.daysLeft <= 0) {
            room.guest = null;
          }
        } else {
          // Higher check-in chance with Barkeep or docked visitor boat
          const chance = (hasBarkeep ? 0.55 : 0.28) + (this.visitorBoatState === 'docked' ? 0.25 : 0);
          if (Math.random() < chance) {
            const stayDays = 1 + Math.floor(Math.random() * 56);
            const gName = INN_GUEST_NAMES[Math.floor(Math.random() * INN_GUEST_NAMES.length)];
            room.guest = {
              guestName: gName,
              daysLeft: stayDays,
              totalDays: stayDays,
              nightlyRate: computeInnRoomRate(room),
              paidTotal: 0,
              source: this.visitorBoatState === 'docked' ? 'visitor' : 'traveler',
            };
          }
        }
      }
      if (innIncome > 0) {
        this.save.tavernGoldBank = (this.save.tavernGoldBank ?? 0) + innIncome;
      }
      this.syncInnRoomSigns();
    }

    // Monthly Hunter's Cabin Storage rental (10g every 28 in-game days — never deletes stored meat/hides if broke!)
    if (this.save.hunterStorageRented && (this.save.totalDaysPassed ?? 1) >= (this.save.hunterStorageNextDueDay ?? 0)) {
      const monthlyCost = 10;
      if (this.save.gold >= monthlyCost) {
        this.save.gold -= monthlyCost;
        this.save.hunterStorageOverdue = false;
        this.save.hunterStorageNextDueDay = (this.save.totalDaysPassed ?? 1) + 28;
        if (!silent) {
          this.showBanner(`Hunter's Storage renewed: -${monthlyCost}g (next due in 28d)`, 'neutral', 3.0);
        }
      } else if (!this.save.hunterStorageOverdue) {
        this.save.hunterStorageOverdue = true;
        if (!silent) {
          this.showBanner(`Hunter's Storage rent overdue (10g)! Deposits paused — stored meat & hides kept safe.`, 'danger', 4.2);
        }
      }
    }

    // Orik the Merchant 3-day ship arrival/departure schedule
    {
      const today = this.save.totalDaysPassed ?? 1;
      const lastDay = this.save.lastOrikDay ?? 0;
      if (today === 1 || today - lastDay >= 3) {
        this.save.lastOrikDay = today;
        this.save.orikVisitCount = (this.save.orikVisitCount ?? 0) + 1;
        this.merchantVisitCount = this.save.orikVisitCount;
        this.merchantPriceMult = 0.85 + Math.random() * 0.45;
        this.merchantStock = generateRotatingMerchantStock(this.merchantVisitCount);
        this.merchantHere = true;
        this.orikShipState = 'arriving';
        this.orikShipZ = 288;
        if (this.orikShip) this.orikShip.visible = true;
        if (!silent) {
          this.showBanner('Orik the Merchant sailed into Skagen harbor with fresh rotating stock!', 'gold', 4.2);
        }
      } else if (this.merchantHere && today > lastDay) {
        this.merchantHere = false;
        this.orikShipState = 'leaving';
        if (this.talkingNpcId === 'orik') this.talkingNpcId = null;
        const daysLeft = Math.max(1, 3 - (today - lastDay));
        if (!silent) {
          this.showBanner(`Orik set sail on his merchant ship (returns in ${daysLeft} day${daysLeft === 1 ? '' : 's'})`, 'neutral', 3.0);
        }
      }
      if (this.merchantCart) this.merchantCart.visible = this.merchantHere;
    }

    // Monthly Skagen Town Tax & Employee Payroll cycle (every 28 days / 13 months per year)
    if (this.save.taxDueDays > 0 && this.save.taxOwed > 0) {
      this.save.taxDueDays = Math.max(0, this.save.taxDueDays - 1);
      if (this.save.taxDueDays === 0 && !silent) {
        this.showBanner(`Taxes overdue! Visit Earl Hakon (${this.save.taxOwed}g due)`, 'danger', 4.2);
      }
    }
    if (this.save.totalDaysPassed > 1 && (this.save.totalDaysPassed - 1) % DAYS_PER_MONTH === 0) {
      const nextMonth = (this.save.taxMonth ?? 1) + 1;
      if (nextMonth > (this.save.lastPayrollMonth ?? 1)) {
        this.save.taxMonth = nextMonth;
        this.save.lastPayrollMonth = nextMonth;

        // 0) Dynamic Monthly Livestock & Horse Market Fluctuation (±20% to ±30%)
        const calNow = formatCalendarDate(this.save.totalDaysPassed);
        this.save.animalMarket = rollMonthlyAnimalMarket(nextMonth, calNow.month >= 10);
        this.save.animalMarketMonth = calNow.month;
        if (!silent) {
          this.showBanner(`Month ${calNow.month} Livestock Market shifted! Check Freya's trend arrows.`, 'neutral', 4.0);
        }

        // 1) Earl Taxes / Skagen Tribute
        if (this.save.ownsSkagenTitle) {
          const tribute = 260;
          this.save.gold += tribute;
          if (!silent) {
            this.showBanner(`Month ${nextMonth}: Skagen town tribute +${tribute}g!`, 'gold', 4.2);
          }
        } else {
          const rate = this.getMonthlyTaxRate();
          this.save.taxOwed = (this.save.taxOwed ?? 0) + rate;
          this.save.taxDueDays = 7;
          if (!silent) {
            this.showBanner(`Month ${nextMonth} Tax Due: ${this.save.taxOwed}g at Earl's Town House`, 'danger', 4.5);
          }
        }

        // 2) Monthly Employee Payroll (single charge guarded by lastPayrollMonth)
        const payroll = this.getMonthlyPayroll();
        if (payroll > 0) {
          if (this.save.gold >= payroll) {
            this.save.gold -= payroll;
            for (const e of this.save.employees ?? []) {
              e.active = true;
              e.unpaidMonths = 0;
            }
            if (!silent) {
              this.showBanner(`Month ${nextMonth} Payroll: Paid ${payroll.toLocaleString()}g to staff`, 'neutral', 3.2);
            }
          } else {
            this.save.wagesOwed = (this.save.wagesOwed ?? 0) + payroll;
            for (const e of this.save.employees ?? []) {
              e.active = false;
              e.unpaidMonths = (e.unpaidMonths ?? 0) + 1;
            }
            this.syncEmployeeEntities();
            if (!silent) {
              this.showBanner(`Payroll unpaid (${this.save.wagesOwed}g owed)! Staff stopped working.`, 'danger', 4.5);
            }
          }
        }

        // 3) Enlisted Garrison Monthly Salary (5g at Drengr up to 80g at Konungr)
        if (this.save.enlisted) {
          const salary = getEnlistedMonthlySalary(this.save);
          if (salary > 0) {
            this.save.gold += salary;
            const rankTitle = computeVikingRankInfo(this.save).title;
            if (!silent) {
              this.showBanner(`Month ${nextMonth} Garrison Salary: +${salary}g (${rankTitle})`, 'gold', 3.8);
            }
          }
        }
      }
    }
  }

  private syncOrikScheduleFromSave(): void {
    const today = this.save.totalDaysPassed ?? 1;
    const lastDay = this.save.lastOrikDay ?? 1;
    this.merchantVisitCount = Math.max(1, this.save.orikVisitCount ?? 1);
    const shouldBeHere = today === lastDay || today - lastDay >= 3;
    if (today - lastDay >= 3) {
      this.save.lastOrikDay = today;
      this.save.orikVisitCount = this.merchantVisitCount + 1;
      this.merchantVisitCount = this.save.orikVisitCount;
      this.merchantPriceMult = 0.85 + Math.random() * 0.45;
      this.merchantStock = generateRotatingMerchantStock(this.merchantVisitCount);
    } else if (this.merchantStock.visitNumber !== this.merchantVisitCount) {
      this.merchantStock = generateRotatingMerchantStock(this.merchantVisitCount);
    }
    this.merchantHere = shouldBeHere;
    this.orikShipState = shouldBeHere ? 'docked' : 'away';
    this.orikShipZ = shouldBeHere ? 228 : 305;
    if (this.orikShip) {
      this.orikShip.visible = shouldBeHere;
      this.orikShip.position.set(14, 0, this.orikShipZ);
    }
    if (this.merchantCart) this.merchantCart.visible = shouldBeHere;
  }

  private advanceMultipleDays(days: number): void {
    const count = Math.min(365, Math.max(1, Math.floor(Number.isFinite(days) ? days : 1)));
    for (let i = 0; i < count; i++) {
      this.advanceInGameDay(true);
    }
  }

  public buyWeapon(w: WeaponId): boolean {
    const def = WEAPONS[w];
    if (this.save.unlockedWeapons.includes(w) || this.save.gold < def.unlockCost) return false;
    this.save.gold -= def.unlockCost;
    this.save.unlockedWeapons.push(w);
    if (!this.save.normalWeaponDurability) this.save.normalWeaponDurability = {};
    this.save.normalWeaponDurability[w] = WEAPON_RARITY_DEFS.Common.durability;
    this.selectWeapon(w);
    this.rebuildPlayerRig();
    this.audio.playCoin();
    this.showBanner(`Bought ${def.name} (Dur ${WEAPON_RARITY_DEFS.Common.durability}, non-repairable)`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyVarangianSaber(): boolean {
    const cost = 780;
    if (this.save.gold < cost) {
      this.showBanner(`Need ${cost}g for the Varangian Curved Saber`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= cost;
    const rarity = Math.random() < 0.35 ? 'Rare' : 'Uncommon';
    const rDef = WEAPON_RARITY_DEFS[rarity];
    const saber: CraftedWeaponItem = {
      id: `relic_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      blueprintId: 'sword',
      name: `${rarity} Varangian Saber`,
      weaponType: 'sword',
      quality: 'Masterwork',
      rarity,
      damage: Math.round(30 * rDef.dmgMult),
      sellValue: Math.round(280 * rDef.sellMult),
      weight: 3,
      durability: rDef.durability,
      maxDurability: rDef.durability,
    };
    this.save.craftedWeapons.unshift(saber);
    this.audio.playVictoryFanfare();
    this.showBanner(`Forged & bought ${saber.name} (${saber.damage} DMG) from Torvald!`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyMysticalWeapon(_shopId: string): boolean {
    void MYSTICAL_SHOP_WEAPONS;
    this.showBanner('Mythical relics cannot be bought — forge at Rank 96+ or discover in the world (???).', 'danger', 3.4);
    return false;
  }

  public tryGrantMythicalWorldRelic(sourceLabel = '???'): CraftedWeaponItem | null {
    const pick = MYTHICAL_RELIC_CATALOG[Math.floor(Math.random() * MYTHICAL_RELIC_CATALOG.length)];
    if (!pick) return null;
    const rDef = WEAPON_RARITY_DEFS.Mythical;
    const item: CraftedWeaponItem = {
      id: `myth_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      blueprintId: pick.blueprintId,
      name: pick.name,
      weaponType: pick.weaponType,
      quality: 'Masterwork',
      rarity: 'Mythical',
      damage: pick.damage,
      sellValue: pick.sellValue,
      weight: pick.weight,
      durability: rDef.durability,
      maxDurability: rDef.durability,
      origin: '???',
    };
    this.save.craftedWeapons.unshift(item);
    this.audio.playVictoryFanfare();
    this.showBanner(`MYTHICAL RELIC DISCOVERED (${sourceLabel}): ${item.name}!`, 'gold', 4.8);
    this.persistSave();
    this.emitHud();
    return item;
  }

  private grantRareMythicMaterials(tier: number): string {
    const parts: string[] = [];
    if (tier >= 2 && Math.random() < 0.42) {
      this.save.meteoricIron = (this.save.meteoricIron ?? 0) + 1;
      parts.push('1 Meteoric Iron');
    }
    if (tier >= 3 && Math.random() < 0.34) {
      this.save.runeSteel = (this.save.runeSteel ?? 0) + 1;
      parts.push('1 Ancient Rune-Steel');
    }
    if (tier >= 4 && Math.random() < 0.28) {
      this.save.dragonBone = (this.save.dragonBone ?? 0) + 1;
      parts.push('1 Dragon-Bone Core');
    }
    return parts.join(', ');
  }

  public upgradeWeapons(): boolean {
    if (this.save.weaponLevel >= 4) return false;
    const cost = this.save.weaponLevel * 240;
    if (this.save.gold < cost) return false;
    this.save.gold -= cost;
    this.save.weaponLevel++;
    this.audio.playVictoryFanfare();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyPickaxe(): boolean {
    if (this.save.hasPickaxe) {
      this.showBanner('You already own a Pickaxe!', 'neutral', 2.0);
      return false;
    }
    if (this.save.gold < PICKAXE_COST) {
      this.showBanner(`Need ${PICKAXE_COST}g to buy a Pickaxe`, 'danger', 2.2);
      return false;
    }
    if (!this.hasSlotForNewItem(0)) {
      this.showBanner('Bag full! Free an item slot first', 'danger', 2.4);
      return false;
    }
    this.save.gold -= PICKAXE_COST;
    this.save.hasPickaxe = true;
    this.audio.playCoin();
    this.showBanner('Purchased Iron Pickaxe! You can now mine ore nodes.', 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public selectArrowType(t: ArrowType): void {
    if (t !== 'standard' && (this.save.specialArrows?.[t] ?? 0) <= 0) {
      this.showBanner(`No ${ARROW_TYPE_DEFS[t].label}s left — craft more in Craft / Merge!`, 'neutral', 2.2);
      return;
    }
    this.save.selectedArrowType = t;
    this.showBanner(`Equipped ${ARROW_TYPE_DEFS[t].label} (${ARROW_TYPE_DEFS[t].note})`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
  }

  public applyAlloyToEquippedWeapon(alloyKey: AlloyKey): boolean {
    const have = this.save[alloyKey] ?? 0;
    if (have <= 0) {
      this.showBanner(`Need 1 ${ALLOY_DEFS[alloyKey].label} — smelt ores in Craft / Merge!`, 'danger', 2.4);
      return false;
    }
    const cw = this.save.equippedCraftedId
      ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId)
      : undefined;
    if (!cw) {
      this.showBanner('Equip a forged weapon first to temper it with an alloy!', 'danger', 2.6);
      return false;
    }
    if (cw.isMjolnir || isMythicRelicItem(cw)) {
      this.showBanner('Mythical 1/1 relics cannot be altered with alloys!', 'neutral', 2.4);
      return false;
    }
    const def = ALLOY_DEFS[alloyKey];
    this.save[alloyKey] = have - 1;
    cw.damage += def.bonusDamage;
    cw.maxDurability = (cw.maxDurability ?? 100) + def.bonusDurability;
    cw.durability = cw.maxDurability;
    this.audio.playAnvilHit(true);
    this.showBanner(`Tempered ${cw.name} with ${def.label}! (+${def.bonusDamage} dmg, +${def.bonusDurability} dur)`, 'gold', 3.4);
    this.recomputePlayerStats();
    this.persistSave();
    this.emitHud();
    return true;
  }

  // ---- BLACKSMITH COMPOUND, MINING, CRAFTING & OWNERSHIP ----
  private mineOreNode(nodeId: string): void {
    const node = this.oreNodes.find((n) => n.id === nodeId);
    if (!node || node.respawnTimer > 0) return;
    if (!this.save.hasPickaxe) {
      this.showBanner(`Need a Pickaxe to mine ore! Buy one at the Blacksmith (${PICKAXE_COST}g).`, 'danger', 3.2);
      return;
    }
    if (!this.hasSlotForNewItem(this.save.inventory.ore ?? 0)) {
      this.showBanner('Bag full! Free an item slot first', 'danger', 2.4);
      return;
    }
    const { total } = this.getEffectiveStats();
    const bonus = total.str >= 22 && Math.random() < 0.35 ? 1 : 0;
    const gained = 2 + bonus;
    this.save.inventory.ore = (this.save.inventory.ore ?? 0) + gained;
    const islTier = this.islands.find((i) => i.def.id === this.activeIslandId)?.def.tier ?? 1;
    const extras: string[] = [];
    // Chance for rare minerals while mining with a pickaxe (Moon Ore NEVER drops from surface nodes!)
    if (Math.random() < 0.16 + islTier * 0.04) {
      this.save.mithrilOre = (this.save.mithrilOre ?? 0) + 1;
      extras.push('+1 Mithril');
    }
    if (Math.random() < 0.12 + islTier * 0.03) {
      this.save.frostCrystal = (this.save.frostCrystal ?? 0) + 1;
      extras.push('+1 Frost Crystal');
    }
    if (islTier >= 2 && Math.random() < 0.08 + islTier * 0.03) {
      this.save.adamantiumOre = (this.save.adamantiumOre ?? 0) + 1;
      extras.push('+1 Adamantium');
    }
    node.respawnTimer = 60;
    node.mesh.scale.setScalar(0.55);
    this.audio.playMineRock();
    this.spawnParticles(node.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xb7c6d9, 10, 5.5, 0.7);
    this.showBanner(
      extras.length > 0 ? `Mined +${gained} Iron Ore · ${extras.join(' · ')}` : `Mined +${gained} Iron Ore`,
      'gold',
      2.4,
    );
    this.persistSave();
    this.emitHud();
  }

  private chopWoodNode(nodeId: string): void {
    const node = this.woodNodes.find((n) => n.id === nodeId);
    if (!node || node.respawnTimer > 0) return;
    if (!this.hasSlotForNewItem(this.save.inventory.wood ?? 0)) {
      this.showBanner('Bag full! Free an item slot first', 'danger', 2.4);
      return;
    }
    const { total } = this.getEffectiveStats();
    const bonus = total.str >= 18 && Math.random() < 0.45 ? 1 : 0;
    const gained = 3 + bonus;
    this.save.inventory.wood = (this.save.inventory.wood ?? 0) + gained;
    node.respawnTimer = 40;
    node.mesh.scale.setScalar(0.6);
    this.audio.playHit(false);
    this.spawnParticles(node.pos.clone().add(new THREE.Vector3(0, 0.8, 0)), 0xa87c49, 8, 4.5, 0.6);
    this.showBanner(`Cut +${gained} Timber Logs`, 'gold', 2.0);
    this.persistSave();
    this.emitHud();
  }

  public sellWeapon(w: WeaponId): boolean {
    if (w === 'unarmed' || !this.save.unlockedWeapons.includes(w)) return false;
    const def = WEAPONS[w];
    this.save.unlockedWeapons = this.save.unlockedWeapons.filter((x) => x !== w);
    if (this.save.normalWeaponDurability) delete this.save.normalWeaponDurability[w];
    this.save.gold += def.sellValue;
    const equippedCraftedMatches = this.save.equippedCraftedId
      ? this.save.craftedWeapons.some((c) => c.id === this.save.equippedCraftedId && c.weaponType === w)
      : false;
    if (this.weapon === w && !equippedCraftedMatches) {
      this.save.equippedCraftedId = null;
      this.weapon = 'unarmed';
      this.playerRig.setWeapon('unarmed');
      this.playerRig.setShieldVisible(false);
      this.fpvHands.setWeapon('unarmed');
      this.rebuildPlayerRig();
      this.recomputePlayerStats();
    }
    this.audio.playCoin();
    this.showBanner(`Sold ${def.name} for +${def.sellValue}g`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyArmor(a: ArmorId): boolean {
    if (a === 'none') return false;
    const def = ARMOR_DEFS[a];
    if (this.save.ownedArmors.includes(a)) {
      this.save.armor = a;
      this.recomputePlayerStats();
      this.audio.playHit(false);
      this.persistSave();
      this.emitHud();
      return true;
    }
    if (this.save.gold < def.cost) return false;
    this.save.gold -= def.cost;
    this.save.ownedArmors.push(a);
    this.save.armor = a;
    this.recomputePlayerStats();
    this.audio.playCoin();
    this.showBanner(`Equipped ${def.name} (-${Math.round(def.defensePct * 100)}% dmg)`, 'gold', 2.6);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellArmor(a: ArmorId): boolean {
    if (a === 'none' || !this.save.ownedArmors.includes(a)) return false;
    const def = ARMOR_DEFS[a];
    this.save.ownedArmors = this.save.ownedArmors.filter((x) => x !== a);
    this.save.gold += def.sellValue;
    if (this.save.armor === a) {
      this.save.armor = this.save.ownedArmors[this.save.ownedArmors.length - 1] ?? 'none';
    }
    this.audio.playCoin();
    this.showBanner(`Sold ${def.name} for +${def.sellValue}g`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyMaterial(kind: 'ore' | 'wood', qty = 1): boolean {
    const priceSilver = (kind === 'ore' ? MARKET_PRICES.oreBuy : MARKET_PRICES.woodBuy) * qty;
    if (this.getTotalSilver() < priceSilver) {
      this.showBanner(`Need ${formatMoney(priceSilver)} for ${qty} ${kind}`, 'danger', 2.0);
      return false;
    }
    if (!this.hasSlotForNewItem(this.save.inventory[kind] ?? 0)) {
      this.showBanner('Bag full! Free an item slot before buying materials', 'danger', 2.4);
      return false;
    }
    this.spendSilver(priceSilver);
    this.save.inventory[kind] = (this.save.inventory[kind] ?? 0) + qty;
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellMaterial(kind: 'ore' | 'wood', qty = 1): boolean {
    const have = this.save.inventory[kind] ?? 0;
    if (have < qty) return false;
    const earnSilver = (kind === 'ore' ? MARKET_PRICES.oreSell : MARKET_PRICES.woodSell) * qty;
    this.save.inventory[kind] = have - qty;
    this.addSilver(earnSilver);
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public addSmithXp(amount: number): void {
    const cap = SMITH_RANK_XP_TABLE[SMITH_MAX_RANK] ?? 596200;
    const prevRank = this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp);
    const prevTier = this.save.smithLevel ?? getSmithTierFromRank(prevRank);
    if (prevRank >= SMITH_MAX_RANK || amount <= 0) return;

    this.save.smithXp = Math.min(cap, this.save.smithXp + Math.round(amount));
    const nextRank = getSmithRankFromXp(this.save.smithXp);
    const nextTier = getSmithTierFromRank(nextRank);
    this.save.smithRank = nextRank;
    this.save.smithLevel = nextTier;

    if (nextTier > prevTier) {
      const rankName = SMITH_RANK_NAMES[nextTier] ?? `Tier ${nextTier}`;
      this.audio.playVictoryFanfare();
      this.showBanner(`Blacksmith Tier Up: ${rankName} Smith (Rank ${nextRank}/${SMITH_MAX_RANK})!`, 'gold', 4.2);
    } else if (nextRank > prevRank) {
      this.audio.playCoin();
      this.showBanner(`Blacksmith Rank ${nextRank}/${SMITH_MAX_RANK}!`, 'gold', 2.4);
    }
  }

  public trainBlacksmith(): boolean {
    if (this.save.smithApprenticed) {
      this.showBanner('Basics learned! Forge weapons to raise your Blacksmith Rank', 'neutral', 2.6);
      return false;
    }
    if (this.save.gold < SMITH_APPRENTICESHIP_COST) {
      this.showBanner(`Need ${SMITH_APPRENTICESHIP_COST.toLocaleString()}g for Torvald's apprenticeship`, 'danger', 2.8);
      return false;
    }
    this.save.gold -= SMITH_APPRENTICESHIP_COST;
    this.save.smithApprenticed = true;
    this.save.smithLevel = Math.max(1, this.save.smithLevel || 1);
    this.audio.playVictoryFanfare();
    this.showBanner('Apprenticeship unlocked! Forge weapons to climb to Mystical Smith', 'gold', 4.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public rentForge(): boolean {
    if (this.save.ownsBlacksmith) return true;
    if (this.save.gold < FORGE_RENTAL_COST) {
      this.showBanner(`Need ${FORGE_RENTAL_COST}g to rent the forge for 1 day`, 'danger', 2.4);
      return false;
    }
    this.save.gold -= FORGE_RENTAL_COST;
    this.save.forgeRentalTimeLeft = FORGE_RENTAL_DURATION_SEC;
    this.save.forgeCraftsLeft = FORGE_CRAFTS_PER_RENTAL;
    this.audio.playBellows();
    this.showBanner('Forge rented! Craft up to 3 weapons before time runs out', 'gold', 3.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyBlacksmithCompound(): boolean {
    if (this.save.ownsBlacksmith) return false;
    if (this.save.gold < BLACKSMITH_OWN_COST) {
      this.showBanner(`Need ${BLACKSMITH_OWN_COST.toLocaleString()}g to buy the Blacksmith Compound`, 'danger', 2.8);
      return false;
    }
    this.save.gold -= BLACKSMITH_OWN_COST;
    this.save.ownsBlacksmith = true;
    this.save.forgeRentalTimeLeft = 0;
    this.save.forgeCraftsLeft = 99;
    this.smithRig?.setOwned(true);
    this.audio.playVictoryFanfare();
    this.spawnParticles(this.smithPos.clone().add(new THREE.Vector3(0, 3.0, 0)), 0xf2c14e, 24, 8, 1.0);
    this.showBanner('You now own the Skagen Blacksmith Compound!', 'gold', 4.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public collectSmithIncome(): number {
    const amt = Math.floor(this.save.smithIncomeBank);
    if (amt <= 0) return 0;
    this.save.gold += amt;
    this.save.smithIncomeBank -= amt;
    this.audio.playCoin();
    this.showBanner(`Collected +${amt}g smithy repair income`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return amt;
  }

  public completeForgeCraft(
    blueprintId: BlueprintId,
    quality: CraftedQuality,
    hammerScore = 0.65,
  ): CraftedWeaponItem | null {
    if (!this.save.smithApprenticed) {
      this.showBanner(`Pay the ${SMITH_APPRENTICESHIP_COST.toLocaleString()}g apprenticeship fee first!`, 'danger', 2.6);
      return null;
    }
    const bp = FORGE_BLUEPRINTS.find((b) => b.id === blueprintId);
    if (!bp) return null;
    const ownsBp = !bp.merchantSold || (this.save.ownedBlueprintIds ?? []).includes(bp.id) || (bp.id === 'sunblade' && this.save.hasRunicBlueprint);
    if (!ownsBp) {
      this.showBanner(`Buy the ${bp.name} blueprint from Orik first!`, 'danger', 2.6);
      return null;
    }
    const smithRank = this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp ?? 0);
    const isMythicalBp = bp.blueprintTier === 'Mythical';
    if (isMythicalBp && smithRank < (bp.minSmithRank ?? 96)) {
      this.showBanner(`Requires Mythical Blacksmithing Rank ${bp.minSmithRank ?? 96}+ (Current: ${smithRank})`, 'danger', 3.0);
      return null;
    }
    if (this.save.smithLevel < bp.minSkill) return null;
    if (bp.requiresOwnership && !this.save.ownsBlacksmith) return null;
    if (!this.save.ownsBlacksmith && (this.save.forgeRentalTimeLeft <= 0 || this.save.forgeCraftsLeft <= 0)) {
      return null;
    }
    const fuelWood = isMythicalBp ? 8 : getForgeWoodFuelCost(bp.minSkill);
    const totalWoodNeeded = bp.woodCost + fuelWood;
    const staminaCost = isMythicalBp ? 85 : getForgeStaminaCost(bp.minSkill);
    if (
      (this.save.inventory.ore ?? 0) < bp.oreCost ||
      (this.save.inventory.wood ?? 0) < totalWoodNeeded ||
      this.save.inventory.hides < bp.hideCost ||
      (this.save.meteoricIron ?? 0) < (bp.meteoricIronCost ?? 0) ||
      (this.save.runeSteel ?? 0) < (bp.runeSteelCost ?? 0) ||
      (this.save.dragonBone ?? 0) < (bp.dragonBoneCost ?? 0)
    ) {
      if (isMythicalBp) {
        this.showBanner(`Missing ultra-rare relic materials (Meteoric Iron / Rune-Steel / Dragon-Bone)!`, 'danger', 3.2);
      } else if ((this.save.inventory.wood ?? 0) < totalWoodNeeded) {
        this.showBanner(`Need ${totalWoodNeeded} Wood (${bp.woodCost} craft + ${fuelWood} charcoal fuel)`, 'danger', 2.8);
      }
      return null;
    }
    if (this.playerStamina < staminaCost) {
      this.showBanner(`Too fatigued to forge! Need ${staminaCost} stamina — eat, drink, or rest.`, 'danger', 3.0);
      return null;
    }

    this.save.inventory.ore -= bp.oreCost;
    this.save.inventory.wood -= totalWoodNeeded;
    this.save.inventory.hides -= bp.hideCost;
    if (bp.meteoricIronCost) this.save.meteoricIron = Math.max(0, (this.save.meteoricIron ?? 0) - bp.meteoricIronCost);
    if (bp.runeSteelCost) this.save.runeSteel = Math.max(0, (this.save.runeSteel ?? 0) - bp.runeSteelCost);
    if (bp.dragonBoneCost) this.save.dragonBone = Math.max(0, (this.save.dragonBone ?? 0) - bp.dragonBoneCost);
    this.playerStamina = Math.max(0, this.playerStamina - staminaCost);
    this.save.hunger = Math.max(0, (this.save.hunger ?? 100) - (isMythicalBp ? 18 : 4 + bp.minSkill * 1.6));
    this.save.thirst = Math.max(0, (this.save.thirst ?? 100) - (isMythicalBp ? 24 : 6 + bp.minSkill * 2.0));

    // Realistic forging time advance on the 13-month calendar
    const timeDelta = getForgeTimeAdvance(bp.minSkill);
    const prevTod = this.save.timeOfDay ?? 0.34;
    const nextTod = prevTod + timeDelta;
    this.save.timeOfDay = nextTod % 1;
    if (nextTod >= 1) {
      this.advanceInGameDay(true);
    }

    let usedSkyIron = false;
    if ((this.save.exoticIngots ?? 0) > 0) {
      this.save.exoticIngots--;
      usedSkyIron = true;
    }
    if (!this.save.ownsBlacksmith) {
      this.save.forgeCraftsLeft = Math.max(0, this.save.forgeCraftsLeft - 1);
    }

    // Real anvil forging fail chance — higher Intelligence sharpens blacksmithing precision!
    const { total: forgeStats } = this.getEffectiveStats();
    const intPrecision = Math.max(0, forgeStats.int - 10) * 0.0028;
    const effHammerScore = Math.min(1, hammerScore + intPrecision * 0.8);
    const failChance =
      effHammerScore >= 0.65
        ? 0
        : THREE.MathUtils.clamp((0.65 - effHammerScore) * 1.15 - smithRank * 0.0028 - intPrecision, 0.04, 0.62);
    if (failChance > 0 && Math.random() < failChance) {
      this.audio.playHit(false);
      this.showBanner(
        `Forging failed! The metal cracked on the anvil — materials & stamina lost (0 XP).`,
        'danger',
        4.2,
      );
      this.persistSave();
      this.emitHud();
      return null;
    }

    const qMult = quality === 'Masterwork' ? 1.15 : quality === 'Standard' ? 1.0 : 0.9;
    const qSellMult = quality === 'Masterwork' ? 1.25 : quality === 'Standard' ? 1.0 : 0.8;
    const ownerBonus = this.save.ownsBlacksmith ? 1.08 : 1.0;
    // Dynamic skill-based blueprint output (merchant blueprints NEVER lock to a fixed tier!)
    const skillBoostTier = Math.min(5, Math.max(1, this.save.smithLevel + (effHammerScore >= 0.88 ? 1 : 0)));
    const effectiveTier = smithRank >= 96 ? Math.max(5, skillBoostTier) : Math.min(4, skillBoostTier);
    const rarity = isMythicalBp
      ? 'Mythical'
      : smithRank >= 96 && effHammerScore >= 0.9 && Math.random() < (0.06 + Math.min(0.06, intPrecision * 0.4))
        ? 'Mythical'
        : rollWeaponRarity(effectiveTier, effHammerScore, usedSkyIron);
    const rDef = WEAPON_RARITY_DEFS[rarity];

    const craftedSellValue =
      rarity === 'Mythical'
        ? computeMysticalSellValue(bp.id, quality)
        : Math.round(bp.baseSell * qSellMult * rDef.sellMult);

    const crafted: CraftedWeaponItem = {
      id: `craft_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      blueprintId: bp.id,
      name: isMythicalBp ? bp.name : `${rarity === 'Common' ? quality : rarity} ${bp.name}`,
      weaponType: bp.weaponType,
      quality,
      rarity,
      damage: Math.round(bp.baseDamage * qMult * (isMythicalBp ? 1.05 : rDef.dmgMult) * ownerBonus),
      sellValue: craftedSellValue,
      weight: bp.weight,
      durability: rDef.durability,
      maxDurability: rDef.durability,
      origin: rarity === 'Mythical' ? 'Forged at Mythical Rank 96+' : undefined,
    };

    this.save.craftedWeapons.unshift(crafted);
    const smithTier = this.save.smithLevel ?? 1;
    const xpGain = getForgeXpReward(bp.minSkill, quality, smithTier, usedSkyIron);
    if (xpGain > 0) {
      this.addSmithXp(xpGain);
    }
    let orderBonusXp = 0;
    if (this.save.activeRequest && this.save.activeRequest.kind === 'craft') {
      this.save.activeRequest.progress = Math.min(
        this.save.activeRequest.target,
        this.save.activeRequest.progress + 1,
      );
      if (this.save.activeRequest.progress >= this.save.activeRequest.target) {
        orderBonusXp = 120 * Math.max(1, bp.minSkill);
        this.addSmithXp(orderBonusXp);
        this.showBanner(
          `Order ready! +${orderBonusXp} bonus Smith XP — return to ${this.save.activeRequest.npcName}`,
          'gold',
          3.4,
        );
      }
    }
    this.audio.playVictoryFanfare();
    const xpNote =
      xpGain === 0
        ? '0 XP (Outleveled)'
        : `+${xpGain + orderBonusXp} XP${usedSkyIron ? ' · Sky-Iron' : ''}`;
    this.showBanner(
      `Forged ${rarity} ${bp.name} · ${xpNote}`,
      rarity === 'Mythical' || rarity === 'Legendary' ? 'gold' : 'neutral',
      3.4,
    );
    this.persistSave();
    this.emitHud();
    return crafted;
  }

  public tryGrantUniqueWorldFind(sourceHint?: string): CraftedWeaponItem | null {
    if (!this.save.claimedUniqueIds) this.save.claimedUniqueIds = [];
    const available = UNIQUE_WORLD_FINDS.filter((u) => !this.save.claimedUniqueIds!.includes(u.id));
    if (available.length === 0) return null;
    const def = available[Math.floor(Math.random() * available.length)];
    this.save.claimedUniqueIds.push(def.id);
    const rDef = WEAPON_RARITY_DEFS.Unique;
    const item: CraftedWeaponItem = {
      id: `uniq_${def.id}_${Date.now()}`,
      blueprintId: def.blueprintId,
      name: def.name,
      weaponType: def.weaponType,
      quality: 'Masterwork',
      rarity: 'Unique',
      damage: def.damage,
      sellValue: def.sellValue,
      weight: def.weight,
      durability: rDef.durability,
      maxDurability: rDef.durability,
      uniquePerk: def.perk,
      isUniqueWorldFind: true,
      uniqueFindId: def.id,
    };
    this.save.craftedWeapons.unshift(item);
    const perkLabel = UNIQUE_PERK_DEFS[def.perk].name;
    this.audio.playVictoryFanfare();
    this.showBanner(
      `UNIQUE FIND${sourceHint ? ` (${sourceHint})` : ''}: ${def.name} — ${perkLabel}!`,
      'gold',
      4.5,
    );
    this.persistSave();
    this.emitHud();
    return item;
  }

  public equipCraftedWeapon(id: string): boolean {
    const item = this.save.craftedWeapons.find((c) => c.id === id);
    if (!item) return false;
    const rarity = migrateWeaponRarity(item.rarity);
    const maxDur = item.maxDurability ?? WEAPON_RARITY_DEFS[rarity].durability;
    const curDur = item.durability ?? maxDur;
    if (curDur <= 0) {
      this.showBanner(
        isRarityRepairable(rarity)
          ? `${item.name} is broken! Repair it at Torvald's Blacksmith first.`
          : `${item.name} is shattered. Cannot be repaired — replace or forge a higher tier.`,
        'danger',
        2.8,
      );
      return false;
    }
    if (item.sealed) {
      const check = checkWieldCondition(item, this.buildWieldCheckContext(item.weaponType));
      this.showBanner(
        check.ok
          ? `${item.name} is still SEALED! Open Inventory to UNSEAL RELIC.`
          : `${item.name} is SEALED — requires ${check.missing.join(', ')}`,
        'danger',
        3.5,
      );
      return false;
    }
    const check = checkWieldCondition(item, this.buildWieldCheckContext(item.weaponType));
    if (!check.ok) {
      this.showBanner(`Cannot wield ${item.name} — requires ${check.missing.join(', ')}`, 'danger', 3.4);
      return false;
    }
    this.save.equippedCraftedId = item.id;
    this.selectWeapon(item.weaponType, { keepCrafted: true });
    this.rebuildPlayerRig();
    this.audio.playAnvilHit(false);
    this.showBanner(`Equipped ${item.name} (${item.damage} DMG)`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public repairCraftedWeapon(id: string): boolean {
    const item = this.save.craftedWeapons.find((c) => c.id === id);
    if (!item) return false;
    const rarity = migrateWeaponRarity(item.rarity);
    if (!isRarityRepairable(rarity)) {
      this.showBanner('Cannot be repaired — replace or forge a higher tier', 'danger', 2.8);
      return false;
    }
    const maxDur = item.maxDurability ?? WEAPON_RARITY_DEFS[rarity].durability;
    const curDur = item.durability ?? maxDur;
    if (curDur >= maxDur) {
      this.showBanner(`${item.name} is already at full durability.`, 'neutral', 2.0);
      return false;
    }
    const costSilver = getWeaponRepairCost(item);
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} to repair ${item.name}.`, 'danger', 2.6);
      return false;
    }
    this.spendSilver(costSilver);
    item.durability = maxDur;
    item.maxDurability = maxDur;
    this.audio.playAnvilHit(true);
    this.showBanner(`Repaired ${item.name} to ${maxDur}/${maxDur} for ${formatMoney(costSilver)}!`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private applyEquippedWeaponWear(amount = 1): void {
    if (this.weapon === 'unarmed' || amount <= 0) return;
    const craftedIdx = this.save.equippedCraftedId
      ? this.save.craftedWeapons.findIndex((c) => c.id === this.save.equippedCraftedId && c.weaponType === this.weapon)
      : -1;
    if (craftedIdx !== -1) {
      const item = this.save.craftedWeapons[craftedIdx];
      const rarity = migrateWeaponRarity(item.rarity);
      const maxDur = item.maxDurability ?? WEAPON_RARITY_DEFS[rarity].durability;
      const next = Math.max(0, (item.durability ?? maxDur) - amount);
      item.durability = next;
      item.maxDurability = maxDur;
      if (next <= 0) {
        if (isRarityRepairable(rarity)) {
          this.save.equippedCraftedId = null;
          this.selectWeapon('unarmed');
          this.rebuildPlayerRig();
          this.showBanner(`${item.name} broke! Repair it at Torvald's Blacksmith.`, 'danger', 3.4);
        } else {
          this.save.craftedWeapons.splice(craftedIdx, 1);
          this.save.equippedCraftedId = null;
          this.selectWeapon('unarmed');
          this.rebuildPlayerRig();
          this.showBanner(`${item.name} shattered! Cannot be repaired — replace or forge a higher tier.`, 'danger', 3.4);
        }
        this.persistSave();
      } else if (next <= 5) {
        this.showBanner(`${item.name} durability low (${next}/${maxDur})`, 'danger', 1.8);
      }
      return;
    }

    // Standard Common shop weapon durability (non-repairable)
    if (!this.save.normalWeaponDurability) this.save.normalWeaponDurability = {};
    const maxNormal = WEAPON_RARITY_DEFS.Common.durability;
    const curNormal = this.save.normalWeaponDurability[this.weapon] ?? maxNormal;
    const nextNormal = Math.max(0, curNormal - amount);
    this.save.normalWeaponDurability[this.weapon] = nextNormal;
    if (nextNormal <= 0) {
      const wName = WEAPONS[this.weapon].name;
      this.save.unlockedWeapons = this.save.unlockedWeapons.filter((x) => x !== this.weapon);
      delete this.save.normalWeaponDurability[this.weapon];
      this.selectWeapon('unarmed');
      this.rebuildPlayerRig();
      this.showBanner(`${wName} shattered! Cannot be repaired — replace or forge a higher tier.`, 'danger', 3.4);
      this.persistSave();
    } else if (nextNormal <= 5) {
      this.showBanner(`${WEAPONS[this.weapon].shortName} nearly broken (${nextNormal}/${maxNormal})`, 'danger', 1.8);
    }
  }

  public giveCraftedToCrew(id: string): boolean {
    const idx = this.save.craftedWeapons.findIndex((c) => c.id === id);
    if (idx === -1) return false;
    if (this.save.crewForgedCount >= MAX_CREW_FORGED_GEAR) {
      this.showBanner(`Crew already armed with max forged weapons (${MAX_CREW_FORGED_GEAR}/${MAX_CREW_FORGED_GEAR})`, 'neutral', 2.5);
      return false;
    }
    const item = this.save.craftedWeapons[idx];
    this.save.craftedWeapons.splice(idx, 1);
    if (this.save.equippedCraftedId === id) this.save.equippedCraftedId = null;
    this.save.crewForgedCount++;
    this.audio.playCoin();
    this.showBanner(`Armed crew with ${item.name}! (+${Math.round(SMITH_CREW_BONUS_PER_WEAPON * 100)}% Crew ATK)`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public sellCraftedWeapon(id: string): boolean {
    const idx = this.save.craftedWeapons.findIndex((c) => c.id === id);
    if (idx === -1) return false;
    const item = this.save.craftedWeapons[idx];
    if (isMythicRelicItem(item)) {
      this.showBanner('Bound Mythic Relic — Cannot be Sold (1/1)', 'danger', 3.2);
      return false;
    }
    if (this.save.equippedCraftedId === id) {
      this.showBanner(`Unequip ${item.name} before selling it`, 'danger', 2.2);
      return false;
    }
    this.save.craftedWeapons.splice(idx, 1);
    this.save.gold += item.sellValue;
    this.audio.playCoin();
    this.showBanner(`Sold ${item.name} for +${item.sellValue}g`, 'gold', 2.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public playForgeBellowsSfx(): void {
    this.audio.unlock();
    this.audio.playBellows();
  }

  public playForgeAnvilSfx(perfect: boolean): void {
    this.audio.unlock();
    this.audio.playAnvilHit(perfect);
  }

  public playForgeQuenchSfx(): void {
    this.audio.unlock();
    this.audio.playQuenchSizzle();
  }

  public buyOrUpgradeShip(): boolean {
    this.mouseDownLeft = false;
    this.attackHoldActive = false;
    this.bowDrawPct = 0;
    if (!this.save.hasShip) {
      const skiff = SHIP_TIERS[0];
      if (this.save.gold < skiff.cost) return false;
      this.save.gold -= skiff.cost;
      this.save.hasShip = true;
      this.save.shipLevel = 1;
      this.recomputePlayerStats();
      this.playerShipHp = this.playerShipMaxHp;
      this.rebuildPlayerRig();
      this.audio.playVictoryFanfare();
      this.showBanner(`Bought your first ${skiff.name}! (5 Crew · 100 Cargo)`, 'gold', 4.0);
      this.persistSave();
      this.emitHud();
      return true;
    }
    if (this.save.shipLevel >= SHIP_TIERS.length) return false;
    const nextTier = SHIP_TIERS[this.save.shipLevel];
    if (this.save.gold < nextTier.cost) return false;
    this.save.gold -= nextTier.cost;
    this.save.shipLevel++;
    this.recomputePlayerStats();
    this.playerShipHp = this.playerShipMaxHp;
    this.audio.playVictoryFanfare();
    this.showBanner(`Upgraded to ${nextTier.name}! (${nextTier.maxCrew} Crew · ${nextTier.maxCargo} Cargo)`, 'gold', 4.0);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyShipUpgrade(key: ShipUpgradeKey): boolean {
    if (!this.save.hasShip) {
      this.showBanner('Buy a vessel first before upgrading!', 'danger', 2.4);
      return false;
    }
    const def = SHIP_UPGRADE_DEFS[key];
    const currentLv = getShipUpgradeLevel(this.save, key);
    if (currentLv >= def.tiers.length) return false;
    const next = def.tiers[currentLv];
    const woodHave = this.save.inventory.wood ?? 0;
    const oreHave = this.save.inventory.ore ?? 0;
    if (this.save.gold < next.gold || woodHave < next.wood || oreHave < next.ore) {
      this.showBanner(`Need ${next.gold}g · ${next.wood} Wood · ${next.ore} Ore`, 'danger', 2.6);
      return false;
    }
    this.save.gold -= next.gold;
    this.save.inventory.wood = woodHave - next.wood;
    this.save.inventory.ore = oreHave - next.ore;
    if (key === 'hull') this.save.shipHullUpgrade = currentLv + 1;
    else if (key === 'cargo') this.save.shipCargoUpgrade = currentLv + 1;
    else if (key === 'sail') this.save.shipSailUpgrade = currentLv + 1;
    else this.save.shipCrewUpgrade = currentLv + 1;
    this.recomputePlayerStats();
    if (key === 'hull') {
      this.playerShipHp = Math.min(this.playerShipMaxHp, this.playerShipHp + next.bonus);
    }
    this.audio.playAnvilHit(true);
    this.showBanner(`${def.name} Lv.${currentLv + 1}! (${next.label})`, 'gold', 3.4);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public repairShip(): boolean {
    const missing = Math.ceil(this.playerShipMaxHp - this.playerShipHp);
    if (missing <= 0) return false;
    const costSilver = Math.max(15, Math.round(missing * 0.35));
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} to repair hull`, 'danger', 2.2);
      return false;
    }
    this.spendSilver(costSilver);
    this.playerShipHp = this.playerShipMaxHp;
    this.playerHp = this.playerMaxHp;
    this.audio.playCoin();
    this.showBanner(`Hull repaired for ${formatMoney(costSilver)}`, 'gold', 2.2);
    this.persistSave();
    this.emitHud();
    return true;
  }

  public buyHorse(tier: 'work' | 'war' = 'work'): boolean {
    if (!this.save.horseStableBuilt) {
      this.showBanner('Build a Horse Stable on your farm before buying a horse!', 'danger', 3.0);
      return false;
    }
    if (this.save.horses.length >= MAX_STABLE_HORSES) {
      this.showBanner(`Stable full (${MAX_STABLE_HORSES}/${MAX_STABLE_HORSES} horses)`, 'neutral', 2.4);
      return false;
    }
    const isWar = tier === 'war';
    const marketKey = isWar ? 'warhorse' : 'horse';
    const baseSilver = isWar ? WARHORSE_PRICE_SILVER : HORSE_PRICE_SILVER;
    const costSilver = getAnimalMarketPriceSilver(baseSilver, marketKey, this.save.animalMarket);
    if (this.getTotalSilver() < costSilver) {
      this.showBanner(`Need ${formatMoney(costSilver)} for a ${isWar ? "Warhorse" : 'Working Horse'}`, 'danger', 2.4);
      return false;
    }
    this.spendSilver(costSilver);
    const usedSlots = new Set(this.save.horses.map((h) => h.homeSlot));
    let slot = 0;
    while (usedSlots.has(slot) && slot < 3) slot++;
    const namePool = isWar ? WARHORSE_NAMES : HORSE_NAMES;
    const coatPool = isWar ? WARHORSE_COATS : HORSE_COATS;
    const newHorse: HorseSave = {
      id: `horse_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      name: namePool[this.save.horses.length % namePool.length],
      tier,
      coatColor: coatPool[this.save.horses.length % coatPool.length],
      water: 90,
      feed: 90,
      health: 100,
      stamina: 100,
      homeSlot: slot,
    };
    this.save.horses.push(newHorse);
    this.save.hasHorse = true;
    this.save.activeHorseId = newHorse.id;
    this.syncHorseMeshes();
    this.audio.playCoin();
    this.showBanner(
      `Bought ${isWar ? 'Warhorse ' : ''}${newHorse.name} (${formatMoney(costSilver)})! Visit your Horse Stable`,
      'gold',
      3.0,
    );
    this.persistSave();
    this.emitHud();
    return true;
  }

  public feedHorseDirect(horseId: string): void {
    const h = this.save.horses.find((x) => x.id === horseId);
    if (!h) return;
    if ((this.save.inventory.feed ?? 0) <= 0) {
      this.showBanner('Need Animal Feed to feed this horse!', 'danger', 2.4);
      return;
    }
    this.save.inventory.feed--;
    h.feed = Math.min(100, h.feed + 55);
    h.stamina = Math.min(100, h.stamina + 35);
    h.health = Math.min(100, h.health + 15);
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
  }

  public waterHorseDirect(horseId: string): void {
    const h = this.save.horses.find((x) => x.id === horseId);
    if (!h) return;
    if (this.save.inventory.waterCharges <= 0) {
      this.showBanner('Refill your water bucket at the well first!', 'danger', 2.4);
      return;
    }
    this.save.inventory.waterCharges--;
    h.water = Math.min(100, h.water + 55);
    h.health = Math.min(100, h.health + 12);
    this.audio.playSplash();
    this.persistSave();
    this.emitHud();
  }

  public hireMerc(type: MercType): boolean {
    const def = MERC_DEFS[type];
    const cap = getMaxCrew(this.save);
    if (!this.save.hasShip || this.getTotalCrew() >= cap || this.save.gold < def.cost) return false;
    this.save.gold -= def.cost;
    this.save.crew[type]++;
    this.recomputePlayerStats();
    this.audio.playCoin();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public fortifyIsland(islandId: string): boolean {
    const s = this.save.islands[islandId];
    if (!s || s.owner !== 'player' || s.fortLevel >= 2) return false;
    const cost = s.fortLevel === 0 ? 120 : 224;
    if (this.save.gold < cost) return false;
    this.save.gold -= cost;
    s.fortLevel++;
    const isl = this.islands.find((i) => i.def.id === islandId);
    if (isl) {
      isl.wallsGroup.visible = true;
      isl.spawnedGarrison = false;
      this.spawnIslandGarrison(isl);
    }
    this.audio.playVictoryFanfare();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public collectTax(islandId?: string): void {
    let total = 0;
    for (const isl of Object.values(this.save.islands)) {
      if (isl.owner === 'player' && (!islandId || isl.id === islandId)) {
        total += Math.floor(isl.taxBank);
        isl.taxBank = 0;
      }
    }
    if (total > 0) {
      this.save.gold += total;
      this.audio.playCoin();
      this.showBanner(`Collected ${total} coins in taxes`, 'gold', 2.6);
      this.persistSave();
      this.emitHud();
    }
  }

  public payRansom(): void {
    const cost = Math.min(this.save.gold, this.getRansomCost());
    this.save.gold = Math.max(0, this.save.gold - cost);
    this.respawnAtSkagen(1.0);
    this.showBanner(`Paid ${cost} coins and recovered at Skagen`, 'neutral', 3.4);
  }

  public breakOutCaptivity(): void {
    this.respawnAtSkagen(0.6);
    this.showBanner('Woke up safe at Skagen farmstead', 'neutral', 3.4);
  }

  public chooseHeir(heir: HeirOption): void {
    this.save.leaderName = heir.name;
    this.save.generation++;
    this.save.age = 16;
    this.save.ageProgress = 0;
    this.save.hpBonus += heir.hpBonus;
    this.save.damageBonus += heir.damageBonus;
    this.save.speedBonus += heir.speedBonus;
    this.diedOfOldAge = false;
    this.recomputePlayerStats();
    this.respawnAtSkagen(1.0);
    this.audio.playWarHorn();
    this.showBanner(`${heir.name} (Age 16) inherits your legacy`, 'gold', 4.2);
    this.persistSave();
    this.emitHud();
  }

  public continueAfterVictory(): void {
    this.phase = 'playing';
    this.emitHud();
  }

  private getRansomCost(): number {
    return Math.min(this.save.gold, Math.max(16, Math.round(this.save.gold * 0.2)));
  }

  private respawnAtSkagen(hpFraction: number): void {
    this.phase = 'playing';
    this.mounted = false;
    this.drivingWagon = false;
    this.walkingOnShip = false;
    this.diedOfOldAge = false;
    this.playerHorseRig.group.visible = false;
    this.fpvHands?.setDrivingReins(false);
    this.clearThrownSpear(true);
    this.fpvHands?.setWeapon(this.weapon);
    this.playerHp = Math.round(this.playerMaxHp * hpFraction);
    this.playerShipHp = this.playerShipMaxHp;
    this.placePlayerAtSkagenFarm();
    this.syncHorseMeshes();
    for (const h of this.horseEntities) {
      h.rig.group.visible = true;
      h.hitProxy.visible = true;
    }
    this.persistSave();
    this.emitHud();
  }

  // ---- LANDING & BOARDING ----
  public toggleVoyageSpeed(): void {
    this.voyageFastEnabled = !this.voyageFastEnabled;
    if (!this.voyageFastEnabled) {
      this.voyageTimeScale = 1;
      this.voyageSlowReason = 'Manual';
      this.showBanner('Voyage Speed: x1 (Normal Time)', 'neutral', 1.8);
    } else {
      this.showBanner('Voyage Speed: Fast (accelerates in open water)', 'gold', 2.0);
    }
    this.emitHud();
  }

  private evaluateVoyageTimeScale(): { scale: number; reason: string | null } {
    if (this.mode !== 'sail' || this.phase !== 'playing') {
      return { scale: 1, reason: null };
    }
    if (!this.voyageFastEnabled) {
      return { scale: 1, reason: 'Manual' };
    }
    if (this.walkingOnShip) {
      return { scale: 1, reason: 'On Deck' };
    }
    if (this.fishingState !== 'idle') {
      return { scale: 1, reason: 'Fishing' };
    }
    // Auto-brake immediately when a hostile ship is spotted nearby
    for (let i = 0; i < this.enemyShips.length; i++) {
      const es = this.enemyShips[i];
      if (!es.dead && Math.hypot(es.pos.x - this.playerShipPos.x, es.pos.z - this.playerShipPos.z) < 95) {
        return { scale: 1, reason: 'Enemy Ship' };
      }
    }
    // Auto-brake when entering any island shore or Harbor docking zone
    for (let i = 0; i < this.islands.length; i++) {
      const isl = this.islands[i];
      const edgeDist = Math.hypot(this.playerShipPos.x - isl.def.x, this.playerShipPos.z - isl.def.z) - isl.def.radius;
      const dockDist = this.playerShipPos.distanceTo(isl.dockPos);
      if (edgeDist < 52 || dockDist < 64) {
        return { scale: 1, reason: 'Harbor' };
      }
    }
    const spd = Math.abs(this.playerShipSpeed);
    if (spd < 2.2) {
      return { scale: 1, reason: 'Anchored' };
    }
    // Calibrated so steady Skiff crossing to Linden (~607 units, ~36-40 real s) ≈ ~10 in-game days
    const speedFactor = Math.max(0.35, Math.min(1.4, spd / 16));
    const scale = Math.round(235 * (0.65 + 0.35 * speedFactor));
    return { scale, reason: null };
  }

  private updateVoyageRations(dt: number, timeScale: number): void {
    if (this.voyageRationWarnTimer > 0) this.voyageRationWarnTimer -= dt;
    if (this.mode !== 'sail' || this.phase !== 'playing' || timeScale <= 1) return;
    this.voyageDayAccum += (dt * timeScale) / this.dayLengthSeconds;
    while (this.voyageDayAccum >= 1) {
      this.voyageDayAccum -= 1;
      const crew = this.getTotalCrew();
      const foodCost = 2.8 + crew * 0.38;
      const waterCost = 3.4 + crew * 0.44;
      this.save.hunger = Math.max(10, (this.save.hunger ?? 100) - foodCost);
      this.save.thirst = Math.max(10, (this.save.thirst ?? 100) - waterCost);
      // Automatically sip from carried waterskin if thirst gets low during a long crossing
      if (this.save.thirst < 42 && (this.save.inventory.waterCharges ?? 0) > 0) {
        this.save.inventory.waterCharges = Math.max(0, (this.save.inventory.waterCharges ?? 0) - 1);
        this.save.thirst = Math.min(100, this.save.thirst + 34);
      }
      if ((this.save.hunger <= 35 || this.save.thirst <= 35) && this.voyageRationWarnTimer <= 0) {
        this.voyageRationWarnTimer = 9;
        this.showBanner(
          `Voyage rations low! Food ${Math.round(this.save.hunger)}% · Water ${Math.round(this.save.thirst)}%`,
          'danger',
          3.2,
        );
      }
    }
  }

  public toggleWalkShipDeck(): void {
    if (this.mode !== 'sail') return;
    this.walkingOnShip = !this.walkingOnShip;
    this.fpvPitch = 0;
    if (this.walkingOnShip) {
      this.shipDeckLocalX = 0;
      this.shipDeckLocalZ = -2.35;
      this.camYawOffset = 0;
      this.showBanner('Walking the deck — use joystick to explore', 'neutral', 2.0);
    } else {
      this.camYawOffset = 0;
      this.showBanner('Back at the helm', 'neutral', 1.6);
    }
    this.emitHud();
  }

  public chooseIslandArrival(islandId: string, mode: 'peaceful' | 'hostile' | 'earl' | 'cancel'): void {
    this.arrivalChoiceIslandId = null;
    if (mode === 'cancel') {
      this.emitHud();
      return;
    }
    this.islandPeaceful.set(islandId, mode === 'peaceful');
    this.landOnIsland(islandId, mode === 'earl', mode === 'peaceful');
  }

  public launchRaidOnCurrentIsland(): void {
    if (!this.activeIslandId || this.activeIslandId === 'skagen') return;
    const isl = this.islands.find((i) => i.def.id === this.activeIslandId);
    if (!isl) return;
    if (this.save.islands[isl.def.id].owner === 'player') return;
    this.islandPeaceful.set(isl.def.id, false);
    this.spawnPlayerCrewForRaid(isl);
    this.audio.playWarHorn();
    this.showBanner(`RAID LAUNCHED on ${isl.def.name}! Guards are hostile — plunder chests & take the banner!`, 'danger', 4.0);
    this.emitHud();
  }

  private lootHiddenShrine(islandId: string): void {
    const alreadyLooted = (this.save.lootedShrineIslandIds ?? []).includes(islandId);
    if (alreadyLooted) {
      this.prayAtShrine(islandId);
      return;
    }
    if (!this.save.lootedShrineIslandIds) this.save.lootedShrineIslandIds = [];
    this.save.lootedShrineIslandIds.push(islandId);
    if (islandId === 'skagen' && this.skagenShrineShard) {
      const mat = this.skagenShrineShard.material as THREE.MeshStandardMaterial;
      mat.color.setHex(0x38bdf8);
      mat.emissive.setHex(0x38bdf8);
    } else if (this.streamedShrine) {
      this.streamedShrine.looted = true;
      if (this.streamedShrine.shard) {
        const mat = this.streamedShrine.shard.material as THREE.MeshStandardMaterial;
        mat.color.setHex(0x38bdf8);
        mat.emissive.setHex(0x38bdf8);
      }
      if (this.streamedShrine.proxy?.userData?.interact) {
        this.streamedShrine.proxy.userData.interact.label = 'Island Shrine (Pray for Blessing)';
        this.streamedShrine.proxy.userData.interact.shortLabel = 'Pray';
        this.streamedShrine.proxy.userData.interact.action = 'pray_shrine';
      }
    }
    const isl = this.islands.find((i) => i.def.id === islandId);
    const tier = isl?.def.tier ?? 1;
    this.save.meteoricIron = (this.save.meteoricIron ?? 0) + 1;
    if (tier >= 2) this.save.runeSteel = (this.save.runeSteel ?? 0) + 1;
    if (tier >= 3) this.save.dragonBone = (this.save.dragonBone ?? 0) + 1;
    const bonusGold = 180 + tier * 140;
    this.save.gold += bonusGold;
    this.audio.playShrineChime();
    // Shrines NEVER grant Mythical 1/1 relics — only materials, gold & temporary blessings!
    this.showBanner(`Claimed ${isl?.def.name ?? 'Island'} Shrine! +${bonusGold}g & ancient materials`, 'gold', 3.4);
    this.prayAtShrine(islandId);
  }

  public prayAtShrine(islandId: string): void {
    const today = this.save.totalDaysPassed ?? 1;
    if (!this.save.blessedShrineDays) this.save.blessedShrineDays = {};
    if ((this.save.lastPrayDay ?? 0) >= today) {
      this.showBanner(
        `Already prayed today (${this.save.shrinePrayDays ?? 0}/28 days). Return tomorrow after dawn.`,
        'neutral',
        3.2,
      );
      return;
    }

    this.save.lastPrayDay = today;
    this.save.shrinePrayDays = (this.save.shrinePrayDays ?? 0) + 1;
    const daysTotal = this.save.shrinePrayDays;

    this.audio.playShrineChime();
    this.playerHp = this.playerMaxHp;
    this.playerStamina = this.playerMaxStamina;
    this.playerFocus = this.getMaxFocus();
    const pos = islandId === 'skagen' ? this.skagenShrinePos : (this.streamedShrine?.pos ?? this.playerPos);
    this.spawnParticles(pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0x7dd3fc, 16, 6.0, 0.9);

    const blessingPool: ShrineBlessingKind[] = ['harvest', 'calm_seas', 'fortune'];
    const hash = islandId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const chosen: ShrineBlessingKind = blessingPool[(hash + Math.floor(today)) % blessingPool.length];
    const bDef = SHRINE_BLESSING_DEFS[chosen];
    this.save.shrineBlessing = chosen;
    this.save.shrineBlessingUntilDay = today + bDef.durationDays;

    if ((this.save.blessedShrineDays[islandId] ?? 0) < today) {
      this.save.blessedShrineDays[islandId] = today;
      this.save.reputation = (this.save.reputation ?? 0) + 10;
    }

    if (daysTotal >= 28 && !this.save.magicScrollRevealed && !this.save.magicUnlocked) {
      this.save.magicScrollRevealed = true;
      if (this.magicScrollRig) {
        this.magicScrollRig.group.visible = true;
      }
      this.showBanner(
        `28-Day Pilgrimage Complete! A glowing Hidden Scroll appeared in the far northern ruins (near x:-18, z:-166).`,
        'gold',
        5.8,
      );
    } else if (!this.save.magicUnlocked) {
      this.showBanner(
        `${bDef.name} (${bDef.durationDays}d) · Pilgrimage ${daysTotal}/28 days · +10 Rep`,
        'gold',
        4.4,
      );
    } else {
      this.showBanner(`${bDef.name} (${bDef.durationDays}d) · ${bDef.description} · +10 Rep`, 'gold', 4.4);
    }
    this.persistSave();
    this.emitHud();
  }

  private landOnIsland(islandId: string, withEarl = false, peaceful = false): void {
    const isl = this.islands.find((i) => i.def.id === islandId);
    if (!isl) return;
    this.mode = 'land';
    this.walkingOnShip = false;
    this.activeIslandId = islandId;
    this.syncEagleVisuals();
    this.islandPeaceful.set(islandId, peaceful || this.save.islands[islandId].owner === 'player');
    this.arrivalChoiceIslandId = null;
    this.fishingState = 'idle';
    this.fishingTimer = 0;
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = false;
    this.tavernDineOpen = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.streamIslandTown(islandId);
    this.placingFurniture = null;
    this.ghostGroup.visible = false;
    this.playerShipSpeed = 0;
    this.playerPos.copy(isl.beachPos);
    this.playerVel.set(0, 0, 0);
    this.playerYaw = Math.atan2(isl.def.x - isl.beachPos.x, isl.def.z - isl.beachPos.z);
    this.playerRig.group.visible = this.cameraMode !== 'first';
    this.playerRig.setWeapon(this.weapon);
    this.playerRig.setShieldVisible(this.weapon === 'sword');
    this.fpvHands.setDrivingReins(false);
    this.fpvHands.setWeapon(this.weapon);
    this.fpvHands.group.visible = this.cameraMode === 'first';
    this.mounted = false;
    this.drivingWagon = false;
    this.playerHorseRig.group.visible = false;
    this.syncHorseMeshes();
    const activeId = this.save.activeHorseId ?? this.save.horses[0]?.id ?? null;
    const canShipCarryHorse = this.save.hasShip && this.save.shipLevel >= 2;
    let horseStayedHome = false;
    for (const h of this.horseEntities) {
      if (isl.def.isHome) {
        h.rig.group.visible = true;
        h.hitProxy.visible = true;
      } else if (h.id === activeId && canShipCarryHorse) {
        const bx = isl.beachPos.x + 2.6;
        const bz = isl.beachPos.z;
        h.pos.set(bx, islandHeightAt(isl.def, bx, bz), bz);
        h.yaw = this.playerYaw;
        h.rig.group.position.copy(h.pos);
        h.rig.group.rotation.y = h.yaw;
        h.hitProxy.position.set(h.pos.x, h.pos.y + 1.1, h.pos.z);
        h.rig.group.visible = true;
        h.hitProxy.visible = true;
      } else {
        if (h.id === activeId && !canShipCarryHorse) {
          this.returnHorseHome(h.id);
          horseStayedHome = true;
        }
        h.rig.group.visible = false;
        h.hitProxy.visible = false;
      }
    }
    if (horseStayedHome) {
      this.save.leadingHorseId = null;
      if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
    }

    this.spawnIslandGarrison(isl);
    const owner = this.save.islands[islandId].owner;
    if (!peaceful && owner !== 'player') {
      this.spawnPlayerCrewForRaid(isl);
      if (withEarl) {
        const earlSquad: MercType[] = ['shield', 'shield', 'berserker', 'archer'];
        earlSquad.forEach((t, idx) => {
          const offX = (idx - 1.5) * 2.3 + 4.2;
          const offZ = 2.6 + (idx % 2) * 1.6;
          const ux = isl.beachPos.x + offX;
          const uz = isl.beachPos.z + offZ;
          const u = this.createUnit('player', t, ux, uz, isl.def.id);
          u.holdPos.set(ux, islandHeightAt(isl.def, ux, uz), uz);
        });
      }
      this.audio.playWarHorn();
      this.showBanner(
        withEarl
          ? `Storming ${isl.def.name} with Earl Hakon & your crew!`
          : `Raiding ${isl.def.name}!`,
        'danger',
        3.2,
      );
    } else {
      if (owner === 'player') this.spawnPlayerCrewForRaid(isl);
      const horseNote = horseStayedHome ? ' (Horse stayed home — Skiff too small)' : '';
      this.showBanner(
        owner === 'player'
          ? `Arrived at ${isl.def.name}${horseNote}`
          : `Docked peacefully at ${isl.def.name} — guards are neutral.${horseNote}`,
        'neutral',
        3.4,
      );
    }
    this.emitHud();
  }

  public dockShipAtIsland(islandId: string): void {
    const isl = this.islands.find((i) => i.def.id === islandId);
    if (!isl) return;
    // Gently snap & align ship parallel to the dock pier and zero speed
    this.walkingOnShip = false;
    this.playerShipSpeed = 0;
    this.sailSteerSmooth = 0;
    this.sailLookOffset = 0;
    this.fishingState = 'idle';
    this.fishingTimer = 0;
    if (isl.def.isHome) {
      this.playerShipPos.set(-10, 0, 224.5);
      this.playerShipYaw = Math.PI * 0.5;
    } else {
      const dx = isl.dockPos.x - isl.def.x;
      const dz = isl.dockPos.z - isl.def.z;
      const outwardAngle = Math.atan2(dx, dz);
      this.playerShipPos.copy(isl.dockPos);
      this.playerShipYaw = outwardAngle + Math.PI * 0.5;
    }
    this.playerShip.group.position.copy(this.playerShipPos);
    this.playerShip.group.rotation.y = this.playerShipYaw;
    if (this.save.islands[islandId]?.owner === 'player') {
      this.playerShipHp = this.playerShipMaxHp;
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + 25);
      this.landOnIsland(islandId, false, true);
      this.showBanner(`Docked & moored at ${isl.def.name} (0 kn)`, 'gold', 2.8);
    } else {
      // Offer Peaceful Visit vs. Raid choice prompt!
      this.arrivalChoiceIslandId = islandId;
      this.showBanner(`Moored off ${isl.def.name} — choose how to go ashore.`, 'gold', 3.0);
    }
    this.persistSave();
    this.emitHud();
  }

  private getNearestMountableHorse(maxDist = 5.2): { id: string; dist: number } | null {
    if (this.mode !== 'land' || this.drivingWagon || !this.save.horses.length) return null;
    let best: { id: string; dist: number } | null = null;
    for (const ent of this.horseEntities) {
      if (!ent.hitProxy.visible) continue;
      if (ent.id === this.save.hitchedHorseId) continue;
      const dist = Math.hypot(ent.pos.x - this.playerPos.x, ent.pos.z - this.playerPos.z);
      if (dist <= maxDist && (!best || dist < best.dist)) {
        best = { id: ent.id, dist };
      }
    }
    return best;
  }

  private returnHorseHome(horseId: string): void {
    const hs = this.save.horses.find((x) => x.id === horseId);
    const ent = this.horseEntities.find((e) => e.id === horseId);
    if (!hs || !ent) return;
    const stallPos = this.getHorseStallPosition(hs.homeSlot);
    ent.pos.copy(stallPos);
    ent.yaw = 0;
    ent.rig.group.position.copy(stallPos);
    ent.rig.group.rotation.y = 0;
    ent.hitProxy.position.set(stallPos.x, stallPos.y + 1.1, stallPos.z);
    if (this.save.leadingHorseId === horseId) {
      this.save.leadingHorseId = null;
      if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
    }
  }

  private boardShip(): void {
    if (!this.save.hasShip) return;
    const onLowestShip = this.save.shipLevel <= 1;
    const hadHorseWithPlayer = Boolean(
      this.mounted || this.save.leadingHorseId || (this.activeIslandId && this.activeIslandId !== 'skagen' && this.save.horses.length > 0),
    );
    const returnedHorseId = this.save.leadingHorseId ?? this.save.activeHorseId ?? this.save.horses[0]?.id ?? null;
    this.mode = 'sail';
    this.walkingOnShip = false;
    this.mouseDownLeft = false;
    this.attackHoldActive = false;
    this.bowDrawPct = 0;
    this.shipFireTimer = Math.max(this.shipFireTimer, 0.35);
    this.activeIslandId = null;
    this.insideHouse = false;
    this.insideEarlHall = false;
    this.insideTavern = false;
    this.tavernDineOpen = false;
    if (this.houseInterior) this.houseInterior.group.visible = false;
    if (this.earlHallInterior) this.earlHallInterior.group.visible = false;
    if (this.tavernInterior) this.tavernInterior.group.visible = false;
    this.placingFurniture = null;
    this.talkingNpcId = null;
    this.ghostGroup.visible = false;
    if (this.drivingWagon) {
      this.drivingWagon = false;
      this.fpvHands?.setDrivingReins(false);
    }
    this.mounted = false;
    if (onLowestShip && hadHorseWithPlayer && returnedHorseId) {
      this.returnHorseHome(returnedHorseId);
      if (this.save.leadingHorseId) {
        this.save.leadingHorseId = null;
        if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
      }
      this.showBanner('Your horse cannot fit on the Skiff and returned home to Skagen.', 'neutral', 3.4);
      this.persistSave();
    }
    this.fpvHands.group.visible = false;
    this.playerRig.group.visible = false;
    this.playerHorseRig.group.visible = false;
    for (const h of this.horseEntities) {
      h.rig.group.visible = false;
      h.hitProxy.visible = false;
    }
    for (let i = this.units.length - 1; i >= 0; i--) {
      if (this.units[i].faction === 'player') this.removeUnitAt(i);
    }
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + 20);
    this.audio.playSplash();
    this.emitHud();
  }

  private mountHorse(horseId: string): void {
    const h = this.save.horses.find((x) => x.id === horseId);
    if (!h || this.mode !== 'land') return;
    if (this.getHitchedHorseIds().includes(horseId)) {
      this.toggleDriveWagon();
      return;
    }
    const ent = this.horseEntities.find((e) => e.id === horseId);
    if (!ent || !ent.hitProxy.visible) {
      this.showBanner(`${h.name} is not nearby.`, 'neutral', 1.8);
      return;
    }
    const dist = Math.hypot(ent.pos.x - this.playerPos.x, ent.pos.z - this.playerPos.z);
    if (dist > 5.2) {
      this.showBanner(`Walk closer to ${h.name} to mount.`, 'neutral', 1.8);
      return;
    }
    this.save.activeHorseId = horseId;
    h.returningHome = false;
    if (this.save.leadingHorseId === horseId) {
      this.save.leadingHorseId = null;
      if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
    }
    this.drivingWagon = false;
    this.mounted = true;
    this.fpvHands?.setDrivingReins(false);
    this.fpvHands?.setWeapon(this.weapon);
    this.playerPos.copy(ent.pos);
    this.playerYaw = ent.yaw;
    this.fpvPitch = 0;
    this.fpvTilt = 0;
    this.showBanner(`Mounted ${h.name}`, 'neutral', 1.8);
    this.emitHud();
  }

  public releaseLeadingHorse(): void {
    if (!this.save.leadingHorseId) return;
    const h = this.save.horses.find((x) => x.id === this.save.leadingHorseId);
    const ent = this.horseEntities.find((e) => e.id === this.save.leadingHorseId);
    if (h && ent) {
      h.stayX = ent.pos.x;
      h.stayZ = ent.pos.z;
      h.stayYaw = ent.yaw;
      h.returningHome = false;
    }
    this.save.leadingHorseId = null;
    if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
    this.showBanner(`Tied & released ${h?.name ?? 'horse'} — stays here until told Go Home`, 'neutral', 2.2);
    this.persistSave();
    this.emitHud();
  }

  public sendHorseHome(horseId?: string): void {
    const targetId =
      horseId ??
      this.save.leadingHorseId ??
      (this.mounted ? this.save.activeHorseId : null) ??
      this.getNearestMountableHorse(8)?.id ??
      this.save.activeHorseId ??
      this.save.horses[0]?.id;
    if (!targetId) return;
    const h = this.save.horses.find((x) => x.id === targetId);
    if (!h) return;
    if (this.save.hitchedHorseId === targetId) {
      this.showBanner(`Unhitch ${h.name} from the wagon before sending home.`, 'neutral', 2.2);
      return;
    }
    if (this.mounted && this.save.activeHorseId === targetId) {
      this.mounted = false;
    }
    if (this.save.leadingHorseId === targetId) {
      this.save.leadingHorseId = null;
      if (this.leadRopeMesh) this.leadRopeMesh.visible = false;
    }
    h.stayX = undefined;
    h.stayZ = undefined;
    h.stayYaw = undefined;
    h.returningHome = true;
    this.showBanner(`Sent ${h.name} home to Skagen stable.`, 'neutral', 2.4);
    this.persistSave();
    this.emitHud();
  }

  public leadHitchedHorseFromWagon(): void {
    const hid = this.save.hitchedHorseId ?? this.save.activeHorseId ?? this.save.horses[0]?.id;
    if (!hid) return;
    this.toggleLeadHorse(hid);
  }

  private toggleLeadHorse(horseId: string): void {
    if (this.save.leadingHorseId === horseId) {
      this.releaseLeadingHorse();
      return;
    }
    this.save.leadingHorseId = horseId;
    this.mounted = false;
    if (this.drivingWagon) {
      this.drivingWagon = false;
      this.playerPos.set(
        this.wagonPos.x + Math.cos(this.wagonYaw) * 2.25,
        this.wagonPos.y,
        this.wagonPos.z - Math.sin(this.wagonYaw) * 2.25,
      );
      this.playerYaw = this.wagonYaw;
    }
    this.fpvHands?.setDrivingReins(false);
    this.fpvHands?.setWeapon(this.weapon);
    const h = this.save.horses.find((x) => x.id === horseId);
    const isHitched = this.save.hitchedHorseId === horseId && (this.save.wagonTier ?? 0) > 0;
    this.showBanner(
      isHitched
        ? `Leading ${h?.name ?? 'horse'} & hitched wagon by rope`
        : `Leading ${h?.name ?? 'horse'} by rope — tap Release to tie anywhere`,
      'gold',
      2.6,
    );
    this.persistSave();
    this.emitHud();
  }

  private getHitchedHorseIds(): string[] {
    if (!Array.isArray(this.save.hitchedHorseIds)) {
      this.save.hitchedHorseIds = this.save.hitchedHorseId ? [this.save.hitchedHorseId] : [];
    }
    this.save.hitchedHorseIds = this.save.hitchedHorseIds.filter((id) =>
      this.save.horses.some((h) => h.id === id),
    ).slice(0, MAX_HITCHED_HORSES);
    this.save.hitchedHorseId = this.save.hitchedHorseIds[0] ?? null;
    return this.save.hitchedHorseIds;
  }

  private getHitchFormationOffset(idx: number, count: number): { side: number; fwd: number } {
    if (count <= 1) return { side: 0, fwd: 4.05 };
    if (count === 2) return { side: idx === 0 ? -0.92 : 0.92, fwd: 4.05 };
    if (count === 3) {
      if (idx === 0) return { side: -0.92, fwd: 4.05 };
      if (idx === 1) return { side: 0.92, fwd: 4.05 };
      return { side: 0, fwd: 7.05 };
    }
    if (idx === 0) return { side: -0.92, fwd: 4.05 };
    if (idx === 1) return { side: 0.92, fwd: 4.05 };
    if (idx === 2) return { side: -0.92, fwd: 7.05 };
    return { side: 0.92, fwd: 7.05 };
  }

  private updateDynamicRopeMesh(mesh: THREE.Mesh, start: THREE.Vector3, end: THREE.Vector3, sag: number, radius: number): void {
    const geo = mesh.geometry as THREE.BufferGeometry;
    const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
    const segs = 8;
    const radSegs = 5;
    this._ropeDir.subVectors(end, start);
    if (this._ropeDir.lengthSq() < 0.001) {
      mesh.visible = false;
      return;
    }
    this._ropeDir.normalize();
    this._ropeSide.crossVectors(this._ropeDir, this._ropeUp);
    if (this._ropeSide.lengthSq() < 0.0001) this._ropeSide.set(1, 0, 0);
    this._ropeSide.normalize();
    this._ropeNormal.crossVectors(this._ropeSide, this._ropeDir).normalize();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const catenary = -Math.sin(t * Math.PI) * sag;
      const cx = THREE.MathUtils.lerp(start.x, end.x, t);
      const cy = THREE.MathUtils.lerp(start.y, end.y, t) + catenary;
      const cz = THREE.MathUtils.lerp(start.z, end.z, t);
      for (let j = 0; j <= radSegs; j++) {
        const ang = (j / radSegs) * Math.PI * 2;
        const ca = Math.cos(ang) * radius;
        const sa = Math.sin(ang) * radius;
        const vi = i * (radSegs + 1) + j;
        posAttr.setXYZ(
          vi,
          cx + this._ropeSide.x * ca + this._ropeNormal.x * sa,
          cy + this._ropeSide.y * ca + this._ropeNormal.y * sa,
          cz + this._ropeSide.z * ca + this._ropeNormal.z * sa,
        );
      }
    }
    posAttr.needsUpdate = true;
    geo.computeVertexNormals();
    mesh.visible = true;
  }

  public hitchLeadingHorseToWagon(horseIdOverride?: string): void {
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner('Buy a wagon from Gunnar first!', 'danger', 2.4);
      return;
    }
    const hid = horseIdOverride ?? this.save.leadingHorseId ?? this.save.activeHorseId ?? this.save.horses[0]?.id;
    const h = this.save.horses.find((x) => x.id === hid);
    if (!h) {
      this.showBanner('Buy a horse first!', 'danger', 2.4);
      return;
    }
    const ids = this.getHitchedHorseIds();
    if (ids.includes(h.id)) {
      this.showBanner(`${h.name} is already hitched to the wagon!`, 'neutral', 2.0);
      return;
    }
    if (ids.length >= MAX_HITCHED_HORSES) {
      this.showBanner(`Wagon team full (${MAX_HITCHED_HORSES}/${MAX_HITCHED_HORSES} horses)! Unhitch one first.`, 'danger', 2.6);
      return;
    }
    ids.push(h.id);
    this.save.hitchedHorseIds = ids;
    this.save.hitchedHorseId = ids[0];
    this.save.activeHorseId = h.id;
    if (this.save.leadingHorseId === h.id) this.save.leadingHorseId = null;
    this.mounted = false;
    if (ids.length === 1) {
      this.hitchedHorseYaw = this.wagonYaw;
      this.hitchedHorsePos.set(
        this.wagonPos.x + Math.sin(this.wagonYaw) * 4.05,
        this.wagonPos.y,
        this.wagonPos.z + Math.cos(this.wagonYaw) * 4.05,
      );
    }
    this.audio.playHit(false);
    const { speedMult } = this.getWagonTeamPower(ids);
    this.showBanner(`Hitched ${h.name} (${ids.length}/${MAX_HITCHED_HORSES} horses · ${speedMult.toFixed(1)}× speed)! Look at wagon to drive.`, 'gold', 2.8);
    this.persistSave();
    this.emitHud();
  }

  private getWagonTeamPower(teamIds: string[]): { power: number; speedMult: number; count: number } {
    if (teamIds.length === 0) return { power: 0, speedMult: 0, count: 0 };
    const cares = teamIds
      .map((id) => {
        const h = this.save.horses.find((x) => x.id === id);
        return h ? THREE.MathUtils.clamp(Math.min(h.water, h.feed) / 100, 0, 1) : 0.7;
      })
      .sort((a, b) => b - a);
    // Healthiest horse leads (0.62..1.00); each additional hitched horse strictly adds hauling power (+0.28..+0.38)
    let power = 0.62 + 0.38 * cares[0];
    for (let i = 1; i < cares.length; i++) {
      power += 0.28 + 0.1 * cares[i];
    }
    return { power, speedMult: power, count: cares.length };
  }

  public unhitchHorseFromWagon(horseIdOverride?: string): void {
    const ids = this.getHitchedHorseIds();
    if (ids.length === 0) return;
    const targetId = horseIdOverride && ids.includes(horseIdOverride) ? horseIdOverride : ids[ids.length - 1];
    const h = this.save.horses.find((x) => x.id === targetId);
    const nextIds = ids.filter((id) => id !== targetId);
    this.save.hitchedHorseIds = nextIds;
    this.save.hitchedHorseId = nextIds[0] ?? null;
    if (nextIds.length === 0) {
      this.drivingWagon = false;
      this.mounted = false;
      this.fpvHands?.setDrivingReins(false);
      this.fpvHands?.setWeapon(this.weapon);
      for (const m of this.wagonReinMeshes) m.visible = false;
    }
    const ent = this.horseEntities.find((e) => e.id === targetId);
    if (ent) {
      ent.pos.set(
        this.wagonPos.x + Math.cos(this.wagonYaw) * (2.5 + nextIds.length * 0.4),
        this.wagonPos.y,
        this.wagonPos.z - Math.sin(this.wagonYaw) * (2.5 + nextIds.length * 0.4),
      );
      ent.rig.group.position.copy(ent.pos);
      if (h) {
        h.stayX = ent.pos.x;
        h.stayZ = ent.pos.z;
        h.stayYaw = ent.yaw;
        h.returningHome = false;
      }
    }
    this.audio.playHit(false);
    const { speedMult } = this.getWagonTeamPower(nextIds);
    this.showBanner(
      nextIds.length > 0
        ? `Unhitched ${h?.name ?? 'horse'} (${nextIds.length}/${MAX_HITCHED_HORSES} left · ${speedMult.toFixed(1)}× speed)`
        : `Unhitched ${h?.name ?? 'horse'} — stays here until told Go Home`,
      'neutral',
      2.4,
    );
    this.persistSave();
    this.emitHud();
  }

  public unhitchAllHorsesFromWagon(): void {
    const ids = [...this.getHitchedHorseIds()];
    for (const id of ids) this.unhitchHorseFromWagon(id);
  }

  public stepDownFromWagon(): void {
    if (!this.drivingWagon) return;
    this.drivingWagon = false;
    this.mounted = false;
    this.fpvHands?.setDrivingReins(false);
    this.fpvHands?.setWeapon(this.weapon);
    this.playerPos.set(
      this.wagonPos.x + Math.cos(this.wagonYaw) * 2.4,
      this.wagonPos.y,
      this.wagonPos.z - Math.sin(this.wagonYaw) * 2.4,
    );
    this.showBanner('Stepped down from wagon seat', 'neutral', 1.8);
    this.emitHud();
  }

  private toggleDriveWagon(): void {
    if (this.drivingWagon) {
      this.stepDownFromWagon();
      return;
    }
    if ((this.save.wagonTier ?? 0) <= 0) {
      this.showBanner('Buy a wagon from Gunnar first!', 'danger', 2.4);
      return;
    }
    if (!this.save.hitchedHorseId) {
      if (this.save.leadingHorseId) {
        this.hitchLeadingHorseToWagon();
      } else {
        this.showBanner('Lead a horse to the wagon first to hitch it!', 'neutral', 2.6);
      }
      return;
    }
    this.drivingWagon = true;
    this.mounted = false;
    this.playerYaw = this.wagonYaw;
    this.playerPos.copy(this.wagonPos);
    this.fpvHands?.setDrivingReins(true);
    this.showBanner('Driving hitched wagon — steer with WASD or joystick', 'gold', 2.6);
    this.emitHud();
  }

  private toggleMount(): void {
    if (this.mode !== 'land') return;
    if (this.drivingWagon) {
      this.toggleDriveWagon();
      return;
    }
    if (!this.save.horses.length) return;
    if (this.mounted) {
      this.mounted = false;
      const ent = this.horseEntities.find((e) => e.id === this.save.activeHorseId);
      const h = this.save.horses.find((x) => x.id === this.save.activeHorseId);
      if (ent) {
        ent.pos.set(
          this.playerPos.x + Math.cos(this.playerYaw) * 1.9,
          this.playerPos.y,
          this.playerPos.z - Math.sin(this.playerYaw) * 1.9,
        );
        ent.yaw = this.playerYaw;
        ent.rig.group.position.copy(ent.pos);
        ent.rig.group.rotation.y = ent.yaw;
        ent.hitProxy.visible = true;
        if (h) {
          h.stayX = ent.pos.x;
          h.stayZ = ent.pos.z;
          h.stayYaw = ent.yaw;
          h.returningHome = false;
        }
      }
      this.showBanner(`Dismounted ${h?.name ?? 'horse'} — stays here until told Go Home`, 'neutral', 2.0);
    } else {
      const nearest = this.getNearestMountableHorse(5.2);
      if (!nearest) {
        this.showBanner('Stand closer to your horse to mount.', 'neutral', 1.8);
        return;
      }
      this.mountHorse(nearest.id);
      return;
    }
    this.emitHud();
  }

  private claimIsland(islandId: string): void {
    const isl = this.islands.find((i) => i.def.id === islandId);
    if (!isl) return;
    const s = this.save.islands[islandId];
    if (s.owner === 'player') return;
    const aliveEnemies = this.units.filter((u) => u.islandId === islandId && u.faction !== 'player' && !u.dead).length;
    if (aliveEnemies > 0) {
      this.showBanner(`Defeat remaining ${aliveEnemies} defenders first`, 'danger', 2.2);
      return;
    }
    const prevTier = computeTier(this.save);
    s.owner = 'player';
    this.save.raidsWon++;
    const bonusGold = isl.def.tier * 135;
    const bonusRenown = isl.def.tier * 65;
    this.save.gold += bonusGold;
    this.save.renown += bonusRenown;
    this.addReputation(12000 * isl.def.tier, `Captured ${isl.def.name}`);
    this.awardBattleXp(24 + isl.def.tier * 10, `${isl.def.name} Captured`);
    isl.banner.setOwner('player');
    this.spawnParticles(isl.bannerPos.clone().add(new THREE.Vector3(0, 6, 0)), 0xf2c14e, 18, 9, 1.3);
    this.audio.playVictoryFanfare();

    const newTier = computeTier(this.save);
    if (newTier !== prevTier) {
      this.recomputePlayerStats();
      this.playerHp = this.playerMaxHp;
      this.showBanner(`Promoted to ${newTier}! ${isl.def.name} claimed (+${bonusGold}g)`, 'gold', 4.4);
    } else {
      this.showBanner(`${isl.def.name} is yours! (+${bonusGold}g)`, 'gold', 3.8);
    }
    if (newTier === 'King' && !this.save.kingAchieved) {
      this.save.kingAchieved = true;
      this.phase = 'victory';
    }
    this.persistSave();
    this.emitHud();
  }

  // ---- COMBAT (UNITS + WILD ANIMALS) ----
  private playerAttack(options?: { drawPower?: number; isHeavy?: boolean }): void {
    if (this.weapon === 'unarmed' && this.holdingTorch !== 'none' && !this.torchPlanted) {
      this.performTorchAttack();
      return;
    }
    if (this.playerAttackTimer > 0) return;
    const def = WEAPONS[this.weapon];
    const { total } = this.getEffectiveStats();
    const masterySword = this.save.mastery?.sword ?? 1;
    const masteryArchery = this.save.mastery?.archery ?? 1;
    const isHeavy = Boolean(options?.isHeavy && this.weapon !== 'bow' && this.weapon !== 'unarmed');
    const drawPower = THREE.MathUtils.clamp(options?.drawPower ?? 0.55, 0.32, 1.0);

    if (this.weapon === 'bow') {
      const arrows = this.save.inventory.arrows ?? 0;
      if (arrows <= 0) {
        this.showBanner('Out of arrows! Retrieve stuck arrows or buy more at the Blacksmith.', 'danger', 2.4);
        return;
      }
      this.save.inventory.arrows = arrows - 1;
      const equippedCrafted = this.save.equippedCraftedId
        ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId && c.weaponType === 'bow')
        : undefined;
      const rDef = WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted?.rarity)];
      const perk: UniquePerkId | undefined = equippedCrafted?.uniquePerk;
      const quickMult = perk === 'quick_draw' ? 0.78 : 1.0;

      const spdRecovery = Math.max(0.55, (1 - Math.max(0, total.spd - 10) * 0.008 - (masteryArchery - 1) * 0.0022) / rDef.attackSpeedMult);
      this.playerAttackTimer = def.cooldown * spdRecovery * quickMult;
      this.playerSwingAnim = 1.0;
      this.bowLastShotPower = drawPower;
      this.bowTwangTimer = 1.0;
      this.bowReloadTimer = 0;
      this.bowReloadActive = this.save.inventory.arrows > 0;
      this.bowNockSfxPlayed = false;
      this.audio.playBowShot(drawPower);
      this.fpvPunchZ += -0.02 - drawPower * 0.03;
      this.fpvPunchPitch += 0.012 + drawPower * 0.02;

      const baseDmg = equippedCrafted ? equippedCrafted.damage : def.damage;
      const dexDmgMult = 1 + Math.max(0, total.dex - 10) * 0.015;
      const archMult = 1 + (masteryArchery - 1) * 0.014;
      const powerMult = 0.42 + drawPower * 1.08;
      const critChance = Math.min(0.55, 0.06 + rDef.critBonus + Math.max(0, total.dex - 10) * 0.008 + (masteryArchery - 1) * 0.003);
      const isCrit = Math.random() < critChance;
      const critMult = isCrit ? 1.45 + (masteryArchery - 1) * 0.008 : 1.0;

      const isUllrBow = equippedCrafted?.relicId === 'bow_of_ullr' && !equippedCrafted.sealed;
      if (isUllrBow) {
        this.playerAttackTimer *= 0.68;
      }
      // True FPV camera aim direction converging cleanly from bow rest onto center crosshair
      this.camera.getWorldDirection(_vecA);
      const swayBase = Math.max(0.0012, (0.016 - masteryArchery * 0.00015) * (1 - drawPower * 0.55));
      const swayAmt = isUllrBow ? swayBase * 0.1 : swayBase;
      _vecA.x += (Math.random() - 0.5) * swayAmt;
      _vecA.y += (Math.random() - 0.5) * swayAmt + (isUllrBow ? 0 : 0.028 * (1 - drawPower * 0.35) * rDef.bowGravityMult);
      _vecA.z += (Math.random() - 0.5) * swayAmt;
      _vecA.normalize();

      const arrowSpeed = (16 + drawPower * 42) * rDef.bowSpeedMult * (isUllrBow ? 1.25 : 1.0);
      const arrowGravity = isUllrBow
        ? 0.0
        : Math.max(2.4, (19.5 - drawPower * 7.5 - (masteryArchery - 1) * 0.045) * rDef.bowGravityMult);
      // Spawn cleanly from the FPV bow rest so the arrow leaps visibly out toward the crosshair target
      const targetPt = this.camera.position.clone().addScaledVector(_vecA, 28);
      const origin = this.camera.position.clone().addScaledVector(_vecA, 0.92);
      if (this.fpvHands.bowGroup.visible) {
        this.fpvHands.bowArrow.getWorldPosition(_vecB);
        origin.lerp(_vecB, 0.48);
      }
      const shotDir = targetPt.sub(origin).normalize();
      const bowDurMult = equippedCrafted
        ? getWeaponDurabilityDamageMult(equippedCrafted.durability ?? rDef.durability, equippedCrafted.maxDurability ?? rDef.durability)
        : 1.0;
      const finalDmg = Math.round(
        baseDmg * bowDurMult * (1 + (this.save.weaponLevel - 1) * 0.22 + this.save.damageBonus) * dexDmgMult * archMult * powerMult * critMult,
      );
      const activeArrow: ArrowType = (() => {
        const sel = this.save.selectedArrowType ?? 'standard';
        if (sel !== 'standard' && (this.save.specialArrows?.[sel] ?? 0) > 0) return sel;
        return 'standard';
      })();
      if (activeArrow !== 'standard') {
        if (!this.save.specialArrows) this.save.specialArrows = {};
        this.save.specialArrows[activeArrow] = Math.max(0, (this.save.specialArrows[activeArrow] ?? 0) - 1);
        if ((this.save.specialArrows[activeArrow] ?? 0) <= 0) {
          this.save.selectedArrowType = 'standard';
        }
      }
      const arrowDef = ARROW_TYPE_DEFS[activeArrow];
      let fireShot = false;
      if (this.arrowIgnited) {
        fireShot = true;
        this.arrowIgnited = false;
        this.arrowIgnitingTimer = 0;
        this.fpvHands.bowArrowFlame.setVisible(false);
      }
      const arrowDamage = Math.round(finalDmg * arrowDef.dmgMult * (fireShot ? 2.2 : 1));
      this.spawnArrow(origin, shotDir.multiplyScalar(arrowSpeed), 'player', arrowDamage, {
        gravity: arrowGravity,
        isPlayerShot: true,
        drawPower,
        life: (2.8 + drawPower * 1.1) * rDef.bowRangeMult,
        bleed: perk === 'bleed',
        isFireArrow: fireShot,
        isUllrShot: isUllrBow,
        arrowType: activeArrow,
      });
      this.applyEquippedWeaponWear(1);
      this.emitHud();
      return;
    }

    const equippedCrafted = this.save.equippedCraftedId
      ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId && c.weaponType === this.weapon)
      : undefined;
    const rDef = WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted?.rarity)];
    const perk: UniquePerkId | undefined = equippedCrafted?.uniquePerk;

    // Melee stamina check (heavy cleave costs more stamina, light slashes cheaper with DEX/Sword Mastery)
    const swordSpeedBonus = Math.min(0.28, (masterySword - 1) * 0.003);
    const spdRecovery = Math.max(0.48, (1 - Math.max(0, total.spd - 10) * 0.008 - swordSpeedBonus) / rDef.attackSpeedMult);
    const baseStam = isHeavy ? 26 : this.weapon === 'axe' ? 16 : 9;
    const stamCost = Math.max(5, Math.round(baseStam * (1 - Math.min(0.32, (masterySword - 1) * 0.0032))));
    if (this.playerStamina < stamCost && this.weapon !== 'unarmed') {
      this.showBanner('Low stamina — catch your breath!', 'neutral', 1.2);
      return;
    }
    this.playerStamina = Math.max(0, this.playerStamina - stamCost);

    this.swordComboStep = isHeavy ? 0 : (this.swordComboStep + 1) % 3;
    this.swordComboResetTimer = 1.25;
    this.playerAttackTimer = def.cooldown * spdRecovery * (isHeavy ? 1.28 : 0.9) * (perk === 'quick_draw' ? 0.85 : 1.0);
    this.playerSwingAnim = 1.0;

    const strDmgMult = 1 + Math.max(0, total.str - 10) * 0.022;
    const swordMasteryMult = 1 + (masterySword - 1) * 0.015;
    const critChance = Math.min(0.55, 0.06 + rDef.critBonus + Math.max(0, total.dex - 10) * 0.008 + (masterySword - 1) * 0.002);
    const isCrit = Math.random() < critChance;
    const critMult = isCrit ? 1.45 : 1.0;
    const heavyMult = isHeavy ? 1.72 : this.swordComboStep === 2 ? 1.18 : 1.0;
    const armorPen = Math.min(0.75, (masterySword - 1) * 0.0055 + rDef.armorPenBonus);
    const baseDmg = equippedCrafted ? equippedCrafted.damage : def.damage;
    const meleeDurMult = equippedCrafted
      ? getWeaponDurabilityDamageMult(equippedCrafted.durability ?? rDef.durability, equippedCrafted.maxDurability ?? rDef.durability)
      : 1.0;

    this.audio.playSwordSwing(this.weapon === 'axe' || isHeavy);
    const dmgScale =
      meleeDurMult *
      (1 + (this.save.weaponLevel - 1) * 0.24 + this.save.damageBonus) *
      strDmgMult *
      swordMasteryMult *
      critMult *
      heavyMult *
      (this.mounted ? def.horseBonus : 1);
    const dmg = Math.round(baseDmg * dmgScale);
    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);

    const equippedRelicId = equippedCrafted && !equippedCrafted.sealed ? equippedCrafted.relicId : undefined;
    const isGungnirHit = equippedRelicId === 'gungnir';
    const isLaevateinnHit = equippedRelicId === 'laevateinn';
    const effectiveArmorPen = isGungnirHit ? 1.0 : armorPen;
    let hitAny = false;
    for (const u of this.units) {
      if (u.faction === 'player' || u.dead) continue;
      const dx = u.pos.x - this.playerPos.x;
      const dz = u.pos.z - this.playerPos.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > def.range + (isHeavy ? 1.05 : 0.7)) continue;
      const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
      if (dot < Math.cos(def.arc + (isHeavy ? 0.18 : 0))) continue;
      hitAny = true;
      this.combatMeleeHits++;
      this.damageUnit(
        u,
        dmg,
        new THREE.Vector3(dx, 0.3, dz).normalize(),
        def.knockback * (isHeavy ? 1.55 : 1),
        def.breaksShield || isHeavy || perk === 'shield_break' || isGungnirHit,
        { armorPen: effectiveArmorPen, isHeavy, isHeadshot: isCrit && isHeavy, sourceWeapon: this.weapon, bleed: perk === 'bleed' },
      );
      if (isLaevateinnHit && !u.dead) {
        u.burnTimer = 4.5;
        u.burnTickTimer = 0.65;
        this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), 0xff4500, 8, 4.5, 0.55);
      }
      this.spawnMeleeImpactSparks(
        u.pos.clone().add(new THREE.Vector3(0, 1.3, 0)),
        isLaevateinnHit ? 'fire' : isHeavy || this.weapon === 'axe' ? 'heavy' : 'steel',
      );
    }

      const hitUnits = this.units.filter((u) => {
        if (u.dead || u.faction === 'player') return false;
        const dx = u.pos.x - this.playerPos.x;
        const dz = u.pos.z - this.playerPos.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        return dist <= def.range + 0.9 && (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist) >= Math.cos(def.arc + 0.25);
      });
      for (const u of hitUnits) {
        if ((u.frozenTimer ?? 0) > 0) {
          u.frozenTimer = 0;
          const shatterDmg = Math.round(dmg * 2 + 45);
          this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), 0x7dd3fc, 16, 8.5, 0.75);
          this.audio.playShieldBreak();
          this.showBanner(`ICE SHATTER! ${shatterDmg} dmg`, 'gold', 1.6);
          const dx = u.pos.x - this.playerPos.x;
          const dz = u.pos.z - this.playerPos.z;
          this.damageUnit(u, shatterDmg - dmg, new THREE.Vector3(dx, 0.3, dz).normalize(), 9, false, { armorPen: 0.7, isHeavy: true });
        }
      }
      for (const a of this.animals) {
        if (a.dead) continue;
        const dx = a.pos.x - this.playerPos.x;
        const dz = a.pos.z - this.playerPos.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist > def.range + 0.95) continue;
        const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
        if (dot < Math.cos(def.arc + 0.22)) continue;
        hitAny = true;
        this.combatMeleeHits++;
        if ((a.frozenTimer ?? 0) > 0) {
          a.frozenTimer = 0;
          const shatterDmg = Math.round(dmg * 2 + 45);
          this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0x7dd3fc, 16, 8.5, 0.75);
          this.audio.playShieldBreak();
          this.showBanner(`ICE SHATTER! ${shatterDmg} dmg`, 'gold', 1.6);
          this.damageAnimal(a, shatterDmg, new THREE.Vector3(dx, 0.15, dz).normalize());
        } else {
          this.damageAnimal(a, dmg, new THREE.Vector3(dx, 0.15, dz).normalize());
        }
        this.spawnMeleeImpactSparks(
          a.pos.clone().add(new THREE.Vector3(0, 0.95, 0)),
          isLaevateinnHit ? 'fire' : isHeavy || this.weapon === 'axe' ? 'heavy' : 'steel',
        );
      }

      if (this.inCave) {
        for (const cb of this.caveBeasts) {
          if (cb.dead) continue;
          const dx = cb.pos.x - this.playerPos.x;
          const dz = cb.pos.z - this.playerPos.z;
          const dist = Math.sqrt(dx * dx + dz * dz);
          if (dist > def.range + (cb.isBoss ? 2.4 : 1.45)) continue;
          const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
          if (dot < Math.cos(def.arc + 0.35)) continue;
          hitAny = true;
          this.combatMeleeHits++;
          if ((cb.frozenTimer ?? 0) > 0) {
            cb.frozenTimer = 0;
            const shatterDmg = Math.round(dmg * 2 + 45);
            this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0x7dd3fc, 20, 9.5, 0.85);
            this.audio.playShieldBreak();
            this.showBanner(`ICE SHATTER! ${shatterDmg} dmg`, 'gold', 1.8);
            this.damageCaveBeast(cb, shatterDmg, new THREE.Vector3(dx, 0.15, dz).normalize(), this.holdingTorch === 'lit' || isLaevateinnHit);
          } else {
            this.damageCaveBeast(cb, dmg, new THREE.Vector3(dx, 0.15, dz).normalize(), this.holdingTorch === 'lit' || isLaevateinnHit);
          }
          this.spawnMeleeImpactSparks(
            cb.pos.clone().add(new THREE.Vector3(0, 1.6, 0)),
            this.holdingTorch === 'lit' || isLaevateinnHit ? 'fire' : 'steel',
          );
        }
      // Bonus lightning strike chance when swinging Mjolnir
      if (this.isMjolnirEquipped() && this.mjolnirLightningCd <= 0 && hitAny) {
        this.triggerMjolnirLightning();
      }
    }

    if (hitAny) {
      const heavyStrike = isHeavy || this.weapon === 'axe';
      const isSpear = this.weapon === 'spear';
      this.addShake(heavyStrike ? 0.54 : isSpear ? 0.34 : 0.28, heavyStrike ? 0.17 : 0.14);
      this.hitstopTimer = Math.max(this.hitstopTimer, heavyStrike ? 0.056 : isSpear ? 0.044 : 0.036);
      this.fpvPunchZ += isSpear ? -0.14 : -0.07;
      this.fpvPunchPitch += heavyStrike ? -0.045 : isSpear ? -0.025 : -0.018;
      this.fpvPunchYaw += this.swordComboStep === 1 ? -0.026 : 0.026;
      if (this.weapon === 'sword' || this.weapon === 'axe') {
        this.grantMasteryXp('sword', isHeavy ? 8 : 4);
      }
      this.applyEquippedWeaponWear(1);
    } else if (this.weapon === 'spear') {
      // Crisp forward reach impulse even on a whiffed spear thrust
      this.fpvPunchZ += -0.055;
      this.fpvPunchPitch += -0.012;
    }
  }

  private spawnMeleeImpactSparks(pos: THREE.Vector3, kind: 'steel' | 'fire' | 'heavy'): void {
    if (kind === 'fire') {
      this.spawnParticles(pos, 0xffa62b, 10, 6.2, 0.5);
      this.spawnParticles(pos, 0xff4500, 8, 4.8, 0.62);
      this.spawnParticles(pos, 0xfff3b0, 4, 3.6, 0.3);
    } else if (kind === 'heavy') {
      this.spawnParticles(pos, 0xffd27a, 9, 6.8, 0.42);
      this.spawnParticles(pos, 0xffffff, 5, 5.2, 0.25);
    } else {
      this.spawnParticles(pos, 0xfff0c8, 7, 5.8, 0.35);
      this.spawnParticles(pos, 0xbfdfff, 4, 4.5, 0.24);
    }
  }

  public performTorchAttack(): void {
    this.audio.unlock();
    if (this.phase !== 'playing' || this.mode !== 'land') return;
    if (this.holdingTorch === 'none' || this.torchPlanted) {
      this.showBanner('Hold an unplanted Fire Torch first!', 'neutral', 1.8);
      return;
    }
    if (this.torchAttackTimer > 0) return;
    const isLit = this.holdingTorch === 'lit';
    const stamCost = 8;
    if (this.playerStamina < stamCost) {
      this.showBanner('Low stamina — catch your breath!', 'neutral', 1.2);
      return;
    }
    this.playerStamina = Math.max(0, this.playerStamina - stamCost);
    this.torchAttackTimer = isLit ? 0.52 : 0.48;
    this.torchSwingAnim = 1.0;
    this.torchComboDir = this.torchComboDir === 1 ? -1 : 1;

    this.audio.playSwordSwing(false);
    if (isLit) this.audio.playBellows();
    this.fpvPunchZ += -0.06;
    this.fpvPunchPitch += -0.02;
    this.fpvPunchYaw += this.torchComboDir * 0.028;

    const { total } = this.getEffectiveStats();
    const masterySword = this.save.mastery?.sword ?? 1;
    const strMult = 1 + Math.max(0, total.str - 10) * 0.022;
    const baseDmg = isLit ? 22 : 11;
    const dmg = Math.round(
      baseDmg * (1 + (this.save.weaponLevel - 1) * 0.16 + this.save.damageBonus) * strMult * (1 + (masterySword - 1) * 0.01),
    );
    const range = 3.65;
    const arcCos = Math.cos(1.15);
    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);

    // Spray bright embers forward along the swing arc even on a whiff
    if (isLit && this.torchMeshRig) {
      this.torchMeshRig.flameRig.group.getWorldPosition(_vecTmp);
      this.spawnParticles(_vecTmp.clone(), 0xff9a2a, 10, 4.6, 0.48);
      this.spawnParticles(_vecTmp.clone(), 0xfff0b0, 4, 3.2, 0.25);
    }

    let hitAny = false;
    for (const u of this.units) {
      if (u.faction === 'player' || u.dead) continue;
      const dx = u.pos.x - this.playerPos.x;
      const dz = u.pos.z - this.playerPos.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > range) continue;
      const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
      if (dot < arcCos) continue;
      hitAny = true;
      if ((u.frozenTimer ?? 0) > 0 && isLit) {
        u.frozenTimer = 0;
        const shatterDmg = Math.round(dmg * 2 + 40);
        this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), 0x7dd3fc, 16, 8.5, 0.75);
        this.audio.playShieldBreak();
        this.showBanner(`FIRE SHATTER! ${shatterDmg} dmg`, 'gold', 1.6);
        this.damageUnit(u, shatterDmg, new THREE.Vector3(dx, 0.3, dz).normalize(), 8.5, false, { armorPen: 0.65, isHeavy: true });
      } else {
        this.damageUnit(u, dmg, new THREE.Vector3(dx, 0.3, dz).normalize(), isLit ? 6.4 : 4.2, false, {
          armorPen: isLit ? 0.35 : 0.1,
          sourceWeapon: 'unarmed',
        });
      }
      if (isLit && !u.dead) {
        u.burnTimer = Math.max(u.burnTimer ?? 0, 5.5);
        u.burnTickTimer = Math.min(u.burnTickTimer ?? 0.55, 0.55);
      }
      this.spawnMeleeImpactSparks(u.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), isLit ? 'fire' : 'steel');
    }

    for (const a of this.animals) {
      if (a.dead) continue;
      const dx = a.pos.x - this.playerPos.x;
      const dz = a.pos.z - this.playerPos.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > range + 0.3) continue;
      const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
      if (dot < arcCos) continue;
      hitAny = true;
      if ((a.frozenTimer ?? 0) > 0 && isLit) {
        a.frozenTimer = 0;
        const shatterDmg = Math.round(dmg * 2 + 40);
        this.audio.playShieldBreak();
        this.damageAnimal(a, shatterDmg, new THREE.Vector3(dx, 0.15, dz).normalize());
      } else {
        this.damageAnimal(a, dmg, new THREE.Vector3(dx, 0.15, dz).normalize());
      }
      if (isLit && !a.dead) {
        a.burnTimer = Math.max(a.burnTimer ?? 0, 4.8);
        a.burnTickTimer = Math.min(a.burnTickTimer ?? 0.6, 0.6);
      }
      this.spawnMeleeImpactSparks(a.pos.clone().add(new THREE.Vector3(0, 0.95, 0)), isLit ? 'fire' : 'steel');
    }

    if (this.inCave) {
      for (const cb of this.caveBeasts) {
        if (cb.dead) continue;
        const dx = cb.pos.x - this.playerPos.x;
        const dz = cb.pos.z - this.playerPos.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist > range + (cb.isBoss ? 1.8 : 1.0)) continue;
        const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
        if (dot < Math.cos(1.25)) continue;
        hitAny = true;
        if ((cb.frozenTimer ?? 0) > 0 && isLit) {
          cb.frozenTimer = 0;
          const shatterDmg = Math.round(dmg * 2 + 45);
          this.audio.playShieldBreak();
          this.damageCaveBeast(cb, shatterDmg, new THREE.Vector3(dx, 0.15, dz).normalize(), true);
        } else {
          this.damageCaveBeast(cb, isLit ? Math.round(dmg * 1.45) : dmg, new THREE.Vector3(dx, 0.15, dz).normalize(), isLit);
        }
        this.spawnMeleeImpactSparks(cb.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), isLit ? 'fire' : 'steel');
      }
    }

    if (hitAny) {
      this.addShake(isLit ? 0.42 : 0.22, 0.15);
      this.hitstopTimer = Math.max(this.hitstopTimer, isLit ? 0.046 : 0.028);
      if (isLit) {
        this.save.torchLitTimer = Math.max(1, (this.save.torchLitTimer ?? 0) - 2.5);
        this.audio.playQuenchSizzle();
      }
    }
  }

  private damageAnimal(a: AnimalEntity, amount: number, knockDir: THREE.Vector3): void {
    if (a.dead) return;
    // White-label threat scaling: significantly stronger player defeats weak wildlife in 1 hit!
    if (getThreatColorInfo(this.getPlayerBattleLevel(), a.level).tier === 'easy') {
      amount = Math.max(amount * 5, a.maxHp);
    }
    a.hp -= amount;
    a.hitFlash = 0.16;
    a.rig.setHitFlash(true);
    a.rig.hpBar.visible = true;
    const ratio = Math.max(0, a.hp / a.maxHp);
    a.rig.hpBarFill.scale.x = ratio;
    a.rig.hpBarFill.position.x = -(1 - ratio) * 0.51;
    a.vel.addScaledVector(knockDir, 5.5);
    this.audio.playHit(false);
    this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xd6483b, 5, 5, 0.7);
    if (a.kind === 'boar' || a.kind === 'bear') a.aggressive = true;

    if (a.hp <= 0) {
      a.dead = true;
      a.burnTimer = 0;
      a.burnFlame?.setVisible(false);
      a.respawnTimer = a.kind === 'bear' ? 42 : 26;
      a.rig.group.visible = false;
      this.save.huntsWon++;
      const meatDrop = a.kind === 'bear' ? 4 : a.kind === 'boar' ? 2 : 1;
      const hideDrop = a.kind === 'bear' ? 3 : a.kind === 'deer' ? 2 : 1;
      let gainedMeat = 0;
      let gainedHide = 0;
      const meatSpecies: MeatSpecies =
        a.kind === 'bear' ? 'bear'
          : a.kind === 'wolf' ? 'wolf'
            : a.kind === 'boar' ? 'boar'
              : a.kind === 'deer' ? 'deer'
                : 'goat';
      if (this.hasSlotForNewItem(this.save.inventory.meat ?? 0)) {
        this.addTypedMeat(meatSpecies, meatDrop);
        gainedMeat = meatDrop;
      }
      if (this.hasSlotForNewItem(this.save.inventory.hides ?? 0)) {
        this.save.inventory.hides += hideDrop;
        gainedHide = hideDrop;
      }
      this.save.renown += a.kind === 'bear' ? 28 : a.kind === 'wolf' ? 12 : 6;
      const animalRating = a.kind === 'bear' ? 42 : a.kind === 'wolf' ? 18 : a.kind === 'boar' ? 14 : 9;
      this.awardBattleXp(animalRating, `Hunted ${a.kind}`);
      if (a.kind === 'wolf' && this.save.activeRequest && this.save.activeRequest.kind === 'wolves') {
        this.save.activeRequest.progress = Math.min(
          this.save.activeRequest.target,
          this.save.activeRequest.progress + 1,
        );
      }
      this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 0.8, 0)), 0xf2c14e, 10, 6.5, 0.85);
      this.audio.playCoin();
      if (a.kind === 'wolf' && this.save.activeRequest?.kind === 'wolves' && this.save.activeRequest.progress >= this.save.activeRequest.target) {
        this.showBanner(`Request ready! Return to ${this.save.activeRequest.npcName}`, 'gold', 3.4);
      } else if (gainedMeat === 0 && gainedHide === 0) {
        this.showBanner(`Bag full! Sell meat & hides at the Market`, 'danger', 2.8);
      }
      this.persistSave();
    }
  }

  private fireShipArrow(): void {
    if (this.shipFireTimer > 0) return;
    this.shipFireTimer = 0.55;
    this.audio.playBowShot();

    const origin = this.playerShipPos.clone().add(new THREE.Vector3(0, 3.2, 0));
    const dir = new THREE.Vector3(Math.sin(this.playerShipYaw), 0.16, Math.cos(this.playerShipYaw));
    let bestD = 58;
    for (const es of this.enemyShips) {
      if (es.dead) continue;
      const d = es.pos.distanceTo(this.playerShipPos);
      if (d < bestD) {
        bestD = d;
        dir.subVectors(es.pos, this.playerShipPos);
        dir.y += 1.4 + d * 0.12;
        dir.normalize();
      }
    }
    const dmg = 22 + (this.save.weaponLevel - 1) * 6;
    this.spawnArrow(origin, dir.multiplyScalar(36), 'player', dmg);
  }

  private spawnArrow(
    origin: THREE.Vector3,
    vel: THREE.Vector3,
    faction: Faction,
    damage: number,
    opts?: { gravity?: number; isPlayerShot?: boolean; drawPower?: number; life?: number; bleed?: boolean; isFireArrow?: boolean; isCaveHazard?: boolean; isUllrShot?: boolean; isEmberDart?: boolean; arrowType?: ArrowType },
  ): void {
    if (this.projectiles.length >= 45) {
      const oldest = this.projectiles.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }
    const arrowGroup = new THREE.Group();
    const arrowType = opts?.arrowType ?? 'standard';
    if (opts?.isCaveHazard) {
      const boulder = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.55, 0),
        new THREE.MeshStandardMaterial({
          color: faction === 'raider' ? 0x6b7280 : 0xff5a12,
          emissive: opts.isFireArrow ? 0xff4500 : 0x000000,
          emissiveIntensity: opts.isFireArrow ? 1.8 : 0,
          roughness: 0.9,
        }),
      );
      arrowGroup.add(boulder);
    } else {
      const shaft = new THREE.Mesh(this.arrowGeo, this.arrowMat);
      const tipHex = opts?.isFireArrow ? 0xff6a00 : ARROW_TYPE_DEFS[arrowType].hex;
      const tip = new THREE.Mesh(
        this.arrowTipGeo,
        opts?.isFireArrow || arrowType !== 'standard'
          ? new THREE.MeshBasicMaterial({ color: tipHex })
          : this.arrowTipMat,
      );
      tip.position.set(0, 0, 0.68);
      const fletchA = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchMat);
      fletchA.position.set(0, 0, -0.52);
      const fletchB = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchMat);
      fletchB.position.set(0, 0, -0.52);
      fletchB.rotation.z = Math.PI / 2;
      arrowGroup.add(shaft, tip, fletchA, fletchB);
      if (arrowType === 'ice' && !opts?.isFireArrow) {
        const shard = new THREE.Mesh(
          new THREE.ConeGeometry(0.12, 0.36, 5),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc }),
        );
        shard.rotation.x = Math.PI * 0.5;
        shard.position.set(0, 0, 0.74);
        arrowGroup.add(shard);
      }
    }
    let fireFlameRig: EntityFlameRig | undefined;
    if (opts?.isFireArrow && !opts?.isCaveHazard) {
      fireFlameRig = buildEntityFlameGroup(0.46, false);
      fireFlameRig.group.position.set(0, 0, 0.72);
      fireFlameRig.group.rotation.x = Math.PI * 0.5;
      arrowGroup.add(fireFlameRig.group);
    }

    let trailMesh: THREE.Mesh | undefined;
    if (opts?.isPlayerShot || opts?.isFireArrow) {
      const pwr = opts.drawPower ?? 0.6;
      const trailMat = this.arrowTrailMat.clone();
      if (opts?.isFireArrow) trailMat.color.setHex(0xff7b29);
      else if (arrowType !== 'standard') trailMat.color.setHex(ARROW_TYPE_DEFS[arrowType].hex);
      trailMat.opacity = opts?.isFireArrow ? Math.max(0.55, 0.35 + pwr * 0.48) : 0.25 + pwr * 0.42;
      trailMesh = new THREE.Mesh(this.arrowTrailGeo, trailMat);
      trailMesh.scale.set(
        (opts?.isFireArrow ? 1.2 : 0.8) + pwr * 0.45,
        (opts?.isFireArrow ? 1.2 : 0.8) + pwr * 0.45,
        0.65 + pwr * 1.15,
      );
      trailMesh.position.set(0, 0, -1.15 - pwr * 0.35);
      arrowGroup.add(trailMesh);
    }

    arrowGroup.position.copy(origin);
    arrowGroup.lookAt(_vecA.copy(origin).add(vel));
    this.scene.add(arrowGroup);
    const life = opts?.life ?? 3.4;
    this.projectiles.push({
      mesh: arrowGroup,
      trailMesh,
      pos: origin,
      vel,
      faction,
      damage,
      life,
      maxLife: life,
      gravity: opts?.gravity ?? 14,
      isPlayerShot: opts?.isPlayerShot,
      drawPower: opts?.drawPower,
      bleed: opts?.bleed,
      isFireArrow: opts?.isFireArrow,
      fireFlameRig,
      isCaveHazard: opts?.isCaveHazard,
      isUllrShot: opts?.isUllrShot,
      isEmberDart: opts?.isEmberDart,
      arrowType,
    });
  }

  private damageUnit(
    target: UnitEntity,
    amount: number,
    knockDir: THREE.Vector3,
    knockForce: number,
    breaksShield: boolean,
    opts?: { armorPen?: number; isHeavy?: boolean; isHeadshot?: boolean; sourceWeapon?: WeaponId; bleed?: boolean },
  ): void {
    if (target.dead) return;
    // White-label threat scaling: significantly stronger player defeats weak foes in 1 hit!
    if (target.faction !== 'player' && getThreatColorInfo(this.getPlayerBattleLevel(), target.level).tier === 'easy') {
      amount = Math.max(amount * 5, target.maxHp);
    }
    const hitPos = target.pos.clone().add(new THREE.Vector3(0, opts?.isHeadshot ? 1.92 : 1.4, 0));
    const playerInWedge = this.formation === 'wedge' && target.faction !== 'player';
    if (playerInWedge && this.mode === 'land') {
      amount = Math.round(amount * 1.28);
      knockForce *= 1.35;
    }

    // Bonus damage against staggered enemy (post-parry or post-heavy)
    if ((target.staggerTimer ?? 0) > 0 && target.faction !== 'player') {
      amount = Math.round(amount * 1.35);
    }

    const inShieldWall =
      target.hasShield &&
      (target.type === 'shield' || target.type === 'boss') &&
      ((target.faction === 'player' && this.formation === 'shield_wall') ||
        (target.faction !== 'player' && !this.enemyRouting && target.pos.distanceTo(this.playerPos) > 10));

    let wasBlocked = false;
    if (target.hasShield && target.type === 'shield' && (target.staggerTimer ?? 0) <= 0) {
      if (breaksShield) {
        target.hasShield = false;
        target.rig.setShieldVisible(false);
        target.staggerTimer = Math.max(target.staggerTimer ?? 0, 1.15);
        this.audio.playShieldBreak();
        this.spawnSparks(hitPos, 10);
        this.spawnParticles(hitPos, 0x8a5d3b, 8, 8, 1.0);
        this.addShake(0.28, 0.14);
      } else if (Math.random() < (inShieldWall ? 0.62 : 0.35)) {
        wasBlocked = true;
        const pen = opts?.armorPen ?? 0;
        const baseFactor = (inShieldWall ? 0.38 : 0.45) * (1 - pen * 0.5) + pen * 0.4;
        amount = Math.max(1, Math.round(amount * Math.min(0.85, baseFactor)));
        this.audio.playShieldBlock();
        this.spawnSparks(hitPos, 7);
        this.addShake(0.16, 0.10);
      } else {
        this.audio.playHit(false);
      }
    } else {
      if (inShieldWall && !opts?.isHeadshot) {
        const pen = opts?.armorPen ?? 0;
        amount = Math.max(1, Math.round(amount * (0.6 + pen * 0.32)));
      }
      if (opts?.isHeadshot) {
        this.audio.playHeadshot();
        this.headshotFlash = 1.0;
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
      } else {
        this.audio.playHit(knockForce > 12 || Boolean(opts?.isHeavy));
      }
    }

    if (opts?.isHeavy && !wasBlocked && target.faction !== 'player') {
      target.staggerTimer = Math.max(target.staggerTimer ?? 0, 1.05);
    }

    if (target.defensePct > 0 && (opts?.armorPen ?? 0) < 1) {
      const effDef = target.defensePct * (1 - Math.min(0.85, opts?.armorPen ?? 0));
      amount = Math.max(1, Math.round(amount * (1 - effDef)));
    }
    target.hp -= amount;
    if (opts?.bleed && !wasBlocked && target.hp > 0 && target.faction !== 'player') {
      target.bleedTimer = 3.2;
      target.bleedTickTimer = 0.75;
      target.bleedDmg = Math.max(2, Math.round(amount * 0.14));
    }
    target.hitFlash = 0.16;
    target.rig.setHitFlash(true);
    target.vel.addScaledVector(knockDir, knockForce * (wasBlocked ? 0.45 : 0.78));

    if (target.hpBarFill) {
      const ratio = Math.max(0, target.hp / target.maxHp);
      target.hpBarFill.scale.x = ratio;
      target.hpBarFill.position.x = -(1 - ratio) * 0.53;
    }

    const heavyHit = !wasBlocked && (knockForce >= 10 || amount >= 28 || Boolean(opts?.isHeadshot));
    if (!wasBlocked) {
      this.spawnBloodSpray(hitPos, knockDir, opts?.isHeadshot ? 15 : heavyHit ? 10 : 5, heavyHit);
      if (heavyHit && target.faction !== 'player') {
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
      }
    }

    if (target.hp <= 0) {
      target.dead = true;
      target.looted = false;
      target.ragdollTime = 0;
      target.vel.set(knockDir.x * knockForce, 5.2 + knockForce * 0.28, knockDir.z * knockForce);
      target.ragdollRotVel.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 14,
      );
      if (target.hpBar) target.hpBar.visible = false;

      const islDef = target.islandId ? this.islands.find((x) => x.def.id === target.islandId)?.def ?? null : null;
      this.spawnBloodSpray(hitPos, knockDir, 14, true);
      this.spawnBloodDecal(target.pos.x, target.pos.z, islDef);
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.048);
      this.addShake(0.36, 0.18);

      if (target.faction !== 'player') {
        const loot = target.type === 'boss' ? 120 : 24;
        this.save.gold += loot;
        this.save.renown += target.type === 'boss' ? 35 : 8;
        this.armyMoraleEnemy = Math.max(0, this.armyMoraleEnemy - (target.type === 'boss' ? 30 : 9));
        if (!this.enemyRouting && this.armyMoraleEnemy <= 20) {
          this.enemyRouting = true;
          this.showBanner('Enemy morale broken — they are ROUTING!', 'gold', 3.4);
        }
        const enemyRating =
          target.type === 'boss'
            ? 42
            : target.type === 'horseman' || target.type === 'berserker'
              ? 24
              : 18;
        if (opts?.sourceWeapon === 'bow') this.grantMasteryXp('archery', target.type === 'boss' ? 28 : 14);
        else if (opts?.sourceWeapon === 'sword' || opts?.sourceWeapon === 'axe') {
          this.grantMasteryXp('sword', target.type === 'boss' ? 26 : 12);
        }
        this.awardBattleXp(enemyRating, target.type === 'boss' ? 'Defeated Jarl' : opts?.isHeadshot ? 'Headshot Kill' : 'Victory');
        this.spawnParticles(target.pos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xf2c14e, 6, 6, 0.7);
        if (target.type === 'boss') {
          const bossIsl = target.islandId ? this.islands.find((x) => x.def.id === target.islandId)?.def : undefined;
          const bTier = bossIsl?.tier ?? 3;
          const matMsg = this.grantRareMythicMaterials(bTier);
          // Mythical 1/1 relics are strictly locked to deepest-layer cave bosses/vaults (0.10% base)!
          if (Math.random() < 0.7) {
            this.tryGrantUniqueWorldFind('Boss');
          }
          if (matMsg) {
            this.showBanner(`Boss dropped rare forge material: ${matMsg}!`, 'gold', 3.2);
          }
        }

        if (target.islandId) {
          const left = this.units.filter((u) => u.islandId === target.islandId && u.faction !== 'player' && !u.dead).length;
          if (left === 0 && target.islandId === 'skagen' && this.earlChallengeActive) {
            this.earlChallengeActive = false;
            this.enemyRouting = false;
            this.armyMoraleEnemy = 100;
            this.armyMoralePlayer = 100;
            this.save.ownsSkagenTitle = true;
            this.save.taxOwed = 0;
            this.save.taxDueDays = 0;
            this.save.gold += 5000;
            this.addReputation(25000, 'Overthrew Earl Hakon');
            this.awardBattleXp(55, 'Overthrew Earl Hakon');
            this.audio.playVictoryFanfare();
            this.showBanner('Victory! Earl Hakon yields — You are now Earl of Skagen (+5,000g)!', 'gold', 5.5);
            this.persistSave();
            this.emitHud();
          } else if (left === 0 && this.save.islands[target.islandId].owner !== 'player') {
            this.enemyRouting = false;
            this.showBanner('Defenders defeated! Raise your banner', 'gold', 3.8);
          }
        }
      } else {
        this.armyMoralePlayer = Math.max(0, this.armyMoralePlayer - 8);
        if (target.type !== 'boss' && this.save.crew[target.type] > 0) {
          this.save.crew[target.type]--;
          this.recomputePlayerStats();
        }
      }
    }
  }

  private damagePlayer(amount: number, source: string, attackerUnit?: UnitEntity, isArrow = false): void {
    if (this.phase !== 'playing' || this.playerHp <= 0 || this.dodgeTimer > 0) return;
    const { total } = this.getEffectiveStats();
    const shieldMastery = this.save.mastery?.shield ?? 1;
    const evadeChance = Math.min(0.18, Math.max(0, total.dex - 10) * 0.005);
    if (this.mode === 'land' && Math.random() < evadeChance) {
      this.combatDodges++;
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xbae6fd, 5, 5, 0.6);
      return;
    }
    const blocking =
      this.mode === 'land' &&
      this.weapon === 'sword' &&
      (this.blockHeld || this.mouseDownRight || this.keys.has('KeyQ'));
    const nearAlly =
      this.mode === 'land' &&
      this.formation === 'shield_wall' &&
      this.units.some((u) => u.faction === 'player' && !u.dead && u.pos.distanceTo(this.playerPos) <= 5.5);
    this.inShieldWallStance = blocking && nearAlly;

    if (blocking) {
      const equippedCrafted = this.save.equippedCraftedId
        ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId)
        : undefined;
      const rDef = WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted?.rarity)];
      const hasParryGuard = equippedCrafted?.uniquePerk === 'parry_guard';
      const parryWindow = (0.24 + (shieldMastery - 1) * 0.0022) * rDef.parryWindowMult * (hasParryGuard ? 1.45 : 1.0);
      const isPerfectParry = !isArrow && this.elapsed - this.blockPressTimestamp <= parryWindow;
      if (isPerfectParry) {
        this.combatBlocks += 2;
        this.parryFlash = 1.0;
        this.fpvBlockRecoil = 1.25;
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.055);
        this.addShake(0.36, 0.16);
        this.audio.playParry();
        this.spawnSparks(this.playerPos.clone().add(new THREE.Vector3(0, 1.55, 0)), 14);
        if (attackerUnit && !attackerUnit.dead) {
          attackerUnit.staggerTimer = 1.85;
          attackerUnit.attackTimer = 1.2;
          if (equippedCrafted?.relicId === 'hofund' && !equippedCrafted.sealed) {
            const counterDmg = Math.round(amount * 0.8 + 45);
            this.damageUnit(attackerUnit, counterDmg, new THREE.Vector3(0, 0.3, 0), 7, true, { armorPen: 0.75 });
            this.spawnParticles(attackerUnit.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xfbbf24, 14, 7.5, 0.65);
            this.showBanner(`HOFUND COUNTER-PARRY! ${counterDmg} DMG!`, 'gold', 1.8);
          }
        }
        this.grantMasteryXp('shield', 10);
        if (!(equippedCrafted?.relicId === 'hofund' && !equippedCrafted.sealed)) {
          this.showBanner('PERFECT PARRY! Counter-strike!', 'gold', 1.4);
        }
        return;
      }

      const stamDrain = Math.max(
        4,
        Math.round((isArrow ? 8 : 14) * (1 - Math.min(0.55, (shieldMastery - 1) * 0.0055)) * (hasParryGuard ? 0.75 : 1.0)),
      );
      this.playerStamina = Math.max(0, this.playerStamina - stamDrain);
      const durLoss = Math.max(1, Math.round((isArrow ? 2 : 4) * (1 - Math.min(0.6, (shieldMastery - 1) * 0.006))));
      this.shieldDurability = Math.max(15, this.shieldDurability - durLoss);

      this.combatBlocks++;
      this.grantMasteryXp('shield', 4);
      const blockFactor = Math.max(0.1, (isArrow ? 0.15 : 0.25) - Math.max(0, total.dex - 10) * 0.004 - (shieldMastery - 1) * 0.001) * (nearAlly ? 0.55 : 1);
      amount = Math.max(0, Math.round(amount * blockFactor));
      this.fpvBlockRecoil = nearAlly ? 0.72 : 1.0;
      this.audio.playShieldBlock();
      this.spawnSparks(this.playerPos.clone().add(new THREE.Vector3(0, 1.55, 0)), nearAlly ? 8 : 5);
      this.addShake(nearAlly ? 0.12 : 0.18, 0.10);
    } else {
      this.combatHitsTaken++;
      this.audio.playHit(false);
      this.addShake(0.32, 0.16);
      this.bloodFlash = Math.min(1, this.bloodFlash + Math.min(0.85, 0.35 + amount / 32));
    }
    const armorDef = ARMOR_DEFS[this.save.armor ?? 'none'] ?? ARMOR_DEFS.none;
    if (armorDef.defensePct > 0) {
      amount = Math.max(0, Math.round(amount * (1 - armorDef.defensePct)));
    }
    const defMitigation = Math.min(0.45, Math.max(0, total.def - 10) * 0.01);
    if (defMitigation > 0) {
      amount = Math.max(0, Math.round(amount * (1 - defMitigation)));
    }
    if (this.runicWardTimer > 0) {
      amount = Math.max(0, Math.round(amount * 0.65));
    }
    this.playerHp = Math.max(0, this.playerHp - amount);
    this.playerHitFlash = 0.18;
    this.playerRig.setHitFlash(true);

    if (this.playerHp <= 0) {
      this.deathCause = source;
      this.diedOfOldAge = false;
      this.phase = 'dead';
      this.keys.clear();
      this.mouseDownLeft = false;
      this.mouseDownRight = false;
      this.joyX = 0;
      this.joyY = 0;
      this.persistSave();
      this.emitHud();
    }
  }

  // ---- INPUT HANDLERS ----
  private attachEvents(): void {
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerCancelBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    this.renderer.domElement.addEventListener('contextmenu', this.onContextMenuBound);
    window.addEventListener('resize', this.onResizeBound);
  }

  private handleResize(): void {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    this.keys.add(e.code);
    if (this.phase !== 'playing') return;

    if (e.code === 'KeyE') this.triggerContextAction();
    else if (e.code === 'KeyF') {
      const { secondary } = this.getContextPrompts();
      if (secondary && secondary.action === 'fill_water') this.triggerContextAction('fill_water');
      else this.toggleMount();
    }
    else if (e.code === 'KeyG' && this.mounted) this.toggleHorseGait();
    else if (e.code === 'KeyR') {
      this.dodge();
    }
    else if (e.code === 'KeyT') {
      this.triggerActiveRelicSpecial();
    }
    else if (e.code === 'KeyL') {
      this.triggerMjolnirLightning();
    }
    else if (e.code === 'Digit1') this.selectWeapon('spear');
    else if (e.code === 'Digit2') this.selectWeapon('bow');
    else if (e.code === 'Digit3') this.selectWeapon('sword');
    else if (e.code === 'Digit4') this.selectWeapon('axe');
    else if (e.code === 'Digit0') this.selectWeapon('unarmed');
    else if (e.code === 'KeyZ') this.setOrder('follow');
    else if (e.code === 'KeyX') this.setOrder('charge');
    else if (e.code === 'KeyC') this.setOrder('hold');
    else if (e.code === 'KeyJ') {
      if (!e.repeat) this.startAttackHold();
    }
    else if (e.code === 'KeyH' && !e.repeat) {
      if (this.holdingTorch !== 'none' && !this.torchPlanted) this.performTorchAttack();
    }
    else if (e.code === 'KeyV' && !e.repeat) {
      if (this.weapon === 'spear' && !this.thrownSpear) this.startSpearThrowCharge();
    }
    else if (e.code === 'KeyQ' && !e.repeat) {
      this.blockPressTimestamp = this.elapsed;
    }
    else if (e.code === 'Space' && this.mode === 'land' && this.playerGrounded) {
      this.playerVel.y = 8.4;
      this.playerGrounded = false;
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
    if (e.code === 'KeyJ') this.endAttackHold();
    if (e.code === 'KeyV') this.releaseSpearThrow();
  }

  private handlePointerDown(e: PointerEvent): void {
    this.audio.unlock();
    if (this.phase !== 'playing') return;
    if (e.button === 0) {
      if (this.mode === 'sail' || (this.cameraMode === 'first' && this.mode === 'land')) {
        // Strict multi-touch pointer isolation: ignore secondary fingers while camera drag already owns a pointerId!
        if (this.fpvLookPointerId !== null) return;
        this.fpvLookPointerId = e.pointerId;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.draggingCam = true;
      } else {
        this.mouseDownLeft = true;
        this.performAttack();
      }
    } else if (e.button === 2) {
      if (!this.mouseDownRight) this.blockPressTimestamp = this.elapsed;
      this.mouseDownRight = true;
      this.fpvLookPointerId = e.pointerId;
      this.draggingCam = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    if (this.fpvLookPointerId === e.pointerId) {
      this.fpvLookPointerId = null;
      this.draggingCam = false;
    }
    if (e.button === 0) {
      this.mouseDownLeft = false;
    }
    if (e.button === 2) {
      this.mouseDownRight = false;
    }
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.draggingCam) return;
    // Never allow other touches (joystick, Run, Dodge, Attack, Weapon Dial) to overwrite camera drag!
    if (this.fpvLookPointerId === null || e.pointerId !== this.fpvLookPointerId) return;
    const rawDx = e.clientX - this.lastPointerX;
    const rawDy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    // Ignore spurious pointer-ID swap jumps & clamp per-event deltas cleanly
    if (!Number.isFinite(rawDx) || !Number.isFinite(rawDy) || Math.hypot(rawDx, rawDy) > 120) return;
    const dx = THREE.MathUtils.clamp(rawDx, -44, 44);
    const dy = THREE.MathUtils.clamp(rawDy, -44, 44);
    const sens = this.settings.touchSensitivity ?? 1.0;
    if (this.cameraMode === 'first' && this.mode === 'land') {
      this.playerYaw -= dx * 0.0068 * sens;
      this.fpvPitch = THREE.MathUtils.clamp(this.fpvPitch - dy * 0.0045 * sens, -0.45, 0.55);
    } else if (this.mode === 'sail' && this.walkingOnShip) {
      this.camYawOffset -= dx * 0.0068 * sens;
      this.fpvPitch = THREE.MathUtils.clamp(this.fpvPitch - dy * 0.0048 * sens, -0.62, 0.62);
    } else {
      this.camYawOffset -= dx * 0.0065 * sens;
    }
  }

  // ---- MAIN LOOP ----
  private startLoop(): void {
    const tick = () => {
      if (this.disposed) return;
      const rawDt = Math.min(0.05, this.clock.getDelta() || 0.016);
      this.elapsed += rawDt;

      if (this.hitstopTimer > 0) this.hitstopTimer -= rawDt;
      else this.update(rawDt);

      this.renderer.render(this.scene, this.camera);
      this.hudEmitTimer += rawDt;
      if (this.hudEmitTimer >= 0.24) {
        this.hudEmitTimer = 0;
        this.emitHud();
      }

      if (this.isSoftwareGl) this.afterDraw(tick);
      else this.frameId = requestAnimationFrame(tick);
    };
    this.frameId = requestAnimationFrame(tick);
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.isContextLost === 'function' && gl.isContextLost()) {
      this.frameId = window.setTimeout(cb, 120);
      return;
    }
    let sync: WebGLSync | null = null;
    try {
      sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
    } catch {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    let polls = 0;
    const poll = () => {
      if (this.disposed) {
        if (sync) {
          try { gl.deleteSync(sync); } catch { /* ignore */ }
        }
        return;
      }
      polls++;
      let state: number | null = null;
      try {
        state = sync ? (gl.getSyncParameter(sync, gl.SYNC_STATUS) as number) : null;
      } catch {
        state = null;
      }
      if (state === gl.UNSIGNALED && polls < 30) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) {
          try { gl.deleteSync(sync); } catch { /* ignore */ }
        }
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private update(dt: number): void {
    const indoors = this.insideHouse || this.insideEarlHall || this.insideTavern || this.inCave;
    if (!indoors) {
      this.updateSeaAndEnvironment(dt);
    }

    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.banner = null;
    }

    if (this.phase === 'title') {
      // Gentle scenic orbit over the expanded Skagen farmstead & village
      const a = this.elapsed * 0.1;
      this.camera.position.set(Math.sin(a) * 115, 38, Math.cos(a) * 115 + 24);
      this.camera.lookAt(0, 5, 22);
      this.animateShipBob(this.playerShip, this.playerShipPos.x, this.playerShipPos.z, 0.04);
      this.updateDayNightCycle(0);
      return;
    }

    const prevScale = this.voyageTimeScale;
    const { scale, reason } = this.evaluateVoyageTimeScale();
    this.voyageTimeScale = scale;
    this.voyageSlowReason = reason;
    if (this.mode === 'sail' && prevScale > 1 && scale === 1 && reason !== this.lastVoyageSlowReason) {
      if (reason === 'Enemy Ship') {
        this.showBanner('Raider ship sighted — slowed to normal time!', 'danger', 2.4);
      } else if (reason === 'Harbor') {
        this.showBanner('Approaching shore — slowed to normal time', 'neutral', 2.0);
      }
    }
    this.lastVoyageSlowReason = reason;

    this.updateDayNightCycle(dt * scale);
    this.updateVoyageRations(dt, scale);
    this.updateFarmGrowth(dt);
    this.updateLivestock(dt);
    this.updateChickenCoop(dt);
    this.updateWagonAndLead(dt);
    if (!indoors) this.updateForestTrees(dt);
    this.updateBlacksmith(dt);
    this.updateWorldExtras(dt);
    this.updateVisitorBoatAndTavern(dt);
    this.updateEmployees(dt);
    this.updateAgingAndEconomy(dt);

    if (this.phase === 'playing') {
      if (this.mode === 'sail') this.updateSailing(dt);
      else this.updateLandPlayer(dt);
      if (!indoors) {
        this.updateEnemyShips(dt);
        this.updateUnits(dt);
        this.updateStreamedNpcs(dt);
        this.updateAnimals(dt);
      }
      this.updateProjectiles(dt);
      if (this.inCave) this.updateCave(dt);
      this.updateMjolnirAndFx(dt);
      this.updateRelicSystems(dt);
      this.updateTorchAndBurning(dt);
      this.updateEagleSystem(dt);
    }

    this.updateParticles(dt);
    this.updateCamera(dt);

    if (this.bloodFlash > 0) {
      this.bloodFlash = Math.max(0, this.bloodFlash - dt * 2.2);
    }
    if (this.parryFlash > 0) {
      this.parryFlash = Math.max(0, this.parryFlash - dt * 3.4);
    }
    if (this.headshotFlash > 0) {
      this.headshotFlash = Math.max(0, this.headshotFlash - dt * 3.6);
    }
    if (this.swordComboResetTimer > 0) {
      this.swordComboResetTimer -= dt;
      if (this.swordComboResetTimer <= 0) this.swordComboStep = 0;
    }
    // Gentle watchtower archer head/bow scanning idle animation
    for (let i = 0; i < this.towerArchers.length; i++) {
      const ar = this.towerArchers[i];
      ar.body.rotation.y = Math.sin(this.elapsed * 0.55 + i * 1.9) * 0.22;
      ar.armR.rotation.x = -0.35 + Math.sin(this.elapsed * 1.2 + i) * 0.05;
    }
    if (this.sleepFadeHold > 0) {
      this.sleepFadeHold = Math.max(0, this.sleepFadeHold - dt);
    } else if (this.sleepFade > 0) {
      this.sleepFade = Math.max(0, this.sleepFade - dt * 1.45);
    }
    for (let i = this.bloodDecals.length - 1; i >= 0; i--) {
      this.bloodDecals[i].life -= dt;
      if (this.bloodDecals[i].life <= 0) {
        this.scene.remove(this.bloodDecals[i].mesh);
        this.bloodDecals.splice(i, 1);
      }
    }
    const anyEnemiesAlive =
      this.earlChallengeActive ||
      this.units.some(
        (u) =>
          u.faction !== 'player' &&
          !u.dead &&
          u.islandId === this.activeIslandId &&
          !(u.islandId && this.islandPeaceful.get(u.islandId)),
      );
    if (!anyEnemiesAlive) {
      this.armyMoralePlayer = Math.min(100, this.armyMoralePlayer + dt * 12);
      this.armyMoraleEnemy = Math.min(100, this.armyMoraleEnemy + dt * 12);
      this.enemyRouting = false;
    }

    if (this.commandRingTimer > 0) {
      this.commandRingTimer -= dt;
      const mat = this.commandRing.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, Math.min(0.75, this.commandRingTimer * 0.6));
      const s = 1 + (1.6 - Math.max(0, this.commandRingTimer)) * 0.9;
      this.commandRing.scale.setScalar(s);
    }
  }

  private updateSeaAndEnvironment(dt: number): void {
    this.seaAnimTimer += dt;
    if (this.seaAnimTimer >= 0.065) {
      this.seaAnimTimer = 0;
      const pos = this.seaMesh.geometry.attributes.position;
      const t = this.elapsed * 1.15;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        pos.setY(i, this.seaBaseY[i] + Math.sin(x * 0.08 + t) * 0.34 + Math.cos(z * 0.07 + t * 0.85) * 0.26);
      }
      pos.needsUpdate = true;
    }

    this.windTimer += dt;
    if (this.windTimer > 28) {
      this.windTimer = 0;
      this.windAngle += (Math.random() - 0.5) * 1.2;
    }

    for (const isl of this.islands) {
      isl.banner.flag.rotation.y = Math.sin(this.elapsed * 3.5 + isl.def.x) * 0.2;
    }
    this.playerShip.bannerFlag.rotation.y = Math.PI / 2 + Math.sin(this.elapsed * 4.5) * 0.22;
    if (this.mode === 'land') {
      this.animateShipBob(this.playerShip, this.playerShipPos.x, this.playerShipPos.z, 0.02);
    }

    // Gentle ocean swell & fluttering banners on the Earl's 2 massive moored harbor warships
    for (const ws of this.earlWarships) {
      const wt = this.elapsed * 0.95 + ws.phase;
      const heave = Math.sin(ws.pos.x * 0.06 + wt * 0.85) * 0.26 + Math.cos(ws.pos.z * 0.06 + wt * 0.72) * 0.18;
      ws.rig.hullGroup.position.y = heave - 0.15;
      ws.rig.hullGroup.rotation.z = Math.sin(wt * 0.8) * 0.024;
      ws.rig.hullGroup.rotation.x = Math.cos(wt * 0.65) * 0.018;
      for (const s of ws.rig.sails) {
        s.scale.z = 0.88 + Math.sin(wt * 1.6) * 0.09;
      }
      for (const b of ws.rig.banners) {
        b.rotation.y = Math.PI / 2 + Math.sin(wt * 2.8) * 0.22;
      }
    }
  }

  private updateFarmGrowth(dt: number): void {
    this.save.farmPlots.forEach((plot, idx) => {
      const ct = plot.cropType ?? 'wheat';
      if (plot.stage === 'watered') {
        const growSec = Math.max(1, CROP_DEFS[ct].growDays * this.dayLengthSeconds);
        plot.progress += dt / growSec;
        if (plot.progress >= 1) {
          plot.progress = 1;
          plot.stage = 'ready';
        }
        this.farmPlots[idx]?.rig.setStage(plot.stage, plot.progress, ct);
      }
    });
  }

  private updateDayNightCycle(dt: number): void {
    // 1 full day-night cycle = 900 real seconds (15 real minutes = 24 in-game hours) at 1x speed
    if (this.phase === 'playing') {
      const prev = this.save.timeOfDay ?? 0.34;
      let next = prev + dt / this.dayLengthSeconds;
      const silentRollover = this.voyageTimeScale > 10;
      while (next >= 1) {
        next -= 1;
        this.advanceInGameDay(silentRollover);
      }
      this.save.timeOfDay = next;
    }
    if (this.insideHouse || this.insideEarlHall || this.insideTavern || this.inCave) {
      // Keep the fixed 4 outdoor PointLights visible (intensity 0) so NUM_POINT_LIGHTS never churns
      for (const pl of this.dynamicPointLights) pl.intensity = 0;
      return;
    }

    const t = this.save.timeOfDay ?? 0.34; // 0 = midnight, 0.25 = dawn, 0.5 = noon, 0.75 = sunset
    // Sun & Moon arc across sky
    const sunAngle = (t - 0.25) * Math.PI * 2;
    const sunY = Math.sin(sunAngle); // > 0 daytime, < 0 night
    const sunX = Math.cos(sunAngle);

    if (this.sunDisc) {
      // Sun rises East (+X), arcs zenith overhead, sets West (-X)
      this.sunDisc.position.set(sunX * 300, Math.max(-55, sunY * 220), -180);
      this.sunDisc.visible = sunY > -0.15;
    }
    if (this.moonDisc) {
      // Moon arcs cleanly across opposite sky hemisphere and billboards toward camera
      this.moonDisc.position.set(-sunX * 280, Math.max(-55, -sunY * 205), -160);
      this.moonDisc.visible = sunY < 0.18;
      this.moonDisc.lookAt(this.camera.position);
      const dayNow = this.save.totalDaysPassed ?? 1;
      if (dayNow !== this.lastMoonDay) {
        this.lastMoonDay = dayNow;
        // Day 1 = 0.25 (Half Moon), waxing to Full Moon (0.5) by Day 8, cycling across 28-day month
        const lunarPhase = (0.25 + ((dayNow - 1) % DAYS_PER_MONTH) / DAYS_PER_MONTH) % 1;
        drawMoonPhaseCanvas(this.moonCtx, lunarPhase);
        this.moonTex.needsUpdate = true;
      }
    }

    // Smooth sky & fog color transitions: Night -> Dawn -> Midday -> Golden -> Sunset -> Dusk -> Night
    const skyCol = this.skyColTmp;
    let nightFactor = 0; // 0 = bright day, 1 = deep night
    if (t < 0.20 || t >= 0.90) {
      skyCol.copy(this.skyColNight);
      nightFactor = 1.0;
    } else if (t < 0.28) {
      const k = (t - 0.20) / 0.08;
      skyCol.lerpColors(this.skyColNight, this.skyColDawn, k);
      nightFactor = 1.0 - k * 0.6;
    } else if (t < 0.38) {
      const k = (t - 0.28) / 0.10;
      skyCol.lerpColors(this.skyColDawn, this.skyColDay, k);
      nightFactor = 0.4 * (1 - k);
    } else if (t < 0.68) {
      skyCol.copy(this.skyColDay);
      nightFactor = 0.0;
    } else if (t < 0.725) {
      const k = (t - 0.68) / 0.045;
      skyCol.lerpColors(this.skyColDay, this.skyColGolden, k);
      nightFactor = k * 0.16;
    } else if (t < 0.77) {
      const k = (t - 0.725) / 0.045;
      skyCol.lerpColors(this.skyColGolden, this.skyColSunset, k);
      nightFactor = 0.16 + k * 0.2;
    } else if (t < 0.84) {
      const k = (t - 0.77) / 0.07;
      skyCol.lerpColors(this.skyColSunset, this.skyColDusk, k);
      nightFactor = 0.36 + k * 0.44;
    } else {
      const k = (t - 0.84) / 0.06;
      skyCol.lerpColors(this.skyColDusk, this.skyColNight, k);
      nightFactor = 0.8 + k * 0.2;
    }

    if (!this.insideHouse && !this.insideEarlHall && !this.insideTavern) {
      if (this.scene.background instanceof THREE.Color) {
        this.scene.background.copy(skyCol);
      } else {
        this.scene.background = skyCol.clone();
      }
      if (this.scene.fog) (this.scene.fog as THREE.FogExp2).color.copy(skyCol);
    }

    // Lighting — balanced so terrain stays rich and night remains readable
    if (this.keyLight) {
      if (sunY >= -0.05) {
        this.keyLight.position.set(sunX * 72 + this.playerPos.x * 0.2, Math.max(22, sunY * 95), 42);
        this.keyLight.color.setHex(nightFactor > 0.22 ? 0xffb370 : 0xffe7bd);
        this.keyLight.intensity = THREE.MathUtils.lerp(1.65, 0.72, nightFactor);
      } else {
        this.keyLight.position.set(-sunX * 68, Math.max(28, -sunY * 78), 32);
        this.keyLight.color.setHex(0x8cb4e6);
        this.keyLight.intensity = 0.62; // comfortable cool moonlight for mobiles
      }
    }
    if (this.hemiLight) {
      this.hemiLight.intensity = THREE.MathUtils.lerp(0.62, 0.38, nightFactor);
      this.hemiLight.color.setHex(nightFactor > 0.5 ? 0x5c7ca8 : 0xd2e7ff);
    }
    if (this.rimLight) {
      this.rimLight.intensity = THREE.MathUtils.lerp(0.38, 0.26, nightFactor);
    }

    // Twinkling starfield fades in at dusk/night
    if (this.starField) {
      const starMat = this.starField.material as THREE.PointsMaterial;
      starMat.opacity = THREE.MathUtils.clamp((nightFactor - 0.35) / 0.55, 0, 0.92);
      this.starField.visible = starMat.opacity > 0.02;
    }

    // Practical warm lights — driven by a fixed 4-light pool so NUM_POINT_LIGHTS NEVER changes
    // (eliminates synchronous Three.js shader recompilation stalls when moving or at dusk/night!)
    const lampLevel = THREE.MathUtils.clamp((nightFactor - 0.22) / 0.5, 0, 1);
    const flicker = 0.92 + Math.sin(this.elapsed * 9.5) * 0.08 + Math.cos(this.elapsed * 14.2) * 0.05;
    const lampsOn = lampLevel > 0.02;
    for (const wm of this.nightWindowMats) {
      wm.emissiveIntensity = lampsOn ? lampLevel * 1.15 : 0;
    }

    this.lightCullTimer += dt;
    const recull = this.lightPoolLastUpdate < 0 || this.lightCullTimer >= 0.22;
    if (recull) {
      this.lightCullTimer = 0;
      this.lightPoolLastUpdate = this.elapsed;
      const cx = this.camera.position.x;
      const cz = this.camera.position.z;
      const cullRangeSq = 72 * 72;
      const candidates = this.lightPoolCandidates;
      candidates.length = 0;

      const pushCandidate = (
        l: THREE.PointLight | null | undefined,
        baseIntensity: number,
        dist = l?.distance ?? 18,
        dec = l?.decay ?? 1.4,
      ): void => {
        if (!l || baseIntensity <= 0.01) return;
        l.getWorldPosition(this.lightWorldTmp);
        const dx = this.lightWorldTmp.x - cx;
        const dz = this.lightWorldTmp.z - cz;
        const distSq = dx * dx + dz * dz;
        if (distSq > cullRangeSq) return;
        candidates.push({
          x: this.lightWorldTmp.x,
          y: this.lightWorldTmp.y,
          z: this.lightWorldTmp.z,
          distSq,
          color: l.color.getHex(),
          distance: dist,
          decay: dec,
          intensity: baseIntensity,
        });
      };

      // Always-active hearths & campfires
      if (this.smithRig?.hearthLight) {
        pushCandidate(this.smithRig.hearthLight, 6 + lampLevel * 16, 16, 1.5);
      }
      for (const cf of this.campfires) {
        pushCandidate(cf.light, 2.2 + lampLevel * 6, 16, 1.4);
      }
      if (lampsOn) {
        if (this.shipBowLight) pushCandidate(this.shipBowLight, lampLevel * 14, 20, 1.4);
        for (const nl of this.nightLights) {
          pushCandidate(nl, lampLevel * 14, nl.distance || 18, nl.decay || 1.4);
        }
        for (const tr of this.streetTorches) {
          if (tr.light) pushCandidate(tr.light, lampLevel * 12, tr.light.distance || 18, tr.light.decay || 1.4);
        }
      }

      if (candidates.length > 4) {
        candidates.sort((a, b) => a.distSq - b.distSq);
      }
      for (let i = 0; i < this.dynamicPointLights.length; i++) {
        const pl = this.dynamicPointLights[i];
        const cand = candidates[i];
        if (cand) {
          pl.position.set(cand.x, cand.y, cand.z);
          pl.color.setHex(cand.color);
          pl.distance = cand.distance;
          pl.decay = cand.decay;
          pl.userData.baseIntensity = cand.intensity;
          pl.intensity = cand.intensity * flicker;
        } else {
          pl.userData.baseIntensity = 0;
          pl.intensity = 0;
        }
      }
    } else {
      for (let i = 0; i < this.dynamicPointLights.length; i++) {
        const pl = this.dynamicPointLights[i];
        const base = (pl.userData.baseIntensity as number) || 0;
        pl.intensity = base > 0 ? base * flicker : 0;
      }
    }
  }

  private initDynamicLightPool(): void {
    // Permanently turn off all source outdoor PointLights so Three.js never toggles NUM_POINT_LIGHTS
    for (const nl of this.nightLights) {
      nl.visible = false;
      nl.intensity = 0;
    }
    for (const tr of this.streetTorches) {
      if (tr.light) {
        tr.light.visible = false;
        tr.light.intensity = 0;
      }
    }
    for (const cf of this.campfires) {
      cf.light.visible = false;
      cf.light.intensity = 0;
    }
    if (this.shipBowLight) {
      this.shipBowLight.visible = false;
      this.shipBowLight.intensity = 0;
    }
    if (this.smithRig?.hearthLight) {
      this.smithRig.hearthLight.visible = false;
      this.smithRig.hearthLight.intensity = 0;
    }

    // Create a fixed pool of 4 always-visible PointLights for zero shader recompiles
    this.dynamicPointLights = [];
    for (let i = 0; i < 4; i++) {
      const pl = new THREE.PointLight(0xffb85c, 0, 18, 1.4);
      pl.visible = true;
      pl.userData.baseIntensity = 0;
      this.scene.add(pl);
      this.dynamicPointLights.push(pl);
    }
  }

  private updateChickenCoop(dt: number): void {
    const skagen = this.islands[0]?.def;
    if (!skagen || !this.coopRig) return;
    const coopBuiltNow = Boolean(this.save.coopBuilt);
    if (this.lastCoopBuilt !== coopBuiltNow) {
      this.lastCoopBuilt = coopBuiltNow;
      this.coopRig.setBuilt(coopBuiltNow);
    }
    if (!coopBuiltNow) return;

    const birdCount = this.save.coopBirds.length;
    if (birdCount > 0 && this.phase === 'playing') {
      const drain = (0.18 + birdCount * 0.05) * 0.85 * dt;
      this.save.coopWater = Math.max(0, this.save.coopWater - drain);
      this.save.coopFeed = Math.max(0, this.save.coopFeed - drain * 0.85 * 0.7 * 0.85);
    }
    const cared = this.save.coopWater > 1 && this.save.coopFeed > 1;

    if (this.phase === 'playing') {
      for (const b of this.save.coopBirds) {
        const def = BIRD_DEFS[b.species];
        if (b.stage === 'baby') {
          if (cared) b.ageProgress += dt / def.growSeconds;
          if (b.ageProgress >= 1) {
            b.ageProgress = 1;
            b.stage = 'adult';
            this.showBanner(`Your ${def.babyName} grew into an adult ${def.name}!`, 'gold', 2.4);
          }
        } else if (b.sex === 'female' && cared) {
          b.eggTimer -= dt;
          if (b.eggTimer <= 0) {
            b.eggTimer = def.eggSeconds;
            if (this.save.coopEggs < getMaxCoopEggs(this.save)) {
              this.save.coopEggs++;
              this.showBanner(`Fresh egg laid in your Chicken Coop (${this.save.coopEggs})`, 'gold', 2.0);
            }
          }
        }
      }

      // Left-behind eggs can hatch into chicks/poults over time if coop has space & water/feed!
      if (this.save.coopEggs >= 1 && this.save.coopBirds.length < getMaxCoopBirds(this.save) && cared) {
        this.save.coopHatchTimer = (this.save.coopHatchTimer ?? 0) + dt;
        if (this.save.coopHatchTimer >= 165) {
          this.save.coopHatchTimer = 0;
          this.save.coopEggs--;
          const sp: BirdSpecies = Math.random() < 0.72 ? 'chicken' : 'turkey';
          const sx: AnimalSex = Math.random() < 0.5 ? 'female' : 'male';
          this.save.coopBirds.push({
            id: `${sp}_hatch_${Date.now()}`,
            species: sp,
            sex: sx,
            stage: 'baby',
            ageProgress: 0,
            eggTimer: BIRD_DEFS[sp].eggSeconds,
          });
          this.syncBirdMeshes();
          this.showBanner(`An egg hatched into a ${BIRD_DEFS[sp].babyName} in your coop!`, 'gold', 3.0);
          this.persistSave();
        }
      }
    }

    const coopSig = `${Math.round(this.save.coopWater)}|${Math.round(this.save.coopFeed)}|${this.save.coopEggs}`;
    if (coopSig !== this.lastCoopSig) {
      this.lastCoopSig = coopSig;
      this.coopRig.setState(this.save.coopWater, this.save.coopFeed, this.save.coopEggs, getCoopBarrelMax(this.save));
    }

    const coopBirds = this.save.coopBirds;
    for (let i = 0; i < this.birdEntities.length; i++) {
      const ent = this.birdEntities[i];
      let sv = null;
      for (let j = 0; j < coopBirds.length; j++) {
        if (coopBirds[j].id === ent.id) {
          sv = coopBirds[j];
          break;
        }
      }
      if (!sv) continue;
      const sc = sv.stage === 'adult' ? 1.0 : 0.38 + sv.ageProgress * 0.62;
      ent.mesh.scale.setScalar(sc);
      ent.wanderTimer -= dt;
      if (ent.wanderTimer <= 0) {
        ent.wanderTimer = 1.6 + Math.random() * 2.2;
        ent.wanderAngle = Math.random() * Math.PI * 2;
      }
      ent.yaw += angleDiff(ent.yaw, ent.wanderAngle) * Math.min(1, dt * 4);
      ent.pos.x = THREE.MathUtils.clamp(ent.pos.x + Math.sin(ent.yaw) * 0.7 * dt, this.coopPos.x - 3.2, this.coopPos.x + 3.2);
      ent.pos.z = THREE.MathUtils.clamp(ent.pos.z + Math.cos(ent.yaw) * 0.7 * dt, this.coopPos.z - 2.1, this.coopPos.z + 2.1);
      ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z) + 0.04;
      ent.mesh.position.copy(ent.pos);
      ent.mesh.rotation.y = ent.yaw;
      const birdLegs = ent.mesh.userData.legs as THREE.Group[] | undefined;
      if (birdLegs && birdLegs.length >= 2) {
        const stride = Math.sin(this.elapsed * 8.5 + i * 1.7) * 0.36;
        birdLegs[0].rotation.x = stride;
        birdLegs[1].rotation.x = -stride;
      }
      if (ent.hitProxy) {
        ent.hitProxy.position.set(ent.pos.x, ent.pos.y + 0.45 * sc, ent.pos.z);
        ent.hitProxy.visible = this.mode === 'land' && this.activeIslandId === 'skagen' && !this.insideHouse && !this.insideEarlHall && !this.insideTavern && this.save.coopBuilt;
      }
    }
  }

  private updateForestTrees(dt: number): void {
    for (const ft of this.forestTrees) {
      if (ft.shakeTimer > 0) {
        ft.shakeTimer = Math.max(0, ft.shakeTimer - dt);
        const wobble = Math.sin(ft.shakeTimer * 44) * ft.shakeTimer * 0.24;
        ft.group.rotation.z = wobble;
      } else if (!ft.felled) {
        ft.group.rotation.z = 0;
      }

      if (ft.felled) {
        if (ft.fallProgress < 1) {
          ft.fallProgress = Math.min(1, ft.fallProgress + dt * 1.45);
          const eased = ft.fallProgress * ft.fallProgress;
          ft.group.rotation.x = Math.cos(ft.fallDir) * eased * (Math.PI * 0.48);
          ft.group.rotation.z = Math.sin(ft.fallDir) * eased * (Math.PI * 0.48);
          ft.group.visible = true;
        } else {
          ft.group.visible = false;
        }
        ft.stump.visible = true;
        ft.hitProxy.visible = false;
        if (this.phase === 'playing') {
          ft.respawnTimer -= dt;
          if (ft.respawnTimer <= 0) {
            ft.felled = false;
            ft.hp = ft.maxHp;
            ft.fallProgress = 0;
            ft.respawnTimer = 0;
            ft.group.rotation.set(0, 0, 0);
            ft.group.scale.setScalar(ft.scale * 0.2);
            ft.group.visible = true;
            ft.stump.visible = false;
            ft.hitProxy.visible = true;
          }
        }
      } else {
        const curScale = ft.group.scale.x;
        if (curScale < ft.scale - 0.005) {
          ft.group.scale.setScalar(THREE.MathUtils.damp(curScale, ft.scale, 5, dt));
        }
      }
    }
  }

  private updateWagonAndLead(dt: number): void {
    const skagen = this.islands[0]?.def;
    const activeIsl = (this.activeIslandId ? this.islandById.get(this.activeIslandId)?.def : undefined) ?? skagen;
    if (!skagen || !this.wagonRig) return;
    const tier = this.save.wagonTier ?? 0;
    const wagonAnimalCount = (this.save.wagonAnimalIds ?? []).length;
    const cargoRatio = tier > 0 ? Math.min(1, getStashSlotsUsed(this.save.wagonStorage ?? { crops: 0, meat: 0, hides: 0, eggs: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 }) / Math.max(1, getWagonStorageMax(this.save))) : 0;
    const wagonSig = `${tier}|${Math.round(cargoRatio * 10)}|${wagonAnimalCount}`;
    if (wagonSig !== this.lastWagonSig) {
      this.lastWagonSig = wagonSig;
      this.wagonRig.setState(tier, cargoRatio, wagonAnimalCount);
    }

    if (tier > 0 && this.mode === 'land' && !this.insideHouse) {
      this.wagonPos.y = walkSurfaceHeightAt(skagen, this.wagonPos.x, this.wagonPos.z);
      this.wagonRig.group.position.copy(this.wagonPos);
      this.wagonRig.group.rotation.y = this.wagonYaw;
      if (this.wagonHitProxy) {
        this.wagonHitProxy.position.set(this.wagonPos.x, this.wagonPos.y + 1.25, this.wagonPos.z);
        this.wagonHitProxy.rotation.y = this.wagonYaw;
        this.wagonHitProxy.visible = true;
      }
    } else if (this.wagonHitProxy) {
      this.wagonHitProxy.visible = false;
    }

    // Drain horse water & feed gradually when playing (15% reduced), and update stable troughs
    const horses = this.save.horses ?? [];
    if (this.phase === 'playing' && horses.length > 0) {
      const rate = (this.save.horseStableBuilt ? 0.24 : 0.36) * 0.85 * dt;
      let totalW = 0;
      let totalF = 0;
      for (let i = 0; i < horses.length; i++) {
        const h = horses[i];
        const activeBoost =
          (this.mounted && this.save.activeHorseId === h.id) ||
          (this.drivingWagon && this.save.hitchedHorseId === h.id)
            ? 1.55
            : 1.0;
        h.water = Math.max(0, h.water - rate * activeBoost);
        h.feed = Math.max(0, h.feed - rate * 0.85 * 0.7 * 0.85 * activeBoost);
        totalW += h.water;
        totalF += h.feed;
      }
      const avgW = totalW / horses.length;
      const avgF = totalF / horses.length;
      const stableSig = `${Math.round(avgW)}|${Math.round(avgF)}`;
      if (stableSig !== this.lastStableSig) {
        this.lastStableSig = stableSig;
        this.playerHorseStableRig?.setLevels(avgW, avgF);
      }
    }

    // Position & animate every owned physical horse (ALWAYS visible in world on land!)
    const isHome = this.activeIslandId === 'skagen';
    const wagonSpeed = this.drivingWagon ? Math.hypot(this.playerVel.x, this.playerVel.z) : 0;
    const playerSpeed = Math.hypot(this.playerVel.x, this.playerVel.z);

    const HITCH_DIST = 4.05;
    let activeLedHorseEnt: { pos: THREE.Vector3; yaw: number } | null = null;

    for (let i = 0; i < this.horseEntities.length; i++) {
      const ent = this.horseEntities[i];
      let saveH = null;
      for (let j = 0; j < horses.length; j++) {
        if (horses[j].id === ent.id) {
          saveH = horses[j];
          break;
        }
      }
      if (!saveH) continue;
      if (this.mode !== 'land' || this.insideHouse || (!isHome && ent.id !== (this.save.activeHorseId ?? horses[0]?.id))) {
        ent.rig.group.visible = false;
        ent.hitProxy.visible = false;
        continue;
      }
      const isRidden = this.mounted && this.save.activeHorseId === ent.id;
      ent.rig.group.visible = !this.insideEarlHall && !this.insideTavern;
      ent.hitProxy.visible = !isRidden;

      let isMoving = false;
      let animSpeed = 10;
      const isLed = this.save.leadingHorseId === ent.id && Boolean(activeIsl);
      const hitchedIds = this.getHitchedHorseIds();
      const hitchIdx = hitchedIds.indexOf(ent.id);
      const isHitched = hitchIdx >= 0 && tier > 0 && isHome;

      if (isLed && isHitched && activeIsl && hitchIdx === 0) {
        // Leading the lead hitched horse by rope on foot — position ahead-right inside FOV while wagon trails behind!
        const fwdX = Math.sin(this.playerYaw);
        const fwdZ = Math.cos(this.playerYaw);
        const rightX = Math.cos(this.playerYaw);
        const rightZ = -Math.sin(this.playerYaw);
        const tx = this.playerPos.x + fwdX * 1.65 + rightX * 2.25;
        const tz = this.playerPos.z + fwdZ * 1.65 + rightZ * 2.25;
        const dx = tx - ent.pos.x;
        const dz = tz - ent.pos.z;
        const dist = Math.hypot(dx, dz);
        let movedDist = 0;
        if (dist > 0.35) {
          const step = Math.min(dist, Math.max(4.8, playerSpeed * 1.12) * dt);
          ent.pos.x += (dx / dist) * step;
          ent.pos.z += (dz / dist) * step;
          if (isHome) this.resolveSolidCollision(ent.pos, 0.95);
          const targetYaw = dist > 1.2 ? Math.atan2(dx, dz) : this.playerYaw;
          ent.yaw += angleDiff(ent.yaw, targetYaw) * Math.min(1, dt * 8.5);
          movedDist = step;
          isMoving = dist > 0.55 || playerSpeed > 0.25;
          animSpeed = 6.5 + Math.min(6, playerSpeed * 0.72);
        } else {
          ent.yaw += angleDiff(ent.yaw, this.playerYaw) * Math.min(1, dt * 6);
          isMoving = playerSpeed > 0.3;
          animSpeed = 6.0 + Math.min(6, playerSpeed * 0.72);
        }
        ent.pos.y = walkSurfaceHeightAt(activeIsl, ent.pos.x, ent.pos.z);
        this.hitchedHorsePos.copy(ent.pos);
        this.hitchedHorseYaw = ent.yaw;

        // Articulated trailer pivot for the wagon trailing behind the led horse
        const oldWx = this.wagonPos.x;
        const oldWz = this.wagonPos.z;
        const hdx = ent.pos.x - this.wagonPos.x;
        const hdz = ent.pos.z - this.wagonPos.z;
        const desiredWagonYaw = Math.atan2(hdx, hdz);
        const rawDiff = angleDiff(this.wagonYaw, desiredWagonYaw);
        if (movedDist > 0.002) {
          this.wagonYaw += rawDiff * Math.min(1, (movedDist / HITCH_DIST) * 1.65);
        }
        const hitchAngle = angleDiff(this.wagonYaw, ent.yaw);
        const maxHitch = 0.88;
        if (Math.abs(hitchAngle) > maxHitch) {
          this.wagonYaw = ent.yaw - Math.sign(hitchAngle) * maxHitch;
        }
        this.wagonPos.x = ent.pos.x - Math.sin(this.wagonYaw) * HITCH_DIST;
        this.wagonPos.z = ent.pos.z - Math.cos(this.wagonYaw) * HITCH_DIST;
        this.wagonPos.y = walkSurfaceHeightAt(skagen, this.wagonPos.x, this.wagonPos.z);
        const wMoved = Math.hypot(this.wagonPos.x - oldWx, this.wagonPos.z - oldWz);
        if (wMoved > 0.002 && this.wagonRig) {
          const wDot = (this.wagonPos.x - oldWx) * Math.sin(this.wagonYaw) + (this.wagonPos.z - oldWz) * Math.cos(this.wagonYaw);
          const dirSign = wDot >= 0 ? 1 : -1;
          for (const w of this.wagonRig.wheels) w.rotation.x += dirSign * wMoved * 1.45;
        }
        this.wagonRig.group.position.copy(this.wagonPos);
        this.wagonRig.group.rotation.y = this.wagonYaw;
        activeLedHorseEnt = ent;
      } else if (isHitched) {
        // Multi-horse team formation (1 to 4 horses cleanly harnessed ahead of the wagon!)
        const fOff = this.getHitchFormationOffset(hitchIdx, hitchedIds.length);
        const teamYaw = this.hitchedHorseYaw;
        const tfx = Math.sin(teamYaw);
        const tfz = Math.cos(teamYaw);
        const trx = Math.cos(teamYaw);
        const trz = -Math.sin(teamYaw);
        const baseX = this.drivingWagon ? this.hitchedHorsePos.x : this.wagonPos.x + tfx * 4.05;
        const baseZ = this.drivingWagon ? this.hitchedHorsePos.z : this.wagonPos.z + tfz * 4.05;
        const relFwd = fOff.fwd - 4.05;
        const hx = baseX + tfx * relFwd + trx * fOff.side;
        const hz = baseZ + tfz * relFwd + trz * fOff.side;
        ent.pos.set(hx, walkSurfaceHeightAt(skagen, hx, hz), hz);
        ent.yaw = teamYaw;
        isMoving = wagonSpeed > 0.35;
        animSpeed = 6 + wagonSpeed * 0.85;
      } else if (this.mounted && this.save.activeHorseId === ent.id) {
        // Physically ridden under the player — share exact stride phase with rider camera
        ent.pos.copy(this.playerPos);
        ent.yaw = this.playerYaw;
        isMoving = playerSpeed > 0.4;
        ent.walkPhase = this.playerWalkPhase;
        animSpeed = 0;
      } else if (isLed && activeIsl) {
        // Led side-by-side on the player's SCREEN RIGHT flank so the horse & taut rope stay clearly visible in FPV!
        const isPortraitView = this.camera.aspect < 1.0;
        const fwdX = Math.sin(this.playerYaw);
        const fwdZ = Math.cos(this.playerYaw);
        // camera.rotation.y = playerYaw + PI => screen-right (+X) is (-cos(yaw), 0, sin(yaw))
        const screenRightX = -Math.cos(this.playerYaw);
        const screenRightZ = Math.sin(this.playerYaw);
        const fwdOff = isPortraitView ? 3.55 : 2.35;
        const sideOff = isPortraitView ? 0.90 : 1.62;
        const tx = this.playerPos.x + fwdX * fwdOff + screenRightX * sideOff;
        const tz = this.playerPos.z + fwdZ * fwdOff + screenRightZ * sideOff;
        const dx = tx - ent.pos.x;
        const dz = tz - ent.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.28) {
          const pace = Math.max(6.2, playerSpeed * 1.42);
          const step = Math.min(dist, pace * dt);
          ent.pos.x += (dx / dist) * step;
          ent.pos.z += (dz / dist) * step;
          if (isHome) this.resolveSolidCollision(ent.pos, 0.92);
          const targetYaw = dist > 1.8 ? Math.atan2(dx, dz) : this.playerYaw;
          ent.yaw += angleDiff(ent.yaw, targetYaw) * Math.min(1, dt * 10);
          isMoving = dist > 0.45 || playerSpeed > 0.25;
          animSpeed = 6.5 + Math.min(6, playerSpeed * 0.68);
        } else {
          ent.yaw += angleDiff(ent.yaw, this.playerYaw) * Math.min(1, dt * 7);
          isMoving = playerSpeed > 0.3;
          animSpeed = 6.0 + Math.min(6, playerSpeed * 0.68);
        }
        ent.pos.y = walkSurfaceHeightAt(activeIsl, ent.pos.x, ent.pos.z);
        activeLedHorseEnt = ent;
      } else if (isHome) {
        // Stay right where dismounted/released until explicitly told "Go Home"
        if (!saveH.returningHome && typeof saveH.stayX === 'number' && typeof saveH.stayZ === 'number') {
          ent.pos.x = saveH.stayX;
          ent.pos.z = saveH.stayZ;
          if (typeof saveH.stayYaw === 'number') ent.yaw = saveH.stayYaw;
          ent.pos.y = walkSurfaceHeightAt(skagen, ent.pos.x, ent.pos.z);
        } else {
          // Returning home (or never left stable) — trot to stall inside the Horse Stable
          const stallPos = this.getHorseStallPosition(saveH.homeSlot);
          const dx = stallPos.x - ent.pos.x;
          const dz = stallPos.z - ent.pos.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.25) {
            ent.pos.x += (dx / dist) * Math.min(dist, 4.2 * dt);
            ent.pos.z += (dz / dist) * Math.min(dist, 4.2 * dt);
            ent.yaw += angleDiff(ent.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 6);
            isMoving = true;
            animSpeed = 7.5;
          } else {
            ent.yaw += angleDiff(ent.yaw, 0) * Math.min(1, dt * 4);
            saveH.returningHome = false;
          }
          ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z) + (this.save.horseStableBuilt ? 0.22 : 0);
        }
      }

      ent.rig.group.position.copy(ent.pos);
      ent.rig.group.rotation.y = ent.yaw;
      ent.hitProxy.position.set(ent.pos.x, ent.pos.y + 1.15, ent.pos.z);
      ent.hitProxy.rotation.y = ent.yaw;

      if (isMoving && animSpeed > 0) ent.walkPhase += dt * animSpeed;
      const isRiddenNow = this.mounted && this.save.activeHorseId === ent.id;
      const horseMode: 'idle' | 'walk' | 'trot' | 'gallop' = !isMoving
        ? 'idle'
        : isRiddenNow
          ? this.horseGait === 'gallop' && playerSpeed > 2.2
            ? 'gallop'
            : 'trot'
          : isHitched
            ? wagonSpeed > 13.2 ? 'gallop' : wagonSpeed > 5.0 ? 'trot' : 'walk'
            : isLed
              ? playerSpeed > 5.2 ? 'trot' : 'walk'
              : 'walk';
      animateHorseGait(ent.rig, ent.walkPhase, horseMode, this.elapsed, saveH.homeSlot * 1.7);
    }

    // Dynamic world-space leather control ropes & harness traces attached directly to EVERY hitched horse's bridle & collar!
    if (this.wagonReinMeshes.length > 0) {
      const hitchedIds = this.getHitchedHorseIds();
      const showWagonRopes =
        hitchedIds.length > 0 &&
        tier > 0 &&
        isHome &&
        !this.insideHouse &&
        !this.insideEarlHall &&
        !this.insideTavern &&
        !this.inCave;
      for (const m of this.wagonReinMeshes) m.visible = false;
      if (showWagonRopes) {
        const wfx = Math.sin(this.wagonYaw);
        const wfz = Math.cos(this.wagonYaw);
        const wrx = Math.cos(this.wagonYaw);
        const wrz = -Math.sin(this.wagonYaw);
        const startHandBase = new THREE.Vector3(
          this.drivingWagon ? this.playerPos.x + wfx * 0.62 : this.wagonPos.x + wfx * 1.18,
          this.drivingWagon ? this.playerPos.y + 2.18 : this.wagonPos.y + 1.88,
          this.drivingWagon ? this.playerPos.z + wfz * 0.62 : this.wagonPos.z + wfz * 1.18,
        );
        const yokeCenter = new THREE.Vector3(
          this.wagonPos.x + wfx * 3.15,
          this.wagonPos.y + 1.08,
          this.wagonPos.z + wfz * 3.15,
        );
        for (let i = 0; i < Math.min(MAX_HITCHED_HORSES, hitchedIds.length); i++) {
          const ent = this.horseEntities.find((e) => e.id === hitchedIds[i]);
          if (!ent) continue;
          const hfx = Math.sin(ent.yaw);
          const hfz = Math.cos(ent.yaw);
          const hrx = Math.cos(ent.yaw);
          const hrz = -Math.sin(ent.yaw);
          const headBob = Math.sin(ent.walkPhase) * (wagonSpeed > 0.35 ? 0.05 : 0.01);
          // Control ropes attach RIGHT TO the horse's bridle/head rings (both left & right sides!)
          const bridleL = new THREE.Vector3(ent.pos.x + hfx * 1.15 - hrx * 0.22, ent.pos.y + 1.72 + headBob, ent.pos.z + hfz * 1.15 - hrz * 0.22);
          const bridleR = new THREE.Vector3(ent.pos.x + hfx * 1.15 + hrx * 0.22, ent.pos.y + 1.72 + headBob, ent.pos.z + hfz * 1.15 + hrz * 0.22);
          // Harness traces attach from yoke bar to the horse's shoulders/collar
          const collarL = new THREE.Vector3(ent.pos.x + hfx * 0.38 - hrx * 0.34, ent.pos.y + 1.24, ent.pos.z + hfz * 0.38 - hrz * 0.34);
          const collarR = new THREE.Vector3(ent.pos.x + hfx * 0.38 + hrx * 0.34, ent.pos.y + 1.24, ent.pos.z + hfz * 0.38 + hrz * 0.34);
          const handL = startHandBase.clone().addScaledVector(new THREE.Vector3(wrx, 0, wrz), -0.26);
          const handR = startHandBase.clone().addScaledVector(new THREE.Vector3(wrx, 0, wrz), 0.26);
          const yokeL = yokeCenter.clone().addScaledVector(new THREE.Vector3(wrx, 0, wrz), -0.46);
          const yokeR = yokeCenter.clone().addScaledVector(new THREE.Vector3(wrx, 0, wrz), 0.46);
          const baseIdx = i * 4;
          const sag = this.drivingWagon ? 0.14 : 0.28;
          this.updateDynamicRopeMesh(this.wagonReinMeshes[baseIdx], handL, bridleL, sag, 0.022);
          this.updateDynamicRopeMesh(this.wagonReinMeshes[baseIdx + 1], handR, bridleR, sag, 0.022);
          this.updateDynamicRopeMesh(this.wagonReinMeshes[baseIdx + 2], yokeL, collarL, 0.06, 0.028);
          this.updateDynamicRopeMesh(this.wagonReinMeshes[baseIdx + 3], yokeR, collarR, 0.06, 0.028);
        }
      }
    }

    // Dynamic thin curved braided lead rope connecting player's right hand directly to horse's bridle ring!
    if (this.leadRopeMesh && this.leadRopeGeo) {
      const showRope =
        Boolean(activeLedHorseEnt) &&
        this.mode === 'land' &&
        !this.mounted &&
        !this.drivingWagon &&
        !this.insideHouse &&
        !this.insideEarlHall &&
        !this.insideTavern;
      if (showRope && activeLedHorseEnt) {
        // camera.rotation.y = playerYaw + PI => screen-right (+X) is (-cos(yaw), 0, sin(yaw))
        const screenRightX = -Math.cos(this.playerYaw);
        const screenRightZ = Math.sin(this.playerYaw);
        const fwdX = Math.sin(this.playerYaw);
        const fwdZ = Math.cos(this.playerYaw);
        // Anchor right at the visible FPV right hand position
        this._ropeStart.set(
          this.playerPos.x + fwdX * 0.58 + screenRightX * 0.28,
          this.playerPos.y + 1.66 + Math.sin(this.fpvPitch) * 0.22,
          this.playerPos.z + fwdZ * 0.58 + screenRightZ * 0.28,
        );
        // Anchor right at the led horse's bridle/halter ring
        this._ropeEnd.set(
          activeLedHorseEnt.pos.x + Math.sin(activeLedHorseEnt.yaw) * 1.15,
          activeLedHorseEnt.pos.y + 1.56,
          activeLedHorseEnt.pos.z + Math.cos(activeLedHorseEnt.yaw) * 1.15,
        );
        const posAttr = this.leadRopeGeo.getAttribute('position') as THREE.BufferAttribute;
        const ropeSegs = 10;
        const ropeRadSegs = 5;
        const radius = 0.015;
        this._ropeDir.subVectors(this._ropeEnd, this._ropeStart);
        const ropeDist = Math.max(0.2, this._ropeDir.length());
        const sag = Math.min(0.18, Math.max(0.04, 0.26 - ropeDist * 0.05));
        this._ropeDir.normalize();
        this._ropeSide.crossVectors(this._ropeDir, this._ropeUp);
        if (this._ropeSide.lengthSq() < 0.0001) this._ropeSide.set(1, 0, 0);
        this._ropeSide.normalize();
        this._ropeNormal.crossVectors(this._ropeSide, this._ropeDir).normalize();
        for (let i = 0; i <= ropeSegs; i++) {
          const t = i / ropeSegs;
          const catenary = -Math.sin(t * Math.PI) * sag;
          const cx = THREE.MathUtils.lerp(this._ropeStart.x, this._ropeEnd.x, t);
          const cy = THREE.MathUtils.lerp(this._ropeStart.y, this._ropeEnd.y, t) + catenary;
          const cz = THREE.MathUtils.lerp(this._ropeStart.z, this._ropeEnd.z, t);
          for (let j = 0; j <= ropeRadSegs; j++) {
            const ang = (j / ropeRadSegs) * Math.PI * 2;
            const ca = Math.cos(ang) * radius;
            const sa = Math.sin(ang) * radius;
            const vi = i * (ropeRadSegs + 1) + j;
            posAttr.setXYZ(
              vi,
              cx + this._ropeSide.x * ca + this._ropeNormal.x * sa,
              cy + this._ropeSide.y * ca + this._ropeNormal.y * sa,
              cz + this._ropeSide.z * ca + this._ropeNormal.z * sa,
            );
          }
        }
        posAttr.needsUpdate = true;
        this.leadRopeGeo.computeVertexNormals();
        this.leadRopeMesh.visible = true;
      } else {
        this.leadRopeMesh.visible = false;
      }
    }

    // Chained livestock caravan & ropes are updated directly in updateLivestock() so they stay synced with wagon/pen/dealer state
  }

  private updateVisitorBoatAndTavern(dt: number): void {
    const skagen = this.islands[0]?.def;
    if (!skagen || !this.visitorBoat) return;

    if (this.visitorBoatState === 'away') {
      this.visitorBoatTimer -= dt;
      if (this.visitorBoatTimer <= 0) {
        this.visitorBoatState = 'arriving';
        this.visitorBoatZ = 278;
        this.visitorBoat.visible = true;
      }
    } else if (this.visitorBoatState === 'arriving') {
      this.visitorBoatZ -= 12 * dt;
      this.visitorBoat.position.set(-14, Math.sin(this.elapsed * 2) * 0.14, this.visitorBoatZ);
      if (this.visitorBoatZ <= 228) {
        this.visitorBoatState = 'docked';
        this.visitorBoatTimer = 90;
        this.spawnVisitorTravelers(skagen);
        this.showBanner('A visiting merchant boat moored at Skagen harbor!', 'gold', 3.4);
      }
    } else if (this.visitorBoatState === 'docked') {
      this.visitorBoat.position.set(-14, Math.sin(this.elapsed * 2) * 0.14, 228);
      this.visitorBoatTimer -= dt;
      if (this.visitorBoatTimer <= 0 && this.visitorNpcs.length === 0) {
        this.visitorBoatState = 'leaving';
      }
    } else if (this.visitorBoatState === 'leaving') {
      this.visitorBoatZ += 12 * dt;
      this.visitorBoat.position.set(-14, Math.sin(this.elapsed * 2) * 0.14, this.visitorBoatZ);
      if (this.visitorBoatZ >= 305) {
        this.visitorBoat.visible = false;
        this.visitorBoatState = 'away';
        this.visitorBoatTimer = 75;
      }
    }

    // Orik's dedicated merchant ship sailing animation (strictly 3-day schedule driven by advanceInGameDay)
    if (this.orikShip) {
      if (this.orikShipState === 'arriving') {
        this.orikShip.visible = true;
        this.orikShipZ -= 14 * dt;
        this.orikShip.position.set(14, Math.sin(this.elapsed * 1.8 + 0.9) * 0.14, this.orikShipZ);
        if (this.orikShipZ <= 228) {
          this.orikShipZ = 228;
          this.orikShipState = 'docked';
        }
      } else if (this.orikShipState === 'docked') {
        this.orikShip.visible = true;
        this.orikShip.position.set(14, Math.sin(this.elapsed * 1.8 + 0.9) * 0.14, 228);
        this.orikShip.rotation.z = Math.sin(this.elapsed * 1.2 + 0.7) * 0.025;
      } else if (this.orikShipState === 'leaving') {
        this.orikShip.visible = true;
        this.orikShipZ += 14 * dt;
        this.orikShip.position.set(14, Math.sin(this.elapsed * 1.8 + 0.9) * 0.14, this.orikShipZ);
        if (this.orikShipZ >= 305) {
          this.orikShip.visible = false;
          this.orikShipState = 'away';
        }
      } else {
        this.orikShip.visible = false;
      }
    }

    // Gentle bobbing & roll for the 4 moored NPC harbor ships
    for (const hs of this.npcHarborShips) {
      hs.group.position.set(
        hs.baseX,
        Math.sin(this.elapsed * 1.55 + hs.phase) * hs.amp,
        hs.baseZ,
      );
      hs.group.rotation.z = Math.sin(this.elapsed * 1.05 + hs.phase * 1.3) * 0.022;
      hs.group.rotation.x = Math.cos(this.elapsed * 0.9 + hs.phase) * 0.012;
    }

    // Move visiting NPCs from harbor pier -> harbor markets -> tavern -> harbor pier
    for (let i = this.visitorNpcs.length - 1; i >= 0; i--) {
      const v = this.visitorNpcs[i];
      const dx = v.target.x - v.pos.x;
      const dz = v.target.z - v.pos.z;
      const dist = Math.hypot(dx, dz);
      let moving = false;
      if (dist > 1.4) {
        const px0 = v.pos.x;
        const pz0 = v.pos.z;
        v.pos.x += (dx / dist) * 3.8 * dt;
        v.pos.z += (dz / dist) * 3.8 * dt;
        this.resolveSolidCollision(v.pos, 0.54);
        // Gentle sidestep if blocked by a fence/building/well
        if (Math.hypot(v.pos.x - px0, v.pos.z - pz0) < 0.8 * dt) {
          v.pos.x += (-dz / dist) * 2.2 * dt;
          v.pos.z += (dx / dist) * 2.2 * dt;
          this.resolveSolidCollision(v.pos, 0.54);
        }
        v.rig.group.rotation.y += angleDiff(v.rig.group.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 8);
        moving = Math.hypot(v.pos.x - px0, v.pos.z - pz0) > 0.1 * dt;
      } else {
        v.timer -= dt;
        if (v.timer <= 0) {
          if (v.phase === 'to_market') {
            v.phase = 'to_tavern';
            v.target.set(this.tavernPos.x + (Math.random() - 0.5) * 3, 0, this.tavernPos.z + 5.6);
            v.timer = 12;
          } else if (v.phase === 'to_tavern') {
            v.phase = 'dine';
            v.timer = 14;
            if (this.save.ownsTavern) this.serveTavernPatron();
          } else if (v.phase === 'dine') {
            v.phase = 'to_dock';
            v.target.set(-2, 0, 193);
            v.timer = 1;
          } else {
            this.scene.remove(v.rig.group);
            this.disposeObject3D(v.rig.group);
            this.visitorNpcs.splice(i, 1);
            continue;
          }
        }
      }
      v.pos.y = walkSurfaceHeightAt(skagen, v.pos.x, v.pos.z);
      v.rig.group.position.copy(v.pos);
      v.rig.setWalkAnim(moving, this.elapsed + i * 1.9, 1.32);
    }

    // Regular evening villager dining when player owns the Tavern! (Barkeep speeds up service)
    if (this.save.ownsTavern && this.phase === 'playing') {
      this.tavernPatronTimer -= dt;
      if (this.tavernPatronTimer <= 0) {
        const evening = (this.save.timeOfDay ?? 0.34) > 0.72 || (this.save.timeOfDay ?? 0.34) < 0.16;
        const speedMult = this.hasActiveBarkeep() ? 0.58 : 1.0;
        this.tavernPatronTimer = (evening ? 16 : 28) * speedMult;
        this.serveTavernPatron();
      }
    }
  }

  private spawnVisitorTravelers(skagen: IslandDef): void {
    const colors = [0x3b6e8c, 0x8c5a3b];
    for (let i = 0; i < 2; i++) {
      const rig = buildNpcCharacter({
        id: 'orik',
        name: 'Traveler',
        role: 'Visitor',
        x: -2 + i * 2,
        z: 190,
        rotY: Math.PI,
        tunicColor: colors[i],
        cloakColor: 0x3b3530,
        greeting: '',
      });
      const px = -2 + i * 2.2;
      const pz = 193;
      const py = walkSurfaceHeightAt(skagen, px, pz);
      rig.group.position.set(px, py, pz);
      this.scene.add(rig.group);
      const marketX = i === 0 ? 26 : -26;
      this.visitorNpcs.push({
        rig,
        pos: new THREE.Vector3(px, py, pz),
        target: new THREE.Vector3(marketX, 0, 156),
        phase: 'to_market',
        timer: 10,
      });
    }
  }

  private serveTavernPatron(): void {
    let earned = 0;
    if (this.save.tavernAle > 0) {
      this.save.tavernAle--;
      earned += TAVERN_PRICES.aleSell;
    }
    if (this.save.tavernFood > 0) {
      this.save.tavernFood--;
      earned += TAVERN_PRICES.foodSell;
    }
    if (earned > 0) {
      // Ale & food sales earn Silver seamlessly rolled into the tavern till (100s = 1g)
      this.save.tavernGoldBank = Math.round(((this.save.tavernGoldBank ?? 0) * SILVER_PER_GOLD) + earned) / SILVER_PER_GOLD;
      this.save.tavernTotalServed = (this.save.tavernTotalServed ?? 0) + 1;
    }
  }

  private updateLivestock(dt: number): void {
    const skagen = this.islands[0]?.def;
    if (!skagen) return;

    // Grow babies into adults & breed adult male+female pairs inside built pen (ONLY while watered & fed!)
    if (this.phase === 'playing') {
      const animalCount = this.save.livestock.length;
      if (animalCount > 0) {
        const drainRate = (0.35 + animalCount * 0.08) * 0.85 * dt;
        this.save.penWater = Math.max(0, this.save.penWater - drainRate);
        this.save.penFeed = Math.max(0, this.save.penFeed - drainRate * 0.85 * 0.7 * 0.85);
      }
      const troughSig = `${Math.round(this.save.penWater)}|${Math.round(this.save.penFeed)}`;
      if (troughSig !== this.lastTroughSig) {
        this.lastTroughSig = troughSig;
        this.troughsRig?.setLevels(this.save.penWater, this.save.penFeed, getPenBarrelMax(this.save));
      }
      const caredFor = this.save.penWater > 1 && this.save.penFeed > 1;

      const countsBySpecies: Partial<Record<LivestockSpecies, { adultM: number; adultF: number }>> = {};
      let hasBreedCandidate = false;
      let penCount = 0;
      let dogCount = 0;
      for (let i = 0; i < animalCount; i++) {
        const item = this.save.livestock[i];
        if (item.species === 'dog') dogCount++;
        else penCount++;
        const def = LIVESTOCK_DEFS[item.species];
        if (item.stage === 'baby') {
          if (caredFor) item.ageProgress += dt / def.growSeconds;
          if (item.ageProgress >= 1) {
            item.ageProgress = 1;
            item.stage = 'adult';
            this.showBanner(`Your ${def.babyName} grew into an adult ${def.name}!`, 'gold', 3.0);
          }
        } else {
          if (item.breedCooldown > 0) item.breedCooldown = Math.max(0, item.breedCooldown - dt);
          if (this.save.penBuilt && caredFor && item.breedCooldown <= 0) {
            const slot = countsBySpecies[item.species] ?? { adultM: 0, adultF: 0 };
            if (item.sex === 'male') slot.adultM++;
            else slot.adultF++;
            countsBySpecies[item.species] = slot;
            if (slot.adultM >= 1 && slot.adultF >= 1) hasBreedCandidate = true;
          }
        }
      }

      // Trigger breeding when pen has an adult male + female pair
      if (this.save.penBuilt && hasBreedCandidate) {
        for (const sp of Object.keys(countsBySpecies) as LivestockSpecies[]) {
          const pair = countsBySpecies[sp];
          if (!pair || pair.adultM < 1 || pair.adultF < 1) continue;
          if (sp === 'dog' ? dogCount >= MAX_GUARD_DOGS : penCount >= getMaxPenAnimals(this.save)) continue;
          const def = LIVESTOCK_DEFS[sp];
          let male = null;
          let female = null;
          for (let j = 0; j < this.save.livestock.length; j++) {
            const a = this.save.livestock[j];
            if (a.species !== sp || a.stage !== 'adult' || a.breedCooldown > 0) continue;
            if (a.sex === 'male' && !male) male = a;
            else if (a.sex === 'female' && !female) female = a;
            if (male && female) break;
          }
          if (male && female) {
            male.breedCooldown = def.breedCooldown;
            female.breedCooldown = def.breedCooldown;
            const babySex: AnimalSex = Math.random() < 0.5 ? 'male' : 'female';
            this.save.livestock.push({
              id: `${sp}_baby_${Date.now()}_${Math.floor(Math.random() * 999)}`,
              species: sp,
              sex: babySex,
              stage: 'baby',
              ageProgress: 0,
              breedCooldown: 0,
            });
            this.syncLivestockMeshes();
            this.spawnParticles(_vecA.copy(this.penPos).setY(this.penPos.y + 1.2), 0xf2d16b, 12, 4.5, 0.8);
            this.audio.playCoin();
            this.showBanner(`A new ${babySex} ${def.babyName} was born in your pen!`, 'gold', 3.4);
            this.persistSave();
            break;
          }
        }
      }
    }

    // Animate & patrol livestock + guard dogs + wagon-loaded animals + chained rope caravan!
    this.hideCaravanRopes();
    const livestockList = this.save.livestock;
    const wagonIds = this.save.wagonAnimalIds ?? [];
    const leadIds = this.getLeadingAnimalIds();
    const wagonTier = this.save.wagonTier ?? 0;
    const wagonSc = wagonTier >= 2 ? 1.16 : 0.96;
    const wfx = Math.sin(this.wagonYaw);
    const wfz = Math.cos(this.wagonYaw);
    const wrx = Math.cos(this.wagonYaw);
    const wrz = -Math.sin(this.wagonYaw);
    const wagonSlotsLocal: [number, number][] = [
      [-0.44, 0.16],
      [0.44, 0.16],
      [-0.44, -0.82],
      [0.44, -0.82],
    ];
    const showOverworld =
      this.mode === 'land' &&
      this.activeIslandId === 'skagen' &&
      !this.insideHouse &&
      !this.insideEarlHall &&
      !this.insideTavern &&
      !this.inCave;

    for (let i = 0; i < this.livestockEntities.length; i++) {
      const ent = this.livestockEntities[i];
      let saveItem = null;
      for (let j = 0; j < livestockList.length; j++) {
        if (livestockList[j].id === ent.id) {
          saveItem = livestockList[j];
          break;
        }
      }
      if (!saveItem) continue;
      const isDog = ent.species === 'dog';
      const fedPower = saveItem.fedPower ?? 0;
      const gDays = LIVESTOCK_DEFS[ent.species].growDays;
      const ageRatio = Math.min(1.5, (saveItem.ageDays ?? 0) / Math.max(1, gDays));
      const baseScale = isDog
        ? saveItem.stage === 'adult'
          ? 1.0 + Math.min(0.14, (ageRatio - 1) * 0.25) + fedPower * 0.22
          : 0.42 + saveItem.ageProgress * 0.58 + fedPower * 0.16
        : saveItem.stage === 'adult'
          ? 1.0 + Math.min(0.12, Math.max(0, ageRatio - 1) * 0.22)
          : 0.38 + saveItem.ageProgress * 0.62;

      const wagonSlotIdx = wagonIds.indexOf(ent.id);
      const isInWagon = wagonSlotIdx >= 0;
      const isLed = !isInWagon && leadIds.includes(ent.id);
      const isAtDealer = !isInWagon && !isLed && saveItem.transit === 'at_dealer';

      // Animals riding physically inside the wagon bed!
      if (isInWagon) {
        ent.rig.group.visible = showOverworld && wagonTier > 0;
        if (ent.hitProxy) ent.hitProxy.visible = false;
        const [lx, lz] = wagonSlotsLocal[wagonSlotIdx % wagonSlotsLocal.length];
        const fitScale = ent.species === 'cow' ? Math.min(baseScale, 0.72) : Math.min(baseScale, 0.88);
        ent.rig.group.scale.setScalar(fitScale);
        ent.pos.set(
          this.wagonPos.x + wrx * lx * wagonSc + wfx * lz * wagonSc,
          this.wagonPos.y + 1.02 * wagonSc,
          this.wagonPos.z + wrz * lx * wagonSc + wfz * lz * wagonSc,
        );
        ent.yaw = this.wagonYaw;
        ent.rig.group.position.copy(ent.pos);
        ent.rig.group.rotation.y = ent.yaw;
        for (let l = 0; l < 4; l++) ent.rig.legs[l].rotation.x = Math.sin(this.elapsed * 2 + l + wagonSlotIdx) * 0.05;
        ent.rig.tail.rotation.y = Math.sin(this.elapsed * 3.8 + wagonSlotIdx) * 0.25;
        continue;
      }

      // Led caravan animals are positioned together right after this loop so each follows the previous in a tight chain!
      if (isLed) {
        ent.rig.group.visible = showOverworld;
        ent.rig.group.scale.setScalar(baseScale);
        if (ent.hitProxy) ent.hitProxy.visible = false;
        continue;
      }

      ent.rig.group.visible = showOverworld;
      const targetScale = baseScale;
      ent.rig.group.scale.setScalar(targetScale);

      if (ent.attackTimer > 0) ent.attackTimer -= dt;
      let moving = false;

      // Guard Dog AI: chase nearby wolves near the farmstead while steering around obstacles & pond
      if (!isAtDealer && isDog && this.phase === 'playing' && this.mode === 'land' && this.activeIslandId === 'skagen') {
        let targetWolf: AnimalEntity | null = null;
        let bestDist = 26;
        for (const w of this.animals) {
          if (w.dead || w.kind !== 'wolf') continue;
          const dw = w.pos.distanceTo(this.penPos);
          if (dw < 32 && w.pos.distanceTo(ent.pos) < bestDist) {
            bestDist = w.pos.distanceTo(ent.pos);
            targetWolf = w;
          }
        }
        if (targetWolf) {
          const dx = targetWolf.pos.x - ent.pos.x;
          const dz = targetWolf.pos.z - ent.pos.z;
          const dist = Math.max(0.1, Math.hypot(dx, dz));
          ent.yaw += angleDiff(ent.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 10);
          if (dist > 1.8) {
            ent.pos.x += (dx / dist) * 7.8 * dt;
            ent.pos.z += (dz / dist) * 7.8 * dt;
            moving = true;
          } else if (ent.attackTimer <= 0) {
            ent.attackTimer = 0.85;
            const dogDmg = saveItem.stage === 'adult' ? 16 + Math.round(fedPower * 14) : 9 + Math.round(fedPower * 6);
            this.damageAnimal(targetWolf, dogDmg, _vecA.set(dx / dist, 0.1, dz / dist));
          }
        }
      }

      const homeCenter = isAtDealer ? this.livestockDisplayPenPos : this.penPos;
      if (!moving) {
        ent.wanderTimer -= dt;
        if (ent.wanderTimer <= 0) {
          ent.wanderTimer = 2.0 + Math.random() * 2.8;
          const maxR = isAtDealer ? 3.2 : isDog ? 11.5 : this.save.penBuilt ? 4.2 : 2.6;
          if (ent.pos.distanceTo(homeCenter) > maxR) {
            ent.wanderAngle = Math.atan2(homeCenter.x - ent.pos.x, homeCenter.z - ent.pos.z);
          } else {
            ent.wanderAngle = Math.random() * Math.PI * 2;
          }
        }
        ent.yaw += angleDiff(ent.yaw, ent.wanderAngle) * Math.min(1, dt * 4);
        const speed = isDog && !isAtDealer ? 2.1 : 1.05;
        ent.pos.x += Math.sin(ent.yaw) * speed * dt;
        ent.pos.z += Math.cos(ent.yaw) * speed * dt;
        moving = true;
      }

      // Guard dog solid obstacle collision + ALL static buildings/fences/walls/stalls/wells/pond
      if (isDog && !isAtDealer) {
        const dogR = 0.82 * targetScale;
        const beforeX = ent.pos.x;
        const beforeZ = ent.pos.z;
        this.resolveSolidCollision(ent.pos, dogR);
        if (Math.hypot(ent.pos.x - beforeX, ent.pos.z - beforeZ) > 0.01) {
          ent.wanderAngle = Math.atan2(ent.pos.x - beforeX, ent.pos.z - beforeZ) + (Math.random() < 0.5 ? 0.85 : -0.85);
        }
        if (this.save.penBuilt) {
          const hx = 5.4 + dogR;
          const hz = 4.2 + dogR;
          const dx = ent.pos.x - this.penPos.x;
          const dz = ent.pos.z - this.penPos.z;
          if (Math.abs(dx) < hx && Math.abs(dz) < hz) {
            if (hx - Math.abs(dx) < hz - Math.abs(dz)) {
              ent.pos.x = this.penPos.x + (dx >= 0 ? hx : -hx);
              ent.wanderAngle = dx >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            } else {
              ent.pos.z = this.penPos.z + (dz >= 0 ? hz : -hz);
              ent.wanderAngle = dz >= 0 ? 0 : Math.PI;
            }
          }
        }
      }

      if (isAtDealer) {
        ent.pos.x = THREE.MathUtils.clamp(ent.pos.x, this.livestockDisplayPenPos.x - 4.0, this.livestockDisplayPenPos.x + 4.0);
        ent.pos.z = THREE.MathUtils.clamp(ent.pos.z, this.livestockDisplayPenPos.z - 3.2, this.livestockDisplayPenPos.z + 3.2);
      } else if (!isDog && this.save.penBuilt) {
        ent.pos.x = THREE.MathUtils.clamp(ent.pos.x, this.penPos.x - 4.9, this.penPos.x + 4.9);
        ent.pos.z = THREE.MathUtils.clamp(ent.pos.z, this.penPos.z - 3.7, this.penPos.z + 3.7);
      } else if (!isDog) {
        ent.pos.x = THREE.MathUtils.clamp(ent.pos.x, this.penPos.x - 3.2, this.penPos.x + 3.2);
        ent.pos.z = THREE.MathUtils.clamp(ent.pos.z, this.penPos.z - 3.2, this.penPos.z + 3.2);
      }

      ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z);
      if (ent.hitProxy) {
        const yOff = ent.species === 'cow' ? 0.9 : 0.65;
        ent.hitProxy.position.set(ent.pos.x, ent.pos.y + yOff * targetScale, ent.pos.z);
        ent.hitProxy.visible = showOverworld;
      }
      ent.rig.group.position.copy(ent.pos);
      ent.rig.group.rotation.y = ent.yaw;
      if (moving) ent.walkPhase += dt * (isDog ? 8.5 : 5.2);
      const stride = Math.sin(ent.walkPhase) * 0.42;
      ent.rig.legs[0].rotation.x = stride;
      ent.rig.legs[3].rotation.x = stride;
      ent.rig.legs[1].rotation.x = -stride;
      ent.rig.legs[2].rotation.x = -stride;
      ent.rig.tail.rotation.y = Math.sin(this.elapsed * 4.5 + ent.walkPhase) * 0.28;
    }

    // Update chained on-foot livestock rope caravan walking behind player with visible 3D hemp rope links!
    if (leadIds.length > 0 && showOverworld) {
      const pFwdX = Math.sin(this.playerYaw);
      const pFwdZ = Math.cos(this.playerYaw);
      const pScreenRightX = -Math.cos(this.playerYaw);
      const pScreenRightZ = Math.sin(this.playerYaw);
      const hasLedHorse = Boolean(this.save.leadingHorseId);
      const anchorPt = new THREE.Vector3(
        this.playerPos.x + (hasLedHorse ? -pScreenRightX * 0.22 : pScreenRightX * 0.16) - pFwdX * 0.22,
        this.playerPos.y + (this.mounted ? 2.05 : 1.32),
        this.playerPos.z + (hasLedHorse ? -pScreenRightZ * 0.22 : pScreenRightZ * 0.16) - pFwdZ * 0.22,
      );
      let prevX = this.playerPos.x - pFwdX * 0.55;
      let prevZ = this.playerPos.z - pFwdZ * 0.55;
      let ropeIdx = 0;

      for (let idx = 0; idx < leadIds.length; idx++) {
        const lid = leadIds[idx];
        const ent = this.livestockEntities.find((e) => e.id === lid);
        if (!ent) continue;
        const sc = ent.rig.group.scale.x;
        const desiredSpacing = idx === 0 ? 2.35 : 2.15;
        const dxToPrev = prevX - ent.pos.x;
        const dzToPrev = prevZ - ent.pos.z;
        const distToPrev = Math.hypot(dxToPrev, dzToPrev);
        let moving = false;
        if (distToPrev > desiredSpacing) {
          const pullDist = distToPrev - desiredSpacing;
          const step = Math.min(pullDist, Math.max(5.5, pullDist * 4.2) * dt);
          const nx = dxToPrev / Math.max(0.001, distToPrev);
          const nz = dzToPrev / Math.max(0.001, distToPrev);
          ent.pos.x += nx * step;
          ent.pos.z += nz * step;
          this.resolveSolidCollision(ent.pos, 0.55);
          ent.yaw += angleDiff(ent.yaw, Math.atan2(nx, nz)) * Math.min(1, dt * 8.5);
          moving = step > 0.008;
        }
        ent.pos.y = islandHeightAt(skagen, ent.pos.x, ent.pos.z);
        ent.rig.group.position.copy(ent.pos);
        ent.rig.group.rotation.y = ent.yaw;
        if (moving) ent.walkPhase += dt * 7.8;
        const stride = moving ? Math.sin(ent.walkPhase) * 0.45 : 0;
        ent.rig.legs[0].rotation.x = stride;
        ent.rig.legs[3].rotation.x = stride;
        ent.rig.legs[1].rotation.x = -stride;
        ent.rig.legs[2].rotation.x = -stride;
        ent.rig.tail.rotation.y = Math.sin(this.elapsed * 4.2 + ent.walkPhase) * 0.28;

        // Visible taut 3D braided hemp rope linking player -> animal 0 -> animal 1 -> ...
        const headReach = (ent.species === 'cow' ? 0.92 : 0.62) * sc;
        const headY = ent.pos.y + (ent.species === 'cow' ? 1.16 : 0.80) * sc;
        const tailReach = (ent.species === 'cow' ? 0.88 : 0.58) * sc;
        const currHead = new THREE.Vector3(
          ent.pos.x + Math.sin(ent.yaw) * headReach,
          headY,
          ent.pos.z + Math.cos(ent.yaw) * headReach,
        );
        if (ropeIdx < this.caravanRopeMeshes.length) {
          this.updateDynamicRopeMesh(this.caravanRopeMeshes[ropeIdx], anchorPt, currHead, 0.14, 0.02);
          ropeIdx++;
        }
        anchorPt.set(
          ent.pos.x - Math.sin(ent.yaw) * tailReach,
          ent.pos.y + (ent.species === 'cow' ? 0.96 : 0.66) * sc,
          ent.pos.z - Math.cos(ent.yaw) * tailReach,
        );
        prevX = ent.pos.x;
        prevZ = ent.pos.z;
      }
    }

    // Occasional wild wolf patrols north of the palisade (never spawns inside town or Earl's House!)
    if (this.phase === 'playing' && this.mode === 'land' && this.activeIslandId === 'skagen' && this.save.penBuilt && this.save.livestock.length > 1) {
      this.wolfScoutTimer -= dt;
      if (this.wolfScoutTimer <= 0) {
        this.wolfScoutTimer = 220;
        const wolf = this.animals.find((a) => !a.dead && a.kind === 'wolf');
        if (wolf) {
          wolf.pos.set(-18 + (Math.random() - 0.5) * 24, islandHeightAt(skagen, -18, -124), -124);
          wolf.aggressive = true;
          this.showBanner('A wild wolf is howling beyond the northern palisade!', 'danger', 3.4);
        }
      }
    }
  }

  private updateBlacksmith(dt: number): void {
    // Animate grand Blacksmith Hall (hammering smith, fire stoking, bellows, smoke, sparks, steam)
    if (this.smithRig) {
      this.smithRig.update(this.elapsed, dt);
      const ownedNow = Boolean(this.save.ownsBlacksmith);
      if (this.lastSmithOwned !== ownedNow) {
        this.lastSmithOwned = ownedNow;
        this.smithRig.setOwned(ownedNow);
      }
    }
    this.streamedSmithRig?.update(this.elapsed, dt);

    // Respawn iron ore nodes & timber woodpiles
    for (const n of this.oreNodes) {
      if (n.respawnTimer > 0) {
        n.respawnTimer = Math.max(0, n.respawnTimer - dt);
        if (n.respawnTimer === 0) n.mesh.scale.setScalar(1.0);
      }
    }
    for (const w of this.woodNodes) {
      if (w.respawnTimer > 0) {
        w.respawnTimer = Math.max(0, w.respawnTimer - dt);
        if (w.respawnTimer === 0) w.mesh.scale.setScalar(1.0);
      }
    }

    // Tick daily forge rental timer (runs during active playing & smithing)
    if (!this.save.ownsBlacksmith && this.save.forgeRentalTimeLeft > 0) {
      this.save.forgeRentalTimeLeft = Math.max(0, this.save.forgeRentalTimeLeft - dt);
      if (this.save.forgeRentalTimeLeft === 0) {
        this.save.forgeCraftsLeft = 0;
        this.showBanner('Your daily forge rental expired', 'neutral', 2.6);
      }
    }

    // Passive income for owners of the Blacksmith Compound
    if (this.save.ownsBlacksmith && this.phase === 'playing') {
      this.save.smithIncomeBank = Math.min(2500, this.save.smithIncomeBank + (SMITH_INCOME_PER_MIN / 60) * dt);
    }
  }

  private updateWorldExtras(dt: number): void {
    // 1. Fish Pond species growth & sculpted swimming animation + surface ripples
    if (this.pondRig) {
      const pondBuiltNow = Boolean(this.save.pondBuilt);
      if (this.lastPondBuilt !== pondBuiltNow) {
        this.lastPondBuilt = pondBuiltNow;
        this.pondRig.setBuilt(pondBuiltNow);
      }
      if (pondBuiltNow) {
        const curPondTier = getPondTier(this.save);
        if (this.lastPondTier !== curPondTier) {
          this.lastPondTier = curPondTier;
          this.pondRig.setTier(curPondTier);
        }
        const pondMult = getPondGrowthMult(this.save);
        if (this.save.pondFish.length > 0 && this.save.pondFeed > 0.5) {
          this.save.pondFeed = Math.max(0, this.save.pondFeed - dt * (0.14 + this.save.pondFish.length * 0.04) * 0.85 * 0.7 * 0.85);
          for (const pf of this.save.pondFish) {
            if (pf.stage === 'fingerling') {
              const def = FISH_DEFS[pf.species ?? 'trout'];
              pf.progress = Math.min(1, pf.progress + (dt / def.growSeconds) * pondMult);
              if (pf.progress >= 1) {
                pf.stage = 'grown';
                this.showBanner(`A ${def.name} in your pond is ready to harvest!`, 'gold', 3.0);
              }
            }
          }
          // Occasional real-time pond breeding when 2+ grown fish of the same species share the fed pond
          const maxPond = getMaxPondFish(this.save);
          if (this.save.pondFeed > 5 && this.save.pondFish.length < maxPond) {
            this.pondBreedTimer += dt;
            if (this.pondBreedTimer >= 165) {
              this.pondBreedTimer = 0;
              const readyBySpecies = new Map<FishSpecies, PondFishSave[]>();
              for (const pf of this.save.pondFish) {
                if (pf.stage === 'grown' && (pf.breedCooldown ?? 0) <= 0) {
                  const sp = pf.species ?? 'trout';
                  const arr = readyBySpecies.get(sp) ?? [];
                  arr.push(pf);
                  readyBySpecies.set(sp, arr);
                }
              }
              for (const [sp, parents] of readyBySpecies) {
                if (parents.length >= 2 && this.save.pondFish.length < maxPond) {
                  parents[0].breedCooldown = 4;
                  parents[1].breedCooldown = 4;
                  this.save.pondFish.push({
                    id: `pf_fry_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
                    species: sp,
                    progress: 0,
                    ageDays: 0,
                    breedCooldown: 0,
                    stage: 'fingerling',
                  });
                  this.showBanner(`A new ${FISH_DEFS[sp].fingerlingName} was born in your fish pond!`, 'gold', 3.0);
                  this.persistSave();
                  break;
                }
              }
            }
          }
        }
        let pondSig = `${this.save.pondFish.length}`;
        for (let i = 0; i < this.save.pondFish.length; i++) {
          const pf = this.save.pondFish[i];
          pondSig += `|${pf.species}:${pf.stage}:${Math.round(pf.progress * 20)}`;
        }
        if (pondSig !== this.lastPondSig) {
          this.lastPondSig = pondSig;
          this.pondRig.setPondFish(this.save.pondFish);
        }
        this.pondRig.fishGroups.forEach((fg, idx) => {
          if (!fg.group.visible) return;
          const speed = 0.38 + (idx % 3) * 0.14;
          const a = this.elapsed * speed + idx * 1.18;
          const rx = 1.2 + (idx % 4) * 0.58;
          const rz = 0.9 + (idx % 3) * 0.48;
          const nx = Math.cos(a) * rx;
          const nz = Math.sin(a) * rz;
          fg.group.position.x = nx;
          fg.group.position.z = nz;
          fg.group.position.y = 0.21 + Math.sin(this.elapsed * 1.8 + idx) * 0.025;
          // Face along tangent of ellipse path & wag tail
          fg.group.rotation.y = Math.atan2(-Math.sin(a) * rx, Math.cos(a) * rz);
          fg.tail.rotation.y = Math.sin(this.elapsed * (6.5 + (idx % 2) * 2) + idx) * 0.38;
        });
        this.pondRig.ripples.forEach((rip, i) => {
          const cycle = (this.elapsed * 0.42 + i * 0.33) % 1;
          rip.scale.setScalar(0.55 + cycle * 2.1);
          const mat = rip.material as THREE.MeshBasicMaterial;
          mat.opacity = (1 - cycle) * 0.32;
        });
      }
    }

    // 1B. Animate barracks soldiers marching slowly in tight joined 2-column unison strictly clear of all buildings & stables!
    const activeBarracks = this.streamedIslandId === 'skagen' ? this.skagenBarracks : this.streamedBarracks;
    if (activeBarracks && activeBarracks.group.visible) {
      const isSkagenCompound = activeBarracks === this.skagenBarracks;
      // Clean wide perimeter rectangle inside Earl compound walls ([-86..56, -96..-24]),
      // completely clear of Barracks Hall (-57.2..-32.8, -63.7..-53.3), racks/range, Watchtower (-60.3..-54.7, -35.3..-29.7),
      // Earl's Town House (-10.25..10.25, -60.5..-48.7), and Royal Stable (24..32.5, -63..-41).
      const compoundWaypoints: [number, number][] = [
        [-72, -74],
        [44, -74],
        [44, -27.2],
        [-72, -27.2],
      ];
      const segLens: number[] = [];
      let totalLen = 0;
      for (let wi = 0; wi < compoundWaypoints.length; wi++) {
        const a = compoundWaypoints[wi];
        const b = compoundWaypoints[(wi + 1) % compoundWaypoints.length];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        segLens.push(len);
        totalLen += len;
      }
      const sampleLoop = (distRaw: number): { x: number; z: number; dx: number; dz: number } => {
        let d = ((distRaw % totalLen) + totalLen) % totalLen;
        for (let wi = 0; wi < compoundWaypoints.length; wi++) {
          const sl = segLens[wi];
          if (d <= sl || wi === compoundWaypoints.length - 1) {
            const a = compoundWaypoints[wi];
            const b = compoundWaypoints[(wi + 1) % compoundWaypoints.length];
            const f = sl > 0.001 ? d / sl : 0;
            return {
              x: a[0] + (b[0] - a[0]) * f,
              z: a[1] + (b[1] - a[1]) * f,
              dx: (b[0] - a[0]) / Math.max(0.001, sl),
              dz: (b[1] - a[1]) / Math.max(0.001, sl),
            };
          }
          d -= sl;
        }
        return { x: compoundWaypoints[0][0], z: compoundWaypoints[0][1], dx: 1, dz: 0 };
      };
      // Shared leader progress & shared stride phase so every marching soldier moves in exact lockstep!
      const marchSpeed = 2.4;
      const leaderDist = (this.elapsed * marchSpeed) % totalLen;
      const unisonPhase = this.elapsed * 3.6;
      const streamedMarchOffset = Math.sin(this.elapsed * 0.55) * 2.1;
      const streamedMarchYaw = Math.cos(this.elapsed * 0.55) >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      let marchRankIdx = 0;
      for (let si = 0; si < activeBarracks.soldiers.length; si++) {
        const s = activeBarracks.soldiers[si];
        if (s.role === 'march') {
          if (isSkagenCompound) {
            const row = Math.floor(marchRankIdx / 2);
            const laneOffset = marchRankIdx % 2 === 0 ? -0.72 : 0.72;
            const pt = sampleLoop(leaderDist - row * 1.85);
            const wx = pt.x + (-pt.dz) * laneOffset;
            const wz = pt.z + pt.dx * laneOffset;
            s.rig.group.position.x = wx - activeBarracks.group.position.x;
            s.rig.group.position.z = wz - activeBarracks.group.position.z;
            const skagenDef = this.islands[0]?.def;
            if (skagenDef) {
              s.rig.group.position.y = islandHeightAt(skagenDef, wx, wz) - activeBarracks.group.position.y;
            }
            s.rig.group.rotation.y = Math.atan2(pt.dx, pt.dz);
            s.rig.legR.rotation.x = Math.sin(unisonPhase) * 0.46;
            s.rig.legL.rotation.x = -Math.sin(unisonPhase) * 0.46;
            s.rig.armR.rotation.x = -0.32 + Math.sin(unisonPhase) * 0.14;
            s.rig.armL.rotation.x = -Math.sin(unisonPhase) * 0.12;
            s.rig.body.position.y = 1.05 + Math.abs(Math.sin(unisonPhase)) * 0.04;
            marchRankIdx++;
          } else {
            s.rig.group.position.x = s.baseX + streamedMarchOffset;
            s.rig.legR.rotation.x = Math.sin(unisonPhase) * 0.44;
            s.rig.legL.rotation.x = -Math.sin(unisonPhase) * 0.44;
            s.rig.armR.rotation.x = -0.32 + Math.sin(unisonPhase) * 0.12;
            s.rig.armL.rotation.x = -Math.sin(unisonPhase) * 0.1;
            s.rig.body.position.y = 1.05 + Math.abs(Math.sin(unisonPhase)) * 0.035;
            s.rig.group.rotation.y = streamedMarchYaw;
          }
        } else if (s.role === 'spar') {
          const t = this.elapsed * 2.4 + s.phase;
          s.rig.armR.rotation.x = -1.6 + Math.sin(t * 1.6) * 0.9;
          s.rig.legR.rotation.x = Math.sin(t) * 0.2;
          s.rig.legL.rotation.x = -Math.sin(t) * 0.2;
        } else {
          const t = this.elapsed * 2.4 + s.phase;
          s.rig.armL.rotation.x = -0.8 + Math.sin(t * 0.8) * 0.15;
          s.rig.armR.rotation.x = -0.9 + Math.sin(t * 0.8) * 0.22;
        }
      }
    }
    if (this.skagenTownGroup.visible) {
      for (const fh of this.brothersFarmhands) {
        const ang = this.elapsed * fh.speed + fh.phase;
        const nx = fh.baseX + Math.cos(ang) * fh.radiusX;
        const nz = fh.baseZ + Math.sin(ang) * fh.radiusZ;
        const vx = -Math.sin(ang) * fh.radiusX;
        const vz = Math.cos(ang) * fh.radiusZ;
        fh.rig.group.position.x = nx;
        fh.rig.group.position.z = nz;
        fh.rig.group.rotation.y = Math.atan2(vx, vz);
        const w = this.elapsed * 4.2 + fh.phase;
        fh.rig.legR.rotation.x = Math.sin(w) * 0.42;
        fh.rig.legL.rotation.x = -Math.sin(w) * 0.42;
        fh.rig.armR.rotation.x = -0.25 + Math.sin(w) * 0.16;
      }
      for (const ba of this.brothersAnimals) {
        ba.rig.group.position.y = ba.baseY + Math.sin(this.elapsed * 1.9 + ba.phase) * 0.015;
        ba.rig.tail.rotation.y = Math.sin(this.elapsed * 3.8 + ba.phase) * 0.25;
        ba.rig.group.rotation.y = ba.baseYaw + Math.sin(this.elapsed * 0.35 + ba.phase) * 0.12;
      }
    }
    if (this.livestockDisplayPen && this.skagenTownGroup.visible) {
      for (const a of this.livestockDisplayPen.animals) {
        a.rig.group.position.y = a.baseY + Math.sin(this.elapsed * 2.2 + a.phase) * 0.015;
        a.rig.tail.rotation.y = Math.sin(this.elapsed * 4.5 + a.phase) * 0.28;
        a.rig.group.rotation.y = a.baseYaw + Math.sin(this.elapsed * 0.5 + a.phase) * 0.08;
      }
    }

    // 1C. Campfire flame flicker (lights themselves are served by the fixed 4-light pool)
    const cfCamX = this.camera.position.x;
    const cfCamZ = this.camera.position.z;
    const indoorsNow = this.insideHouse || this.insideEarlHall || this.insideTavern;
    this.campfires.forEach((cf, idx) => {
      const dx = cf.group.position.x - cfCamX;
      const dz = cf.group.position.z - cfCamZ;
      const near = !indoorsNow && dx * dx + dz * dz <= 42 * 42;
      if (near) {
        const pulse = Math.sin(this.elapsed * 9.5 + idx * 1.9);
        const flick = Math.cos(this.elapsed * 14.3 + idx * 3.1);
        cf.flame.scale.set(0.92 + pulse * 0.1, 0.88 + flick * 0.18, 0.92 + pulse * 0.08);
      }
    });

    // 1D. Survival needs drain (Hunger & Thirst) + Vigor buff timer
    // Running drains Hunger/Thirst faster, but higher SPD training noticeably improves endurance!
    if (this.phase === 'playing' && !this.cookingOpen && !this.tavernDineOpen && !this.pierFishingOpen) {
      const moveSpd = Math.hypot(this.playerVel.x, this.playerVel.z);
      const { total: effNeedStats } = this.getEffectiveStats();
      const enduranceFactor = Math.max(0.42, 1 - Math.max(0, effNeedStats.spd - 10) * 0.014);
      const running = this.mode === 'land' && !this.mounted && moveSpd > 9.0;
      const activeMult = running
        ? 1.55 * enduranceFactor
        : this.mode === 'land' && moveSpd > 0.5
          ? 1.0 * (0.7 + 0.3 * enduranceFactor)
          : 0.62;
      this.save.hunger = Math.max(0, (this.save.hunger ?? 100) - dt * 0.11 * activeMult);
      this.save.thirst = Math.max(0, (this.save.thirst ?? 100) - dt * 0.145 * activeMult);
      if ((this.save.vigorTimer ?? 0) > 0) {
        this.save.vigorTimer = Math.max(0, (this.save.vigorTimer ?? 0) - dt);
      }
      if (this.needsWarningTimer > 0) this.needsWarningTimer -= dt;
      if (this.save.hunger <= 0 || this.save.thirst <= 0) {
        this.playerHp = Math.max(1, this.playerHp - dt * 1.8);
        if (this.needsWarningTimer <= 0) {
          this.needsWarningTimer = 14;
          const msg = this.save.thirst <= 0 ? 'Dehydrated! Drink from a Well or soup' : 'Starving! Cook meat, fish, or soup at a campfire';
          this.showBanner(msg, 'danger', 3.4);
        }
      }
    }

    // 2. Sea Fishing bite wait timer
    if (this.mode === 'sail' && this.fishingState === 'casting') {
      this.fishingTimer -= dt;
      if (this.fishingTimer <= 0) {
        this.fishingState = 'bite';
        this.fishingTimer = 7.5; // generous window to tap Reel In!
        this.audio.playSplash();
        this.showBanner('Fish on the line! Tap Reel In!', 'gold', 3.0);
      }
    } else if (this.mode === 'sail' && this.fishingState === 'bite') {
      this.fishingTimer -= dt;
      if (this.fishingTimer <= 0) {
        this.fishingState = 'idle';
        this.showBanner('The fish slipped off the hook', 'neutral', 2.2);
      }
    }

    // 3. Traveling Merchant Orik cart visibility (3-day ship schedule handled in advanceInGameDay)
    if (this.merchantCart) this.merchantCart.visible = this.merchantHere;

    // 4. Occasional Special Requests from named villagers
    if (!this.save.activeRequest && this.phase === 'playing') {
      this.save.nextRequestCooldown -= dt;
      if (this.save.nextRequestCooldown <= 0) {
        this.spawnNpcRequest();
      }
    }

    // 5. Update NPC visibility, quest "!" bobbing & gentle evening migration home/tavern
    const activeReqNpc = this.save.activeRequest?.npcId ?? null;
    const tod = this.save.timeOfDay ?? 0.34;
    const isEvening = tod >= 0.78 || tod < 0.22;
    const skagen = this.islands[0]?.def;
    // 4B. Animate Earl's 6 stable horses, NPC tied horses, and Mounted Earl Guard Patrols
    if (skagen) {
      for (let i = 0; i < this.earlStableHorses.length; i++) {
        const h = this.earlStableHorses[i];
        h.neck.rotation.x = Math.sin(this.elapsed * 0.9 + i * 1.3) * 0.08;
        h.tail.rotation.z = Math.sin(this.elapsed * 2.2 + i) * 0.14;
      }
      for (const th of this.npcTiedHorses) {
        th.rig.neck.rotation.x = Math.sin(this.elapsed * 1.05 + th.phase) * 0.1;
        th.rig.tail.rotation.z = Math.sin(this.elapsed * 2.4 + th.phase) * 0.16;
      }
      for (const p of this.mountedPatrols) {
        const [tx, tz] = p.waypoints[p.wpIndex];
        const dx = tx - p.pos.x;
        const dz = tz - p.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.2) {
          p.wpIndex = (p.wpIndex + 1) % p.waypoints.length;
        } else {
          const step = p.speed * dt;
          p.pos.x += (dx / dist) * step;
          p.pos.z += (dz / dist) * step;
          p.pos.y = islandHeightAt(skagen, p.pos.x, p.pos.z);
          p.yaw = Math.atan2(dx, dz);
          p.horse.group.position.copy(p.pos);
          p.horse.group.rotation.y = p.yaw;
          animateHorseGait(p.horse, this.elapsed * 6.4 + p.speed, 'trot', this.elapsed, p.speed);
        }
      }
    }

    for (let i = 0; i < this.npcRigs.length; i++) {
      const npc = this.npcRigs[i];
      const visible = !npc.isTraveling || this.merchantHere;
      npc.rig.group.visible = visible;
      if (!visible) continue;
      let moving = false;
      // Subtle evening movement toward tavern or cottage porch (shop keepers & captain stay accessible)
      if (skagen && !npc.isTraveling && npc.id !== 'astrid' && npc.id !== 'torvald' && npc.id !== 'bjorn' && npc.id !== 'gunnar' && npc.id !== 'earl_hakon' && npc.id !== 'captain_olaf') {
        const dest = isEvening
          ? (npc.id === 'halvor' || npc.id === 'soren'
            ? _vecC.set(this.tavernPos.x + (npc.id === 'halvor' ? -2.8 : 2.8), this.tavernPos.y, this.tavernPos.z - 6.2)
            : npc.homePos)
          : npc.basePos;
        const dx = dest.x - npc.pos.x;
        const dz = dest.z - npc.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.35) {
          const px0 = npc.pos.x;
          const pz0 = npc.pos.z;
          npc.pos.x += (dx / dist) * 2.2 * dt;
          npc.pos.z += (dz / dist) * 2.2 * dt;
          this.resolveSolidCollision(npc.pos, 0.54);
          npc.pos.y = walkSurfaceHeightAt(skagen, npc.pos.x, npc.pos.z);
          npc.rig.group.position.copy(npc.pos);
          npc.rig.group.rotation.y += angleDiff(npc.rig.group.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 8);
          moving = Math.hypot(npc.pos.x - px0, npc.pos.z - pz0) > 0.08 * dt;
          let proxy = this.npcProxyById.get(npc.id);
          if (!proxy) {
            proxy = this.interactables.find((o) => o.userData.npcId === npc.id);
            if (proxy) this.npcProxyById.set(npc.id, proxy);
          }
          if (proxy) proxy.position.set(npc.pos.x, npc.pos.y + 1.2, npc.pos.z);
        }
      }
      npc.rig.setWalkAnim(moving, this.elapsed + i * 0.85, 0.92);
      npc.rig.setHasRequest(npc.id === activeReqNpc);
      if (npc.rig.levelSprite) {
        const tc = getThreatColorInfo(this.getPlayerBattleLevel(), npc.level);
        updateLevelLabelSprite(npc.rig.levelSprite, npc.level, tc.hex, npc.name);
      }
      if (npc.id === activeReqNpc) {
        npc.rig.questMarker.position.y = 2.55 + Math.sin(this.elapsed * 4.2) * 0.14;
        npc.rig.questMarker.rotation.y = this.elapsed * 1.8;
      }
    }
    if (this.earlIndoorRig?.levelSprite && this.insideEarlHall) {
      const earlLv = getNpcLevel('earl_hakon');
      const tc = getThreatColorInfo(this.getPlayerBattleLevel(), earlLv);
      updateLevelLabelSprite(this.earlIndoorRig.levelSprite, earlLv, tc.hex, 'Earl Hakon');
    }

    // Animate Skagen's 5 family households (men, women in gowns, and kids playing in front yards)
    if (skagen && this.skagenTownGroup.visible) {
      for (let i = 0; i < this.familyNpcs.length; i++) {
        const fn = this.familyNpcs[i];
        if (isEvening) {
          const dx = fn.homeX - fn.rig.group.position.x;
          const dz = fn.homeZ - fn.rig.group.position.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.9) {
            const nx = fn.rig.group.position.x + (dx / dist) * (fn.isChild ? 2.4 : 1.6) * dt;
            const nz = fn.rig.group.position.z + (dz / dist) * (fn.isChild ? 2.4 : 1.6) * dt;
            fn.rig.group.position.set(nx, walkSurfaceHeightAt(skagen, nx, nz), nz);
            fn.rig.group.rotation.y += angleDiff(fn.rig.group.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 6);
            fn.rig.setWalkAnim(true, this.elapsed + fn.phase, fn.isChild ? 1.05 : 0.85);
          } else {
            fn.rig.setWalkAnim(false, this.elapsed + fn.phase);
          }
        } else {
          const ang = this.elapsed * fn.speed + fn.phase;
          const nx = fn.yardX + Math.cos(ang) * fn.radiusX;
          const nz = fn.yardZ + Math.sin(ang) * fn.radiusZ;
          const vx = -Math.sin(ang) * fn.radiusX;
          const vz = Math.cos(ang) * fn.radiusZ;
          fn.rig.group.position.set(nx, walkSurfaceHeightAt(skagen, nx, nz), nz);
          fn.rig.group.rotation.y = Math.atan2(vx, vz);
          fn.rig.setWalkAnim(true, this.elapsed + fn.phase, fn.isChild ? 1.08 : 0.82);
        }
      }

      // Animate 10 staggered King's Road family strollers (each family walks together during its own time-of-day window)
      const currentHour = tod * 24;
      for (let i = 0; i < this.roadStrollers.length; i++) {
        const rs = this.roadStrollers[i];
        const active = currentHour >= rs.startHour && currentHour <= rs.endHour;
        rs.rig.group.visible = active;
        if (!active) continue;
        const span = rs.zMax - rs.zMin;
        const rawProg = ((this.elapsed * rs.speed + (rs.startHour * 0.13)) % 2 + 2) % 2;
        const goingForward = rawProg < 1;
        const pingPong = goingForward ? rawProg : 2 - rawProg;
        const travelDir = goingForward ? rs.dir : (-rs.dir as 1 | -1);
        const baseZ = rs.dir > 0 ? rs.zMin + span * pingPong : rs.zMax - span * pingPong;
        const childJitter = rs.isChild ? Math.sin(this.elapsed * 1.4 + rs.phase) * 0.75 : 0;
        const nx = rs.laneX + rs.offX + (rs.isChild ? Math.cos(this.elapsed * 0.9 + rs.phase) * 0.45 : 0);
        const nz = baseZ + rs.offZ * travelDir + childJitter;
        rs.rig.group.position.set(nx, walkSurfaceHeightAt(skagen, nx, nz), nz);
        const targetYaw = travelDir > 0 ? 0 : Math.PI;
        rs.rig.group.rotation.y += angleDiff(rs.rig.group.rotation.y, targetYaw) * Math.min(1, dt * 6);
        rs.rig.setWalkAnim(true, this.elapsed + rs.phase, rs.isChild ? 1.05 : 0.78);
      }
    }
  }

  private spawnNpcRequest(): void {
    const pool: { npcId: NpcId; npcName: string; kind: 'hides' | 'fish' | 'crops' | 'ore' | 'wolves' | 'craft'; target: number; title: string; rewardGold: number; rewardRenown: number }[] = [
      { npcId: 'halvor', npcName: 'Halvor', kind: 'crops', target: 4, title: 'Deliver 4 Crops for the village storehouse', rewardGold: 65, rewardRenown: 12 },
      { npcId: 'astrid', npcName: 'Astrid', kind: 'fish', target: 3, title: 'Bring 3 fresh Fish for market stew', rewardGold: 85, rewardRenown: 14 },
      { npcId: 'torvald', npcName: 'Torvald', kind: 'ore', target: 3, title: 'Haul 3 Iron Ore to the Blacksmith forge', rewardGold: 95, rewardRenown: 16 },
      { npcId: 'freya', npcName: 'Freya', kind: 'hides', target: 3, title: 'Gather 3 Animal Hides for warm winter pelts', rewardGold: 105, rewardRenown: 16 },
      { npcId: 'sigrid', npcName: 'Sigrid', kind: 'wolves', target: 2, title: 'Hunt 2 wild Wolves near the northern road', rewardGold: 130, rewardRenown: 24 },
      { npcId: 'torvald', npcName: 'Torvald', kind: 'craft', target: 1, title: 'Forge any weapon at the Blacksmith anvil', rewardGold: 115, rewardRenown: 20 },
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    this.save.activeRequest = {
      id: `req_${Date.now()}`,
      npcId: pick.npcId,
      npcName: pick.npcName,
      title: pick.title,
      kind: pick.kind,
      target: pick.target,
      progress: 0,
      rewardGold: pick.rewardGold,
      rewardRenown: pick.rewardRenown,
    };
    this.showBanner(`${pick.npcName} has a special request! Look for the golden !`, 'gold', 4.0);
    this.persistSave();
  }

  private updateAgingAndEconomy(dt: number): void {
    // Player aging is strictly tied to the 364-day calendar inside advanceInGameDay().
    this.taxTimer += dt;
    if (this.taxTimer >= 1.0) {
      this.taxTimer = 0;
      for (const isl of this.islands) {
        const s = this.save.islands[isl.def.id];
        if (s.owner === 'player' && !isl.def.isHome) {
          const cap = 150 + isl.def.tier * 90 + s.fortLevel * 80;
          s.taxBank = Math.min(cap, s.taxBank + isl.def.taxPerMin / 60);
        }
      }
    }

    let ownedCount = 0;
    for (let i = 0; i < this.islands.length; i++) {
      const isl = this.islands[i];
      if (!isl.def.isHome && this.save.islands[isl.def.id].owner === 'player') ownedCount++;
    }
    let hasActiveRaider = false;
    for (let i = 0; i < this.enemyShips.length; i++) {
      const e = this.enemyShips[i];
      if (!e.dead && e.targetIslandId) {
        hasActiveRaider = true;
        break;
      }
    }
    if (this.save.hasShip && ownedCount > 0 && !hasActiveRaider) {
      this.raidSpawnTimer -= dt;
      if (this.raidSpawnTimer <= 0) {
        this.raidSpawnTimer = 145;
        let pickIdx = Math.floor(Math.random() * ownedCount);
        let target = this.islands[0];
        for (let i = 0; i < this.islands.length; i++) {
          const isl = this.islands[i];
          if (!isl.def.isHome && this.save.islands[isl.def.id].owner === 'player') {
            if (pickIdx === 0) { target = isl; break; }
            pickIdx--;
          }
        }
        const spawnAngle = target.def.dockAngle + (Math.random() - 0.5) * 1.1;
        this.spawnEnemyShip(
          new THREE.Vector3(
            target.def.x + Math.cos(spawnAngle) * 125,
            0,
            target.def.z + Math.sin(spawnAngle) * 125,
          ),
          target.def.id,
        );
        target.underAttack = true;
        this.audio.playWarHorn();
        this.showBanner(`Raiders heading for ${target.def.name}!`, 'danger', 4.0);
      }
    }
  }

  private animateShipBob(ship: LongshipRig, x: number, z: number, speedNorm: number): void {
    const t = this.elapsed * 1.15;
    // Track ocean wave height smoothly while keeping buoyancy offset strictly high enough for a 100% dry deck
    const waveBob = Math.sin(x * 0.08 + t) * 0.34 + Math.cos(z * 0.07 + t * 0.85) * 0.26;
    ship.hullGroup.position.y = 0.24 + waveBob * 0.28;
    ship.hullGroup.rotation.z = Math.sin(t * 0.9 + x * 0.08) * 0.024;
    ship.hullGroup.rotation.x = Math.cos(t * 0.72 + z * 0.08) * 0.02 - speedNorm * 0.028;

    // 3D elliptical rowing stroke: dip -> power pull back -> lift -> feather forward recovery
    const oarPhase = this.elapsed * (1.8 + speedNorm * 7.8);
    const sweepAmp = 0.08 + speedNorm * 0.34;
    const dipAmp = 0.05 + speedNorm * 0.16;
    ship.oarsL.forEach((oar, i) => {
      const p = oarPhase + i * 0.36;
      const side = (oar.userData.side as number) ?? -1;
      // sweep > 0 pulls blade backward (-Z); dip < 0 dips blade below waterline
      const sweep = Math.sin(p) * sweepAmp;
      const dip = -Math.cos(p) * dipAmp + (speedNorm < 0.08 ? -0.02 : 0.02);
      oar.rotation.y = side * sweep;
      oar.rotation.z = side * dip;
    });
    ship.oarsR.forEach((oar, i) => {
      const p = oarPhase + i * 0.36;
      const side = (oar.userData.side as number) ?? 1;
      const sweep = Math.sin(p) * sweepAmp;
      const dip = -Math.cos(p) * dipAmp + (speedNorm < 0.08 ? -0.02 : 0.02);
      oar.rotation.y = side * sweep;
      oar.rotation.z = side * dip;
    });
    // Sync seated rowers torso lean and arm pull directly with the oar cycle
    ship.crewFigs.forEach((fig, i) => {
      if (i < 8) {
        const pairIdx = Math.floor(i / 2);
        const p = oarPhase + pairIdx * 0.36;
        const pull = Math.sin(p);
        fig.rotation.x = pull * (0.04 + speedNorm * 0.24);
        const armPivot = fig.userData.armPivot as THREE.Group | undefined;
        if (armPivot) {
          armPivot.rotation.x = pull * (0.12 + speedNorm * 0.42);
          armPivot.rotation.z = Math.cos(p) * (i % 2 === 0 ? -0.14 : 0.14) * (0.25 + speedNorm * 0.75);
        }
      } else {
        fig.rotation.x = Math.sin(this.elapsed * 1.4 + i) * 0.03;
      }
    });
    ship.sailMesh.scale.z = 0.78 + speedNorm * 0.58 + Math.sin(this.elapsed * 2.5) * 0.08;
  }

  private updateSailing(dt: number): void {
    const keyFwd = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const keyTurn = (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) - (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0);

    const throttle = THREE.MathUtils.clamp(keyFwd - this.joyY, -1, 1);
    const steer = THREE.MathUtils.clamp(keyTurn - this.joyX, -1, 1);
    const brace = this.boostHeld || this.keys.has('Space');

    if (this.shipFireTimer > 0) this.shipFireTimer -= dt;
    if (this.shipHitCooldown > 0) this.shipHitCooldown -= dt;

    // Live NPC-piloted 2-ship, 100-man Earl Joint Raid voyage!
    if (this.earlVoyage?.active) {
      const v = this.earlVoyage;
      v.realElapsed = Math.min(v.realDuration, v.realElapsed + dt);
      const frac = v.realElapsed / v.realDuration;
      const targetDaysApplied = Math.min(v.totalDays, Math.floor(frac * v.totalDays));
      if (targetDaysApplied > v.daysApplied) {
        this.advanceMultipleDays(targetDaysApplied - v.daysApplied);
        v.daysApplied = targetDaysApplied;
      }

      // Sail outward to raid horizon and return smoothly side-by-side with escort warship
      const legOut = frac < 0.5 ? frac * 2 : (1 - frac) * 2;
      const seaZ = 240 + legOut * 280;
      const seaX = Math.sin(frac * Math.PI) * 32;
      const headingYaw = frac < 0.5 ? 0 : Math.PI;
      if (this.earlWarships[0]) {
        this.earlWarships[0].pos.set(seaX + 16, 0, seaZ);
        this.earlWarships[0].yaw = headingYaw;
        this.earlWarships[0].rig.group.position.copy(this.earlWarships[0].pos);
        this.earlWarships[0].rig.group.rotation.y = headingYaw;
      }
      if (this.earlWarships[1]) {
        this.earlWarships[1].pos.set(seaX - 18, 0, seaZ + (frac < 0.5 ? 10 : -10));
        this.earlWarships[1].yaw = headingYaw;
        this.earlWarships[1].rig.group.position.copy(this.earlWarships[1].pos);
        this.earlWarships[1].rig.group.rotation.y = headingYaw;
      }

      // Allow free walking on the spacious Earl warship deck during the accelerated crossing
      const moveFwd = THREE.MathUtils.clamp(keyFwd - this.joyY, -1, 1);
      const moveStrafe = THREE.MathUtils.clamp(-keyTurn + this.joyX, -1, 1);
      const mag = Math.hypot(moveFwd, moveStrafe);
      if (mag > 0.08) {
        const nf = moveFwd / Math.max(1, mag);
        const ns = moveStrafe / Math.max(1, mag);
        const localLook = this.camYawOffset;
        const dx = Math.sin(localLook) * nf + Math.cos(localLook) * ns;
        const dz = Math.cos(localLook) * nf - Math.sin(localLook) * ns;
        this.shipDeckLocalX = THREE.MathUtils.clamp(this.shipDeckLocalX + dx * 4.4 * dt, -3.2, 3.2);
        this.shipDeckLocalZ = THREE.MathUtils.clamp(this.shipDeckLocalZ + dz * 4.4 * dt, -5.0, 5.2);
        this.playerWalkPhase += dt * 7.2;
      }
      if (v.realElapsed >= v.realDuration) {
        this.completeEarlVoyageNow();
      }
      return;
    }

    if (this.walkingOnShip) {
      // Walk freely across the recessed deck planks among crew, cargo, shields & prow
      const moveFwd = THREE.MathUtils.clamp(keyFwd - this.joyY, -1, 1);
      const moveStrafe = THREE.MathUtils.clamp(-keyTurn + this.joyX, -1, 1);
      const mag = Math.hypot(moveFwd, moveStrafe);
      if (mag > 0.08) {
        const nf = moveFwd / Math.max(1, mag);
        const ns = moveStrafe / Math.max(1, mag);
        const localLook = this.camYawOffset;
        const dx = Math.sin(localLook) * nf + Math.cos(localLook) * ns;
        const dz = Math.cos(localLook) * nf - Math.sin(localLook) * ns;
        const deckSpeed = 3.6;
        this.shipDeckLocalX += dx * deckSpeed * dt;
        this.shipDeckLocalZ += dz * deckSpeed * dt;
        this.playerWalkPhase += dt * 7.2;
      }
      // Keep player inside raised curved gunwales & push smoothly around center mast
      const zNorm = THREE.MathUtils.clamp(this.shipDeckLocalZ / 4.2, -1, 1);
      const halfBeam = Math.max(0.45, 1.32 * (1 - zNorm * zNorm * 0.62));
      this.shipDeckLocalX = THREE.MathUtils.clamp(this.shipDeckLocalX, -halfBeam, halfBeam);
      this.shipDeckLocalZ = THREE.MathUtils.clamp(this.shipDeckLocalZ, -3.55, 3.65);
      const mdx = this.shipDeckLocalX;
      const mdz = this.shipDeckLocalZ - 0.15;
      const mDist = Math.hypot(mdx, mdz);
      if (mDist < 0.56 && mDist > 0.001) {
        this.shipDeckLocalX = (mdx / mDist) * 0.56;
        this.shipDeckLocalZ = 0.15 + (mdz / mDist) * 0.56;
      }
      // Ship coasts gently while player walks deck
      this.playerShipSpeed = THREE.MathUtils.damp(this.playerShipSpeed, 0, 1.6, dt);
      this.sailSteerSmooth = THREE.MathUtils.damp(this.sailSteerSmooth, 0, 5, dt);
      this.sailLookOffset = THREE.MathUtils.damp(this.sailLookOffset, 0, 5, dt);
    } else {
      const tierBonus = SHIP_TIERS[Math.min(3, Math.max(0, this.save.shipLevel - 1))].speedBonus;
      const sailMult = getShipSpeedMult(this.save);
      const windAlignment = Math.cos(angleDiff(this.playerShipYaw, this.windAngle));
      const windBonus = windAlignment > 0.35 ? 1.22 : 1.0;
      const boostMult = brace ? 1.18 + (this.save.shipSailUpgrade ?? 0) * 0.04 : 1;
      const blessing = this.getActiveShrineBlessing();
      const seaBlessMult = blessing?.kind === 'calm_seas' ? 1.2 : 1.0;
      const maxSpeed = (16 + tierBonus) * sailMult * (1 + this.save.speedBonus) * windBonus * boostMult * seaBlessMult;

      const turnRate = 2.05;
      this.sailSteerSmooth = THREE.MathUtils.damp(this.sailSteerSmooth, steer, 7, dt);
      this.sailLookOffset = THREE.MathUtils.damp(this.sailLookOffset, steer, 4.5, dt);
      const steerDir = this.playerShipSpeed < -0.5 ? -this.sailSteerSmooth : this.sailSteerSmooth;
      this.playerShipYaw += steerDir * turnRate * dt;

      if (Math.abs(throttle) > 0.08) {
        const targetSpd = throttle >= 0 ? throttle * maxSpeed : throttle * maxSpeed * 0.58;
        this.playerShipSpeed = THREE.MathUtils.damp(this.playerShipSpeed, targetSpd, 2.8, dt);
      } else {
        this.playerShipSpeed = THREE.MathUtils.damp(this.playerShipSpeed, 0, 1.8, dt);
      }
    }

    const nx = this.playerShipPos.x + Math.sin(this.playerShipYaw) * this.playerShipSpeed * dt;
    const nz = this.playerShipPos.z + Math.cos(this.playerShipYaw) * this.playerShipSpeed * dt;
    // Wide open sea bounds covering every island (including Valgard north, Linden/Ironfjord east, Birka/Ravenrock west)
    this.playerShipPos.set(THREE.MathUtils.clamp(nx, -1180, 1180), 0, THREE.MathUtils.clamp(nz, -1420, 680));

    for (const isl of this.islands) {
      const dx = this.playerShipPos.x - isl.def.x;
      const dz = this.playerShipPos.z - isl.def.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const minDist = isl.def.radius + 3.2;
      if (dist < minDist && dist > 0.001) {
        this.playerShipPos.x += (dx / dist) * (minDist - dist);
        this.playerShipPos.z += (dz / dist) * (minDist - dist);
        this.playerShipSpeed *= 0.65;
      }
    }

    for (const rock of this.seaRocks) {
      const dx = this.playerShipPos.x - rock.x;
      const dz = this.playerShipPos.z - rock.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const minDist = rock.r + 3.1;
      if (dist < minDist && dist > 0.001) {
        this.playerShipPos.x += (dx / dist) * (minDist - dist);
        this.playerShipPos.z += (dz / dist) * (minDist - dist);
        if (Math.abs(this.playerShipSpeed) > 7 && this.shipHitCooldown <= 0) {
          this.shipHitCooldown = 0.8;
          this.playerShipHp = Math.max(15, this.playerShipHp - 12);
          this.audio.playRamCrash();
          this.addShake(0.45, 0.2);
          this.spawnParticles(this.playerShipPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xd8c9a8, 7, 7, 1.0);
        }
        this.playerShipSpeed *= -0.25;
      }
    }

    for (const ws of this.earlWarships) {
      const dx = this.playerShipPos.x - ws.pos.x;
      const dz = this.playerShipPos.z - ws.pos.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const minDist = ws.radius + 3.2;
      if (dist < minDist && dist > 0.001) {
        this.playerShipPos.x += (dx / dist) * (minDist - dist);
        this.playerShipPos.z += (dz / dist) * (minDist - dist);
        this.playerShipSpeed *= 0.45;
      }
    }

    this.playerShip.group.position.copy(this.playerShipPos);
    this.playerShip.group.rotation.y = this.playerShipYaw;
    const speedNorm = Math.min(1, Math.abs(this.playerShipSpeed) / 18);
    this.animateShipBob(this.playerShip, this.playerShipPos.x, this.playerShipPos.z, speedNorm);

    this.oarSplashTimer -= dt;
    if (speedNorm > 0.2 && this.oarSplashTimer <= 0) {
      this.oarSplashTimer = 0.14;
      const backPos = _vecA.set(
        this.playerShipPos.x - Math.sin(this.playerShipYaw) * 4.5,
        0.25,
        this.playerShipPos.z - Math.cos(this.playerShipYaw) * 4.5,
      );
      this.spawnParticles(backPos, 0xe8f5fc, 2, 2.2, 1.3);
    }

    // Single-Town Streaming at sea: load nearest island when approaching dock, dispose when sailing far away!
    let nearestStreamId: string | null = null;
    let nearestStreamDist = Infinity;
    for (const isl of this.islands) {
      const dist = Math.hypot(this.playerShipPos.x - isl.def.x, this.playerShipPos.z - isl.def.z) - isl.def.radius;
      if (dist < 115 && dist < nearestStreamDist) {
        nearestStreamDist = dist;
        nearestStreamId = isl.def.id;
      }
      const dockDist = this.playerShipPos.distanceTo(isl.dockPos);
      if (this.save.islands[isl.def.id].owner === 'player' && dockDist < 24) {
        this.playerShipHp = Math.min(this.playerShipMaxHp, this.playerShipHp + dt * 10);
        this.playerHp = Math.min(this.playerMaxHp, this.playerHp + dt * 12);
      }
      if (isl.dockZone) {
        const isOwned = this.save.islands[isl.def.id].owner === 'player';
        isl.dockZone.group.visible = isOwned;
        if (isOwned) {
          const inRange = dockDist < 36;
          const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * (inRange ? 4.2 : 1.8));
          isl.dockZone.ringMat.opacity = inRange ? 0.62 + pulse * 0.34 : 0.26 + pulse * 0.14;
          isl.dockZone.fillMat.opacity = inRange ? 0.16 + pulse * 0.1 : 0.05 + pulse * 0.04;
          for (let bi = 0; bi < isl.dockZone.beaconMats.length; bi++) {
            isl.dockZone.beaconMats[bi].opacity = inRange ? 0.72 + pulse * 0.28 : 0.45 + pulse * 0.2;
          }
          for (let bi = 0; bi < isl.dockZone.buoys.length; bi++) {
            isl.dockZone.buoys[bi].position.y = Math.sin(this.elapsed * 2.4 + bi * 1.55) * 0.14;
          }
        }
      }
    }
    if (nearestStreamId) {
      if (this.streamedIslandId !== nearestStreamId) this.streamIslandTown(nearestStreamId);
    } else if (this.streamedIslandId) {
      const currentIsl = this.islands.find((i) => i.def.id === this.streamedIslandId);
      if (currentIsl) {
        const d = Math.hypot(this.playerShipPos.x - currentIsl.def.x, this.playerShipPos.z - currentIsl.def.z) - currentIsl.def.radius;
        if (d > 165) this.disposeStreamedTown();
      }
    }
  }

  private updateLandPlayer(dt: number): void {
    if (this.eagleInFlight) return;
    const isl = this.islands.find((i) => i.def.id === this.activeIslandId);
    if (!isl) return;
    if (isl.def.isHome && !this.skagenTownGroup.visible) {
      this.streamIslandTown('skagen');
      this.skagenTownGroup.visible = true;
    }

    if (this.playerAttackTimer > 0) this.playerAttackTimer -= dt;
    if (this.torchAttackTimer > 0) this.torchAttackTimer -= dt;
    if (this.torchSwingAnim > 0) this.torchSwingAnim = Math.max(0, this.torchSwingAnim - dt * 2.8);
    if (this.playerSwingAnim > 0) {
      const swingSpeed = this.weapon === 'spear' ? 3.2 : this.weapon === 'axe' ? 2.6 : 3.0;
      this.playerSwingAnim = Math.max(0, this.playerSwingAnim - dt * swingSpeed);
    }
    this.fpvPunchZ = THREE.MathUtils.damp(this.fpvPunchZ, 0, 14, dt);
    this.fpvPunchPitch = THREE.MathUtils.damp(this.fpvPunchPitch, 0, 12, dt);
    this.fpvPunchYaw = THREE.MathUtils.damp(this.fpvPunchYaw, 0, 12, dt);
    if (this.fpvBlockRecoil > 0) this.fpvBlockRecoil = Math.max(0, this.fpvBlockRecoil - dt * 5.0);
    if (this.dodgeTimer > 0) this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    // Smooth stamina & Focus regeneration (Formation Lv speeds stamina recovery; INT boosts Focus regen)
    const formationBonus = 1 + Math.min(0.65, ((this.save.formationLevel ?? 1) - 1) * 0.025);
    if (this.dodgeTimer <= 0 && !this.attackHoldActive) {
      const regen = ((this.save.vigorTimer ?? 0) > 0 ? 40 : 26) * formationBonus;
      this.playerStamina = Math.min(this.playerMaxStamina, this.playerStamina + dt * regen);
    }
    const maxFocusNow = this.getMaxFocus();
    const { total: regenStats } = this.getEffectiveStats();
    const focusRegen = 4.2 + Math.max(0, regenStats.int - 10) * 0.12;
    this.playerFocus = Math.min(maxFocusNow, this.playerFocus + dt * focusRegen);
    if (this.runicWardTimer > 0) this.runicWardTimer = Math.max(0, this.runicWardTimer - dt);
    // Regenerate shield durability slowly when lowered
    const shieldBlockingNow =
      this.weapon === 'sword' && (this.blockHeld || this.mouseDownRight || this.keys.has('KeyQ'));
    if (!shieldBlockingNow && this.shieldDurability < 100) {
      this.shieldDurability = Math.min(100, this.shieldDurability + dt * 3.5);
    }
    // Hold-to-draw bow / charge heavy sword strike
    if (this.bowTwangTimer > 0) {
      this.bowTwangTimer = Math.max(0, this.bowTwangTimer - dt * 2.4);
    }
    if (this.bowReloadActive) {
      this.bowReloadTimer = Math.min(1, this.bowReloadTimer + dt * 2.65);
      if (!this.bowNockSfxPlayed && this.bowReloadTimer >= 0.72) {
        this.bowNockSfxPlayed = true;
        this.audio.playBowNock();
      }
      if (this.bowReloadTimer >= 1) {
        this.bowReloadActive = false;
      }
    }
    if (this.attackHoldActive) {
      this.attackHoldTime += dt;
      if (this.weapon === 'bow') {
        const archLv = this.save.mastery?.archery ?? 1;
        const eqBow = this.save.equippedCraftedId
          ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId && c.weaponType === 'bow')
          : undefined;
        const qdMult = eqBow?.uniquePerk === 'quick_draw' ? 0.72 : 1.0;
        const drawDur = Math.max(0.32, (0.86 - (archLv - 1) * 0.0046) * qdMult);
        if (!this.bowReloadActive || this.bowReloadTimer > 0.55) {
          this.bowDrawPct = Math.min(1, this.attackHoldTime / drawDur);
          if (!this.bowDrawSfxPlayed && this.attackHoldTime > 0.05) {
            this.bowDrawSfxPlayed = true;
            this.audio.playBowDraw();
          }
        }
      } else if (this.weapon === 'sword' || this.weapon === 'axe' || this.weapon === 'spear') {
        this.swordChargePct = Math.min(1, Math.max(0, (this.attackHoldTime - 0.14) / 0.42));
      }
    } else {
      this.bowDrawPct = Math.max(0, this.bowDrawPct - dt * 7);
      this.swordChargePct = Math.max(0, this.swordChargePct - dt * 6);
    }
    if (this.spearChargeActive) {
      if (this.weapon !== 'spear' || this.thrownSpear || this.phase !== 'playing' || this.mode !== 'land' || this.drivingWagon) {
        this.cancelSpearThrowCharge();
      } else {
        this.spearChargeTime += dt;
        this.spearChargePct = Math.min(1, this.spearChargeTime / this.SPEAR_CHARGE_DURATION);
      }
    } else if (this.spearChargePct > 0) {
      this.spearChargePct = Math.max(0, this.spearChargePct - dt * 8);
    }
    if (this.playerHitFlash > 0) {
      this.playerHitFlash -= dt;
      if (this.playerHitFlash <= 0) this.playerRig.setHitFlash(false);
    }

    const keyF = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const keyR = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
    const moveF = THREE.MathUtils.clamp(keyF - this.joyY, -1, 1);
    const moveR = THREE.MathUtils.clamp(keyR + this.joyX, -1, 1);
    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.sprintHeld;

    if (this.cameraMode === 'first') {
      // Smooth forward/strafe relative to facing yaw in FPV
      _vecA.set(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw));
      _vecB.set(-Math.cos(this.playerYaw), 0, Math.sin(this.playerYaw));
    } else {
      this.camera.getWorldDirection(_vecA);
      _vecA.y = 0;
      _vecA.normalize();
      _vecB.crossVectors(_vecA, THREE.Object3D.DEFAULT_UP).normalize();
    }

    _vecC.set(0, 0, 0);
    _vecC.addScaledVector(_vecA, moveF);
    _vecC.addScaledVector(_vecB, moveR);
    const mag = Math.min(1, _vecC.length());
    const moving = mag > 0.08;
    if (moving) _vecC.normalize();

    if (this.drivingWagon && this.getHitchedHorseIds().length > 0 && !this.insideHouse && !this.insideEarlHall && !this.insideTavern) {
      const HITCH_DIST = 4.05;
      const MAX_HITCH_ANGLE = 0.88; // ~50 deg clamp prevents jackknifing / leg clipping
      const teamIds = this.getHitchedHorseIds();
      const { power: teamPower, count: teamCount } = this.getWagonTeamPower(teamIds);
      this.wagonSteerSmooth = THREE.MathUtils.damp(this.wagonSteerSmooth, moveR, 8, dt);

      // Steer the front horse naturally FIRST; wagon trails along articulated hitch pivot!
      const steerDir = moveF < -0.1 ? -0.65 : 1.0;
      const horseTurnRate = 1.68 * steerDir;
      const proposedHorseYaw = this.hitchedHorseYaw - moveR * horseTurnRate * dt;
      // Only allow steering when rolling or gently pivoting in place within hitch limit
      const proposedAngle = angleDiff(this.wagonYaw, proposedHorseYaw);
      if (Math.abs(proposedAngle) <= MAX_HITCH_ANGLE || Math.abs(proposedAngle) < Math.abs(angleDiff(this.wagonYaw, this.hitchedHorseYaw))) {
        this.hitchedHorseYaw = proposedHorseYaw;
      }

      // Strictly increasing forward speed: 1 healthy ~9.8, 2 ~13.5, 3 ~17.2, 4 ~21.0
      const targetSpeed = (moveF > 0.05 ? 9.8 * teamPower : moveF < -0.05 ? -4.4 * Math.min(1.3, teamPower) : 0) * Math.abs(moveF);
      const accelDamp = 6.2 + Math.max(0, teamCount - 1) * 1.4;
      const hfx = Math.sin(this.hitchedHorseYaw);
      const hfz = Math.cos(this.hitchedHorseYaw);
      this.playerVel.x = THREE.MathUtils.damp(this.playerVel.x, hfx * targetSpeed, accelDamp, dt);
      this.playerVel.z = THREE.MathUtils.damp(this.playerVel.z, hfz * targetSpeed, accelDamp, dt);

      const oldWx = this.wagonPos.x;
      const oldWz = this.wagonPos.z;
      this.hitchedHorsePos.x += this.playerVel.x * dt;
      this.hitchedHorsePos.z += this.playerVel.z * dt;

      // Keep horse inside island shore & outside homestead obstacles
      const hdxI = this.hitchedHorsePos.x - isl.def.x;
      const hdzI = this.hitchedHorsePos.z - isl.def.z;
      const hdistI = Math.hypot(hdxI, hdzI);
      const wMaxR = isl.def.radius * 0.87;
      if (hdistI > wMaxR && hdistI > 0.001) {
        this.hitchedHorsePos.x = isl.def.x + (hdxI / hdistI) * wMaxR;
        this.hitchedHorsePos.z = isl.def.z + (hdzI / hdistI) * wMaxR;
      }
      if (isl.def.isHome) {
        for (const obs of this.homesteadObstacles) {
          const ox = this.hitchedHorsePos.x - obs.x;
          const oz = this.hitchedHorsePos.z - obs.z;
          const od = Math.hypot(ox, oz);
          const minD = obs.r + 1.05;
          if (od < minD && od > 0.001) {
            this.hitchedHorsePos.x = obs.x + (ox / od) * minD;
            this.hitchedHorsePos.z = obs.z + (oz / od) * minD;
          }
        }
      }

      // True trailer/articulated steering: wagon heading rotates based on signed speed & hitch angle
      const signedHorseSpd = this.playerVel.x * hfx + this.playerVel.z * hfz;
      const alpha = angleDiff(this.wagonYaw, this.hitchedHorseYaw);
      if (Math.abs(signedHorseSpd) > 0.05) {
        // dTheta = (v / L) * sin(alpha) — smoothly trails forward and resists jackknife in reverse
        const dWagonYaw = (signedHorseSpd / HITCH_DIST) * Math.sin(alpha) * dt * 1.15;
        this.wagonYaw += dWagonYaw;
      }
      const clampedAlpha = angleDiff(this.wagonYaw, this.hitchedHorseYaw);
      if (Math.abs(clampedAlpha) > MAX_HITCH_ANGLE) {
        this.wagonYaw = this.hitchedHorseYaw - Math.sign(clampedAlpha) * MAX_HITCH_ANGLE;
      }

      // Pin wagon exactly HITCH_DIST behind the horse along wagonYaw
      this.wagonPos.x = this.hitchedHorsePos.x - Math.sin(this.wagonYaw) * HITCH_DIST;
      this.wagonPos.z = this.hitchedHorsePos.z - Math.cos(this.wagonYaw) * HITCH_DIST;

      if (isl.def.isHome) {
        for (const obs of this.homesteadObstacles) {
          const ox = this.wagonPos.x - obs.x;
          const oz = this.wagonPos.z - obs.z;
          const od = Math.hypot(ox, oz);
          const minD = obs.r + 1.65;
          if (od < minD && od > 0.001) {
            this.wagonPos.x = obs.x + (ox / od) * minD;
            this.wagonPos.z = obs.z + (oz / od) * minD;
          }
        }
      }
      this.wagonPos.y = walkSurfaceHeightAt(isl.def, this.wagonPos.x, this.wagonPos.z);
      this.hitchedHorsePos.y = walkSurfaceHeightAt(isl.def, this.hitchedHorsePos.x, this.hitchedHorsePos.z);

      // Spin wheels synced with actual wagon travel along wagon forward axis
      const wMoveX = this.wagonPos.x - oldWx;
      const wMoveZ = this.wagonPos.z - oldWz;
      const wDist = Math.hypot(wMoveX, wMoveZ);
      const wDot = wMoveX * Math.sin(this.wagonYaw) + wMoveZ * Math.cos(this.wagonYaw);
      if (wDist > 0.001 && this.wagonRig) {
        const dirSign = wDot >= 0 ? 1 : -1;
        for (const w of this.wagonRig.wheels) w.rotation.x += dirSign * wDist * 1.45;
      }
      const curSpd = Math.hypot(this.playerVel.x, this.playerVel.z);
      if (curSpd > 0.25) {
        this.playerWalkPhase += dt * (4.5 + curSpd * 0.72);
      }
      // Driver sits dead-center on the wagon bench looking straight down between the two shafts
      this.playerYaw = this.wagonYaw + angleDiff(this.wagonYaw, this.hitchedHorseYaw) * 0.1;
      this.playerPos.set(
        this.wagonPos.x + Math.sin(this.wagonYaw) * 0.45,
        this.wagonPos.y,
        this.wagonPos.z + Math.cos(this.wagonYaw) * 0.45,
      );
      this.playerGrounded = true;
      this.playerRig.group.visible = false;
      this.playerHorseRig.group.visible = false;
    } else {
      this.wagonSteerSmooth = THREE.MathUtils.damp(this.wagonSteerSmooth, 0, 8, dt);
      const activeHorse = this.mounted ? this.save.horses.find((h) => h.id === this.save.activeHorseId) : null;
      const horseFactor = activeHorse
        ? (0.85 + 0.15 * (Math.min(activeHorse.water, activeHorse.feed) / 100)) * (activeHorse.tier === 'war' ? 1.15 : 1.0)
        : 1;

      if (this.dodgeTimer > 0) {
        // Smooth ease-out directional sidestep/dash curve (never stiff or teleporty!)
        const progress = 1 - this.dodgeTimer / this.dodgeDuration;
        const curve = Math.sin(Math.min(1, progress) * Math.PI * 0.85 + 0.15);
        const dashSpeed = (this.mounted ? 30.0 * horseFactor : 15.6) * (0.45 + 0.65 * curve);
        this.playerVel.x = THREE.MathUtils.damp(this.playerVel.x, this.dodgeDirX * dashSpeed, 18, dt);
        this.playerVel.z = THREE.MathUtils.damp(this.playerVel.z, this.dodgeDirZ * dashSpeed, 18, dt);
      } else {
        let baseSpeed: number;
        if (this.mounted) {
          const galloping = this.horseGait === 'gallop' && moving && this.playerStamina > 2;
          baseSpeed = (galloping ? 26.5 : 15.5) * horseFactor;
          if (galloping) {
            this.playerStamina = Math.max(0, this.playerStamina - dt * 2.8);
          }
        } else {
          baseSpeed = sprinting ? 14.5 : 10.2;
        }
        const { total: effStats } = this.getEffectiveStats();
        const spdStatBonus = Math.min(0.65, Math.max(0, effStats.spd - 10) * 0.018);
        const speed = baseSpeed * (1 + this.save.speedBonus + spdStatBonus) * (moving ? Math.max(0.35, mag) : 0);
        const dampRate = this.mounted ? 14 : 10;
        this.playerVel.x = THREE.MathUtils.damp(this.playerVel.x, _vecC.x * speed, dampRate, dt);
        this.playerVel.z = THREE.MathUtils.damp(this.playerVel.z, _vecC.z * speed, dampRate, dt);
      }
      this.playerVel.y -= 22 * dt;

      this.playerPos.addScaledVector(this.playerVel, dt);

      // Gentle push-out against large forest boulders on Skagen
      if (isl.def.isHome && this.playerPos.z < -86) {
        for (const rc of this.forestRockColliders) {
          const rx = this.playerPos.x - rc.x;
          const rz = this.playerPos.z - rc.z;
          const rd = Math.hypot(rx, rz);
          const minRd = rc.r + 0.65;
          if (rd < minRd && rd > 0.001) {
            this.playerPos.x = rc.x + (rx / rd) * minRd;
            this.playerPos.z = rc.z + (rz / rd) * minRd;
          }
        }
      }

      if (this.insideHouse) {
        // Smooth collision walls inside cozy cabin (never push player back outside!)
        this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, -5.1, 5.1);
        this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, -3.5, 4.15);
        this.playerPos.y = this.houseOriginY;
        this.playerVel.y = 0;
        this.playerGrounded = true;
        // Update ghost preview box for crosshair furniture placement
        if (this.placingFurniture) {
          const fwdX = Math.sin(this.playerYaw);
          const fwdZ = Math.cos(this.playerYaw);
          const px = THREE.MathUtils.clamp(this.playerPos.x + fwdX * 2.8, -4.6, 4.6);
          const pz = THREE.MathUtils.clamp(this.playerPos.z + fwdZ * 2.8, -3.8, 3.8);
          this.ghostPos.set(px, this.houseOriginY, pz);
          this.ghostGroup.position.copy(this.ghostPos);
          this.ghostGroup.rotation.y = this.ghostRotY;
          this.ghostValid = true;
        }
        if (this.houseInterior) {
          this.houseInterior.hearthFlame.scale.set(
            0.92 + Math.sin(this.elapsed * 10) * 0.12,
            0.9 + Math.cos(this.elapsed * 14) * 0.16,
            0.92,
          );
        }
      } else if (this.insideEarlHall) {
        this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, -7.2, 7.2);
        this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, -5.8, 6.2);
        this.playerPos.y = this.earlHallOriginY;
        this.playerVel.y = 0;
        this.playerGrounded = true;
      } else if (this.insideTavern) {
        this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, -7.1, 7.1);
        this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, -6.1, 6.2);
        let floorOff = 0;
        if (this.save.tavernInnBuilt) {
          // Walkable east staircase (x: 5.0..7.2, z: 3.4 -> -1.8) and 2nd floor Inn balcony (z <= -1.8)
          if (this.playerPos.z <= -1.8) {
            floorOff = 3.8;
          } else if (this.playerPos.x >= 4.95 && this.playerPos.z <= 3.5) {
            const t = THREE.MathUtils.clamp((3.4 - this.playerPos.z) / 5.2, 0, 1);
            floorOff = t * 3.8;
          }
        }
        this.playerPos.y = this.tavernOriginY + floorOff;
        this.playerVel.y = 0;
        this.playerGrounded = true;
      } else if (this.inCave) {
        const layerCfg = this.getCurrentCaveLayerConfig();
        const maxR = (layerCfg?.isDragonLair ? 28.2 : 22.5);
        const cz = this.playerPos.z - this.caveOriginZ;
        const distR = Math.hypot(this.playerPos.x, cz);
        if (distR > maxR) {
          const s = maxR / distR;
          this.playerPos.x *= s;
          this.playerPos.z = this.caveOriginZ + cz * s;
        }
        this.playerPos.y = 0;
        this.playerVel.y = 0;
        this.playerGrounded = true;
      } else if (this.activeLadderClimb) {
        const c = this.activeLadderClimb;
        const climbDur = c.tower.platformY > 7 ? 1.55 : 1.25;
        c.progress = Math.min(1, c.progress + dt / climbDur);
        if (c.dir === 'up') {
          if (c.progress < 0.72) {
            const t = c.progress / 0.72;
            this.playerPos.lerpVectors(c.tower.baseEntry, c.tower.topOutside, t);
          } else {
            const t = (c.progress - 0.72) / 0.28;
            this.playerPos.lerpVectors(c.tower.topOutside, c.tower.topDeck, t);
          }
        } else {
          if (c.progress < 0.28) {
            const t = c.progress / 0.28;
            this.playerPos.lerpVectors(c.tower.topDeck, c.tower.topOutside, t);
          } else {
            const t = (c.progress - 0.28) / 0.72;
            this.playerPos.lerpVectors(c.tower.topOutside, c.tower.baseEntry, t);
          }
        }
        this.playerVel.set(0, 0, 0);
        this.playerGrounded = false;
        if (c.progress >= 1) {
          this.playerPos.copy(c.dir === 'up' ? c.tower.topDeck : c.tower.baseEntry);
          this.playerGrounded = true;
          this.activeLadderClimb = null;
        }
      } else {
        // Check if standing on top of any watchtower elevated deck platform
        let activeTower: TowerStructure | null = null;
        if (isl.def.isHome && !this.mounted) {
          for (const tw of this.watchtowers) {
            const onHeight = this.playerPos.y >= tw.baseY + tw.platformY - 0.9;
            const inX = Math.abs(this.playerPos.x - tw.pos.x) <= tw.halfW + 0.35;
            const inZ = Math.abs(this.playerPos.z - tw.pos.z) <= tw.halfD + 0.35;
            if (onHeight && inX && inZ) {
              activeTower = tw;
              break;
            }
          }
        }

        if (activeTower) {
          const deckY = activeTower.baseY + activeTower.platformY;
          if (this.playerPos.y <= deckY) {
            this.playerPos.y = deckY;
            this.playerVel.y = 0;
            this.playerGrounded = true;
          }
          // Waist-high wooden railing clamp around deck perimeter (keep ladder notch passable!)
          const margin = 0.68;
          const limX = activeTower.halfW - margin;
          const limZ = activeTower.halfD - margin;
          const nearNotch =
            activeTower.ladderSide === 'east'
              ? this.playerPos.x > activeTower.pos.x + limX - 0.35 && Math.abs(this.playerPos.z - activeTower.pos.z) < 0.85
              : activeTower.ladderSide === 'west'
                ? this.playerPos.x < activeTower.pos.x - limX + 0.35 && Math.abs(this.playerPos.z - activeTower.pos.z) < 0.85
                : activeTower.ladderSide === 'north'
                  ? this.playerPos.z < activeTower.pos.z - limZ + 0.35 && Math.abs(this.playerPos.x - activeTower.pos.x) < 0.85
                  : this.playerPos.z > activeTower.pos.z + limZ - 0.35 && Math.abs(this.playerPos.x - activeTower.pos.x) < 0.85;

          if (nearNotch && moveF > 0.35) {
            this.startLadderClimb(activeTower.id, 'down');
          } else {
            this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, activeTower.pos.x - limX, activeTower.pos.x + limX);
            this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, activeTower.pos.z - limZ, activeTower.pos.z + limZ);
          }
        } else {
          // Solid collision against all fences, walls, houses, stalls, wells, campfires, pond & trees
          this.resolveSolidCollision(this.playerPos, this.mounted ? 0.92 : 0.56);
          if (isl.def.isHome) {
            // Auto-climb ladder seamlessly when holding forward into a watchtower ladder base
            if (!this.mounted && !this.drivingWagon && moveF > 0.45) {
              for (const tw of this.watchtowers) {
                const dxL = this.playerPos.x - tw.baseEntry.x;
                const dzL = this.playerPos.z - tw.baseEntry.z;
                if (dxL * dxL + dzL * dzL < 1.35 * 1.35) {
                  const toTwX = tw.pos.x - this.playerPos.x;
                  const toTwZ = tw.pos.z - this.playerPos.z;
                  const fwdDot = Math.sin(this.playerYaw) * toTwX + Math.cos(this.playerYaw) * toTwZ;
                  if (fwdDot > 0.3) {
                    this.startLadderClimb(tw.id, 'up');
                    break;
                  }
                }
              }
            }
          }

          const pierY = isl.def.isHome ? skagenPierDeckY(this.playerPos.x, this.playerPos.z) : null;
          const onSkagenPier = pierY !== null;

          const dx = this.playerPos.x - isl.def.x;
          const dz = this.playerPos.z - isl.def.z;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const maxR = isl.def.radius * 0.9;
          if (!onSkagenPier && dist > maxR && dist > 0.001) {
            this.playerPos.x = isl.def.x + (dx / dist) * maxR;
            this.playerPos.z = isl.def.z + (dz / dist) * maxR;
          }

          const groundY = walkSurfaceHeightAt(isl.def, this.playerPos.x, this.playerPos.z);
          if (this.playerPos.y <= groundY) {
            this.playerPos.y = groundY;
            this.playerVel.y = 0;
            this.playerGrounded = true;
          }
        }
      }

      if (moving) {
        if (this.cameraMode !== 'first') {
          const targetYaw = Math.atan2(_vecC.x, _vecC.z);
          this.playerYaw += angleDiff(this.playerYaw, targetYaw) * Math.min(1, dt * 13);
        }
        const gaitRate = this.mounted ? (this.horseGait === 'gallop' ? 9.4 : 6.4) : sprinting ? 14 : 10;
        this.playerWalkPhase += dt * gaitRate;
      }

      // Reuse the single owned horseEntity when mounted so there is never a duplicate horse!
      const hasOwnedEnt =
        this.mounted &&
        Boolean(this.save.activeHorseId) &&
        this.horseEntities.some((e) => e.id === this.save.activeHorseId);
      this.playerHorseRig.group.visible =
        this.mounted && !hasOwnedEnt && !this.insideHouse && !this.insideEarlHall && !this.insideTavern;
      if (this.mounted && !hasOwnedEnt) {
        this.playerHorseRig.group.position.copy(this.playerPos);
        this.playerHorseRig.group.rotation.y = this.playerYaw;
        const pMode: 'idle' | 'trot' | 'gallop' = !moving
          ? 'idle'
          : this.horseGait === 'gallop'
            ? 'gallop'
            : 'trot';
        animateHorseGait(this.playerHorseRig, this.playerWalkPhase, pMode, this.elapsed, 0);
      } else if (!this.mounted) {
        this.playerRig.group.position.copy(this.playerPos);
        this.playerRig.group.rotation.y = this.playerYaw;
        this.playerRig.group.visible = this.cameraMode !== 'first';
      }
    }

    const blocking =
      this.weapon === 'sword' && (this.blockHeld || this.mouseDownRight || this.keys.has('KeyQ'));
    this.inShieldWallStance =
      blocking &&
      this.formation === 'shield_wall' &&
      this.units.some((u) => u.faction === 'player' && !u.dead && u.pos.distanceTo(this.playerPos) <= 5.5);
    const legSwing = !this.mounted && moving ? Math.sin(this.playerWalkPhase) * 0.72 : 0;
    if (this.mounted) {
      this.playerRig.setMountedPose(true, false);
    } else {
      this.playerRig.setMountedPose(false);
      this.playerRig.legR.rotation.x = legSwing;
      this.playerRig.legL.rotation.x = -legSwing;
      this.playerRig.shinR.rotation.x = Math.max(0, legSwing * 0.45);
      this.playerRig.shinL.rotation.x = Math.max(0, -legSwing * 0.45);
      this.playerRig.body.position.y =
        1.05 + (moving ? Math.abs(Math.sin(this.playerWalkPhase * 2)) * 0.08 : 0);
    }
    this.playerRig.cape.rotation.x = 0.2 + (moving ? 0.35 + Math.sin(this.elapsed * 9) * 0.12 : 0.05);

    if (this.playerSwingAnim > 0) {
      const p = 1 - this.playerSwingAnim;
      this.playerRig.armR.rotation.x =
        this.weapon === 'spear' ? -1.45 - Math.sin(p * Math.PI) * 0.4 : -2.2 + p * 3.1;
      this.playerRig.armR.rotation.z = this.weapon === 'axe' ? -0.5 + p * 1.1 : 0;
    } else {
      this.playerRig.armR.rotation.x = moving ? -legSwing * 0.5 : -0.15;
      this.playerRig.armR.rotation.z = 0;
    }
    this.playerRig.armL.rotation.x = blocking ? -1.35 : -legSwing * 0.4;
    this.playerRig.armL.position.z = blocking ? 0.22 : 0;

    // Auto-loot chests (significantly upgraded island rewards + rare ores & hidden mythic materials)
    for (const chest of isl.chests) {
      if (chest.collected) continue;
      if (this.islandPeaceful.get(isl.def.id) && this.save.islands[isl.def.id].owner !== 'player') continue;
      if (this.playerPos.distanceTo(chest.pos) < 3.4) {
        chest.collected = true;
        chest.group.visible = false;
        this.save.islands[isl.def.id].chestsLeft = Math.max(0, this.save.islands[isl.def.id].chestsLeft - 1);
        const amount = isl.def.chestGold;
        const oreGain = 1 + isl.def.tier;
        const plunderGain = 1 + Math.floor(isl.def.tier * 0.6);
        this.save.gold += amount;
        this.save.inventory.ore = (this.save.inventory.ore ?? 0) + oreGain;
        this.save.inventory.plunder = (this.save.inventory.plunder ?? 0) + plunderGain;
        this.save.renown += 15 + isl.def.tier * 4;
        const matDrop = this.grantRareMythicMaterials(isl.def.tier);
        this.audio.playCoin();
        this.spawnParticles(chest.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xf2c14e, 14, 7.5, 0.9);
        this.showBanner(
          `Plundered ${amount}g, ${oreGain} Ore & ${plunderGain} Plunder${matDrop ? ` + ${matDrop}` : ''}!`,
          'gold',
          3.2,
        );
        if (Math.random() < 0.35 + isl.def.tier * 0.06) {
          this.tryGrantUniqueWorldFind('Raid Chest');
        }
        this.persistSave();
      }
    }

    // Auto-retrieve stuck intact arrows (ground, walls, dummies & bullseyes) when walking close
    for (let i = this.stuckArrows.length - 1; i >= 0; i--) {
      const sa = this.stuckArrows[i];
      sa.age += dt;
      if (sa.age > (sa.isTarget ? 300 : 90)) {
        this.scene.remove(sa.mesh);
        this.stuckArrows.splice(i, 1);
        continue;
      }
      if (
        sa.retrievable &&
        Math.hypot(this.playerPos.x - sa.pos.x, this.playerPos.z - sa.pos.z) < 2.8 &&
        Math.abs(this.playerPos.y + 1.2 - sa.pos.y) < 3.0
      ) {
        const have = this.save.inventory.arrows ?? 0;
        if (have < MAX_ARROWS) {
          this.scene.remove(sa.mesh);
          this.stuckArrows.splice(i, 1);
          this.save.inventory.arrows = have + 1;
          this.audio.playCoin();
          this.showBanner(`Retrieved arrow (${have + 1}/${MAX_ARROWS})`, 'neutral', 1.4);
        }
      }
    }

    if (this.mouseDownLeft && this.playerAttackTimer <= 0 && !this.attackHoldActive) this.playerAttack();
  }

  private updateAnimals(dt: number): void {
    const skagen = this.islands[0].def;
    for (const a of this.animals) {
      if (a.dead) {
        a.respawnTimer -= dt;
        if (a.respawnTimer <= 0) {
          a.dead = false;
          a.hp = a.maxHp;
          a.aggressive = a.kind === 'wolf';
          a.pos.copy(a.homePos);
          a.rig.hpBar.visible = false;
          a.rig.group.visible = true;
          a.rig.group.position.copy(a.pos);
        }
        continue;
      }

      if (a.hitFlash > 0) {
        a.hitFlash -= dt;
        if (a.hitFlash <= 0) a.rig.setHitFlash(false);
      }
      if (a.attackTimer > 0) a.attackTimer -= dt;
      a.rig.hpBar.lookAt(this.camera.position);
      if (a.levelSprite) {
        const tc = getThreatColorInfo(this.getPlayerBattleLevel(), a.level);
        const label = a.kind === 'bear' ? 'Bear' : a.kind === 'deer' ? 'Deer' : a.kind === 'boar' ? 'Boar' : 'Wolf';
        updateLevelLabelSprite(a.levelSprite, a.level, tc.hex, label);
      }
      if ((a.burnTimer ?? 0) > 0 && !a.dead) {
        a.burnTimer = Math.max(0, (a.burnTimer ?? 0) - dt);
        const fRig = this.ensureEntityFlame(a, a.rig.group, a.kind === 'bear' ? 1.05 : 0.72, a.kind === 'bear' ? 1.8 : 1.25, true);
        fRig.setVisible(true);
        fRig.animate(this.elapsed + a.pos.x * 0.7);
        if (Math.random() < dt * 9) {
          this.spawnParticles(a.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 0.9, (Math.random() - 0.5) * 0.5)), 0xff7b29, 1, 2.2, 0.45);
        }
        a.burnTickTimer = (a.burnTickTimer ?? 0.6) - dt;
        if (a.burnTickTimer <= 0) {
          a.burnTickTimer = 0.6;
          this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xff6a00, 5, 3.2, 0.5);
          this.damageAnimal(a, 10, new THREE.Vector3(0, 0.1, 0));
          if (a.dead) continue;
        }
      } else if (a.burnFlame?.group.visible) {
        a.burnFlame.setVisible(false);
      }

      const onSkagen = this.phase === 'playing' && this.mode === 'land' && this.activeIslandId === 'skagen';
      const distToPlayer = onSkagen ? a.pos.distanceTo(this.playerPos) : 999;
      const distFromHome = a.pos.distanceTo(a.homePos);

      // Forest bears aggro if player approaches within 14m (or hits them), and leash cleanly at 32m from home
      if (a.kind === 'bear') {
        if (distToPlayer < 14 && distFromHome < 32) {
          a.aggressive = true;
        } else if (a.aggressive && (distFromHome > 32 || distToPlayer > 28)) {
          a.aggressive = false;
          a.hp = Math.min(a.maxHp, a.hp + a.maxHp * 0.25);
          a.rig.hpBar.visible = false;
        }
      }

      let moving = false;
      const chaseRange = a.kind === 'bear' ? 24 : 13;
      const atkRange = a.kind === 'bear' ? 2.7 : 2.2;
      if (a.aggressive && distToPlayer < chaseRange && (a.kind !== 'bear' || distFromHome < 32)) {
        const dx = this.playerPos.x - a.pos.x;
        const dz = this.playerPos.z - a.pos.z;
        a.yaw += angleDiff(a.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 8);
        if (distToPlayer > atkRange) {
          moving = true;
          const chargeMult = a.kind === 'bear' ? 1.28 : 1.0;
          a.vel.x = THREE.MathUtils.damp(a.vel.x, (dx / distToPlayer) * a.speed * chargeMult, 6, dt);
          a.vel.z = THREE.MathUtils.damp(a.vel.z, (dz / distToPlayer) * a.speed * chargeMult, 6, dt);
        } else if (a.attackTimer <= 0) {
          a.attackTimer = a.kind === 'bear' ? 1.45 : 1.25;
          const dmg = a.kind === 'bear' ? 24 : a.kind === 'wolf' ? 12 : 9;
          const src = a.kind === 'bear' ? 'a forest bear' : a.kind === 'wolf' ? 'a wild wolf' : 'a charging boar';
          this.damagePlayer(dmg, src);
        }
      } else if (a.kind === 'deer' && distToPlayer < 9) {
        // Deer flees gently
        const dx = a.pos.x - this.playerPos.x;
        const dz = a.pos.z - this.playerPos.z;
        const d = Math.max(0.1, Math.hypot(dx, dz));
        a.yaw += angleDiff(a.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 8);
        moving = true;
        a.vel.x = THREE.MathUtils.damp(a.vel.x, (dx / d) * a.speed, 5, dt);
        a.vel.z = THREE.MathUtils.damp(a.vel.z, (dz / d) * a.speed, 5, dt);
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.wanderTimer = 2.4 + Math.random() * 2.6;
          if (a.pos.distanceTo(a.homePos) > 10) {
            a.wanderAngle = Math.atan2(a.homePos.x - a.pos.x, a.homePos.z - a.pos.z);
          } else {
            a.wanderAngle = Math.random() * Math.PI * 2;
          }
        }
        a.yaw += angleDiff(a.yaw, a.wanderAngle) * Math.min(1, dt * 4);
        moving = true;
        a.vel.x = THREE.MathUtils.damp(a.vel.x, Math.sin(a.yaw) * a.speed * 0.35, 5, dt);
        a.vel.z = THREE.MathUtils.damp(a.vel.z, Math.cos(a.yaw) * a.speed * 0.35, 5, dt);
      }

      a.pos.x += a.vel.x * dt;
      a.pos.z += a.vel.z * dt;
      // Keep ALL wildlife strictly inside the pushed-back northern hunting forest (behind palisade z = -112)
      // so boars, deer, wolves, and bears NEVER wander into town or inside the joined Earl/Barracks compound!
      const preX = a.pos.x;
      const preZ = a.pos.z;
      a.pos.x = THREE.MathUtils.clamp(a.pos.x, -96, 96);
      a.pos.z = THREE.MathUtils.clamp(a.pos.z, -172, -118);
      this.resolveSolidCollision(a.pos, a.kind === 'bear' ? 0.95 : a.kind === 'boar' ? 0.72 : 0.65);
      if (Math.hypot(a.pos.x - preX, a.pos.z - preZ) > 0.02) {
        a.wanderAngle = Math.atan2(a.homePos.x - a.pos.x, a.homePos.z - a.pos.z) + (Math.random() - 0.5) * 0.9;
      }
      a.pos.y = islandHeightAt(skagen, a.pos.x, a.pos.z);

      if ((a.frozenTimer ?? 0) > 0) {
        a.frozenTimer = Math.max(0, (a.frozenTimer ?? 0) - dt);
        a.vel.multiplyScalar(Math.max(0, 1 - dt * 5));
      }
      // Forest Bear rearing animation: occasionally stands up on 2 hind legs before roaring/lunging!
      let rearAmt = 0;
      if (a.kind === 'bear') {
        a.rearCooldown = (a.rearCooldown ?? 7 + Math.random() * 7) - dt;
        if ((a.rearTimer ?? 0) > 0) {
          a.rearTimer = Math.max(0, (a.rearTimer ?? 0) - dt);
          rearAmt = Math.sin(Math.min(1, a.rearTimer / 1.8) * Math.PI);
        } else if (a.rearCooldown <= 0 && (a.frozenTimer ?? 0) <= 0) {
          a.rearTimer = 1.8;
          a.rearCooldown = a.aggressive ? 8 + Math.random() * 5 : 14 + Math.random() * 9;
          if (distToPlayer < 26) {
            this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xd8c3a5, 5, 2.4, 0.45);
          }
        }
      }
      a.rig.body.rotation.x = -rearAmt * 1.05;
      a.rig.body.position.y = (a.kind === 'bear' ? 1.02 : a.kind === 'deer' ? 1.18 : a.kind === 'wolf' ? 0.9 : 0.72) + rearAmt * 0.58;
      a.rig.group.position.copy(a.pos);
      a.rig.group.rotation.y = a.yaw;
      if (moving && (a.frozenTimer ?? 0) <= 0 && rearAmt < 0.2) a.walkPhase += dt * 9;
      const stride = moving && (a.frozenTimer ?? 0) <= 0 && rearAmt < 0.2 ? Math.sin(a.walkPhase) * 0.52 : 0;
      if (rearAmt > 0.05 && a.kind === 'bear') {
        const swipe = Math.sin(this.elapsed * 10 + a.id) * 0.28 * rearAmt;
        a.rig.legs[0].rotation.x = -0.35 * rearAmt + swipe;
        a.rig.legs[1].rotation.x = -0.35 * rearAmt - swipe;
        a.rig.legs[2].rotation.x = rearAmt * 1.0;
        a.rig.legs[3].rotation.x = rearAmt * 1.0;
      } else {
        a.rig.legs[0].rotation.x = stride;
        a.rig.legs[3].rotation.x = stride;
        a.rig.legs[1].rotation.x = -stride;
        a.rig.legs[2].rotation.x = -stride;
      }
    }
  }

  private updateUnits(dt: number): void {
    // Cap lingering battlefield corpses for smooth mobile FPS (max 18)
    let deadCount = 0;
    for (let k = this.units.length - 1; k >= 0; k--) {
      if (this.units[k].dead) {
        deadCount++;
        if (deadCount > 18) {
          this.removeUnitAt(k);
        }
      }
    }

    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);
    const rightX = Math.cos(this.playerYaw);
    const rightZ = -Math.sin(this.playerYaw);

    let allySlot = 0;
    let allyArcherSlot = 0;

    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i];
      const root = u.horseRig ? u.horseRig.group : u.rig.group;
      const isl = u.islandId ? (this.islandById.get(u.islandId) ?? null) : null;

      if (u.dead) {
        u.ragdollTime += dt;
        u.vel.y -= 20 * dt;
        u.pos.addScaledVector(u.vel, dt);
        const gy = isl ? islandHeightAt(isl.def, u.pos.x, u.pos.z) : 0;
        if (u.pos.y < gy + 0.35) {
          u.pos.y = gy + 0.35;
          u.vel.y *= -0.35;
          u.vel.x *= 0.72;
          u.vel.z *= 0.72;
          u.ragdollRotVel.multiplyScalar(0.8);
        }
        root.position.copy(u.pos);
        u.rig.body.rotation.x += u.ragdollRotVel.x * dt;
        u.rig.body.rotation.z += u.ragdollRotVel.z * dt;

        // Auto-loot fallen enemy corpses for hack-silver when walking nearby
        if (
          !u.looted &&
          u.faction !== 'player' &&
          this.phase === 'playing' &&
          this.mode === 'land' &&
          u.pos.distanceTo(this.playerPos) < 2.6
        ) {
          u.looted = true;
          const silverGain = 8 + Math.floor(Math.random() * 17);
          this.addSilver(silverGain);
          this.audio.playCoin();
          this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 0.7, 0)), 0xe2e8f0, 5, 4.5, 0.55);
          this.showBanner(`Looted ${silverGain}s hack-silver`, 'neutral', 1.5);
        }

        if (u.ragdollTime > 18) this.removeUnitAt(i);
        continue;
      }

      if (u.hitFlash > 0) {
        u.hitFlash -= dt;
        if (u.hitFlash <= 0) u.rig.setHitFlash(false);
      }
      if ((u.bleedTimer ?? 0) > 0 && !u.dead) {
        u.bleedTimer = Math.max(0, (u.bleedTimer ?? 0) - dt);
        u.bleedTickTimer = (u.bleedTickTimer ?? 0.75) - dt;
        if (u.bleedTickTimer <= 0) {
          u.bleedTickTimer = 0.75;
          const bDmg = Math.max(2, u.bleedDmg ?? 3);
          this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.35, 0)), 0xb91c1c, 3, 2.2, 0.45);
          this.damageUnit(u, bDmg, new THREE.Vector3(0, 0.1, 0), 0.5, false, { armorPen: 1.0 });
          if (u.dead) continue;
        }
      }
      if ((u.burnTimer ?? 0) > 0 && !u.dead) {
        u.burnTimer = Math.max(0, (u.burnTimer ?? 0) - dt);
        const fRig = this.ensureEntityFlame(u, u.rig.group, 0.95, 1.45, true);
        fRig.setVisible(true);
        fRig.animate(this.elapsed + u.pos.z * 0.7);
        if (Math.random() < dt * 9) {
          this.spawnParticles(u.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.45, 1.25, (Math.random() - 0.5) * 0.45)), 0xff7b29, 1, 2.4, 0.48);
        }
        u.burnTickTimer = (u.burnTickTimer ?? 0.6) - dt;
        if (u.burnTickTimer <= 0) {
          u.burnTickTimer = 0.6;
          this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xff6a00, 5, 3.4, 0.52);
          this.damageUnit(u, 10, new THREE.Vector3(0, 0.15, 0), 0.4, false, { armorPen: 1.0 });
          if (u.dead) continue;
        }
      } else if (u.burnFlame?.group.visible) {
        u.burnFlame.setVisible(false);
      }
      if (u.attackTimer > 0) u.attackTimer -= dt;
      if (u.swingAnim > 0) u.swingAnim = Math.max(0, u.swingAnim - dt * 4.5);
      if (u.hpBar) u.hpBar.lookAt(this.camera.position);
      if (u.levelSprite) {
        const tc = getThreatColorInfo(this.getPlayerBattleLevel(), u.level);
        updateLevelLabelSprite(u.levelSprite, u.level, tc.hex, u.labelName);
      }
      if ((u.frozenTimer ?? 0) > 0) {
        u.frozenTimer = Math.max(0, (u.frozenTimer ?? 0) - dt);
        u.vel.multiplyScalar(Math.max(0, 1 - dt * 6));
        root.position.copy(u.pos);
        continue;
      }
      if ((u.staggerTimer ?? 0) > 0) {
        u.staggerTimer = Math.max(0, (u.staggerTimer ?? 0) - dt);
        u.vel.x = THREE.MathUtils.damp(u.vel.x, 0, 8, dt);
        u.vel.z = THREE.MathUtils.damp(u.vel.z, 0, 8, dt);
        u.rig.body.rotation.x = -0.32 * Math.min(1, u.staggerTimer * 1.4);
        u.rig.armR.rotation.x = -0.8;
        u.rig.armL.rotation.x = -0.6;
        root.position.copy(u.pos);
        continue;
      }
      u.rig.body.rotation.x = 0;

      let targetPos: THREE.Vector3 | null = null;
      let targetUnit: UnitEntity | null = null;
      let targetingPlayer = false;
      let bestDist = u.faction === 'player' ? 42 : 34;

      const isNeutralGuard =
        u.faction !== 'player' &&
        u.islandId !== null &&
        Boolean(this.islandPeaceful.get(u.islandId));

      if (this.phase === 'playing' && this.mode === 'land' && !isNeutralGuard) {
        if (u.faction !== 'player') {
          const pd = u.pos.distanceTo(this.playerPos);
          if (pd < bestDist) {
            bestDist = pd;
            targetPos = this.playerPos;
            targetingPlayer = true;
          }
        }
        for (const other of this.units) {
          if (other.dead || other.faction === u.faction || other.islandId !== u.islandId) continue;
          const d = u.pos.distanceTo(other.pos);
          if (d < bestDist) {
            bestDist = d;
            targetPos = other.pos;
            targetUnit = other;
            targetingPlayer = false;
          }
        }
      }

      const hpRatio = u.hp / Math.max(1, u.maxHp);
      const wounded = hpRatio < 0.3;
      const formationSpeedMult =
        u.faction === 'player'
          ? this.formation === 'shield_wall'
            ? 0.85
            : this.formation === 'wedge'
              ? 1.06
              : 1.08
          : !this.enemyRouting && targetPos && bestDist > 12
            ? 0.84
            : 1.0;
      const effSpeed = u.speed * formationSpeedMult * (wounded ? 0.78 : 1.0);

      let moveGoal: THREE.Vector3 | null = null;
      let isRouting = false;
      if (u.faction === 'player' && this.mode === 'land') {
        let slotX = this.playerPos.x;
        let slotZ = this.playerPos.z;
        const isRanged = u.type === 'archer';
        if (isRanged) {
          // Archers always hold a deeper rear-flank backline so they never block FPV sightlines.
          const idx = allyArcherSlot++;
          const rank = Math.floor(idx / 2);
          const side = idx % 2 === 0 ? -1 : 1;
          const backDist = 4.9 + rank * 1.6;
          const latDist = 2.6 + rank * 1.25;
          slotX = this.playerPos.x - fwdX * backDist + rightX * (side * latDist);
          slotZ = this.playerPos.z - fwdZ * backDist + rightZ * (side * latDist);
        } else if (this.formation === 'shield_wall') {
          const idx = allySlot++;
          const side = idx % 2 === 0 ? -1 : 1;
          const tier = Math.floor(idx / 2);
          // Staggered flank shield wall leaves a clean central sightline corridor directly ahead of the player.
          slotX = this.playerPos.x - fwdX * (1.2 + tier * 1.55) + rightX * (side * (2.85 + tier * 1.35));
          slotZ = this.playerPos.z - fwdZ * (1.2 + tier * 1.55) + rightZ * (side * (2.85 + tier * 1.35));
        } else if (this.formation === 'wedge') {
          const idx = allySlot++;
          const side = idx % 2 === 0 ? -1 : 1;
          const rank = Math.floor(idx / 2) + 1;
          slotX = this.playerPos.x - fwdX * (rank * 1.9 + 1.0) + rightX * (side * (rank * 2.15 + 1.1));
          slotZ = this.playerPos.z - fwdZ * (rank * 1.9 + 1.0) + rightZ * (side * (rank * 2.15 + 1.1));
        } else {
          // Loose skirmish flanks — clearly outside camera cone
          const idx = allySlot++;
          const side = idx % 2 === 0 ? -1 : 1;
          const tier = Math.floor(idx / 2);
          slotX = this.playerPos.x - fwdX * (2.4 + tier * 1.4) + rightX * (side * (3.2 + tier * 1.5));
          slotZ = this.playerPos.z - fwdZ * (2.4 + tier * 1.4) + rightZ * (side * (3.2 + tier * 1.5));
        }
        _vecTmp.set(slotX, u.pos.y, slotZ);

        if (this.order === 'follow') {
          if (targetPos && bestDist < (this.formation === 'shield_wall' ? 7.5 : 13)) moveGoal = targetPos;
          else if (u.pos.distanceTo(_vecTmp) > 1.05) moveGoal = _vecTmp.clone();
        } else if (this.order === 'charge') {
          moveGoal = targetPos ?? _vecTmp.clone();
        } else {
          if (targetPos && bestDist <= u.range + 1.5) moveGoal = targetPos;
          else if (u.pos.distanceTo(u.holdPos) > 1.3) moveGoal = u.holdPos;
        }
      } else if (u.faction !== 'player' && this.enemyRouting && this.mode === 'land') {
        isRouting = true;
        const fx = u.pos.x - this.playerPos.x;
        const fz = u.pos.z - this.playerPos.z;
        const fd = Math.max(0.1, Math.hypot(fx, fz));
        moveGoal = new THREE.Vector3(u.pos.x + (fx / fd) * 14, u.pos.y, u.pos.z + (fz / fd) * 14);
      } else if (targetPos) {
        moveGoal = targetPos;
      }

      let moving = false;
      if (moveGoal) {
        const dx = moveGoal.x - u.pos.x;
        const dz = moveGoal.z - u.pos.z;
        const d = Math.sqrt(dx * dx + dz * dz);
        const stopDist = !isRouting && targetPos === moveGoal ? (u.type === 'archer' ? 16 : u.range * 0.78) : 0.75;
        u.yaw += angleDiff(u.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 8);

        if (d > stopDist) {
          moving = true;
          const arriveScale = !targetPos ? Math.min(1, Math.max(0.28, (d - stopDist) / 1.8)) : 1;
          u.vel.x = THREE.MathUtils.damp(u.vel.x, (dx / d) * effSpeed * arriveScale, 8, dt);
          u.vel.z = THREE.MathUtils.damp(u.vel.z, (dz / d) * effSpeed * arriveScale, 8, dt);
        } else {
          u.vel.x = THREE.MathUtils.damp(u.vel.x, 0, 12, dt);
          u.vel.z = THREE.MathUtils.damp(u.vel.z, 0, 12, dt);
        }

        if (!isRouting && targetPos === moveGoal && d <= u.range + 0.5 && u.attackTimer <= 0) {
          u.attackTimer = u.attackCd;
          u.swingAnim = 1.0;
          if (u.type === 'archer') {
            const dir = new THREE.Vector3(dx, 1.4 + d * 0.08, dz).normalize();
            this.spawnArrow(u.pos.clone().add(new THREE.Vector3(0, 1.7, 0)), dir.multiplyScalar(27), u.faction, u.damage);
          } else if (targetingPlayer) {
            this.damagePlayer(u.damage, u.type === 'boss' ? 'a rival Jarl' : 'enemy raiders', u, false);
          } else if (targetUnit) {
            this.damageUnit(
              targetUnit,
              u.damage,
              new THREE.Vector3(dx, 0.25, dz).normalize(),
              u.type === 'berserker' || u.type === 'boss' ? 12 : 6,
              u.type === 'berserker' || u.type === 'boss',
            );
          }
        }
      } else {
        u.vel.x = THREE.MathUtils.damp(u.vel.x, 0, 10, dt);
        u.vel.z = THREE.MathUtils.damp(u.vel.z, 0, 10, dt);
      }

      // Personal-space radius & forward camera-cone avoidance for friendly mercenaries
      if (u.faction === 'player' && this.mode === 'land') {
        const px = u.pos.x - this.playerPos.x;
        const pz = u.pos.z - this.playerPos.z;
        const pDist = Math.hypot(px, pz);
        const minSpace = 2.95;
        if (pDist < minSpace && pDist > 0.001) {
          const push = (minSpace - pDist) * 7.5 * dt;
          u.pos.x += (px / pDist) * push;
          u.pos.z += (pz / pDist) * push;
        }
        // Lateral flank avoidance when crossing the player's forward view / bow sightline cone
        const bowActive = this.weapon === 'bow' && this.bowDrawPct > 0.04;
        const coneDist = bowActive ? 9.5 : 5.8;
        if (pDist > 0.001 && pDist < coneDist) {
          const fwdDot = (px * fwdX + pz * fwdZ) / pDist;
          if (fwdDot > (bowActive ? 0.35 : 0.48)) {
            const lat = px * rightX + pz * rightZ;
            const sideSign = lat >= 0 ? 1 : -1;
            const steer = (bowActive ? 6.2 : 4.2) * (1 - pDist / coneDist + 0.35) * dt;
            u.pos.x += rightX * sideSign * steer;
            u.pos.z += rightZ * sideSign * steer;
          }
        }
        // Near-clip safety net: hide ally mesh briefly if ever inside lens radius
        const camDist = root.position.distanceTo(this.camera.position);
        root.visible = camDist > 1.65;
      } else {
        root.visible = true;
      }

      for (let j = i - 1; j >= 0; j--) {
        const o = this.units[j];
        if (o.dead || o.islandId !== u.islandId) continue;
        const sx = u.pos.x - o.pos.x;
        const sz = u.pos.z - o.pos.z;
        const sdSq = sx * sx + sz * sz;
        if (sdSq < 2.25 && sdSq > 0.001) {
          const sd = Math.sqrt(sdSq);
          const push = (1.5 - sd) * 3.5 * dt;
          u.pos.x += (sx / sd) * push;
          u.pos.z += (sz / sd) * push;
          o.pos.x -= (sx / sd) * push;
          o.pos.z -= (sz / sd) * push;
        }
      }

      u.pos.x += u.vel.x * dt;
      u.pos.z += u.vel.z * dt;
      if (isl) {
        const dx = u.pos.x - isl.def.x;
        const dz = u.pos.z - isl.def.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const maxR = isl.def.radius * 0.85;
        const unitOnPier = isl.def.isHome && skagenPierDeckY(u.pos.x, u.pos.z) !== null;
        if (!unitOnPier && dist > maxR && dist > 0.001) {
          u.pos.x = isl.def.x + (dx / dist) * maxR;
          u.pos.z = isl.def.z + (dz / dist) * maxR;
        }
        this.resolveSolidCollision(u.pos, u.horseRig ? 0.92 : 0.55);
        u.pos.y = walkSurfaceHeightAt(isl.def, u.pos.x, u.pos.z);
      }

      root.position.copy(u.pos);
      root.rotation.y = u.yaw;

      if (moving) u.walkPhase += dt * (u.horseRig ? 9.2 : 9) * (wounded ? 0.72 : 1);
      const legSwing = moving ? Math.sin(u.walkPhase) * 0.65 : 0;
      if (u.horseRig) {
        animateHorseGait(u.horseRig, u.walkPhase, moving ? 'gallop' : 'idle', this.elapsed, u.id);
        u.rig.setMountedPose(true);
      } else {
        u.rig.legR.rotation.x = legSwing;
        u.rig.legL.rotation.x = -legSwing;
        u.rig.shinR.rotation.x = Math.max(0, legSwing * 0.45);
        u.rig.shinL.rotation.x = Math.max(0, -legSwing * 0.45);
        // Visible battle wear: stagger/limp tilt below 30% HP
        u.rig.body.rotation.z = wounded ? Math.sin(this.elapsed * 5 + u.id) * 0.12 + 0.16 : 0;
      }
      u.rig.armR.rotation.x = u.swingAnim > 0 ? -2.1 + (1 - u.swingAnim) * 2.9 : -0.2;
      if (u.hasShield) {
        const shieldRaised =
          (u.faction === 'player' && this.formation === 'shield_wall') ||
          (u.faction !== 'player' && !this.enemyRouting && targetPos !== null && bestDist > 10);
        u.rig.armL.rotation.x = shieldRaised ? -1.3 : -legSwing * 0.35;
      }
    }
  }

  private updateEnemyShips(dt: number): void {
    for (let i = this.enemyShips.length - 1; i >= 0; i--) {
      const es = this.enemyShips[i];
      if (es.dead) {
        es.sinkTimer += dt;
        es.rig.group.position.y -= dt * 1.6;
        es.rig.hullGroup.rotation.z += dt * 0.4;
        if (es.sinkTimer > 3.2) {
          this.scene.remove(es.rig.group);
          this.enemyShips.splice(i, 1);
        }
        continue;
      }

      let moveSpeed = 7.5;
      let targetYaw = es.yaw;

      if (es.targetIslandId) {
        const isl = this.islands.find((x) => x.def.id === es.targetIslandId);
        if (isl) {
          const dx = isl.dockPos.x - es.pos.x;
          const dz = isl.dockPos.z - es.pos.z;
          const d = Math.sqrt(dx * dx + dz * dz);
          targetYaw = Math.atan2(dx, dz);
          if (d < 10) {
            const s = this.save.islands[isl.def.id];
            isl.underAttack = false;
            if (s.fortLevel > 0) {
              this.addReputation(2500, `Defended ${isl.def.name} from raiders`);
              this.showBanner(`${isl.def.name} repelled rival raiders! (+2,500 Rep)`, 'gold', 3.4);
            } else {
              const stolen = Math.min(Math.floor(s.taxBank), 45);
              s.taxBank = Math.max(0, s.taxBank - stolen);
              this.showBanner(`Raiders hit ${isl.def.name}! Lost ${stolen}g`, 'danger', 3.8);
            }
            es.targetIslandId = null;
          }
        }
      } else {
        const pd = es.pos.distanceTo(this.playerShipPos);
        if (this.mode === 'sail' && pd < 52) {
          targetYaw = Math.atan2(this.playerShipPos.x - es.pos.x, this.playerShipPos.z - es.pos.z);
          moveSpeed = 9.2;
          es.fireTimer -= dt;
          if (es.fireTimer <= 0 && pd < 44) {
            es.fireTimer = 2.6;
            const dir = _vecA.subVectors(this.playerShipPos, es.pos);
            dir.y += 1.6 + pd * 0.1;
            dir.normalize();
            this.spawnArrow(es.pos.clone().add(new THREE.Vector3(0, 3.0, 0)), dir.multiplyScalar(30), 'raider', 11);
          }
        } else {
          es.patrolAngle += dt * 0.25;
          const tx = es.patrolCenter.x + Math.cos(es.patrolAngle) * 20;
          const tz = es.patrolCenter.z + Math.sin(es.patrolAngle) * 20;
          targetYaw = Math.atan2(tx - es.pos.x, tz - es.pos.z);
        }
      }

      es.yaw += angleDiff(es.yaw, targetYaw) * Math.min(1, dt * 1.4);
      es.pos.x += Math.sin(es.yaw) * moveSpeed * dt;
      es.pos.z += Math.cos(es.yaw) * moveSpeed * dt;
      es.rig.group.position.copy(es.pos);
      es.rig.group.rotation.y = es.yaw;
      this.animateShipBob(es.rig, es.pos.x, es.pos.z, 0.7);

      if (this.mode === 'sail') {
        const dist = es.pos.distanceTo(this.playerShipPos);
        if (dist < 7.8) {
          const ramForce = Math.abs(this.playerShipSpeed);
          if (ramForce > 5.5) {
            es.hp -= Math.round(ramForce * 3.8);
            this.playerShipSpeed *= 0.4;
            this.audio.playRamCrash();
            this.addShake(0.65, 0.25);
            this.spawnParticles(
              es.pos.clone().lerp(this.playerShipPos, 0.5).add(new THREE.Vector3(0, 1.5, 0)),
              0x9e7448,
              14,
              9,
              1.1,
            );
            const push = _vecA.subVectors(es.pos, this.playerShipPos).normalize();
            es.pos.addScaledVector(push, 4.2);
            if (es.hp <= 0) this.sinkEnemyShip(es);
          } else {
            const push = _vecA.subVectors(this.playerShipPos, es.pos).normalize();
            this.playerShipPos.addScaledVector(push, 1.5);
          }
        }
      }
    }

    if (this.enemyShips.filter((e) => !e.dead).length < 2 && Math.random() < dt * 0.08) {
      const a = Math.random() * Math.PI * 2;
      const dist = 420 + Math.random() * 220;
      this.spawnEnemyShip(new THREE.Vector3(Math.cos(a) * dist, 0, Math.sin(a) * dist - 180), null);
    }
  }

  private sinkEnemyShip(es: EnemyShip): void {
    es.dead = true;
    es.sinkTimer = 0;
    if (es.targetIslandId) {
      const isl = this.islands.find((i) => i.def.id === es.targetIslandId);
      if (isl) isl.underAttack = false;
    }
    const reward = es.targetIslandId ? 150 : 85;
    this.save.gold += reward;
    this.save.renown += es.targetIslandId ? 40 : 20;
    this.addReputation(es.targetIslandId ? 1400 : 800, es.targetIslandId ? 'Sank raiding fleet ship' : 'Sank rival longship');
    this.audio.playVictoryFanfare();
    this.showBanner(`Sank rival ship! (+${reward} coins)`, 'gold', 3.2);
    this.persistSave();
  }

  private updateProjectiles(dt: number): void {
    const skagen = this.islands[0]?.def ?? null;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      _vecC.copy(p.pos); // previous position for swept target collision
      p.life -= dt;
      p.vel.y -= (p.gravity ?? 14) * dt;
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      p.mesh.lookAt(_vecA.copy(p.pos).add(p.vel));
      if (p.fireFlameRig) {
        p.fireFlameRig.animate(this.elapsed + i * 0.9, 1.15);
        if (Math.random() < dt * 18) {
          this.spawnParticles(p.pos.clone(), 0xff7b29, 1, 1.4, 0.35);
        }
      }
      if (p.trailMesh) {
        const tMat = p.trailMesh.material as THREE.MeshBasicMaterial;
        const speedRatio = Math.min(1, p.vel.length() / 52);
        const ageRatio = p.maxLife ? Math.max(0, p.life / p.maxLife) : 1;
        tMat.opacity = Math.max(0, ((p.isFireArrow ? 0.38 : 0.22) + (p.drawPower ?? 0.5) * 0.44) * speedRatio * Math.min(1, ageRatio * 1.4));
      }

      let remove = p.life <= 0 || p.pos.y < -0.5;
      if (!remove) {
        if (p.faction === 'player') {
          // Check archery practice bullseyes & dummies with swept segment detection (prevents fast-arrow tunneling)
          if (p.isPlayerShot && this.activeIslandId === 'skagen') {
            const segX = p.pos.x - _vecC.x;
            const segY = p.pos.y - _vecC.y;
            const segZ = p.pos.z - _vecC.z;
            const segLenSq = Math.max(0.0001, segX * segX + segY * segY + segZ * segZ);
            for (const tgt of this.archeryTargets) {
              const isDummy = tgt.label.includes('Dummy');
              const tProj = THREE.MathUtils.clamp(
                ((tgt.pos.x - _vecC.x) * segX + (tgt.pos.y - _vecC.y) * segY + (tgt.pos.z - _vecC.z) * segZ) / segLenSq,
                0,
                1,
              );
              const hitX = _vecC.x + segX * tProj;
              const hitY = _vecC.y + segY * tProj;
              const hitZ = _vecC.z + segZ * tProj;
              const horizDist = Math.hypot(hitX - tgt.pos.x, hitZ - tgt.pos.z);
              const vertOffset = hitY - tgt.pos.y;
              const hit = isDummy
                ? horizDist <= 0.78 && vertOffset >= -1.05 && vertOffset <= 0.9
                : Math.hypot(horizDist, vertOffset) <= tgt.radius;
              if (hit) {
                const vLen = Math.max(0.001, p.vel.length());
                _vecTmp.set(hitX - (p.vel.x / vLen) * 0.18, hitY - (p.vel.y / vLen) * 0.18, hitZ - (p.vel.z / vLen) * 0.18);
                this.audio.playArrowStick();
                this.spawnParticles(_vecTmp, 0xd8b45c, p.isThrownSpear ? 10 : 6, 4.5, 0.55);
                if (p.isThrownSpear) {
                  this.lodgeThrownSpearAt(_vecTmp, p.vel, true);
                  this.grantMasteryXp('sword', 10);
                  this.showBanner(`Spear impaled ${isDummy ? 'Dummy' : 'Target'}! Retrieve it manually.`, 'gold', 2.0);
                } else {
                  this.stickArrowAt(_vecTmp, p.vel, true, true, { arrowType: p.arrowType, isFireArrow: p.isFireArrow });
                  if (p.isFireArrow) {
                    this.spawnBurningTargetFlame(_vecTmp.clone());
                  }
                  const archXp = Math.max(2, Math.round(5 + (p.drawPower ?? 0.5) * 6));
                  this.grantMasteryXp('archery', archXp);
                  this.showBanner(
                    p.isFireArrow
                      ? `Ignited ${isDummy ? 'Dummy' : 'Target'}! +${archXp} Archery XP`
                      : isDummy
                        ? `Dummy Hit! +${archXp} Archery XP`
                        : `Bullseye! +${archXp} Archery XP`,
                    'gold',
                    1.5,
                  );
                }
                remove = true;
                break;
              }
            }
          }
          if (!remove) {
            for (const u of this.units) {
              if (u.dead || u.faction === 'player') continue;
              _vecTmp.copy(u.pos);
              _vecTmp.y += 1.3;
              if (p.pos.distanceToSquared(_vecTmp) < (p.isThrownSpear ? 3.0 : 2.35)) {
                const isHeadshot = p.pos.y >= u.pos.y + 1.82;
                const dmg = isHeadshot ? Math.round(p.damage * (p.isThrownSpear ? 1.55 : 1.85)) : p.damage;
                const isGungnir = p.thrownSpearRelicId === 'gungnir';
                this.damageUnit(u, dmg, _vecB.copy(p.vel).normalize(), p.isThrownSpear ? 10 : isHeadshot ? 8 : 5, Boolean(p.isThrownSpear && (isGungnir || p.thrownSpearCrit)), {
                  isHeadshot,
                  sourceWeapon: p.isThrownSpear ? 'spear' : 'bow',
                  bleed: p.bleed,
                  armorPen: isGungnir ? 1.0 : p.isThrownSpear ? 0.35 : 0,
                });
                if (p.isThrownSpear) {
                  this.spawnMeleeImpactSparks(p.pos.clone(), p.thrownSpearCrit ? 'heavy' : 'steel');
                  this.grantMasteryXp('sword', isHeadshot ? 14 : 7);
                  this.showBanner(
                    `${isHeadshot ? 'Headshot ' : ''}Spear Throw! ${dmg} DMG${p.thrownSpearCrit ? ' CRIT' : ''}`,
                    'gold',
                    1.9,
                  );
                  this.lodgeThrownSpearAt(p.pos, p.vel);
                } else {
                  if ((p.isFireArrow || p.isEmberDart) && !u.dead) {
                    u.burnTimer = 5.5;
                    u.burnTickTimer = 0.55;
                    const fRig = this.ensureEntityFlame(u, u.rig.group, 0.95, 1.45, true);
                    fRig.setVisible(true);
                    this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), p.isEmberDart ? 0xff2e00 : 0xff6a00, 14, 5.2, 0.72);
                  }
                  if (p.arrowType === 'ice' && !u.dead) {
                    u.frozenTimer = 4.0;
                    this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0x7dd3fc, 10, 4.0, 0.7);
                    this.showBanner('FROZEN! Smash in melee to Shatter!', 'gold', 1.8);
                  }
                  if (p.isPlayerShot) {
                    this.grantMasteryXp('archery', isHeadshot ? 12 : 5);
                    if (u.dead) this.stickArrowAt(p.pos, p.vel, true, false, { arrowType: p.arrowType, isFireArrow: p.isFireArrow });
                  }
                }
                remove = true;
                break;
              }
            }
          }
          if (!remove) {
            for (const a of this.animals) {
              if (a.dead) continue;
              _vecTmp.copy(a.pos);
              _vecTmp.y += 1.0;
              if (p.pos.distanceToSquared(_vecTmp) < (p.isThrownSpear ? 3.1 : 2.4)) {
                const isHeadshot = p.pos.y >= a.pos.y + 1.38;
                const beastMult = p.isUllrShot ? 1.45 : 1.0;
                const dmg = Math.round((isHeadshot ? p.damage * (p.isThrownSpear ? 1.55 : 1.7) : p.damage) * beastMult);
                if (isHeadshot) {
                  this.audio.playHeadshot();
                  this.headshotFlash = 1.0;
                }
                this.damageAnimal(a, dmg, _vecB.copy(p.vel).normalize());
                if (p.isThrownSpear) {
                  this.spawnMeleeImpactSparks(p.pos.clone(), p.thrownSpearCrit ? 'heavy' : 'steel');
                  this.grantMasteryXp('sword', isHeadshot ? 10 : 5);
                  this.showBanner(`Spear Throw! ${dmg} DMG${p.thrownSpearCrit ? ' CRIT' : ''}`, 'gold', 1.8);
                  this.lodgeThrownSpearAt(p.pos, p.vel);
                } else {
                  if ((p.isFireArrow || p.isEmberDart) && !a.dead) {
                    a.burnTimer = 5.5;
                    a.burnTickTimer = 0.55;
                    const fRig = this.ensureEntityFlame(a, a.rig.group, a.kind === 'bear' ? 1.05 : 0.72, a.kind === 'bear' ? 1.8 : 1.25, true);
                    fRig.setVisible(true);
                    this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xff6a00, 14, 5.0, 0.72);
                  }
                  if (p.arrowType === 'ice' && !a.dead) {
                    a.frozenTimer = 4.0;
                    this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0x7dd3fc, 10, 4.0, 0.7);
                    this.showBanner('FROZEN! Smash in melee to Shatter!', 'gold', 1.8);
                  }
                  if (p.isPlayerShot) this.grantMasteryXp('archery', isHeadshot ? 8 : 4);
                }
                remove = true;
                break;
              }
            }
          }
          if (!remove && this.inCave) {
            for (const cb of this.caveBeasts) {
              if (cb.dead) continue;
              _vecTmp.copy(cb.pos);
              _vecTmp.y += cb.isBoss ? 2.2 : 1.4;
              const hitRad = (cb.isBoss ? 2.8 : 1.7) + (p.isThrownSpear ? 0.35 : 0);
              if (p.pos.distanceTo(_vecTmp) < hitRad) {
                const beastDmg = p.isUllrShot ? Math.round(p.damage * 1.45) : p.damage;
                this.damageCaveBeast(cb, beastDmg, _vecB.copy(p.vel).normalize(), Boolean(p.isFireArrow || p.isEmberDart));
                if (p.isThrownSpear) {
                  this.spawnMeleeImpactSparks(p.pos.clone(), p.thrownSpearCrit ? 'heavy' : 'steel');
                  this.grantMasteryXp('sword', 9);
                  if (!cb.dead) {
                    this.showBanner(`Spear Throw! ${beastDmg} DMG${p.thrownSpearCrit ? ' CRIT' : ''}`, 'gold', 1.8);
                  }
                  this.lodgeThrownSpearAt(p.pos, p.vel);
                } else {
                  if (p.arrowType === 'ice' && !cb.dead) {
                    cb.frozenTimer = 4.0;
                    this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0x7dd3fc, 12, 4.8, 0.75);
                    this.showBanner('FROZEN! Smash in melee to Shatter!', 'gold', 1.8);
                  }
                  if (p.isPlayerShot) this.grantMasteryXp('archery', 7);
                }
                remove = true;
                break;
              }
            }
          }
          if (!remove) {
            for (const es of this.enemyShips) {
              if (es.dead) continue;
              _vecTmp.copy(es.pos);
              _vecTmp.y += 1.8;
              if (p.pos.distanceTo(_vecTmp) < 4.8) {
                es.hp -= p.damage;
                this.audio.playHit(false);
                this.spawnParticles(p.pos, 0xa87e4e, p.isThrownSpear ? 9 : 5, 6, 0.7);
                if (es.hp <= 0) this.sinkEnemyShip(es);
                if (p.isThrownSpear) this.lodgeThrownSpearAt(p.pos, p.vel);
                remove = true;
                break;
              }
            }
          }
          // Lodge thrown spear into any island ground, cave floor, or interior floor so it is never lost
          if (!remove && p.isThrownSpear && this.mode === 'land') {
            if (this.inCave || this.insideHouse || this.insideEarlHall || this.insideTavern) {
              if (p.pos.y <= this.playerPos.y + 0.14) {
                p.pos.y = this.playerPos.y + 0.08;
                this.lodgeThrownSpearAt(p.pos, p.vel);
                remove = true;
              }
            } else {
              const activeIslDef = this.islands.find((isl) => isl.def.id === this.activeIslandId)?.def ?? skagen;
              if (activeIslDef) {
                const gy = walkSurfaceHeightAt(activeIslDef, p.pos.x, p.pos.z);
                if (p.pos.y <= gy + 0.12 && gy > 0.05) {
                  p.pos.y = gy + 0.08;
                  this.lodgeThrownSpearAt(p.pos, p.vel);
                  remove = true;
                }
              }
            }
          }
          // Stick missed player arrows into ground so they can be retrieved (with full arrowhead & feathered tail)
          if (!remove && !p.isThrownSpear && p.isPlayerShot && this.mode === 'land' && !this.inCave) {
            const activeIslDef = this.islands.find((isl) => isl.def.id === this.activeIslandId)?.def ?? skagen;
            if (activeIslDef) {
              const gy = islandHeightAt(activeIslDef, p.pos.x, p.pos.z);
              if (p.pos.y <= gy + 0.08 && gy > 0.1) {
                this.audio.playArrowStick();
                p.pos.y = gy + 0.06;
                this.stickArrowAt(p.pos, p.vel, true, false, { arrowType: p.arrowType, isFireArrow: p.isFireArrow });
                remove = true;
              }
            }
          }
        } else {
          _vecTmp.copy(this.playerPos);
          _vecTmp.y += 1.4;
          if (this.mode === 'land' && p.pos.distanceTo(_vecTmp) < 1.55) {
            this.damagePlayer(p.damage, 'enemy archers', undefined, true);
            remove = true;
          } else if (this.mode === 'sail') {
            _vecTmp.copy(this.playerShipPos);
            _vecTmp.y += 1.6;
            if (p.pos.distanceTo(_vecTmp) < 4.8) {
              this.playerShipHp = Math.max(0, this.playerShipHp - p.damage);
              this.audio.playHit(false);
              this.addShake(0.22, 0.12);
              this.spawnParticles(p.pos, 0xa87e4e, 5, 6, 0.7);
              if (this.playerShipHp <= 0) this.damagePlayer(999, 'sea raiders', undefined, true);
              remove = true;
            }
          }
          if (!remove) {
            for (const u of this.units) {
              if (u.dead || u.faction !== 'player') continue;
              _vecTmp.copy(u.pos);
              _vecTmp.y += 1.3;
              if (p.pos.distanceToSquared(_vecTmp) < 1.8) {
                if (this.formation === 'shield_wall' && u.hasShield && Math.random() < 0.75) {
                  this.audio.playShieldBlock();
                  this.spawnSparks(p.pos, 5);
                } else {
                  this.damageUnit(u, p.damage, _vecB.copy(p.vel).normalize(), 4, false);
                }
                remove = true;
                break;
              }
            }
          }
        }
      }

      if (remove) {
        if (p.isThrownSpear && this.thrownSpear?.inFlight) {
          this.lodgeThrownSpearAt(p.pos, p.vel);
        }
        if (p.trailMesh) {
          (p.trailMesh.material as THREE.Material).dispose();
        }
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      pt.vel.y -= pt.gravity * dt;
      pt.pos.addScaledVector(pt.vel, dt);
      pt.mesh.position.copy(pt.pos);
      pt.mesh.scale.setScalar(Math.max(0.05, pt.scale0 * (1 - pt.life / pt.maxLife)));
    }
  }

  private updateCamera(dt: number): void {
    const blocking =
      this.mode === 'land' &&
      this.weapon === 'sword' &&
      (this.blockHeld || this.mouseDownRight || this.keys.has('KeyQ'));

    // Smooth camera tilt on directional dodge
    const targetTilt = this.dodgeTimer > 0 ? this.dodgeTiltSign * 0.085 : 0;
    this.fpvTilt = THREE.MathUtils.damp(this.fpvTilt, targetTilt, 12, dt);

    if (this.eagleInFlight && this.companionEagleRig) {
      this.fpvHands.group.visible = false;
      const backX = Math.sin(this.eagleFlyYaw) * 11.5;
      const backZ = Math.cos(this.eagleFlyYaw) * 11.5;
      const camTarget = _vecA.set(
        this.eagleFlyPos.x - backX,
        this.eagleFlyPos.y + 5.2,
        this.eagleFlyPos.z - backZ,
      );
      this.camera.position.lerp(camTarget, Math.min(1, dt * 8));
      this.camera.lookAt(
        this.eagleFlyPos.x + Math.sin(this.eagleFlyYaw) * 8,
        this.eagleFlyPos.y - 1.4,
        this.eagleFlyPos.z + Math.cos(this.eagleFlyYaw) * 8,
      );
      this.camera.rotation.z += this.eagleBank * 0.25;
      this.keyLight.position.set(this.eagleFlyPos.x + 48, 86, this.eagleFlyPos.z + 40);
      this.keyLight.target.position.copy(this.eagleFlyPos);
      return;
    }

    if (this.mode === 'sail') {
      this.fpvHands.group.visible = false;
      const shipScale = this.playerShip.group.scale.y || 1;
      if (this.walkingOnShip) {
        // First-person deck walk directly on either the Earl's flagship (during joint raid) or player ship
        if (this.earlVoyage?.active && this.earlWarships[0]) {
          const flagship = this.earlWarships[0];
          const deckWorld = _vecA.set(this.shipDeckLocalX, 2.25 + 1.58 + Math.sin(this.playerWalkPhase * 2) * 0.035, this.shipDeckLocalZ);
          flagship.rig.hullGroup.localToWorld(deckWorld);
          this.camera.position.lerp(deckWorld, Math.min(1, dt * 16));
          this.camera.rotation.order = 'YXZ';
          this.camera.rotation.y = flagship.yaw + this.camYawOffset + Math.PI;
          this.camera.rotation.x = this.fpvPitch;
          this.camera.rotation.z = flagship.rig.hullGroup.rotation.z * 0.45;
          if (Math.abs(this.camera.fov - 72) > 0.05) {
            this.camera.fov = THREE.MathUtils.damp(this.camera.fov, 72, 6, dt);
            this.camera.updateProjectionMatrix();
          }
          this.keyLight.position.set(flagship.pos.x + 42, 72, flagship.pos.z + 36);
          this.keyLight.target.position.copy(flagship.pos);
        } else {
          const deckWorld = _vecA.set(this.shipDeckLocalX, 1.12 + 1.56 + Math.sin(this.playerWalkPhase * 2) * 0.035, this.shipDeckLocalZ);
          this.playerShip.hullGroup.localToWorld(deckWorld);
          this.camera.position.lerp(deckWorld, Math.min(1, dt * 16));
          this.camera.rotation.order = 'YXZ';
          this.camera.rotation.y = this.playerShipYaw + this.camYawOffset + Math.PI;
          this.camera.rotation.x = this.fpvPitch;
          this.camera.rotation.z = this.playerShip.hullGroup.rotation.z * 0.45;
          const sailMat = this.playerShip.sailMesh.material as THREE.MeshStandardMaterial;
          if (sailMat && 'opacity' in sailMat) {
            sailMat.opacity = THREE.MathUtils.damp(sailMat.opacity, 0.96, 8, dt);
          }
          if (Math.abs(this.camera.fov - 70) > 0.05) {
            this.camera.fov = THREE.MathUtils.damp(this.camera.fov, 70, 6, dt);
            this.camera.updateProjectionMatrix();
          }
          this.keyLight.position.set(this.playerShipPos.x + 42, 72, this.playerShipPos.z + 36);
          this.keyLight.target.position.copy(this.playerShipPos);
        }
      } else {
        // Elevated third-person chase camera above & behind the sail/yardarm so forward sightline is always crystal clear
        const yaw = this.playerShipYaw + this.camYawOffset;
        const backDist = 13.8 * shipScale;
        const camH = 9.8 * shipScale;
        const sideOff = -this.sailLookOffset * 2.2;
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);
        _camTarget.set(
          this.playerShipPos.x - Math.sin(yaw) * backDist + rightX * sideOff,
          this.playerShipPos.y + camH,
          this.playerShipPos.z - Math.cos(yaw) * backDist + rightZ * sideOff,
        );
        _lookAt.set(
          this.playerShipPos.x + Math.sin(yaw) * 36 + rightX * (-sideOff * 0.65),
          this.playerShipPos.y + 1.8 + this.fpvPitch * 10,
          this.playerShipPos.z + Math.cos(yaw) * 36 + rightZ * (-sideOff * 0.65),
        );
        // Smoothly make the sail semi-transparent whenever the camera looks through it from behind
        const sailMat = this.playerShip.sailMesh.material as THREE.MeshStandardMaterial;
        if (sailMat && 'opacity' in sailMat) {
          const behindFactor = Math.max(0, Math.cos(this.camYawOffset));
          const targetOpacity = THREE.MathUtils.lerp(0.92, 0.38, behindFactor);
          sailMat.opacity = THREE.MathUtils.damp(sailMat.opacity, targetOpacity, 8, dt);
        }
        if (Math.abs(this.camera.fov - 68) > 0.05) {
          this.camera.fov = THREE.MathUtils.damp(this.camera.fov, 68, 6, dt);
          this.camera.updateProjectionMatrix();
        }
        this.keyLight.position.set(this.playerShipPos.x + 42, 72, this.playerShipPos.z + 36);
        this.keyLight.target.position.copy(this.playerShipPos);
        this.camera.position.lerp(_camTarget, Math.min(1, dt * 8.5));
        this.camera.lookAt(_lookAt);
      }
    } else {
      // FIRST-PERSON VIEW EVERYWHERE ON LAND, HORSEBACK, WAGON SEAT & INDOORS
      this.fpvHands.group.visible = this.phase === 'playing';
      const moveSpeed = Math.hypot(this.playerVel.x, this.playerVel.z);
      const isRiding = this.mounted && !this.drivingWagon;
      const galloping = isRiding && this.horseGait === 'gallop' && moveSpeed > 3.2;

      const bobAmp = this.drivingWagon
        ? Math.min(1, moveSpeed / 9) * 0.045
        : isRiding
          ? Math.min(1, moveSpeed / 8.5) * (galloping ? 0.068 : 0.028)
          : this.dodgeTimer > 0
            ? 0.03
            : Math.min(1, moveSpeed / 8.4) * 0.07;
      // Match vertical suspension arc & pitch rocking directly to animateHorseGait's exact phase
      const bobY = isRiding
        ? (galloping ? Math.sin(this.playerWalkPhase + 0.45) : Math.sin(this.playerWalkPhase * 2)) * bobAmp
        : Math.sin(this.playerWalkPhase * 2) * bobAmp - (this.dodgeTimer > 0 ? 0.14 : 0);
      const lateralSway = isRiding && moveSpeed > 0.5 ? Math.sin(this.playerWalkPhase * 0.5) * (galloping ? 0.018 : 0.012) : 0;

      // Centered elevated driving camera behind wagon box looking straight down between shafts over horse's back
      const eyeH = (this.drivingWagon ? 3.72 : isRiding ? 2.74 : 2.22) + bobY;
      const backOff = this.drivingWagon ? 1.55 : isRiding ? 0.56 : 0;
      const rightX = Math.cos(this.playerYaw);
      const rightZ = -Math.sin(this.playerYaw);
      const camX =
        this.playerPos.x -
        Math.sin(this.playerYaw) * (backOff - this.fpvPunchZ) +
        rightX * lateralSway;
      const camZ =
        this.playerPos.z -
        Math.cos(this.playerYaw) * (backOff - this.fpvPunchZ) +
        rightZ * lateralSway;

      // Natural turn banking roll & smooth gallop rocking pitch synchronized with the horse torso
      const yawDelta = angleDiff(this.lastCamPlayerYaw, this.playerYaw);
      this.lastCamPlayerYaw = this.playerYaw;
      const yawRate = dt > 0.001 ? THREE.MathUtils.clamp(yawDelta / dt, -3.5, 3.5) : 0;
      const targetHorseRoll = isRiding ? -yawRate * 0.024 * Math.min(1, moveSpeed / 6) : 0;
      const targetHorsePitch = isRiding && moveSpeed > 0.5
        ? (galloping ? Math.cos(this.playerWalkPhase + 0.25) * 0.014 : Math.cos(this.playerWalkPhase * 2) * 0.005)
        : 0;
      this.horseRollLean = THREE.MathUtils.damp(this.horseRollLean, targetHorseRoll, 8, dt);
      this.horsePitchBob = THREE.MathUtils.damp(this.horsePitchBob, targetHorsePitch, 10, dt);

      const bowZoom = this.weapon === 'bow' && !this.drivingWagon ? this.bowDrawPct * 11 : 0;
      const spearZoom = this.weapon === 'spear' && !this.drivingWagon ? this.spearChargePct * 4.5 : 0;
      const targetFov = THREE.MathUtils.clamp((galloping ? 72.5 : 68) - bowZoom - spearZoom, 58, 76);
      if (Math.abs(this.camera.fov - targetFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.clamp(
          THREE.MathUtils.damp(this.camera.fov, targetFov, bowZoom > 0 ? 7.5 : 5.5, dt),
          58,
          76,
        );
        this.camera.updateProjectionMatrix();
      }

      _camTarget.set(camX, this.playerPos.y + eyeH, camZ);
      this.camera.position.lerp(_camTarget, Math.min(1, dt * (this.drivingWagon ? 16 : isRiding ? 18 : 22)));
      if (this.shakeTime > 0) {
        this.shakeTime -= dt;
        this.camera.position.x += (Math.random() - 0.5) * this.shakeStrength * 0.65;
        this.camera.position.y += (Math.random() - 0.5) * this.shakeStrength * 0.65;
      }

      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = this.playerYaw + Math.PI + this.fpvPunchYaw;
      this.camera.rotation.x = this.drivingWagon
        ? -0.20 + this.fpvPitch * 0.45
        : this.fpvPitch + this.horsePitchBob + this.fpvPunchPitch;
      this.camera.rotation.z = this.drivingWagon
        ? -this.wagonSteerSmooth * 0.022
        : this.fpvTilt + this.horseRollLean;

      this.keyLight.position.set(this.playerPos.x + 38, 68, this.playerPos.z + 32);
      this.keyLight.target.position.copy(this.playerPos);

      if (this.drivingWagon) {
        // Animate driver's hands visibly gripping & steering the leather wagon reins!
        this.fpvHands.setDrivingReins(true);
        this.fpvHands.setHandCurl(0.92, 0.92);
        const steer = this.wagonSteerSmooth;
        const trotBob = Math.sin(this.playerWalkPhase * 2) * Math.min(1, moveSpeed / 8) * 0.028;
        const pullL = Math.max(0, -steer) * 0.12;
        const pullR = Math.max(0, steer) * 0.12;
        this.fpvHands.leftHand.position.set(-0.26 - steer * 0.05, -0.27 + trotBob, -0.52 + pullL);
        this.fpvHands.leftHand.rotation.set(0.18 + pullL * 0.6, steer * 0.12, 0.12);
        this.fpvHands.rightHand.position.set(0.26 - steer * 0.05, -0.27 - trotBob * 0.6, -0.52 + pullR);
        this.fpvHands.rightHand.rotation.set(0.18 + pullR * 0.6, steer * 0.12, -0.12);
        this.fpvHands.reinsGroup.position.set(-steer * 0.04, trotBob * 0.5, (pullL + pullR) * 0.45);
        this.fpvHands.reinsGroup.rotation.y = -steer * 0.14;
        this.fpvHands.reinsGroup.rotation.z = -steer * 0.08;
      } else {
        this.fpvHands.setDrivingReins(false);
        // Animate First-Person Weapon & Shield Hands
        this.fpvBlockLerp = THREE.MathUtils.damp(this.fpvBlockLerp, blocking ? 1 : 0, 14, dt);
        const swayX = Math.cos(this.playerWalkPhase) * bobAmp * 0.45;
        const swayY = Math.sin(this.playerWalkPhase * 2) * bobAmp * 0.55;
        const idleBreath = Math.sin(this.elapsed * 2.1) * 0.008;

        // Responsive FPV framing: keeps sword/axe/spear hand AND shield clearly inside frame on portrait mobile & desktop!
        const isPortraitView = this.camera.aspect < 1.0;

        // Left hand / Shield raised up & nudged slightly inward into frame (blocks smoothly toward center)
        const recoilZ = this.fpvBlockRecoil * 0.12;
        const shieldRestX = isPortraitView ? -0.145 : -0.295;
        const shieldBlockX = isPortraitView ? -0.075 : -0.14;
        const shieldRestY = isPortraitView ? -0.245 : -0.265;
        const shieldBlockY = isPortraitView ? -0.165 : -0.18;
        const shieldRestZ = isPortraitView ? -0.68 : -0.60;
        const shieldBlockZ = isPortraitView ? -0.56 : -0.46;
        this.fpvHands.leftHand.position.set(
          THREE.MathUtils.lerp(shieldRestX, shieldBlockX, this.fpvBlockLerp) - swayX * 0.55,
          THREE.MathUtils.lerp(shieldRestY, shieldBlockY, this.fpvBlockLerp) + swayY * 0.55 + idleBreath,
          THREE.MathUtils.lerp(shieldRestZ, shieldBlockZ, this.fpvBlockLerp) + recoilZ,
        );
        this.fpvHands.leftHand.rotation.set(
          THREE.MathUtils.lerp(-0.06, -0.18, this.fpvBlockLerp),
          THREE.MathUtils.lerp(0.22, 0.28, this.fpvBlockLerp),
          THREE.MathUtils.lerp(-0.06, 0, this.fpvBlockLerp) + this.fpvBlockRecoil * 0.14,
        );

        // Right hand / Weighty weapon swing, thrust & axe cleave animations (responsive for portrait & desktop)
        const baseRx = isPortraitView ? 0.135 : 0.31;
        const baseRy = isPortraitView ? -0.255 : -0.265;
        const baseRz = isPortraitView ? -0.66 : -0.58;
        let rx = baseRx + swayX;
        let ry = baseRy + swayY + idleBreath;
        let rz = baseRz;
        let rotX = 0;
        let rotY = 0;
        let rotZ = 0;

        if (this.weapon === 'bow') {
          const draw = this.bowDrawPct;
          const archLv = this.save.mastery?.archery ?? 1;
          const isPortrait = this.camera.aspect < 1.0;

          // Subtle breathing sway + slight tension tremor when held at full draw
          const fatigue = draw > 0.9 && this.attackHoldTime > 1.1 ? Math.min(1, (this.attackHoldTime - 1.1) * 0.9) : 0;
          const swayScale = Math.max(0.28, 1 - Math.min(0.62, archLv * 0.008));
          const drawSwayX =
            (Math.sin(this.elapsed * 2.1) * (0.003 + draw * 0.004) +
              Math.sin(this.elapsed * 14.5) * fatigue * 0.0045) *
            swayScale;
          const drawSwayY =
            (Math.cos(this.elapsed * 1.7) * (0.003 + draw * 0.004) +
              Math.cos(this.elapsed * 11.8) * fatigue * 0.0045) *
            swayScale;

          // Responsive FPV framing: keeps full wooden stave, horn tips, V-string, and arrow clearly visible
          // on narrow portrait mobile screens AND wide desktop monitors while keeping crosshair completely clear.
          const restX = isPortrait ? 0.125 : 0.27;
          const restY = isPortrait ? -0.028 : -0.105;
          const restZ = isPortrait ? -0.88 : -0.78;
          const bowScale = isPortrait ? 0.86 : 1.02;

          // Recoil kick on release + damped harmonic string twang oscillation
          const twangPhase = 1 - this.bowTwangTimer;
          const twangActive = this.bowTwangTimer > 0.005;
          const twangZ = twangActive
            ? -Math.sin(twangPhase * 42) * Math.exp(-twangPhase * 7.2) * (0.045 + this.bowLastShotPower * 0.05)
            : 0;
          const reboundFlex = twangActive
            ? Math.exp(-twangPhase * 8.5) * Math.cos(twangPhase * 28) * this.bowLastShotDraw * 0.55
            : draw;
          const recoilKick = twangActive ? Math.sin(Math.min(1, twangPhase * 5.2) * Math.PI) * (0.026 + this.bowLastShotPower * 0.024) : 0;

          this.fpvHands.bowGroup.scale.setScalar(bowScale);
          // When igniting arrow from planted torch / fire, visibly dip bow down-left so arrowhead sits inside the flame
          let dipPosX = 0;
          let dipPosY = 0;
          let dipPosZ = 0;
          let dipRotX = 0;
          let dipRotY = 0;
          let dipRotZ = 0;
          if (this.arrowIgnitingTimer > 0) {
            const p = 1 - Math.max(0, this.arrowIgnitingTimer / this.arrowIgnitingDuration);
            const dipEnv = p < 0.28 ? p / 0.28 : p > 0.78 ? (1 - p) / 0.22 : 1.0;
            const smooth = dipEnv * dipEnv * (3 - 2 * dipEnv);
            const wobble = Math.sin(this.elapsed * 22) * 0.006 * smooth;
            dipPosX = (isPortrait ? -0.145 : -0.26) * smooth + wobble;
            dipPosY = -0.175 * smooth + Math.cos(this.elapsed * 18) * 0.005 * smooth;
            dipPosZ = -0.06 * smooth;
            dipRotX = -0.46 * smooth;
            dipRotY = 0.42 * smooth;
            dipRotZ = -0.32 * smooth;
          }
          this.fpvHands.bowGroup.position.set(
            THREE.MathUtils.lerp(restX, isPortrait ? 0.095 : 0.20, draw) + swayX * 0.35 + drawSwayX + dipPosX,
            THREE.MathUtils.lerp(restY, isPortrait ? -0.015 : -0.06, draw) + swayY * 0.35 + idleBreath * 0.6 + drawSwayY + dipPosY,
            THREE.MathUtils.lerp(restZ, restZ + 0.045, draw) + recoilKick + dipPosZ,
          );
          // Natural Viking cant/tilt framing the lower-right side while leaving center crosshair unobstructed
          this.fpvHands.bowGroup.rotation.set(
            THREE.MathUtils.lerp(0.06, 0.02, draw) + recoilKick * 1.4 + dipRotX,
            THREE.MathUtils.lerp(isPortrait ? 0.14 : 0.26, isPortrait ? 0.08 : 0.16, draw) + dipRotY,
            THREE.MathUtils.lerp(0.24, 0.36, draw) + dipRotZ,
          );

          // Update flexing upper/lower limbs, dynamic V-string cylinders, nock bead & arrow position
          this.fpvHands.updateBowRig(draw, twangZ, reboundFlex);

          // Arrow visibility & crisp quiver reload / re-nock animation (entire connected arm moves as one chain)
          const hasArrows = (this.save.inventory.arrows ?? 0) > 0;
          if (!hasArrows) {
            this.fpvHands.bowArrow.visible = false;
            this.fpvHands.bowArrowFlame.setVisible(false);
            _vecTmp.set(0.08, -0.14, 0.22);
            this.fpvHands.updateBowDrawArm(_vecTmp);
          } else if (this.bowReloadActive) {
            const rp = this.bowReloadTimer;
            this.fpvHands.bowArrowFlame.setVisible(false);
            if (rp < 0.24) {
              // Brief pause right after firing as connected arm dips down-right toward quiver
              this.fpvHands.bowArrow.visible = false;
              const dip = rp / 0.24;
              const curZ = this.fpvHands.bowNockBead.position.z;
              _vecTmp.set(0.02 + dip * 0.13, 0.01 - dip * 0.19, curZ + 0.02 + dip * 0.16);
              this.fpvHands.updateBowDrawArm(_vecTmp);
            } else {
              // Pull fresh arrow up from lower-right quiver & smoothly nock it onto the string
              const np = (rp - 0.24) / 0.76;
              const nockEase = 1 - Math.pow(1 - np, 2.5);
              this.fpvHands.bowArrow.visible = true;
              const curZ = this.fpvHands.bowNockBead.position.z;
              this.fpvHands.bowArrow.position.set(
                THREE.MathUtils.lerp(0.14, -0.008, nockEase),
                THREE.MathUtils.lerp(-0.18, 0.014, nockEase),
                THREE.MathUtils.lerp(curZ + 0.16, curZ, nockEase),
              );
              this.fpvHands.bowArrow.rotation.set(
                THREE.MathUtils.lerp(-0.5, 0, nockEase),
                THREE.MathUtils.lerp(0.28, -0.022, nockEase),
                THREE.MathUtils.lerp(-0.3, 0, nockEase),
              );
              _vecTmp.set(
                THREE.MathUtils.lerp(0.15, 0.018, nockEase),
                THREE.MathUtils.lerp(-0.18, 0.01, nockEase),
                THREE.MathUtils.lerp(curZ + 0.18, curZ + 0.016, nockEase),
              );
              this.fpvHands.updateBowDrawArm(_vecTmp);
            }
          } else {
            this.fpvHands.bowArrow.visible = true;
            if (this.arrowIgnited || (this.arrowIgnitingTimer > 0 && this.arrowIgnitingTimer < this.arrowIgnitingDuration * 0.55)) {
              this.fpvHands.bowArrowFlame.setVisible(true);
              const grow = this.arrowIgnited ? 1.0 : Math.min(1, (this.arrowIgnitingDuration * 0.55 - this.arrowIgnitingTimer) / (this.arrowIgnitingDuration * 0.45));
              this.fpvHands.bowArrowFlame.animate(this.elapsed, 0.65 + grow * 0.55);
            } else {
              this.fpvHands.bowArrowFlame.setVisible(false);
            }
            // updateBowRig already locked the arrow nock & connected draw arm directly to the string midpoint
          }
        }

        if (this.swordChargePct > 0.02 && this.weapon !== 'bow') {
          const ch = this.swordChargePct;
          rx += ch * 0.08;
          ry += ch * 0.24;
          rz += ch * 0.08;
          rotX += ch * 0.65;
          rotZ -= ch * 0.35;
        }
        if (this.spearChargePct > 0.01 && this.weapon === 'spear') {
          const ch = this.spearChargePct;
          const tension = ch > 0.85 ? (ch - 0.85) / 0.15 : 0;
          rx += ch * 0.09 + Math.sin(this.elapsed * 28) * tension * 0.0045;
          ry += ch * 0.28 + Math.cos(this.elapsed * 24) * tension * 0.004;
          rz += ch * 0.20;
          rotX += ch * 0.52;
          rotY -= ch * 0.12;
          rotZ -= ch * 0.18;
        }

        // Reset FPV weapon trails each frame unless actively swinging
        let showSlash = false;
        let showThrust = false;

        // Dynamic slash color (fiery orange-gold for Laevateinn, icy blue for Frost, gleaming steel-gold otherwise)
        const eqCraftedVfx = this.save.equippedCraftedId
          ? this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId && c.weaponType === this.weapon)
          : undefined;
        const eqRelic = eqCraftedVfx && !eqCraftedVfx.sealed ? eqCraftedVfx.relicId : undefined;
        const isFireWeapon = eqRelic === 'laevateinn';
        this.fpvHands.slashTrailMat.color.setHex(isFireWeapon ? 0xffe099 : 0xfff5dc);
        this.fpvHands.slashGlowMat.color.setHex(isFireWeapon ? 0xff4e00 : this.weapon === 'axe' ? 0xffa838 : 0xffcf70);
        this.fpvHands.thrustTrailMat.color.setHex(isFireWeapon ? 0xffbe6e : 0xdaf4ff);
        this.fpvHands.thrustRingMat.color.setHex(isFireWeapon ? 0xff9a38 : 0xeaf8ff);

        if (this.playerSwingAnim > 0) {
          const p = 1 - this.playerSwingAnim;
          const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
          const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

          if (this.weapon === 'spear') {
            // Crisp Viking spear thrust: pull back -> tight forward lunge (no stray sleeve/hand exposure) -> rebound
            const lungeZ = baseRz - 0.24;
            const lungeX = isPortraitView ? 0.075 : 0.15;
            if (p < 0.22) {
              const t = easeOutCubic(p / 0.22);
              rx += t * 0.06;
              ry -= t * 0.05;
              rz += t * 0.16;
              rotX = t * 0.12;
              rotY = -t * 0.05;
              rotZ = t * 0.06;
            } else if (p < 0.52) {
              const t = easeOutCubic((p - 0.22) / 0.30);
              rx = THREE.MathUtils.lerp(rx + 0.06, lungeX, t);
              ry = THREE.MathUtils.lerp(ry - 0.05, -0.09, t);
              rz = THREE.MathUtils.lerp(rz + 0.16, lungeZ, t);
              rotX = THREE.MathUtils.lerp(0.12, -0.16, t);
              rotY = THREE.MathUtils.lerp(-0.05, 0.10, t);
              rotZ = THREE.MathUtils.lerp(0.06, -0.03, t);
              showThrust = t > 0.08;
              const fade = Math.sin(Math.min(1, t) * Math.PI);
              this.fpvHands.thrustTrailMat.opacity = fade * 0.92;
              this.fpvHands.thrustTrail.position.set(0.06, -0.04, THREE.MathUtils.lerp(-0.82, -1.24, t));
              this.fpvHands.thrustTrail.scale.set(0.75 + t * 0.45, 0.75 + t * 0.45, 0.85 + t * 0.65);
              this.fpvHands.thrustTrail.rotation.z = t * 2.2;
              this.fpvHands.thrustRing.scale.setScalar(0.55 + t * 2.15);
              this.fpvHands.thrustRingMat.opacity = Math.max(0, 1 - t) * 0.88;
              this.fpvHands.thrustGleam.scale.setScalar(0.6 + fade * 1.45);
              this.fpvHands.thrustGleamMat.opacity = fade * 0.95;
            } else {
              const t = easeInOut((p - 0.52) / 0.48);
              rx = THREE.MathUtils.lerp(lungeX, rx, t);
              ry = THREE.MathUtils.lerp(-0.09, ry, t);
              rz = THREE.MathUtils.lerp(lungeZ, rz, t);
              rotX = THREE.MathUtils.lerp(-0.16, 0, t);
              rotY = THREE.MathUtils.lerp(0.10, 0, t);
              rotZ = THREE.MathUtils.lerp(-0.03, 0, t);
              if (p < 0.68) {
                showThrust = true;
                const ft = 1 - (p - 0.52) / 0.16;
                this.fpvHands.thrustTrailMat.opacity = ft * 0.35;
                this.fpvHands.thrustRingMat.opacity = 0;
                this.fpvHands.thrustGleamMat.opacity = ft * 0.28;
              }
            }
          } else if (this.weapon === 'axe') {
            if (p < 0.24) {
              const t = easeOutCubic(p / 0.24);
              rx += t * 0.12;
              ry += t * 0.26;
              rz += t * 0.14;
              rotX = t * 0.58;
              rotZ = -t * 0.42;
            } else if (p < 0.60) {
              const t = easeOutCubic((p - 0.24) / 0.36);
              rx = THREE.MathUtils.lerp(rx + 0.12, -0.24, t);
              ry = THREE.MathUtils.lerp(ry + 0.26, -0.24, t);
              rz = THREE.MathUtils.lerp(rz + 0.14, -0.78, t);
              rotX = THREE.MathUtils.lerp(0.58, -1.36, t);
              rotY = t * 0.28;
              rotZ = THREE.MathUtils.lerp(-0.42, 0.65, t);
              showSlash = true;
              const fade = Math.sin(t * Math.PI);
              this.fpvHands.slashTrailMat.opacity = fade * 0.92;
              this.fpvHands.slashGlowMat.opacity = fade * 0.58;
              this.fpvHands.slashTrail.position.set(0.02, -0.02, -0.82);
              this.fpvHands.slashTrail.scale.set(1.06, 1.06, 1);
              this.fpvHands.slashTrail.rotation.set(0.32, -0.14, 1.15 - t * 1.55);
            } else {
              const t = easeInOut((p - 0.60) / 0.40);
              rx = THREE.MathUtils.lerp(-0.24, rx, t);
              ry = THREE.MathUtils.lerp(-0.24, ry, t);
              rz = THREE.MathUtils.lerp(-0.78, rz, t);
              rotX = THREE.MathUtils.lerp(-1.36, 0, t);
              rotY = THREE.MathUtils.lerp(0.28, 0, t);
              rotZ = THREE.MathUtils.lerp(0.65, 0, t);
            }
          } else if (this.weapon === 'bow') {
            // Bow release/twang/reload are driven directly in the bow block above
          } else if (this.swordComboStep === 1) {
            // Sword Combo 2: crisp upward reverse backhand sweep across viewport with crescent glow arc
            if (p < 0.19) {
              const t = easeOutCubic(p / 0.19);
              rx -= t * 0.34;
              ry -= t * 0.18;
              rz += t * 0.10;
              rotX = -t * 0.18;
              rotY = -t * 0.72;
              rotZ = t * 0.65;
            } else if (p < 0.54) {
              const t = easeOutCubic((p - 0.19) / 0.35);
              rx = THREE.MathUtils.lerp(rx - 0.34, 0.50, t);
              ry = THREE.MathUtils.lerp(ry - 0.18, 0.10, t);
              rz = THREE.MathUtils.lerp(rz + 0.10, -0.76, t);
              rotX = THREE.MathUtils.lerp(-0.18, -0.45, t);
              rotY = THREE.MathUtils.lerp(-0.72, 0.90, t);
              rotZ = THREE.MathUtils.lerp(0.65, -0.88, t);
              showSlash = true;
              const fade = Math.sin(t * Math.PI);
              this.fpvHands.slashTrailMat.opacity = fade * 0.96;
              this.fpvHands.slashGlowMat.opacity = fade * 0.62;
              this.fpvHands.slashTrail.position.set(0.0, -0.02, -0.82);
              this.fpvHands.slashTrail.scale.set(-1.02, 0.96, 1);
              this.fpvHands.slashTrail.rotation.set(0.18, 0.12, -1.65 + t * 1.45);
            } else {
              const t = easeInOut((p - 0.54) / 0.46);
              rx = THREE.MathUtils.lerp(0.50, rx, t);
              ry = THREE.MathUtils.lerp(0.10, ry, t);
              rz = THREE.MathUtils.lerp(-0.76, rz, t);
              rotX = THREE.MathUtils.lerp(-0.45, 0, t);
              rotY = THREE.MathUtils.lerp(0.90, 0, t);
              rotZ = THREE.MathUtils.lerp(-0.88, 0, t);
            }
          } else if (this.swordComboStep === 2) {
            // Sword Combo 3: explosive forward lunge thrust finisher with kinetic wind streaks & shockwave ring
            if (p < 0.20) {
              const t = easeOutCubic(p / 0.20);
              rx += t * 0.06;
              ry -= t * 0.08;
              rz += t * 0.22;
              rotX = -t * 0.45;
              rotZ = -t * 0.12;
            } else if (p < 0.50) {
              const t = easeOutCubic((p - 0.20) / 0.30);
              rx = THREE.MathUtils.lerp(rx + 0.06, 0.12, t);
              ry = THREE.MathUtils.lerp(ry - 0.08, -0.05, t);
              rz = THREE.MathUtils.lerp(rz + 0.22, -0.94, t);
              rotX = THREE.MathUtils.lerp(-0.45, -1.16, t);
              rotY = t * 0.12;
              showThrust = t > 0.1;
              const fade = Math.sin(t * Math.PI);
              this.fpvHands.thrustTrailMat.opacity = fade * 0.9;
              this.fpvHands.thrustTrail.position.set(0.05, -0.04, THREE.MathUtils.lerp(-0.78, -1.18, t));
              this.fpvHands.thrustTrail.scale.set(0.82 + t * 0.35, 0.82 + t * 0.35, 0.8 + t * 0.55);
              this.fpvHands.thrustTrail.rotation.z = -t * 1.9;
              this.fpvHands.thrustRing.scale.setScalar(0.5 + t * 1.9);
              this.fpvHands.thrustRingMat.opacity = Math.max(0, 1 - t) * 0.85;
              this.fpvHands.thrustGleam.scale.setScalar(0.55 + fade * 1.35);
              this.fpvHands.thrustGleamMat.opacity = fade * 0.9;
            } else {
              const t = easeInOut((p - 0.50) / 0.50);
              rx = THREE.MathUtils.lerp(0.12, rx, t);
              ry = THREE.MathUtils.lerp(-0.05, ry, t);
              rz = THREE.MathUtils.lerp(-0.94, rz, t);
              rotX = THREE.MathUtils.lerp(-1.16, 0, t);
              rotY = THREE.MathUtils.lerp(0.12, 0, t);
            }
          } else {
            // Sword Combo 1: wide forehand high-right to low-left diagonal slash with layered crescent ribbon
            if (p < 0.19) {
              const t = easeOutCubic(p / 0.19);
              rx += t * 0.24;
              ry += t * 0.28;
              rz += t * 0.14;
              rotX = t * 0.44;
              rotY = t * 0.48;
              rotZ = -t * 0.55;
            } else if (p < 0.54) {
              const t = easeOutCubic((p - 0.19) / 0.35);
              rx = THREE.MathUtils.lerp(rx + 0.24, -0.34, t);
              ry = THREE.MathUtils.lerp(ry + 0.28, -0.22, t);
              rz = THREE.MathUtils.lerp(rz + 0.14, -0.80, t);
              rotX = THREE.MathUtils.lerp(0.44, -1.16, t);
              rotY = THREE.MathUtils.lerp(0.48, -0.78, t);
              rotZ = THREE.MathUtils.lerp(-0.55, 0.72, t);
              showSlash = true;
              const fade = Math.sin(t * Math.PI);
              this.fpvHands.slashTrailMat.opacity = fade * 0.96;
              this.fpvHands.slashGlowMat.opacity = fade * 0.65;
              this.fpvHands.slashTrail.position.set(0.02, -0.02, -0.82);
              this.fpvHands.slashTrail.scale.set(1.04, 1.0, 1);
              this.fpvHands.slashTrail.rotation.set(0.26, -0.08, 0.92 - t * 1.45);
            } else {
              const t = easeInOut((p - 0.54) / 0.46);
              rx = THREE.MathUtils.lerp(-0.34, rx, t);
              ry = THREE.MathUtils.lerp(-0.22, ry, t);
              rz = THREE.MathUtils.lerp(-0.80, rz, t);
              rotX = THREE.MathUtils.lerp(-1.16, 0, t);
              rotY = THREE.MathUtils.lerp(-0.78, 0, t);
              rotZ = THREE.MathUtils.lerp(0.72, 0, t);
            }
          }
        }
        if (this.weapon === 'unarmed') {
          // Natural relaxed articulated hands with stride-synced walk swing, athletic run pump, & alternating jab/cross punches!
          const moveNorm = Math.min(1, moveSpeed / 8.5);
          const runNorm = THREE.MathUtils.clamp((moveSpeed - 5.2) / 5.2, 0, 1);
          const stride = Math.sin(this.playerWalkPhase);
          const oppStride = -stride;
          const breathL = Math.sin(this.elapsed * 1.9);
          const breathR = Math.sin(this.elapsed * 1.9 + 0.55);

          // Base relaxed posture (angled gently inward so fingers, knuckles & thumb show clearly)
          const uBaseX = isPortraitView ? 0.175 : 0.305;
          const uBaseY = isPortraitView ? -0.268 : -0.275;
          const uBaseZ = isPortraitView ? -0.59 : -0.54;

          const swingAmpZ = (0.075 + runNorm * 0.095) * moveNorm;
          const swingAmpY = (0.032 + runNorm * 0.048) * moveNorm;
          const swingAmpX = (0.022 + runNorm * 0.028) * moveNorm;
          const runLift = runNorm * 0.048;

          let lx = -uBaseX + Math.max(0, stride) * swingAmpX + breathL * 0.004;
          let ly = uBaseY + runLift + stride * swingAmpY + Math.abs(stride) * 0.012 * moveNorm + breathL * 0.007;
          let lz = uBaseZ - stride * swingAmpZ + runNorm * 0.045;
          let lRotX = -0.20 + stride * (0.28 + runNorm * 0.24) * moveNorm + runNorm * 0.18;
          let lRotY = -0.28 - stride * 0.14 * moveNorm;
          let lRotZ = 0.28 + stride * 0.10 * moveNorm + runNorm * 0.14;

          let rux = uBaseX - Math.max(0, oppStride) * swingAmpX - breathR * 0.004;
          let ruy = uBaseY + runLift + oppStride * swingAmpY + Math.abs(oppStride) * 0.012 * moveNorm + breathR * 0.007;
          let ruz = uBaseZ - oppStride * swingAmpZ + runNorm * 0.045;
          let rRotX = -0.20 + oppStride * (0.28 + runNorm * 0.24) * moveNorm + runNorm * 0.18;
          let rRotY = 0.28 + oppStride * 0.14 * moveNorm;
          let rRotZ = -0.28 - oppStride * 0.10 * moveNorm - runNorm * 0.14;

          let leftCurl = THREE.MathUtils.lerp(0.36 + breathL * 0.04, 0.46 + Math.max(0, stride) * 0.12, moveNorm);
          let rightCurl = THREE.MathUtils.lerp(0.36 + breathR * 0.04, 0.46 + Math.max(0, oppStride) * 0.12, moveNorm);
          leftCurl = THREE.MathUtils.lerp(leftCurl, 0.78 + Math.max(0, stride) * 0.14, runNorm);
          rightCurl = THREE.MathUtils.lerp(rightCurl, 0.78 + Math.max(0, oppStride) * 0.14, runNorm);

          // Crisp alternating bare-knuckle jab (left) / cross (right) punches!
          if (this.playerSwingAnim > 0) {
            const p = 1 - this.playerSwingAnim;
            const punchAmt = p < 0.26 ? Math.pow(p / 0.26, 0.55) : Math.pow(1 - (p - 0.26) / 0.74, 1.45);
            const useLeft = this.swordComboStep % 2 === 1;
            if (useLeft) {
              lx = THREE.MathUtils.lerp(lx, -0.025, punchAmt);
              ly = THREE.MathUtils.lerp(ly, -0.14, punchAmt);
              lz = THREE.MathUtils.lerp(lz, -0.84, punchAmt);
              lRotX = THREE.MathUtils.lerp(lRotX, -0.04, punchAmt);
              lRotY = THREE.MathUtils.lerp(lRotY, -0.12, punchAmt);
              lRotZ = THREE.MathUtils.lerp(lRotZ, -0.18, punchAmt);
              leftCurl = THREE.MathUtils.lerp(leftCurl, 1.0, Math.min(1, punchAmt * 1.4));
              // Subtle defensive pull-back on opposite hand
              ruy = THREE.MathUtils.lerp(ruy, uBaseY + 0.05, punchAmt * 0.5);
              ruz = THREE.MathUtils.lerp(ruz, uBaseZ + 0.07, punchAmt * 0.5);
              rightCurl = THREE.MathUtils.lerp(rightCurl, 0.88, punchAmt * 0.6);
            } else {
              rux = THREE.MathUtils.lerp(rux, 0.025, punchAmt);
              ruy = THREE.MathUtils.lerp(ruy, -0.14, punchAmt);
              ruz = THREE.MathUtils.lerp(ruz, -0.84, punchAmt);
              rRotX = THREE.MathUtils.lerp(rRotX, -0.04, punchAmt);
              rRotY = THREE.MathUtils.lerp(rRotY, 0.12, punchAmt);
              rRotZ = THREE.MathUtils.lerp(rRotZ, 0.18, punchAmt);
              rightCurl = THREE.MathUtils.lerp(rightCurl, 1.0, Math.min(1, punchAmt * 1.4));
              ly = THREE.MathUtils.lerp(ly, uBaseY + 0.05, punchAmt * 0.5);
              lz = THREE.MathUtils.lerp(lz, uBaseZ + 0.07, punchAmt * 0.5);
              leftCurl = THREE.MathUtils.lerp(leftCurl, 0.88, punchAmt * 0.6);
            }
          }

          this.fpvHands.setHandCurl(leftCurl, rightCurl, (1 - moveNorm) * 0.18);
          this.fpvHands.leftHand.position.set(lx, ly, lz);
          this.fpvHands.leftHand.rotation.set(lRotX, lRotY, lRotZ);
          this.fpvHands.rightHand.position.set(rux, ruy, ruz);
          this.fpvHands.rightHand.rotation.set(rRotX, rRotY, rRotZ);
          this.fpvHands.slashTrail.visible = false;
          this.fpvHands.thrustTrail.visible = false;
        } else {
          this.fpvHands.setHandCurl(0.92, 0.98);
          this.fpvHands.slashTrail.visible = showSlash;
          this.fpvHands.thrustTrail.visible = showThrust;
          this.fpvHands.rightHand.position.set(rx, ry, rz);
          this.fpvHands.rightHand.rotation.set(rotX, rotY, rotZ);
        }
      }
    }
  }

  private getContextPrompts(): { primary: ContextPrompt | null; secondary: ContextPrompt | null } {
    let primary: ContextPrompt | null = null;
    let secondary: ContextPrompt | null = null;
    if (this.phase !== 'playing') return { primary, secondary };

    if (this.mode === 'sail') {
      let nearest: IslandRuntime | null = null;
      let bestDist = 42;
      for (const isl of this.islands) {
        const d = Math.hypot(this.playerShipPos.x - isl.def.x, this.playerShipPos.z - isl.def.z) - isl.def.radius;
        if (d < bestDist) {
          bestDist = d;
          nearest = isl;
        }
      }
      if (nearest && (bestDist < 38 || this.playerShipPos.distanceTo(nearest.dockPos) < 48)) {
        const owner = this.save.islands[nearest.def.id].owner;
        if (owner === 'player') {
          primary = { key: 'E', label: `Dock at ${nearest.def.name}`, shortLabel: 'Dock', action: 'dock_ship', targetId: nearest.def.id };
          secondary = { key: 'M', label: `Open Shipyard at ${nearest.def.name}`, shortLabel: 'Shipyard', action: 'dock', targetId: nearest.def.id };
        } else {
          primary = { key: 'E', label: `Dock at ${nearest.def.name} (Visit / Raid)`, shortLabel: 'Dock', action: 'dock_ship', targetId: nearest.def.id };
        }
      } else if (this.fishingState === 'bite') {
        primary = { key: 'E', label: 'Fish On! Reel In!', shortLabel: 'Reel In!', action: 'reel_fish' };
      } else if (this.fishingState === 'idle') {
        const hasRod = Boolean(this.save.hasFishingRod && (this.save.fishingRodDurability ?? 0) > 0);
        secondary = hasRod
          ? { key: 'F', label: `Cast Rod (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES})`, shortLabel: `Cast Rod (${this.save.fishingRodDurability})`, action: 'cast_fish' }
          : { key: 'F', label: "Need Fishing Rod (Astrid's Market)", shortLabel: 'No Rod', action: 'cast_fish' };
      }
    } else if (this.insideHouse) {
      // ABSOLUTE CENTER-SCREEN CROSSHAIR RAYCASTING INSIDE HOUSE
      this.raycaster.setFromCamera(this.centerNdc, this.camera);
      const hits = this.raycaster.intersectObjects(this.houseInteractables, false);
      for (const hit of hits) {
        const data = hit.object.userData.interact as (ContextPrompt & { maxDist: number }) | undefined;
        if (!data) continue;
        if (hit.distance <= data.maxDist) {
          if (data.action === 'sleep_bed') {
            const elig = this.getSleepEligibility();
            primary = {
              key: data.key,
              label:
                elig.mode === 'overnight'
                  ? 'Sleep Until 06:00 AM'
                  : elig.mode === 'nap'
                    ? 'Take a 4h Nap (Low Stamina)'
                    : 'Not Tired Yet (Sleep after 18:00)',
              shortLabel: elig.mode === 'overnight' ? 'Sleep' : elig.mode === 'nap' ? 'Nap 4h' : 'Awake',
              action: data.action,
              targetId: data.targetId,
            };
          } else {
            primary = { key: data.key, label: data.label, shortLabel: data.shortLabel, action: data.action, targetId: data.targetId };
          }
          break;
        }
      }
    } else if (this.insideEarlHall) {
      this.raycaster.setFromCamera(this.centerNdc, this.camera);
      const hits = this.raycaster.intersectObjects(this.earlHallInteractables, false);
      for (const hit of hits) {
        const data = hit.object.userData.interact as (ContextPrompt & { maxDist: number }) | undefined;
        if (!data) continue;
        if (hit.distance <= data.maxDist) {
          primary = { key: data.key, label: data.label, shortLabel: data.shortLabel, action: data.action, targetId: data.targetId };
          break;
        }
      }
    } else if (this.inCave && this.caveChamber) {
      if (this.playerPos.distanceTo(this.caveChamber.exitPortalPos) < 5.2) {
        primary = {
          key: 'E',
          label: this.caveLayerCleared && !this.hasNextCaveLayer()
            ? 'Exit Cleared Cave'
            : 'Exit Cave (Beasts Respawn)',
          shortLabel: 'Exit Cave',
          action: 'exit_cave',
        };
      } else if (
        this.hasNextCaveLayer() &&
        this.playerPos.distanceTo(this.caveChamber.nextPortalPos) < 5.2
      ) {
        primary = this.caveLayerCleared
          ? {
              key: 'E',
              label: `Descend to Layer ${this.caveLayerIndex + 2}`,
              shortLabel: `Layer ${this.caveLayerIndex + 2}`,
              action: 'next_cave_layer',
            }
          : {
              key: '!',
              label: 'Defeat all beasts to descend deeper',
              shortLabel: 'Clear Beasts',
              action: 'next_cave_layer',
            };
      } else if (
        !this.hasNextCaveLayer() &&
        !this.caveChestLooted &&
        this.playerPos.distanceTo(this.caveChamber.chestPos) < 5.0
      ) {
        primary = this.caveLayerCleared
          ? {
              key: 'E',
              label: 'Open Deep Cave Relic Chest (3% Leg / 0.10% Myth)',
              shortLabel: 'Open Chest',
              action: 'loot_cave_chest',
            }
          : {
              key: '!',
              label: 'Defeat the Guardian to unlock chest',
              shortLabel: 'Locked Chest',
              action: 'loot_cave_chest',
            };
      }
    } else if (this.insideTavern) {
      this.raycaster.setFromCamera(this.centerNdc, this.camera);
      const hits = this.raycaster.intersectObjects(this.tavernInteractables, false);
      for (const hit of hits) {
        const data = hit.object.userData.interact as (ContextPrompt & { maxDist: number }) | undefined;
        if (!data) continue;
        if (hit.distance <= data.maxDist) {
          primary = { key: data.key, label: data.label, shortLabel: data.shortLabel, action: data.action, targetId: data.targetId };
          if (data.action === 'open_tavern_dine') {
            secondary = {
              key: 'M',
              label: this.save.ownsTavern ? 'Manage Ledger & Inn' : 'Buy Tavern',
              shortLabel: this.save.ownsTavern ? 'Ledger' : 'Buy',
              action: 'tavern',
            };
          }
          break;
        }
      }
      // Fallback: if standing near the bar or dining tables inside the Tavern, offer Ale & Meals
      if (!primary && this.playerPos.z < 3.6 && this.playerPos.y < this.tavernOriginY + 2.5) {
        primary = {
          key: 'Tap',
          label: 'Tavern Bar — Ale & Hot Meals (Dine-In)',
          shortLabel: 'Ale & Meals',
          action: 'open_tavern_dine',
        };
        secondary = {
          key: 'M',
          label: this.save.ownsTavern ? 'Manage Ledger & Inn' : 'Buy Tavern',
          shortLabel: this.save.ownsTavern ? 'Ledger' : 'Buy',
          action: 'tavern',
        };
      }
    } else if (this.activeIslandId) {
      const isl = this.islands.find((i) => i.def.id === this.activeIslandId);
      if (isl) {
        // Automatically HIDE all floating world inspection tooltips while Driving Wagon or Mounted!
        if (this.drivingWagon || this.mounted) {
          return { primary: null, secondary: null };
        }
        if (isl.def.isHome) {
          // ABSOLUTE CENTER-SCREEN CROSSHAIR RAYCASTING (No standing-on-top trigger bug!)
          this.raycaster.setFromCamera(this.centerNdc, this.camera);
          const hits = this.raycaster.intersectObjects(this.interactables, false);
          for (const hit of hits) {
            const data = hit.object.userData.interact as (ContextPrompt & { maxDist: number }) | undefined;
            if (!data || hit.distance > data.maxDist) continue;
            if (data.action === 'build_pen' && this.save.penBuilt) {
              const pTier = getPenTier(this.save);
              const pMax = getMaxPenAnimals(this.save);
              const pCount = this.save.livestock.filter((a) => a.species !== 'dog').length;
              const toUnload = this.getAnimalsToUnloadAtPen().length;
              if (toUnload > 0) {
                primary = {
                  key: 'Tap',
                  label: `Unload ${toUnload} Animal${toUnload === 1 ? '' : 's'} into Pen`,
                  shortLabel: `Unload (${toUnload})`,
                  action: 'unload_animals',
                };
                secondary = {
                  key: 'F',
                  label: `Manage Pen (${pCount}/${pMax})`,
                  shortLabel: 'Manage Pen',
                  action: 'manage_pen',
                };
              } else {
                primary = {
                  key: 'Tap',
                  label: `Animal Pen · T${pTier} (${pCount}/${pMax})`,
                  inspectDetail: 'Load animals into wagon or tie them on a rope caravan',
                  shortLabel: 'Load / Lead',
                  action: 'manage_pen',
                };
                if (pTier < 4) {
                  const next = PEN_UPGRADES[(pTier + 1) as 2 | 3 | 4];
                  secondary = {
                    key: 'U',
                    label: `Upgrade Pen → T${next.tier} (${next.costGold}g)`,
                    shortLabel: `Up T${next.tier} (${next.costGold}g)`,
                    action: 'upgrade_pen',
                  };
                }
              }
              break;
            }
            if (data.action === 'build_horse_stable' && this.save.horseStableBuilt) continue;
            if (data.action === 'talk_npc' && data.targetId === 'orik' && !this.merchantHere) continue;
            if (data.action === 'mine_ore') {
              const node = this.oreNodes.find((n) => n.id === data.targetId);
              if (!node || node.respawnTimer > 0) continue;
            }
            if (data.action === 'chop_wood') {
              const node = this.woodNodes.find((w) => w.id === data.targetId);
              if (!node || node.respawnTimer > 0) continue;
            }
            if (data.action === 'cut_tree') {
              const ft = this.forestTrees.find((t) => t.id === data.targetId);
              if (!ft || ft.felled) continue;
              const hasAxe = this.save.unlockedWeapons.includes('axe');
              primary = {
                key: 'Tap',
                label: hasAxe ? `Cut Timber (${ft.hp}/${ft.maxHp})` : 'Cut Timber (Need Axe)',
                shortLabel: hasAxe ? 'Cut Timber' : 'Need Axe',
                action: 'cut_tree',
                targetId: ft.id,
              };
              break;
            }

            if (data.plotIndex !== undefined) {
              const plot = this.save.farmPlots[data.plotIndex];
              const st = plot.stage;
              const cropDef = CROP_DEFS[plot.cropType ?? 'wheat'];
              const cropName = cropDef.name;
              const activeSeed = this.getActiveSeed();
              const seedDef = CROP_DEFS[activeSeed];
              const pct = Math.round(Math.max(0, Math.min(1, plot.progress ?? 0)) * 100);
              const daysLeft = Math.max(1, Math.ceil((1 - Math.max(0, Math.min(1, plot.progress ?? 0))) * cropDef.growDays));
              if (st === 'empty') {
                primary = { key: 'Tap', label: `Plant ${seedDef.seedName}`, shortLabel: `Plant ${seedDef.name}`, action: 'plant', plotIndex: data.plotIndex };
              } else if (st === 'planted') {
                primary = {
                  key: 'Tap',
                  label: `Water ${cropName} — ${pct}% · ${daysLeft}d left`,
                  shortLabel: 'Water',
                  action: 'water',
                  plotIndex: data.plotIndex,
                };
              } else if (st === 'watered') {
                primary = {
                  key: 'Inspect',
                  label: `${cropName} — ${pct}% · ${daysLeft} day${daysLeft === 1 ? '' : 's'} left`,
                  shortLabel: `${pct}%`,
                  action: 'inspect',
                  plotIndex: data.plotIndex,
                };
              } else if (st === 'ready') {
                primary = {
                  key: 'Tap',
                  label: `${cropName} — Ready to Harvest`,
                  shortLabel: 'Harvest',
                  action: 'harvest',
                  plotIndex: data.plotIndex,
                };
              }
            } else if (data.action === 'drink_well') {
              const water = this.save.inventory.waterCharges ?? 0;
              primary = {
                key: 'E',
                label: `[Tap] Drink Water (Thirst ${Math.round(this.save.thirst ?? 100)}%)`,
                shortLabel: 'Drink Water',
                action: 'drink_well',
              };
              secondary = {
                key: 'F',
                label: `[Tap] Fill Water Container (${water}/6)`,
                shortLabel: water >= 6 ? 'Full (6/6)' : `Fill (${water}/6)`,
                action: 'fill_water',
              };
            } else if (data.action === 'coop_manage' || data.action === 'build_coop') {
              if (!this.save.coopBuilt) {
                primary = { key: 'Tap', label: `Build Chicken Coop (${COOP_BUILD_COST}g)`, shortLabel: `Coop ${COOP_BUILD_COST}g`, action: 'build_coop' };
              } else {
                const cTier = getCoopTier(this.save);
                const cMax = getMaxCoopBirds(this.save);
                const next = cTier < 4 ? COOP_UPGRADES[(cTier + 1) as 2 | 3 | 4] : null;
                primary = {
                  key: 'Tap',
                  label: `Chicken Coop · T${cTier} (${this.save.coopBirds.length}/${cMax} birds)`,
                  inspectDetail: next
                    ? `Next: T${next.tier} ${next.name} (${next.capacity} birds) · ${next.costGold.toLocaleString()}g`
                    : `${COOP_UPGRADES[4].name} (Max Tier)`,
                  shortLabel: 'Coop',
                  action: 'coop_manage',
                };
                if (next) {
                  secondary = {
                    key: 'U',
                    label: `Upgrade Coop → T${next.tier} (${next.costGold}g)`,
                    shortLabel: `Up T${next.tier} (${next.costGold}g)`,
                    action: 'upgrade_coop',
                  };
                }
              }
            } else if (data.action === 'coop_eggs') {
              if (!this.save.coopBuilt || this.save.coopEggs <= 0) continue;
              primary = { key: 'Tap', label: `Collect ${this.save.coopEggs} Egg${this.save.coopEggs > 1 ? 's' : ''}`, shortLabel: 'Collect Eggs', action: 'coop_eggs' };
            } else if (data.action === 'coop_water') {
              if (!this.save.coopBuilt) continue;
              primary = { key: 'Tap', label: `Fill Coop Water (${Math.round(this.save.coopWater)}%)`, shortLabel: 'Coop Water', action: 'coop_water' };
            } else if (data.action === 'coop_feed') {
              if (!this.save.coopBuilt) continue;
              primary = { key: 'Tap', label: `Fill Coop Feed (${Math.round(this.save.coopFeed)}%)`, shortLabel: 'Coop Feed', action: 'coop_feed' };
            } else if (data.action === 'crop_basket') {
              if (!this.save.cropBasketBuilt) continue;
              const tot = getCropBasketTotal(this.save);
              primary = {
                key: 'Tap',
                label: `Crop Basket (${tot}/${BASKET_MAX_ITEMS})${tot >= BASKET_MAX_ITEMS ? ' · FULL' : ''}`,
                inspectDetail: 'Crops only · Hired farmhands deposit harvested crops here',
                shortLabel: tot > 0 ? `Collect (${tot})` : 'Crop Basket',
                action: 'crop_basket',
              };
            } else if (data.action === 'egg_basket') {
              if (!this.save.eggBasketBuilt) continue;
              const tot = Math.floor(this.save.eggBasketCount ?? 0);
              primary = {
                key: 'Tap',
                label: `Straw Egg Basket (${tot}/${BASKET_MAX_ITEMS})${tot >= BASKET_MAX_ITEMS ? ' · FULL' : ''}`,
                inspectDetail: 'Lined with straw · Hired help collects coop eggs here',
                shortLabel: tot > 0 ? `Eggs (${tot})` : 'Egg Basket',
                action: 'egg_basket',
              };
            } else if (
              data.action === 'train_str' ||
              data.action === 'train_def' ||
              data.action === 'train_spd' ||
              data.action === 'train_dex'
            ) {
              const statKey = data.action.slice(6) as CombatStatKey;
              const blockReason = this.getTrainingBlockReason(statKey);
              const meta = STAT_META[statKey];
              const used = this.save.trainingSessionsToday ?? 0;
              primary = {
                key: 'Tap',
                label: data.label,
                shortLabel: blockReason ? (used >= MAX_DAILY_TRAINING_TOTAL ? 'Exhausted' : meta.short) : `Train ${meta.short}`,
                inspectDetail: blockReason ?? `${meta.label} ${this.save.stats?.[statKey] ?? 10} · ${used}/${MAX_DAILY_TRAINING_TOTAL} sessions today · -${TRAINING_HOURS_COST}h`,
                action: data.action,
              };
            } else if (data.action === 'horse_stable_water') {
              if (!this.save.horseStableBuilt) continue;
              const horses = this.save.horses ?? [];
              const avgW = horses.length ? Math.round(horses.reduce((s, h) => s + h.water, 0) / horses.length) : 100;
              primary = { key: 'Tap', label: `Water Horses (${avgW}%)`, shortLabel: 'Water Horses', action: 'horse_stable_water' };
            } else if (data.action === 'horse_stable_feed') {
              if (!this.save.horseStableBuilt) continue;
              const horses = this.save.horses ?? [];
              const avgF = horses.length ? Math.round(horses.reduce((s, h) => s + h.feed, 0) / horses.length) : 100;
              primary = { key: 'Tap', label: `Feed Horses (${avgF}%)`, shortLabel: 'Feed Horses', action: 'horse_stable_feed' };
            } else if (data.action === 'inspect' && data.targetId?.startsWith('bird:')) {
              const bid = data.targetId.slice(5);
              const bird = this.save.coopBirds.find((b) => b.id === bid);
              if (!bird) continue;
              const bDef = BIRD_DEFS[bird.species];
              const ageStr = formatAnimalAge(bird.ageDays ?? 0);
              const remDays = Math.max(0, Math.ceil((1 - Math.max(0, Math.min(1, bird.ageProgress ?? 0))) * bDef.growDays));
              const matStr = bird.stage === 'adult' ? 'Mature' : `${remDays}d to adult`;
              const name = bird.stage === 'adult' ? bDef.name : bDef.babyName;
              primary = {
                key: 'Inspect',
                label: `${name} · Age ${ageStr} · ${matStr}`,
                inspectDetail: `Feed ${Math.round(this.save.coopFeed)}% · Water ${Math.round(this.save.coopWater)}%`,
                shortLabel: name,
                action: 'inspect',
              };
            } else if (data.action === 'inspect' && data.targetId) {
              const animal = this.save.livestock.find((a) => a.id === data.targetId);
              if (!animal) continue;
              const aDef = LIVESTOCK_DEFS[animal.species];
              const ageStr = formatAnimalAge(animal.ageDays ?? 0);
              const remDays = Math.max(0, Math.ceil((1 - Math.max(0, Math.min(1, animal.ageProgress ?? 0))) * aDef.growDays));
              const matStr = animal.stage === 'adult' ? 'Mature' : `${remDays}d to adult`;
              const name = animal.stage === 'adult' ? aDef.name : aDef.babyName;
              primary = {
                key: 'Inspect',
                label: `${name} (${animal.sex === 'male' ? 'M' : 'F'}) · Age ${ageStr} · ${matStr}`,
                inspectDetail: `Feed ${Math.round(this.save.penFeed)}% · Water ${Math.round(this.save.penWater)}%`,
                shortLabel: name,
                action: 'inspect',
              };
            } else if (data.action === 'feed_dog' && data.targetId) {
              const dog = this.save.livestock.find((a) => a.id === data.targetId && a.species === 'dog');
              if (!dog) continue;
              const dDef = LIVESTOCK_DEFS.dog;
              const ageStr = formatAnimalAge(dog.ageDays ?? 0);
              const remDays = Math.max(0, Math.ceil((1 - Math.max(0, Math.min(1, dog.ageProgress ?? 0))) * dDef.growDays));
              const matStr = dog.stage === 'adult' ? 'Mature' : `${remDays}d to adult`;
              const growthPct = Math.min(100, Math.round((dog.fedPower ?? 0) * 100));
              primary = {
                key: 'Tap',
                label: `Guard Dog · Age ${ageStr} · ${matStr}`,
                inspectDetail: `Fed ${growthPct}% · Water ${Math.round(this.save.penWater)}% · Feed 1 Meat`,
                shortLabel: 'Feed Dog',
                action: 'feed_dog',
                targetId: dog.id,
              };
            } else if (data.action === 'mount_horse' && data.targetId) {
              const horse = this.save.horses.find((h) => h.id === data.targetId);
              if (!horse) continue;
              const hAgeDays = horse.ageDays ?? HORSE_GROW_DAYS;
              const hAgeStr = formatAnimalAge(hAgeDays);
              const hRemDays = Math.max(0, Math.ceil(HORSE_GROW_DAYS - hAgeDays));
              const hMatStr = hRemDays <= 0 ? 'Mature' : `${hRemDays}d to adult`;
              const hDetail = `Feed ${Math.round(horse.feed)}% · Water ${Math.round(horse.water)}%`;
              const leading = this.save.leadingHorseId === horse.id;
              if (this.getHitchedHorseIds().includes(horse.id)) {
                primary = { key: 'Tap', label: `Horse (${horse.name}) · Age ${hAgeStr} · ${hMatStr}`, inspectDetail: hDetail, shortLabel: 'Drive Wagon', action: 'drive_wagon' };
                secondary = {
                  key: 'L',
                  label: leading ? `Release / Tie ${horse.name}` : `Lead Horse (Rope)`,
                  shortLabel: leading ? 'Release' : 'Lead (Rope)',
                  action: 'lead_horse',
                  targetId: horse.id,
                };
              } else {
                primary = { key: 'Tap', label: `Horse (${horse.name}) · Age ${hAgeStr} · ${hMatStr}`, inspectDetail: hDetail, shortLabel: `Mount ${horse.name}`, action: 'mount_horse', targetId: horse.id };
                secondary = {
                  key: 'L',
                  label: leading ? `Release / Tie ${horse.name}` : `Lead Horse (Rope)`,
                  shortLabel: leading ? 'Release' : 'Lead (Rope)',
                  action: 'lead_horse',
                  targetId: horse.id,
                };
              }
            } else if (data.action === 'drive_wagon') {
              if ((this.save.wagonTier ?? 0) <= 0) continue;
              const hitchedIds = this.getHitchedHorseIds();
              if (this.drivingWagon) {
                primary = { key: 'Tap', label: 'Step Down from Wagon', shortLabel: 'Step Down', action: 'drive_wagon' };
                secondary = { key: 'U', label: `Unhitch Horse (${hitchedIds.length}/${MAX_HITCHED_HORSES})`, shortLabel: `Unhitch (${hitchedIds.length}/${MAX_HITCHED_HORSES})`, action: 'unhitch_horse' };
              } else if (this.save.leadingHorseId && hitchedIds.length < MAX_HITCHED_HORSES && !hitchedIds.includes(this.save.leadingHorseId)) {
                primary = { key: 'Tap', label: `Hitch Horse to Wagon (${hitchedIds.length}/${MAX_HITCHED_HORSES})`, shortLabel: `Hitch (${hitchedIds.length + 1}/${MAX_HITCHED_HORSES})`, action: 'hitch_horse' };
                secondary = hitchedIds.length > 0
                  ? { key: 'E', label: 'Drive Wagon', shortLabel: 'Drive Wagon', action: 'drive_wagon' }
                  : { key: 'T', label: 'Transfer Cargo', shortLabel: 'Wagon Cargo', action: 'wagon_storage' };
              } else if (hitchedIds.length > 0) {
                primary = { key: 'Tap', label: `Drive Wagon (Team ${hitchedIds.length}/${MAX_HITCHED_HORSES})`, shortLabel: 'Drive Wagon', action: 'drive_wagon' };
                secondary = { key: 'T', label: 'Transfer Cargo', shortLabel: 'Wagon Cargo', action: 'wagon_storage' };
              } else {
                primary = { key: 'Tap', label: 'Open Wagon Cargo', shortLabel: 'Wagon Cargo', action: 'wagon_storage' };
              }
            } else if (data.action === 'tavern' || data.action === 'enter_tavern') {
              primary = {
                key: 'Tap',
                label: this.save.ownsTavern
                  ? (this.save.tavernInnBuilt ? 'Enter Tavern & Inn' : 'Enter Your Tavern')
                  : 'Enter Mead Hall Tavern (Ale & Meals)',
                shortLabel: 'Enter Tavern',
                action: 'enter_tavern',
              };
              secondary = {
                key: 'M',
                label: this.save.ownsTavern ? 'Manage Tavern Ledger' : 'Buy Tavern',
                shortLabel: this.save.ownsTavern ? 'Manage' : 'Buy',
                action: 'tavern',
              };
            } else if (data.action === 'build_pond') {
              if (!this.save.pondBuilt) {
                primary = { key: 'Tap', label: `Dig Fish Pond (${POND_BUILD_COST}g)`, shortLabel: `Pond ${POND_BUILD_COST}g`, action: 'build_pond' };
              } else {
                const pTier = getPondTier(this.save);
                const pMax = getMaxPondFish(this.save);
                const pMult = getPondGrowthMult(this.save);
                const next = pTier < 4 ? POND_UPGRADES[(pTier + 1) as 2 | 3 | 4] : null;
                const pondDetail = next
                  ? `T${pTier} · ${this.save.pondFish.length}/${pMax} fish (${pMult}x) · Next: T${next.tier} ${next.costGold.toLocaleString()}g`
                  : `T4 Max · ${this.save.pondFish.length}/${pMax} fish (${pMult}x growth)`;
                if (this.save.pondFish.some((f) => f.stage === 'grown')) {
                  primary = { key: 'Tap', label: 'Harvest Grown Fish', inspectDetail: pondDetail, shortLabel: 'Harvest Fish', action: 'harvest_pond' };
                } else if ((this.save.inventory.fingerlings ?? 0) > 0 && this.save.pondFish.length < pMax) {
                  primary = { key: 'Tap', label: 'Stock Fingerling Fish', inspectDetail: pondDetail, shortLabel: 'Stock Fish', action: 'stock_pond' };
                } else if ((this.save.inventory.feed ?? 0) > 0 && this.save.pondFeed < 90) {
                  primary = { key: 'Tap', label: `Feed Pond (${Math.round(this.save.pondFeed)}%)`, inspectDetail: pondDetail, shortLabel: 'Feed Pond', action: 'feed_pond' };
                } else if (next) {
                  primary = {
                    key: 'Tap',
                    label: `Fish Pond · T${pTier} (${this.save.pondFish.length}/${pMax})`,
                    inspectDetail: `Next: T${next.tier} ${next.name} (${next.capacity} fish · ${next.bonus}x) · ${next.costGold.toLocaleString()}g`,
                    shortLabel: `Up T${next.tier} (${next.costGold}g)`,
                    action: 'upgrade_pond',
                  };
                } else {
                  primary = { key: 'Inspect', label: `Fish Pond · T4 Max (${this.save.pondFish.length}/${pMax})`, inspectDetail: `${pMult}x growth yield`, shortLabel: 'Max Tier', action: 'inspect' };
                }
                if (next && primary.action !== 'upgrade_pond') {
                  secondary = {
                    key: 'U',
                    label: `Upgrade Pond → T${next.tier} (${next.costGold}g)`,
                    shortLabel: `Up T${next.tier} (${next.costGold}g)`,
                    action: 'upgrade_pond',
                  };
                }
              }
            } else if (data.action === 'fill_trough_water') {
              primary = { key: 'Tap', label: `Fill Water Trough (${Math.round(this.save.penWater)}%)`, shortLabel: 'Water Trough', action: 'fill_trough_water' };
            } else if (data.action === 'fill_trough_feed') {
              primary = { key: 'Tap', label: `Fill Feed Trough (${Math.round(this.save.penFeed)}%)`, shortLabel: 'Feed Trough', action: 'fill_trough_feed' };
            } else {
              primary = { key: data.key, label: data.label, shortLabel: data.shortLabel, action: data.action, targetId: data.targetId };
            }
            break;
          }
        } else if (this.streamedInteractables.length > 0) {
          this.raycaster.setFromCamera(this.centerNdc, this.camera);
          const hits = this.raycaster.intersectObjects(this.streamedInteractables, false);
          for (const hit of hits) {
            const data = hit.object.userData.interact as (ContextPrompt & { maxDist: number }) | undefined;
            if (!data || hit.distance > data.maxDist) continue;
            if (data.action === 'drink_well') {
              primary = {
                key: 'Tap',
                label: `${isl.def.name} Well — Drink (+Thirst)`,
                shortLabel: 'Drink',
                action: 'drink_well',
              };
              secondary = {
                key: 'F',
                label: `Refill Waterskin (${this.save.inventory.waterCharges}/6)`,
                shortLabel: 'Fill Skin',
                action: 'fill_water',
              };
            } else {
              primary = { key: data.key, label: data.label, shortLabel: data.shortLabel, action: data.action, targetId: data.targetId };
            }
            break;
          }
        }

        const s = this.save.islands[isl.def.id];
        if (!primary && !isl.def.isHome && s.owner !== 'player' && this.islandPeaceful.get(isl.def.id) && this.playerPos.distanceTo(isl.bannerPos) < 12) {
          primary = {
            key: 'Tap',
            label: `Launch Raid on ${isl.def.name}`,
            shortLabel: 'Launch Raid',
            action: 'trigger_raid',
            targetId: isl.def.id,
          };
        }
        const aliveEnemies = this.units.filter((u) => u.islandId === isl.def.id && u.faction !== 'player' && !u.dead).length;
        const onSkagenPier = isl.def.isHome && skagenPierDeckY(this.playerPos.x, this.playerPos.z) !== null;
        const distToShip = this.save.hasShip
          ? Math.hypot(this.playerPos.x - this.playerShipPos.x, this.playerPos.z - this.playerShipPos.z)
          : Infinity;
        const nearShipOrBeach = this.playerPos.distanceTo(isl.beachPos) < 12 || distToShip < 16 || onSkagenPier;

        // Priority fix: on the pier/beach next to your ship, Board Ship must NOT be blocked by pier_fish
        const earlFleetReady =
          isl.def.isHome &&
          this.save.joinedEarlParty &&
          (this.save.earlRaidCooldownDays ?? 0) <= 0 &&
          !this.earlVoyage?.active;
        if (this.save.hasShip && nearShipOrBeach && (!primary || primary.action === 'pier_fish')) {
          primary = { key: 'Tap', label: 'Board Ship', shortLabel: 'Board Ship', action: 'board' };
          if (earlFleetReady && onSkagenPier) {
            secondary = { key: 'R', label: "Board Earl's Fleet (100 Men · 2 Ships)", shortLabel: 'Earl Raid', action: 'board_earl_raid' };
          } else if (onSkagenPier) {
            const hasRod = Boolean(this.save.hasFishingRod && (this.save.fishingRodDurability ?? 0) > 0);
            secondary = hasRod
              ? { key: 'F', label: `Fish off Pier (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES})`, shortLabel: `Fish`, action: 'pier_fish' }
              : { key: 'F', label: "Need Fishing Rod (Buy at Astrid's Market)", shortLabel: 'Need Rod', action: 'pier_fish' };
          }
        } else if (earlFleetReady && onSkagenPier && (!primary || primary.action === 'pier_fish')) {
          primary = { key: 'Tap', label: "Board Earl's Fleet (100 Men · 2 Ships)", shortLabel: 'Earl Raid', action: 'board_earl_raid' };
        } else if (!primary) {
          if (this.drivingWagon) {
            const hitchedIds = this.getHitchedHorseIds();
            primary = { key: 'Tap', label: 'Step Down from Wagon', shortLabel: 'Step Down', action: 'drive_wagon' };
            secondary = { key: 'U', label: `Unhitch Horse (${hitchedIds.length}/${MAX_HITCHED_HORSES})`, shortLabel: `Unhitch (${hitchedIds.length}/${MAX_HITCHED_HORSES})`, action: 'unhitch_horse' };
          } else if (s.owner !== 'player' && aliveEnemies === 0 && this.playerPos.distanceTo(isl.bannerPos) < 12) {
            primary = { key: 'Tap', label: `Claim ${isl.def.name}`, shortLabel: 'Claim', action: 'claim', targetId: isl.def.id };
          } else if (s.owner === 'player' && s.taxBank >= 10 && this.playerPos.distanceTo(isl.bannerPos) < 8) {
            primary = { key: 'Tap', label: `Collect ${Math.floor(s.taxBank)}g`, shortLabel: 'Collect', action: 'collect_tax', targetId: isl.def.id };
          } else if (nearShipOrBeach) {
            primary = this.save.hasShip
              ? { key: 'Tap', label: 'Board Ship', shortLabel: 'Board Ship', action: 'board' }
              : { key: 'Tap', label: 'Shipyard (5,000g)', shortLabel: 'Shipyard', action: 'dock', targetId: isl.def.id };
          } else if (isl.def.isHome && this.save.pondBuilt && this.playerPos.distanceTo(this.pondPos) < 9.5) {
            const pMax = getMaxPondFish(this.save);
            if (this.save.pondFish.some((f) => f.stage === 'grown')) {
              primary = { key: 'Tap', label: 'Harvest Grown Fish', shortLabel: 'Harvest Fish', action: 'harvest_pond' };
            } else if ((this.save.inventory.fingerlings ?? 0) > 0 && this.save.pondFish.length < pMax) {
              primary = { key: 'Tap', label: 'Stock Fingerling Fish', shortLabel: 'Stock Fish', action: 'stock_pond' };
            } else if ((this.save.inventory.feed ?? 0) > 0 && this.save.pondFeed < 90) {
              primary = { key: 'Tap', label: `Feed Pond (${Math.round(this.save.pondFeed)}%)`, shortLabel: 'Feed Pond', action: 'feed_pond' };
            }
          } else if (isl.def.isHome && this.save.penBuilt && this.playerPos.distanceTo(this.penPos) < 14 && this.getAnimalsToUnloadAtPen().length > 0) {
            const toUnload = this.getAnimalsToUnloadAtPen().length;
            primary = {
              key: 'Tap',
              label: `Unload ${toUnload} Animal${toUnload === 1 ? '' : 's'} into Pen`,
              shortLabel: `Unload (${toUnload})`,
              action: 'unload_animals',
            };
          } else if (onSkagenPier) {
            const hasRod = Boolean(this.save.hasFishingRod && (this.save.fishingRodDurability ?? 0) > 0);
            primary = hasRod
              ? { key: 'Tap', label: `Fish off Pier (${this.save.fishingRodDurability}/${FISHING_ROD_MAX_USES} uses)`, shortLabel: `Fish (${this.save.fishingRodDurability})`, action: 'pier_fish' }
              : { key: 'Tap', label: "Need Fishing Rod (Buy at Astrid's Market)", shortLabel: 'Need Rod', action: 'pier_fish' };
          }
        }
      }
    }

    // Check dropped low-poly pickup bundles in front of crosshair
    if (!primary && this.mode === 'land') {
      this.syncDroppedBundleMeshes();
      const visibleBundles: THREE.Object3D[] = [];
      for (const [id, mesh] of this.droppedMeshes) {
        if (mesh.visible) {
          mesh.userData.bundleId = id;
          visibleBundles.push(mesh);
        }
      }
      if (visibleBundles.length > 0) {
        this.raycaster.setFromCamera(this.centerNdc, this.camera);
        const bhits = this.raycaster.intersectObjects(visibleBundles, true);
        for (const hit of bhits) {
          if (hit.distance > 5.0) continue;
          let obj: THREE.Object3D | null = hit.object;
          while (obj && !obj.userData.bundleId) obj = obj.parent;
          const bId = obj?.userData.bundleId as string | undefined;
          const bData = bId ? (this.save.droppedItems ?? []).find((d) => d.id === bId) : undefined;
          if (bData) {
            primary = {
              key: 'Tap',
              label: `${bData.label} ×${bData.qty}`,
              shortLabel: `Pick Up`,
              action: 'pickup_bundle',
              targetId: bData.id,
            };
            break;
          }
        }
      }
    }

    // Shrines, Giant Golden Eagle Event, Eagle Post & Whole Boar Gift outdoors
    if (!primary && this.mode === 'land' && !this.inCave && !this.eagleInFlight) {
      if (this.activeIslandId === 'skagen') {
        if (this.playerPos.distanceTo(this.skagenShrinePos) < 5.6) {
          const looted = (this.save.lootedShrineIslandIds ?? []).includes('skagen');
          const prayedToday = (this.save.lastPrayDay ?? 0) >= (this.save.totalDaysPassed ?? 1);
          primary = {
            key: 'E',
            label: !looted
              ? 'Skagen Ancient Shrine (Claim)'
              : prayedToday
                ? `Skagen Shrine (Prayed Today · ${this.save.shrinePrayDays ?? 0}/28d)`
                : `Skagen Shrine (Pray · ${this.save.shrinePrayDays ?? 0}/28d)`,
            shortLabel: !looted ? 'Claim' : prayedToday ? 'Prayed' : 'Pray',
            action: looted ? 'pray_shrine' : 'loot_shrine',
            targetId: 'skagen',
          };
        } else if (
          this.save.magicScrollRevealed &&
          !this.save.magicUnlocked &&
          this.playerPos.distanceTo(this.magicScrollPos) < 5.0
        ) {
          primary = {
            key: 'E',
            label: 'Read Hidden Ancient Magic Scroll',
            shortLabel: 'Read Scroll',
            action: 'read_magic_scroll',
          };
        } else if (this.playerPos.distanceTo(this.huntersCabinPos) < 6.4) {
          primary = {
            key: 'E',
            label: this.save.hunterStorageRented
              ? `Hunter's Meat & Hide Storage (${(this.save.hunterStorageMeat ?? 0) + (this.save.hunterStorageHides ?? 0)}/120)`
              : "Rent Hunter's Cabin Storage (10g/28d)",
            shortLabel: this.save.hunterStorageRented ? 'Locker' : 'Rent 10g',
            action: 'hunter_storage',
          };
        } else if (
          this.save.eagleEventState === 'spawned' &&
          this.playerPos.distanceTo(this.eagleClearingPos) < 6.0
        ) {
          primary = {
            key: 'E',
            label: 'Tend to Injured Golden Eagle',
            shortLabel: 'Tend Eagle',
            action: 'tend_eagle',
          };
        } else if (this.save.eagleGiftPending && this.eagleBoarMesh?.visible) {
          const boarPos = this.eagleBoarMesh.position;
          if (this.playerPos.distanceTo(boarPos) < 4.8) {
            primary = {
              key: 'E',
              label: 'Harvest Whole Wild Boar (Eagle Gift)',
              shortLabel: 'Harvest Boar',
              action: 'harvest_eagle_boar',
            };
          }
        }
        if (!primary && this.save.eagleEventState === 'returned' && !this.save.eaglePostBuilt && this.playerPos.distanceTo(this.eaglePostPos) < 4.6) {
          primary = {
            key: 'E',
            label: `Build Eagle Post (${EAGLE_POST_COST.gold}g, ${EAGLE_POST_COST.wood} Wood, ${EAGLE_POST_COST.cloth} Cloth, ${EAGLE_POST_COST.ore} Ore)`,
            shortLabel: 'Build Perch',
            action: 'build_eagle_post',
          };
        } else if (
          !primary &&
          (this.save.eagleEventState === 'returned' || this.save.eaglePostBuilt) &&
          this.playerPos.distanceTo(this.getEaglePerchGroundAnchor()) < 5.6
        ) {
          const hunting = this.save.eagleStatus === 'hunting';
          const daysLeft = Math.max(0, (this.save.eagleReturnDay ?? 0) - (this.save.totalDaysPassed ?? 1));
          primary = {
            key: 'E',
            label: hunting ? `Eagle Post (Returns in ${daysLeft}d)` : 'Giant Golden Eagle (Open Perch Menu)',
            shortLabel: hunting ? `Away (${daysLeft}d)` : 'Eagle Menu',
            action: 'eagle_perch_menu',
          };
        }
      }
    }

    // Cave entrance & Fire Torch lighting checks outdoors
    if (!primary && this.mode === 'land' && !this.inCave) {
      const activeCavePos =
        this.activeIslandId === 'skagen' ? this.skagenCaveEntrancePos : this.streamedCaveEntrancePos;
      if (activeCavePos && this.playerPos.distanceTo(activeCavePos) < 6.8) {
        primary = {
          key: 'E',
          label:
            this.activeIslandId === 'valgard'
              ? 'Enter Dragon’s Forest Cave (6 Layers)'
              : 'Enter Deep Forest Cave (6 Layers)',
          shortLabel: 'Enter Cave',
          action: 'enter_cave',
          targetId: this.activeIslandId ?? 'skagen',
        };
      } else if (
        this.isNearFireSource() &&
        (this.holdingTorch === 'unlit' || (this.save.unlitTorches ?? 0) > 0)
      ) {
        secondary = secondary ?? {
          key: 'E',
          label: 'Light Fire Torch at Flame',
          shortLabel: 'Light Torch',
          action: 'light_torch',
        };
      } else if (
        this.torchPlanted &&
        this.holdingTorch !== 'none' &&
        this.getTorchZoneKey() === this.plantedTorchZone &&
        this.playerPos.distanceTo(this.plantedTorchPos) < 4.5
      ) {
        secondary = secondary ?? {
          key: 'E',
          label: 'Pick Up Fire Torch',
          shortLabel: 'Pick Up Torch',
          action: 'pickup_torch',
        };
      } else if (
        this.weapon === 'bow' &&
        !this.arrowIgnited &&
        (this.holdingTorch === 'lit' || this.isNearFireSource()) &&
        (this.save.inventory.arrows ?? 0) > 0
      ) {
        secondary = secondary ?? {
          key: 'E',
          label: 'Ignite Bow Arrow',
          shortLabel: 'Fire Arrow',
          action: 'ignite_arrow',
        };
      }
    }

    // Manual retrieval prompt for lodged thrown spear (never auto-picked up)
    if (!primary && this.mode === 'land' && this.thrownSpear?.lodged && this.thrownSpear.zone === this.getTorchZoneKey()) {
      const spPos = this.thrownSpear.pos;
      const d = Math.hypot(this.playerPos.x - spPos.x, this.playerPos.z - spPos.z);
      let hitSpear = d < 4.4 && Math.abs(this.playerPos.y + 1.1 - spPos.y) < 3.4;
      if (!hitSpear && this.thrownSpear.mesh) {
        this.raycaster.setFromCamera(this.centerNdc, this.camera);
        const shits = this.raycaster.intersectObject(this.thrownSpear.mesh, true);
        if (shits.some((h) => h.distance <= 5.5)) {
          hitSpear = true;
        }
      }
      if (hitSpear) {
        primary = {
          key: 'E',
          label: 'Retrieve Spear',
          shortLabel: 'Take Spear',
          action: 'pickup_spear',
        };
      }
    }

    // Check retrievable stuck arrows in front of crosshair or right beside the player (targets, dummies, walls, ground)
    if (!primary && this.mode === 'land' && this.stuckArrows.length > 0) {
      let nearestNearby: StuckArrow | null = null;
      let nearestDist = 3.6;
      for (const sa of this.stuckArrows) {
        if (!sa.retrievable) continue;
        const d = Math.hypot(this.playerPos.x - sa.pos.x, this.playerPos.z - sa.pos.z);
        if (d < nearestDist && Math.abs(this.playerPos.y + 1.2 - sa.pos.y) < 3.0) {
          nearestDist = d;
          nearestNearby = sa;
        }
      }
      const arrowMeshes = this.stuckArrows.filter((sa) => sa.retrievable).map((sa) => sa.mesh);
      if (arrowMeshes.length > 0) {
        this.raycaster.setFromCamera(this.centerNdc, this.camera);
        const ahits = this.raycaster.intersectObjects(arrowMeshes, true);
        for (const hit of ahits) {
          if (hit.distance > 4.6) continue;
          const found = this.stuckArrows.find((sa) => sa.mesh === hit.object || sa.mesh === hit.object.parent);
          if (found) {
            primary = {
              key: 'Tap',
              label: 'Retrieve Arrow',
              shortLabel: 'Take Arrow',
              action: 'pickup_arrow',
              targetId: found.id,
            };
            break;
          }
        }
      }
      if (!primary && nearestNearby) {
        primary = {
          key: 'Tap',
          label: 'Retrieve Arrow',
          shortLabel: 'Take Arrow',
          action: 'pickup_arrow',
          targetId: nearestNearby.id,
        };
      }
    }

    return { primary, secondary };
  }

  private findPromptByAction(action: ContextPrompt['action']): ContextPrompt | null {
    const { primary, secondary } = this.getContextPrompts();
    if (primary?.action === action) return primary;
    if (secondary?.action === action) return secondary;
    if (action === 'mount' && this.mode === 'land') {
      if (this.mounted) {
        return { key: 'F', label: 'Dismount', shortLabel: 'Off', action: 'mount' };
      }
      const near = this.getNearestMountableHorse(5.2);
      if (near) {
        return { key: 'F', label: 'Mount', shortLabel: 'Mount', action: 'mount', targetId: near.id };
      }
    }
    if (action === 'board' && this.mode === 'land' && this.save.hasShip) {
      return { key: 'E', label: 'Board Ship', shortLabel: 'Sail', action: 'board' };
    }
    return null;
  }

  private emitHud(): void {
    const activeIsl = this.activeIslandId ? this.islands.find((i) => i.def.id === this.activeIslandId) : null;
    const aliveAllies = this.units.filter((u) => u.faction === 'player' && !u.dead).length;
    const activeEnemies = activeIsl
      ? this.units.filter((u) => u.islandId === activeIsl.def.id && u.faction !== 'player' && !u.dead).length
      : 0;
    const ownedCount = Object.values(this.save.islands).filter((i) => i.owner === 'player').length;
    const totalTaxReady = Object.values(this.save.islands)
      .filter((i) => i.owner === 'player')
      .reduce((sum, i) => sum + Math.floor(i.taxBank), 0);
    const underAttackIsl = this.islands.find((i) => i.underAttack)?.def.name ?? null;
    const { primary, secondary } = this.getContextPrompts();
    const windAlignment = Math.cos(angleDiff(this.playerShipYaw, this.windAngle));
    const shipDef = this.save.hasShip ? SHIP_TIERS[this.save.shipLevel - 1] : null;

    const cal = formatCalendarDate(this.save.totalDaysPassed ?? 1);
    const seasonIdx = Math.min(3, Math.floor(((cal.month - 1) / 13) * 4));
    const seasons: HudSnapshot['season'][] = ['Spring', 'Summer', 'Autumn', 'Winter'];
    const dayOfYear = ((Math.max(1, this.save.totalDaysPassed ?? 1) - 1) % 364) + 1;
    const tod = this.save.timeOfDay ?? 0.34;
    const hrs = Math.floor(tod * 24);
    const mins = Math.floor(((tod * 24) - hrs) * 60);
    const timeLabel = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    const phaseOfDay: HudSnapshot['phaseOfDay'] =
      tod >= 0.22 && tod < 0.34 ? 'Dawn'
        : tod >= 0.34 && tod < 0.70 ? 'Day'
          : tod >= 0.70 && tod < 0.79 ? 'Sunset'
            : tod >= 0.79 && tod < 0.87 ? 'Dusk'
              : 'Night';

    const rankInfo = computeVikingRankInfo(this.save);
    if (this.phase === 'playing') {
      const prevRank = this.lastRankInfo;
      const prevRankId = this.lastRankId;
      this.lastRankId = rankInfo.id;
      this.lastRankInfo = rankInfo;
      if (prevRankId !== null && rankInfo.id !== prevRankId) {
        const promoted = !prevRank || rankInfo.tierIndex > prevRank.tierIndex;
        if (promoted) {
          this.audio.playVictoryFanfare();
          this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xf2c14e, 18, 7.5, 0.9);
          this.banner = {
            text: `Rank Up! You are now ${rankInfo.title} — ${rankInfo.subtitle}`,
            tone: 'gold',
            id: this.bannerId++,
          };
          this.bannerTimer = 5.0;
          this.rankUpMilestone = {
            prevTitle: prevRank?.title ?? 'Bóndi',
            newTitle: rankInfo.title,
            newSubtitle: rankInfo.subtitle,
            perks: rankInfo.perks,
            tierIndex: rankInfo.tierIndex,
            monthlySalary: getEnlistedMonthlySalary(this.save),
            nextTitle: rankInfo.nextTitle,
            nextSummary: rankInfo.nextSummary,
          };
        }
      }
    }
    const battleActive = this.mode === 'land' && (this.earlChallengeActive || activeEnemies > 0);

    this.onHudUpdate({
      phase: this.phase,
      mode: this.mode,
      cameraMode: this.cameraMode,
      leaderName: this.save.leaderName,
      generation: this.save.generation,
      age: this.save.age,
      season: seasons[seasonIdx],
      dayOfYear,
      calendarDay: cal.day,
      calendarMonth: cal.month,
      calendarYear: cal.year,
      totalDaysPassed: this.save.totalDaysPassed ?? 1,
      timeOfDay: tod,
      timeLabel,
      phaseOfDay,
      tier: computeTier(this.save),
      gold: this.save.gold,
      silver: this.save.silver ?? 0,
      renown: this.save.renown,
      reputation: this.save.reputation ?? 0,
      reputationLog: (this.save.reputationLog ?? []).map((e) => ({ ...e })),
      earlChallengeActive: this.earlChallengeActive,
      hp: Math.round(this.playerHp),
      maxHp: this.playerMaxHp,
      stamina: Math.round(this.playerStamina),
      maxStamina: this.playerMaxStamina,
      hunger: Math.round(this.save.hunger ?? 100),
      thirst: Math.round(this.save.thirst ?? 100),
      cookedFoods: { ...(this.save.cookedFoods ?? { roasted_meat: 0, grilled_fish: 0, carrot_soup: 0, pumpkin_broth: 0, seafood_chowder: 0, viking_stew: 0 }) },
      bakeryItems: { ...createEmptyBakeryItems(), ...(this.save.bakeryItems ?? {}) },
      vigorTimer: Math.ceil(this.save.vigorTimer ?? 0),
      horseGait: this.horseGait,
      cookingOpen: this.cookingOpen,
      tavernDineOpen: this.tavernDineOpen,
      pierFishingOpen: this.pierFishingOpen,
      walkingOnShip: this.walkingOnShip,
      voyageFastEnabled: this.voyageFastEnabled,
      voyageTimeScale: this.voyageTimeScale,
      voyageSlowReason: this.voyageSlowReason,
      onPier:
        this.mode === 'land' &&
        !this.insideHouse &&
        !this.insideEarlHall &&
        !this.insideTavern &&
        this.activeIslandId === 'skagen' &&
        skagenPierDeckY(this.playerPos.x, this.playerPos.z) !== null,
      shipHp: Math.round(this.playerShipHp),
      shipMaxHp: this.playerShipMaxHp,
      hasShip: this.save.hasShip,
      shipName: shipDef ? shipDef.name : 'No Ship',
      shipLevel: this.save.shipLevel,
      shipHullUpgrade: this.save.shipHullUpgrade ?? 0,
      shipCargoUpgrade: this.save.shipCargoUpgrade ?? 0,
      shipSailUpgrade: this.save.shipSailUpgrade ?? 0,
      shipCrewUpgrade: this.save.shipCrewUpgrade ?? 0,
      cargoUsed: getCargoUsed(this.save.inventory),
      cargoMax: this.getEffectiveMaxCargo(),
      safeHouseUsed: getCargoUsed(this.save.safeHouse),
      safeHouseMax: getHouseMaxStorage(this.save),
      safeHouse: {
        ...this.save.safeHouse,
        pluckedChickens: this.save.safeHouse.pluckedChickens ?? 0,
        cropsByType: { ...(this.save.safeHouse.cropsByType ?? {}) },
        meatBySpecies: { ...(this.save.safeHouse.meatBySpecies ?? {}) },
        seedsByCrop: { ...(this.save.safeHouse.seedsByCrop ?? {}) },
        fingerlingsBySpecies: { ...(this.save.safeHouse.fingerlingsBySpecies ?? {}) },
        exoticIngots: this.save.safeHouse.exoticIngots ?? 0,
        exoticSpices: this.save.safeHouse.exoticSpices ?? 0,
        meteoricIron: this.save.safeHouse.meteoricIron ?? 0,
        runeSteel: this.save.safeHouse.runeSteel ?? 0,
        dragonBone: this.save.safeHouse.dragonBone ?? 0,
        weapons: (this.save.safeHouse.weapons ?? []).map((w) => ({ ...w })),
        standardWeapons: [...(this.save.safeHouse.standardWeapons ?? [])],
        cookedFoods: { ...(this.save.safeHouse.cookedFoods ?? {}) },
        bakeryItems: { ...(this.save.safeHouse.bakeryItems ?? {}) },
        arrows: this.save.safeHouse.arrows ?? 0,
        fireArrows: this.save.safeHouse.fireArrows ?? 0,
        unlitTorches: this.save.safeHouse.unlitTorches ?? 0,
        oilCount: this.save.safeHouse.oilCount ?? 0,
        clothCount: this.save.safeHouse.clothCount ?? 0,
        runicKeys: this.save.safeHouse.runicKeys ?? 0,
      },
      penBuilt: this.save.penBuilt,
      penTier: getPenTier(this.save),
      penMaxAnimals: getMaxPenAnimals(this.save),
      livestock: this.save.livestock.map((l) => ({ ...l })),
      penWater: Math.round(this.save.penWater ?? 0),
      penFeed: Math.round(this.save.penFeed ?? 0),
      penBarrelMax: getPenBarrelMax(this.save),
      coopBuilt: Boolean(this.save.coopBuilt),
      coopTier: getCoopTier(this.save),
      coopMaxBirds: getMaxCoopBirds(this.save),
      coopMaxEggs: getMaxCoopEggs(this.save),
      coopBirds: (this.save.coopBirds ?? []).map((b) => ({ ...b })),
      coopWater: Math.round(this.save.coopWater ?? 0),
      coopFeed: Math.round(this.save.coopFeed ?? 0),
      coopBarrelMax: getCoopBarrelMax(this.save),
      coopEggs: this.save.coopEggs ?? 0,
      wagonTier: this.save.wagonTier ?? 0,
      wagonAnimalIds: [...(this.save.wagonAnimalIds ?? [])],
      leadingAnimalId: this.getLeadingAnimalIds()[0] ?? null,
      leadingAnimalIds: [...this.getLeadingAnimalIds()],
      wagonNearPen: this.isWagonNear(this.penPos, 24),
      wagonNearButcher: this.isWagonNear(this.butcherPos, 24),
      wagonNearDealer: this.isWagonNear(this.livestockMarketPos, 24),
      playerNearPen: this.isPlayerNear(this.penPos, 24),
      playerNearButcher: this.isPlayerNear(this.butcherPos, 22),
      animalsToUnloadCount: this.getAnimalsToUnloadAtPen().length,
      animalsInTransitToButcherCount: this.save.livestock.filter(
        (a) => a.transitPurpose === 'to_butcher' && (this.save.wagonAnimalIds.includes(a.id) || this.getLeadingAnimalIds().includes(a.id)),
      ).length,
      selectedSeed: this.save.selectedSeed ?? 'wheat',
      consignments: (this.save.consignments ?? []).map((c) => ({ ...c })),
      ownsTavern: Boolean(this.save.ownsTavern),
      tavernAle: this.save.tavernAle ?? 0,
      tavernFood: this.save.tavernFood ?? 0,
      tavernGoldBank: Number((this.save.tavernGoldBank ?? 0).toFixed(2)),
      tavernTotalServed: this.save.tavernTotalServed ?? 0,
      tavernPatrons: this.visitorNpcs.length,
      tavernMaxStock: getTavernMaxStock(this.save),
      tavernStorageTier: this.save.tavernStorageTier ?? 0,
      tavernInnBuilt: Boolean(this.save.tavernInnBuilt),
      innRooms: (this.save.innRooms ?? createInitialInnRooms()).map((r) => ({ ...r, guest: r.guest ? { ...r.guest } : null })),
      insideTavern: this.insideTavern,
      employees: (this.save.employees ?? []).map((e) => ({ ...e })),
      wagesOwed: Math.round(this.save.wagesOwed ?? 0),
      monthlyPayroll: this.getMonthlyPayroll(),
      staffFundSilver: Math.max(0, Math.round(this.save.staffFundSilver ?? 0)),
      cropBasketBuilt: Boolean(this.save.cropBasketBuilt),
      cropBasketItems: { ...(this.save.cropBasketItems ?? {}) },
      cropBasketTotal: getCropBasketTotal(this.save),
      eggBasketBuilt: Boolean(this.save.eggBasketBuilt),
      eggBasketCount: Math.floor(this.save.eggBasketCount ?? 0),
      pondBuilt: Boolean(this.save.pondBuilt),
      pondTier: getPondTier(this.save),
      pondMaxFish: getMaxPondFish(this.save),
      pondGrowthMult: getPondGrowthMult(this.save),
      pondFeed: Math.round(this.save.pondFeed ?? 0),
      pondBarrelMax: getPondBarrelMax(this.save),
      pondFish: (this.save.pondFish ?? []).map((f) => ({ ...f })),
      fishingState: this.fishingState,
      insideHouse: this.insideHouse,
      insideEarlHall: this.insideEarlHall,
      houseGoldVault: this.save.houseGoldVault ?? 0,
      houseItems: (this.save.houseItems ?? []).map((i) => ({ ...i })),
      ownedHouseFurniture: [...(this.save.ownedHouseFurniture ?? [])],
      placingFurniture: this.placingFurniture,
      merchantHere: this.merchantHere,
      merchantTimeLeft: Math.ceil(Math.max(0, (1 - (this.save.timeOfDay ?? 0.34)) * this.dayLengthSeconds)),
      merchantNextDays: Math.max(1, 3 - ((this.save.totalDaysPassed ?? 1) - (this.save.lastOrikDay ?? 1))),
      merchantPriceMult: Number(this.merchantPriceMult.toFixed(2)),
      merchantStock: this.merchantHere
        ? {
            ...this.merchantStock,
            exoticItemIds: [...this.merchantStock.exoticItemIds],
            blueprintIds: [...this.merchantStock.blueprintIds],
            gearOffers: this.merchantStock.gearOffers.map((o) => ({ ...o })),
          }
        : null,
      earlVoyage: this.earlVoyage?.active
        ? {
            active: true,
            targetName: this.earlVoyage.targetName,
            totalDays: this.earlVoyage.totalDays,
            daysElapsed: this.earlVoyage.daysApplied,
            progress: Math.min(1, this.earlVoyage.realElapsed / this.earlVoyage.realDuration),
            warbandCount: 100,
            shipCount: 2,
            playerShipMen: 50,
            escortShipMen: 50,
          }
        : null,
      visitorBoatHere: this.visitorBoatState === 'docked',
      activeRequest: this.save.activeRequest ? { ...this.save.activeRequest } : null,
      talkingNpcId: this.talkingNpcId,
      maxCrew: getMaxCrew(this.save),
      inventory: {
        ...this.save.inventory,
        pluckedChickens: this.save.inventory.pluckedChickens ?? 0,
        meatBySpecies: { ...(this.save.inventory.meatBySpecies ?? {}) },
        seedsByCrop: { ...(this.save.inventory.seedsByCrop ?? { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 }) },
        cropsByType: { ...(this.save.inventory.cropsByType ?? { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 }) },
        fishBySpecies: { ...(this.save.inventory.fishBySpecies ?? { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 }) },
        fingerlingsBySpecies: { ...(this.save.inventory.fingerlingsBySpecies ?? { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 }) },
      },
      initialTab: this.initialTab,
      armor: this.save.armor ?? 'none',
      ownedArmors: [...(this.save.ownedArmors ?? ['none'])],
      smithApprenticed: Boolean(this.save.smithApprenticed),
      smithLevel: this.save.smithLevel ?? 1,
      smithRank: this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp ?? 0),
      smithXp: this.save.smithXp ?? 0,
      forgeRentalTimeLeft: Math.ceil(this.save.forgeRentalTimeLeft ?? 0),
      forgeCraftsLeft: this.save.forgeCraftsLeft ?? 0,
      ownsBlacksmith: Boolean(this.save.ownsBlacksmith),
      smithIncomeBank: Math.floor(this.save.smithIncomeBank ?? 0),
      hasRunicBlueprint: Boolean(this.save.hasRunicBlueprint),
      ownedBlueprintIds: [...(this.save.ownedBlueprintIds ?? [])],
      hasVarangianCloak: Boolean(this.save.hasVarangianCloak),
      exoticIngots: this.save.exoticIngots ?? 0,
      exoticSpices: this.save.exoticSpices ?? 0,
      meteoricIron: this.save.meteoricIron ?? 0,
      runeSteel: this.save.runeSteel ?? 0,
      dragonBone: this.save.dragonBone ?? 0,
      mithrilOre: this.save.mithrilOre ?? 0,
      adamantiumOre: this.save.adamantiumOre ?? 0,
      frostCrystal: this.save.frostCrystal ?? 0,
      moonOre: this.save.moonOre ?? 0,
      mithrilSteelAlloy: this.save.mithrilSteelAlloy ?? 0,
      adamantMithrilAlloy: this.save.adamantMithrilAlloy ?? 0,
      lunarAdamantAlloy: this.save.lunarAdamantAlloy ?? 0,
      hasPickaxe: Boolean(this.save.hasPickaxe),
      specialArrows: {
        iron: this.save.specialArrows?.iron ?? 0,
        mithril: this.save.specialArrows?.mithril ?? 0,
        adamant: this.save.specialArrows?.adamant ?? 0,
        lunar: this.save.specialArrows?.lunar ?? 0,
        ice: this.save.specialArrows?.ice ?? 0,
      },
      selectedArrowType: this.save.selectedArrowType ?? 'standard',
      earlCaveSummonsPending: Boolean(this.save.earlCaveSummonsPending),
      taxMonth: this.save.taxMonth ?? 1,
      taxOwed: Math.round(this.save.taxOwed ?? 0),
      taxDueDays: this.save.taxDueDays ?? 0,
      taxPaidMonths: this.save.taxPaidMonths ?? 0,
      monthlyTaxRate: this.getMonthlyTaxRate(),
      ownsSkagenTitle: Boolean(this.save.ownsSkagenTitle),
      craftedWeapons: (this.save.craftedWeapons ?? []).map((c) => ({ ...c })),
      equippedCraftedId: this.save.equippedCraftedId ?? null,
      crewForgedCount: this.save.crewForgedCount ?? 0,
      mounted: this.mounted,
      drivingWagon: this.drivingWagon,
      hasHorse: this.save.hasHorse || (this.save.horses ?? []).length > 0,
      canMountHorse: this.mode === 'land' && !this.drivingWagon && (this.mounted || Boolean(this.getNearestMountableHorse(5.2))),
      horseStableBuilt: Boolean(this.save.horseStableBuilt),
      horses: (this.save.horses ?? []).map((h) => ({ ...h })),
      activeHorseId: this.save.activeHorseId ?? null,
      leadingHorseId: this.save.leadingHorseId ?? null,
      hitchedHorseId: this.getHitchedHorseIds()[0] ?? null,
      hitchedHorseIds: [...this.getHitchedHorseIds()],
      blocking:
        this.mode === 'land' &&
        this.weapon === 'sword' &&
        (this.blockHeld || this.mouseDownRight || this.keys.has('KeyQ')),
      weapon: this.weapon,
      unlockedWeapons: [...this.save.unlockedWeapons],
      order: this.order,
      formation: this.formation,
      inShieldWall: this.inShieldWallStance,
      battleActive,
      armyMoralePlayer: Math.round(this.armyMoralePlayer),
      armyMoraleEnemy: Math.round(this.armyMoraleEnemy),
      enemyRouting: this.enemyRouting,
      bloodFlash: this.bloodFlash,
      sleepFade: this.sleepFade,
      animalMarket:
        this.save.animalMarket ??
        (this.save.animalMarket = rollMonthlyAnimalMarket(cal.month, cal.month >= 10)),
      rankInfo,
      crew: { ...this.save.crew },
      aliveAllies,
      activeIslandId: activeIsl?.def.id ?? null,
      activeIslandName: activeIsl?.def.name ?? null,
      activeIslandOwner: activeIsl ? this.save.islands[activeIsl.def.id].owner : null,
      activeIslandPeaceful: activeIsl ? Boolean(this.islandPeaceful.get(activeIsl.def.id)) : true,
      activeIslandPriceMult: activeIsl?.def.regionalPriceMult ?? 1.0,
      arrivalChoiceIslandId: this.arrivalChoiceIslandId,
      activeIslandEnemies: activeEnemies,
      activeIslandChests: activeIsl ? this.save.islands[activeIsl.def.id].chestsLeft : 0,
      ownedCount,
      totalIslands: ISLAND_DEFS.length,
      totalTaxReady,
      weaponLevel: this.save.weaponLevel,
      speedKnots: Math.round(Math.abs(this.playerShipSpeed) * 0.8),
      windBoost: windAlignment > 0.35 && this.playerShipSpeed > 2,
      contextPrompt: primary,
      secondaryPrompt: secondary,
      banner: this.banner,
      underAttackIsland: underAttackIsl,
      hasSave: this.hasExistingSave,
      muted: this.audio.muted,
      islands: Object.fromEntries(Object.entries(this.save.islands).map(([k, v]) => [k, { ...v }])),
      deathCause: this.deathCause,
      diedOfOldAge: this.diedOfOldAge,
      ransomCost: this.getRansomCost(),
      raidsWon: this.save.raidsWon,
      huntsWon: this.save.huntsWon,
      enlisted: Boolean(this.save.enlisted),
      enlistKit: this.save.enlistKit ?? null,
      enlistArmorBonus: this.save.enlistArmorBonus ?? 0,
      stats: { ...(this.save.stats ?? INITIAL_COMBAT_STATS) },
      statXp: { ...(this.save.statXp ?? { str: 0, def: 0, spd: 0, dex: 0 }) },
      statBonuses: computeEquipmentStatBonuses(this.save, this.weapon),
      trainingSessionsToday: this.save.trainingSessionsToday ?? 0,
      trainedStatsToday: [...(this.save.trainedStatsToday ?? [])],
      trainedMasteriesToday: [...(this.save.trainedMasteriesToday ?? [])],
      mastery: { ...(this.save.mastery ?? INITIAL_MASTERY_LEVELS) },
      masteryXp: { ...(this.save.masteryXp ?? { sword: 0, archery: 0, shield: 0 }) },
      arrows: this.save.inventory.arrows ?? 0,
      spearThrown: Boolean(this.thrownSpear),
      spearThrownDist:
        this.thrownSpear?.lodged && this.thrownSpear.zone === this.getTorchZoneKey()
          ? Math.round(Math.hypot(this.playerPos.x - this.thrownSpear.pos.x, this.playerPos.z - this.thrownSpear.pos.z))
          : 0,
      spearChargePct: this.spearChargePct,
      bowDrawPct: this.bowDrawPct,
      swordChargePct: this.swordChargePct,
      swordComboStep: this.swordComboStep,
      shieldDurability: Math.round(this.shieldDurability),
      parryFlash: this.parryFlash,
      headshotFlash: this.headshotFlash,
      climbingLadder: Boolean(this.activeLadderClimb),
      lastTrainedStat: this.save.lastTrainedStat ?? null,
      consecutiveSameStatDays: this.save.consecutiveSameStatDays ?? 0,
      helmet: this.save.helmet ?? 'none',
      ownedHelmets: [...(this.save.ownedHelmets ?? ['none'])],
      boots: this.save.boots ?? 'none',
      ownedBoots: [...(this.save.ownedBoots ?? ['none'])],
      gauntlets: this.save.gauntlets ?? 'none',
      ownedGauntlets: [...(this.save.ownedGauntlets ?? ['none'])],
      joinedEarlParty: Boolean(this.save.joinedEarlParty),
      earlRaidCooldownDays: this.save.earlRaidCooldownDays ?? 0,
      earlRaidsCompleted: this.save.earlRaidsCompleted ?? 0,
      lastEarlRaidReport: this.lastEarlRaidReport ? { ...this.lastEarlRaidReport } : null,
      extraLeatherBags: Math.min(MAX_EXTRA_LEATHER_BAGS, this.save.extraLeatherBags ?? 0),
      horseSaddlebags: Math.min(MAX_HORSE_SADDLEBAGS, this.save.horseSaddlebags ?? 0),
      activeBoardTaskIds: [...(this.save.activeBoardTaskIds ?? [])],
      completedBoardTasks: [...(this.save.completedBoardTasks ?? [])],
      monthlySalary: getEnlistedMonthlySalary(this.save),
      activeEarlTaskId: this.save.activeEarlTaskId ?? null,
      completedEarlTaskIds: [...(this.save.completedEarlTaskIds ?? [])],
      earlTaskStartCount: this.save.earlTaskStartCount ?? 0,
      rankUpMilestone: this.rankUpMilestone ? { ...this.rankUpMilestone } : null,
      playerLevel: this.getPlayerBattleLevel(),
      playerXp: Math.round(this.save.playerXp ?? 0),
      playerXpNext: playerLevelXpForNext(this.getPlayerBattleLevel()),
      statPoints: Math.max(0, Math.floor(this.save.statPoints ?? 0)),
      focus: Math.round(this.playerFocus),
      maxFocus: this.getMaxFocus(),
      formationLevel: Math.max(1, this.save.formationLevel ?? 1),
      formationXp: Math.round(this.save.formationXp ?? 0),
      shrineBlessing: this.getActiveShrineBlessing()?.kind ?? null,
      shrineBlessingDaysLeft: this.getActiveShrineBlessing()?.daysLeft ?? 0,
      shrinePrayDays: this.save.shrinePrayDays ?? 0,
      shrinePrayedToday: (this.save.lastPrayDay ?? 0) >= (this.save.totalDaysPassed ?? 1),
      magicScrollRevealed: Boolean(this.save.magicScrollRevealed),
      magicUnlocked: Boolean(this.save.magicUnlocked),
      hunterStorage: {
        rented: Boolean(this.save.hunterStorageRented),
        overdue: Boolean(this.save.hunterStorageOverdue),
        nextDueDay: this.save.hunterStorageNextDueDay ?? 0,
        daysLeft: this.save.hunterStorageRented
          ? Math.max(0, (this.save.hunterStorageNextDueDay ?? 0) - (this.save.totalDaysPassed ?? 1))
          : 0,
        meat: this.save.hunterStorageMeat ?? 0,
        hides: this.save.hunterStorageHides ?? 0,
        used: (this.save.hunterStorageMeat ?? 0) + (this.save.hunterStorageHides ?? 0),
        max: 120,
        weeklyCost: 10,
      },
      runicWardTimer: Math.max(0, Math.round(this.runicWardTimer)),
      inCave: this.inCave,
      caveState: this.buildCaveHudState(),
      torchState: {
        unlit: this.save.unlitTorches ?? 0,
        lit: this.save.litTorches ?? 0,
        holding: this.holdingTorch,
        litTimer: Math.max(0, Math.round(this.save.torchLitTimer ?? 0)),
        planted: this.torchPlanted,
      },
      oilCount: this.save.oilCount ?? 0,
      clothCount: this.save.clothCount ?? 0,
      fireArrows: this.save.fireArrows ?? 0,
      arrowIgnited: this.arrowIgnited,
      arrowIgniting: this.arrowIgnitingTimer > 0,
      mjolnirState: {
        owned: this.save.craftedWeapons.some((c) => c.isMjolnir || c.uniqueFindId === MJOLNIR_UNIQUE_ID),
        equipped: this.isMjolnirEquipped(),
        thrown: Boolean(this.mjolnirThrown?.active && this.mjolnirThrown.relicKind === 'mjolnir'),
        lightningCd: Math.max(0, Number(this.mjolnirLightningCd.toFixed(1))),
      },
      runicKeys: this.save.runicKeys ?? 0,
      soloCaveClears: this.save.soloCaveClears ?? 0,
      awakenedRelicIds: [...(this.save.awakenedRelicIds ?? [])],
      activeOmen: this.activeOmen ? { ...this.activeOmen } : null,
      activeRelicState: this.buildActiveRelicHudState(),
      eagleState: this.buildEagleHudState(),
      inventorySlotsUsed: getInventorySlotsUsed(this.save),
      inventorySlotsMax: getInventorySlotsMax(this.save),
      overEncumbered: false,
      nearFireSource: this.isNearFireSource(),
      activeEmployeeId: this.activeEmployeeId,
      offHand: this.save.offHand ?? 'waterskin',
      hasFishingRod: Boolean(this.save.hasFishingRod && (this.save.fishingRodDurability ?? 0) > 0),
      fishingRodDurability: Math.max(0, Math.round(this.save.fishingRodDurability ?? 0)),
      normalWeaponDurability: { ...(this.save.normalWeaponDurability ?? {}) },
      wagonStorage: {
        ...(this.save.wagonStorage ?? { crops: 0, meat: 0, hides: 0, eggs: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 }),
        pluckedChickens: this.save.wagonStorage?.pluckedChickens ?? 0,
        cropsByType: { ...(this.save.wagonStorage?.cropsByType ?? {}) },
        meatBySpecies: { ...(this.save.wagonStorage?.meatBySpecies ?? {}) },
        seedsByCrop: { ...(this.save.wagonStorage?.seedsByCrop ?? {}) },
        fingerlingsBySpecies: { ...(this.save.wagonStorage?.fingerlingsBySpecies ?? {}) },
        exoticIngots: this.save.wagonStorage?.exoticIngots ?? 0,
        exoticSpices: this.save.wagonStorage?.exoticSpices ?? 0,
        meteoricIron: this.save.wagonStorage?.meteoricIron ?? 0,
        runeSteel: this.save.wagonStorage?.runeSteel ?? 0,
        dragonBone: this.save.wagonStorage?.dragonBone ?? 0,
        weapons: (this.save.wagonStorage?.weapons ?? []).map((w) => ({ ...w })),
        standardWeapons: [...(this.save.wagonStorage?.standardWeapons ?? [])],
        cookedFoods: { ...(this.save.wagonStorage?.cookedFoods ?? {}) },
        bakeryItems: { ...(this.save.wagonStorage?.bakeryItems ?? {}) },
        arrows: this.save.wagonStorage?.arrows ?? 0,
        fireArrows: this.save.wagonStorage?.fireArrows ?? 0,
        unlitTorches: this.save.wagonStorage?.unlitTorches ?? 0,
        oilCount: this.save.wagonStorage?.oilCount ?? 0,
        clothCount: this.save.wagonStorage?.clothCount ?? 0,
        runicKeys: this.save.wagonStorage?.runicKeys ?? 0,
      },
      wagonStorageUsed: getCargoUsed(this.save.wagonStorage ?? { crops: 0, meat: 0, hides: 0, eggs: 0, feed: 0, fish: 0, ore: 0, wood: 0, plunder: 0 }),
      wagonStorageMax: getWagonStorageMax(this.save),
      hotbarSlots: (this.save.hotbarSlots ?? DEFAULT_HOTBAR_SLOTS).map((s) => ({ ...s })),
      minimap: {
        playerX: this.playerPos.x,
        playerZ: this.playerPos.z,
        playerYaw: this.playerYaw,
        shipX: this.playerShipPos.x,
        shipZ: this.playerShipPos.z,
        shipYaw: this.playerShipYaw,
        hasShip: this.save.hasShip,
        mode: this.mode,
        windAngle: this.windAngle,
        islands: this.islands.map((i) => ({
          id: i.def.id,
          name: i.def.name,
          x: i.def.x,
          z: i.def.z,
          radius: i.def.radius,
          owner: this.save.islands[i.def.id].owner,
          underAttack: i.underAttack,
          hasTax: this.save.islands[i.def.id].taxBank >= 20,
          chestsLeft: this.save.islands[i.def.id].chestsLeft,
        })),
        landmarks: {
          safeHouse: { x: this.safeHousePos.x, z: this.safeHousePos.z },
          pen: { x: this.penPos.x, z: this.penPos.z },
          coop: { x: this.coopPos.x, z: this.coopPos.z },
          pond: { x: this.pondPos.x, z: this.pondPos.z },
          smith: { x: this.smithPos.x, z: this.smithPos.z },
          market: { x: this.marketPos.x, z: this.marketPos.z },
          butcher: { x: this.butcherPos.x, z: this.butcherPos.z },
          stable: { x: this.stablePos.x, z: this.stablePos.z },
          horseStable: { x: this.playerHorseStablePos.x, z: this.playerHorseStablePos.z },
          tavern: { x: this.tavernPos.x, z: this.tavernPos.z },
          earlHall: { x: this.earlHallPos.x, z: this.earlHallPos.z },
          barracks: { x: this.barracksPos.x, z: this.barracksPos.z },
          watchtower: { x: this.watchtowerPos.x, z: this.watchtowerPos.z },
          campfire: { x: this.homesteadCampfirePos.x, z: this.homesteadCampfirePos.z },
          harborWell: { x: this.harborWellPos.x, z: this.harborWellPos.z },
          earlCompound: { x: -14, z: -49 },
          forest: { x: this.forestCenter.x, z: this.forestCenter.z },
          merchant: this.merchantHere ? { x: -23, z: 168 } : null,
          taskBoard: { x: this.taskBoardPos.x, z: this.taskBoardPos.z },
        },
        enemyShips: this.enemyShips.filter((e) => !e.dead).map((e) => ({ x: e.pos.x, z: e.pos.z })),
        rocks: this.seaRocks.map((r) => ({ x: r.x, z: r.z, r: r.r })),
      },
    });
  }

  // ---- SINGLE-TOWN STREAMING (Prevents Mobile Memory Crashes!) ----
  private disposeObject3D(obj: THREE.Object3D): void {
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (child.geometry && !child.geometry.userData?.shared) {
          child.geometry.dispose();
        }
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => {
            if (m && !m.userData?.shared) m.dispose();
          });
        } else if (child.material && !child.material.userData?.shared) {
          child.material.dispose();
        }
      }
    });
  }

  private updateStreamedNpcs(dt: number): void {
    if (!this.streamedIslandId || this.streamedIslandId === 'skagen') return;
    const isl = this.islands.find((i) => i.def.id === this.streamedIslandId);
    if (!isl) return;
    const peaceful = Boolean(this.islandPeaceful.get(isl.def.id)) || this.save.islands[isl.def.id]?.owner === 'player';

    for (let i = 0; i < this.streamedNpcs.length; i++) {
      const npc = this.streamedNpcs[i];
      npc.wanderTimer -= dt;
      if (npc.wanderTimer <= 0) {
        npc.wanderTimer = 2.6 + Math.random() * 4.0;
        const dxH = npc.homePos.x - npc.pos.x;
        const dzH = npc.homePos.z - npc.pos.z;
        const dH = Math.hypot(dxH, dzH);
        npc.wanderAngle = dH > 7.5
          ? Math.atan2(dzH, dxH) + (Math.random() - 0.5) * 0.7
          : Math.random() * Math.PI * 2;
      }
      const moving = peaceful && npc.role === 'townsfolk' && npc.wanderTimer > 1.0;
      if (moving) {
        const vx = Math.cos(npc.wanderAngle) * npc.speed;
        const vz = Math.sin(npc.wanderAngle) * npc.speed;
        const px0 = npc.pos.x;
        const pz0 = npc.pos.z;
        npc.pos.x += vx * dt;
        npc.pos.z += vz * dt;
        this.resolveSolidCollision(npc.pos, 0.52);
        npc.pos.y = islandHeightAt(isl.def, npc.pos.x, npc.pos.z);
        const moved = Math.hypot(npc.pos.x - px0, npc.pos.z - pz0) > 0.06 * dt;
        npc.rig.group.position.copy(npc.pos);
        const targetYaw = Math.atan2(vx, vz);
        npc.yaw += angleDiff(npc.yaw, targetYaw) * Math.min(1, dt * 6);
        npc.rig.group.rotation.y = npc.yaw;
        const swing = moved ? Math.sin((this.elapsed + npc.phase) * 7.5) * 0.52 : 0;
        npc.rig.legR.rotation.x = swing;
        npc.rig.legL.rotation.x = -swing;
        npc.rig.armR.rotation.x = -swing * 0.65;
        npc.rig.armL.rotation.x = swing * 0.65;
      } else {
        npc.rig.legR.rotation.x = THREE.MathUtils.damp(npc.rig.legR.rotation.x, 0, 10, dt);
        npc.rig.legL.rotation.x = THREE.MathUtils.damp(npc.rig.legL.rotation.x, 0, 10, dt);
        npc.rig.armR.rotation.x = THREE.MathUtils.damp(npc.rig.armR.rotation.x, 0, 10, dt);
        npc.rig.armL.rotation.x = THREE.MathUtils.damp(npc.rig.armL.rotation.x, 0, 10, dt);
      }
    }

    if (this.streamedShrine?.shard) {
      this.streamedShrine.shard.position.y = 1.75 + Math.sin(this.elapsed * 2.2) * 0.14;
      this.streamedShrine.shard.rotation.y = this.elapsed * 1.15;
    }
    if (this.skagenShrineShard) {
      this.skagenShrineShard.position.y = 1.75 + Math.sin(this.elapsed * 2.2) * 0.14;
      this.skagenShrineShard.rotation.y = this.elapsed * 1.15;
    }
  }

  private disposeStreamedTown(): void {
    if (this.streamedTownGroup) {
      this.scene.remove(this.streamedTownGroup);
      this.disposeObject3D(this.streamedTownGroup);
      this.streamedTownGroup = null;
      this.streamedBarracks = null;
      this.streamedSmithRig = null;
    }
    this.streamedInteractables = [];
    this.streamedColliders = [];
    this.streamedNpcs = [];
    this.streamedShrine = null;
    this.streamedIslandId = null;
  }

  private streamIslandTown(islandId: string): void {
    if (this.streamedIslandId === islandId) {
      if (islandId === 'skagen') this.skagenTownGroup.visible = true;
      return;
    }
    // Unload any previously streamed outer island town to free memory immediately
    if (this.streamedTownGroup) {
      this.scene.remove(this.streamedTownGroup);
      this.disposeObject3D(this.streamedTownGroup);
      this.streamedTownGroup = null;
      this.streamedBarracks = null;
      this.streamedSmithRig = null;
    }
    this.streamedInteractables = [];
    this.streamedColliders = [];
    this.streamedNpcs = [];
    this.streamedShrine = null;
    this.streamedIslandId = islandId;

    const isl = this.islands.find((i) => i.def.id === islandId);
    if (!isl) return;

    if (isl.def.isHome) {
      this.skagenTownGroup.visible = true;
      return;
    }

    // Traveling away from Skagen hides the massive starter town so only 1 town renders at a time!
    this.skagenTownGroup.visible = false;

    const def = isl.def;
    const saveIsland = this.save.islands[def.id];
    const group = new THREE.Group();
    const dockA = def.dockAngle;
    const forwardX = -Math.cos(dockA);
    const forwardZ = -Math.sin(dockA);
    const rightX = -Math.sin(dockA);
    const rightZ = Math.cos(dockA);
    const addCollider = (cx: number, cz: number, w: number, d: number) => {
      this.streamedColliders.push({ minX: cx - w * 0.5, maxX: cx + w * 0.5, minZ: cz - d * 0.5, maxZ: cz + d * 0.5 });
    };
    const addInteractProxy = (wx: number, wy: number, wz: number, r: number, h: number, interact: ContextPrompt & { maxDist: number }): THREE.Mesh => {
      const m = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, h, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      m.position.set(wx, wy + h * 0.5, wz);
      m.userData.interact = interact;
      group.add(m);
      this.streamedInteractables.push(m);
      return m;
    };
    const placeOnIsland = (localFwd: number, localRight: number): [number, number, number] => {
      const wx = def.x + forwardX * localFwd + rightX * localRight;
      const wz = def.z + forwardZ * localFwd + rightZ * localRight;
      return [wx, islandHeightAt(def, wx, wz), wz];
    };

    // 1. Timber/dirt harbor road & central market square
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x8b6c47, roughness: 0.96, metalness: 0 });
    const plazaMesh = new THREE.Mesh(new THREE.CylinderGeometry(20, 21, 0.25, 16), roadMat);
    plazaMesh.position.set(def.x, islandHeightAt(def, def.x, def.z) - 0.08, def.z);
    plazaMesh.receiveShadow = true;
    group.add(plazaMesh);

    const roadLen = def.radius * 0.78;
    const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.2, roadLen), roadMat);
    const [rx, ry, rz] = placeOnIsland(-def.radius * 0.42, 0);
    roadMesh.position.set(rx, ry - 0.06, rz);
    roadMesh.rotation.y = Math.atan2(forwardX, forwardZ);
    roadMesh.receiveShadow = true;
    group.add(roadMesh);

    // 2. Central Town Well (drink + refill waterskin)
    const [wellX, wellY, wellZ] = placeOnIsland(-6, 0);
    const well = buildWell(this.textures);
    well.position.set(wellX, wellY - 0.1, wellZ);
    group.add(well);
    addCollider(wellX, wellZ, 2.8, 2.8);
    addInteractProxy(wellX, wellY, wellZ, 2.3, 2.8, {
      key: 'Tap',
      label: `${def.name} Well`,
      shortLabel: 'Drink',
      action: 'drink_well',
      maxDist: 6.5,
    });

    // 3. Campfire in central square
    const [cfX, cfY, cfZ] = placeOnIsland(5, 0);
    const cf = buildCampfire(this.textures);
    cf.group.position.set(cfX, cfY - 0.05, cfZ);
    group.add(cf.group);

    // 4. Bustling Tavern / Mead Hall (hot food/ale + multi-day lodging)
    const [tavX, tavY, tavZ] = placeOnIsland(10, -24);
    const tavernBuild = buildTavernBuilding(this.textures);
    tavernBuild.group.position.set(tavX, tavY - 0.2, tavZ);
    tavernBuild.group.rotation.y = Math.atan2(rightX, rightZ);
    group.add(tavernBuild.group);
    addCollider(tavX, tavZ, 12.5, 9.5);
    addInteractProxy(tavX, tavY, tavZ, 7.2, 5.2, {
      key: 'Tap',
      label: `Enter ${def.name} Tavern (Food & Lodging)`,
      shortLabel: 'Tavern',
      action: 'enter_tavern',
      maxDist: 10.5,
    });

    // 5. Market Stalls (regional pricing!)
    const [mktX, mktY, mktZ] = placeOnIsland(-14, 18);
    const stall1 = buildMarketStall(this.textures);
    stall1.position.set(mktX, mktY - 0.1, mktZ);
    stall1.rotation.y = Math.atan2(-rightX, -rightZ);
    group.add(stall1);
    addCollider(mktX, mktZ, 5.0, 4.0);
    const regPct = Math.round((def.regionalPriceMult ?? 1.0) * 100);
    addInteractProxy(mktX, mktY, mktZ, 4.5, 3.6, {
      key: 'Tap',
      label: `${def.name} Market (${regPct}% trade rate)`,
      shortLabel: 'Market',
      action: 'market',
      maxDist: 8.5,
    });

    // 6. Butcher Store
    const [butX, butY, butZ] = placeOnIsland(-28, 19);
    const butcher = buildButcherStore(this.textures);
    butcher.position.set(butX, butY - 0.12, butZ);
    butcher.rotation.y = Math.atan2(-rightX, -rightZ);
    group.add(butcher);
    addCollider(butX, butZ, 6.2, 5.0);
    addInteractProxy(butX, butY, butZ, 4.8, 4.0, {
      key: 'Tap',
      label: `${def.name} Butcher`,
      shortLabel: 'Butcher',
      action: 'butcher',
      maxDist: 8.5,
    });

    // 7. Blacksmith Compound
    const [smX, smY, smZ] = placeOnIsland(12, 24);
    const smith = buildBlacksmithCompound(this.textures);
    smith.group.position.set(smX, smY - 0.18, smZ);
    smith.group.rotation.y = Math.atan2(-rightX, -rightZ);
    group.add(smith.group);
    this.streamedSmithRig = smith;
    addCollider(smX, smZ, 15.2, 11.8);
    addInteractProxy(smX, smY, smZ, 9.5, 5.4, {
      key: 'Tap',
      label: `${def.name} Blacksmith`,
      shortLabel: 'Blacksmith',
      action: 'smith',
      maxDist: 12.5,
    });

    // 8. Longhouses spaced around outer island town ring
    for (let b = 0; b < def.buildings; b++) {
      const a = dockA + Math.PI * 0.42 + (b / Math.max(1, def.buildings - 1)) * Math.PI * 1.16;
      const r = def.radius * 0.48;
      const bx = def.x + Math.cos(a) * r;
      const bz = def.z + Math.sin(a) * r;
      const by = islandHeightAt(def, bx, bz);
      const house = buildLonghouse(this.textures, saveIsland.owner);
      house.position.set(bx, by - 0.15, bz);
      house.rotation.y = Math.atan2(def.x - bx, def.z - bz);
      group.add(house);
      addCollider(bx, bz, 8.2, 6.4);
    }

    // 9. Barracks with faction garrison colors
    const [brX, brY, brZ] = placeOnIsland(34, -18);
    const barracks = buildBarracks(this.textures, saveIsland.owner);
    barracks.group.position.set(brX, brY - 0.15, brZ);
    barracks.group.rotation.y = Math.atan2(def.x - brX, def.z - brZ);
    group.add(barracks.group);
    this.streamedBarracks = barracks;
    addCollider(brX, brZ, 10.5, 8.0);

    // 10. Watchtowers & perimeter palisade segments
    const towerCount = def.tier >= 3 ? 3 : 2;
    for (let tw = 0; tw < towerCount; tw++) {
      const wa = dockA + Math.PI * (0.72 + tw * 0.28);
      const wx = def.x + Math.cos(wa) * (def.radius * 0.68);
      const wz = def.z + Math.sin(wa) * (def.radius * 0.68);
      const tower = buildWatchtower(this.textures);
      tower.position.set(wx, islandHeightAt(def, wx, wz) - 0.25, wz);
      group.add(tower);
    }
    const wallSegs = 12;
    for (let w = 0; w < wallSegs; w++) {
      const a = (w / wallSegs) * Math.PI * 2;
      if (Math.abs(angleDiff(dockA, a)) < 0.34) continue;
      const wr = def.radius * 0.66;
      const wx = def.x + Math.cos(a) * wr;
      const wz = def.z + Math.sin(a) * wr;
      const pw = buildPalisadeWall(14.5, this.textures);
      pw.position.set(wx, islandHeightAt(def, wx, wz) - 0.2, wz);
      pw.rotation.y = Math.atan2(def.x - wx, def.z - wz) + Math.PI * 0.5;
      group.add(pw);
    }

    // 11. Roaming townsfolk & merchants matching the island faction colors
    const npcCount = 6 + def.tier * 2;
    for (let n = 0; n < npcCount; n++) {
      const ang = (n / npcCount) * Math.PI * 2;
      const dist = 10 + (n % 3) * 10;
      const nx = def.x + Math.cos(ang) * dist;
      const nz = def.z + Math.sin(ang) * dist;
      const ny = islandHeightAt(def, nx, nz);
      const npcRig = buildStickmanWarrior(this.textures, {
        faction: saveIsland.owner,
        helmet: n % 3 === 0 ? 'cap' : 'none',
        weapon: 'unarmed',
        hasShield: false,
        scale: 0.94,
      });
      npcRig.group.position.set(nx, ny, nz);
      group.add(npcRig.group);
      this.streamedNpcs.push({
        rig: npcRig,
        pos: new THREE.Vector3(nx, ny, nz),
        homePos: new THREE.Vector3(nx, ny, nz),
        yaw: ang,
        phase: n * 1.3,
        speed: 1.55 + (n % 3) * 0.25,
        role: n === 0 ? 'innkeeper' : n === 1 ? 'merchant' : 'townsfolk',
        wanderAngle: ang + Math.PI * 0.5,
        wanderTimer: 2 + (n % 4),
      });
    }

    // 12. Permanent Island Shrine on EVERY outer island (cyan blessing shrine after relic loot!)
    const alreadyLooted = (this.save.lootedShrineIslandIds ?? []).includes(def.id);
    const [sx, sy, sz] = placeOnIsland(def.radius * 0.72, (def.tier % 2 === 0 ? 1 : -1) * 26);
    const builtShrine = buildIslandShrineMesh(alreadyLooted ? 0x38bdf8 : 0xd500f9);
    builtShrine.group.position.set(sx, sy - 0.12, sz);
    builtShrine.group.rotation.y = Math.atan2(-forwardX, -forwardZ);
    group.add(builtShrine.group);
    const shrineProxy = addInteractProxy(sx, sy, sz, 2.3, 3.6, {
      key: 'Tap',
      label: alreadyLooted ? `${def.name} Shrine (Pray for Blessing)` : 'Ancient Stone Shrine (Claim)',
      shortLabel: alreadyLooted ? 'Pray' : 'Claim',
      action: alreadyLooted ? 'pray_shrine' : 'loot_shrine',
      targetId: def.id,
      maxDist: 5.8,
    });
    this.streamedShrine = {
      group: builtShrine.group,
      pos: new THREE.Vector3(sx, sy, sz),
      looted: alreadyLooted,
      proxy: shrineProxy,
      shard: builtShrine.shard,
    };

    // 13. Deep Forest Cave Entrance on EVERY outer island (Valgard = Dragon's Cave!)
    const [cx, cy, cz] = placeOnIsland(def.radius * 0.62, (def.tier % 2 === 0 ? -1 : 1) * 28);
    const caveMesh = buildCaveEntrance(this.textures, def.id === 'valgard');
    caveMesh.position.set(cx, cy - 0.15, cz);
    caveMesh.rotation.y = Math.atan2(-forwardX, -forwardZ);
    group.add(caveMesh);
    this.streamedCaveEntrancePos = new THREE.Vector3(cx, cy, cz);

    this.streamedTownGroup = group;
    this.scene.add(group);
  }

  /* ============================================================================
   * PROMPT 2 METHODS: BATTLE LEVEL, CAVES, MJOLNIR, MERGING, TORCH & FIRE ARROWS
   * ============================================================================ */

  public getPlayerBattleLevel(): number {
    return Math.max(1, Math.round(this.save.playerLevel ?? 1));
  }

  private getCurrentCaveLayerConfig() {
    if (!this.caveIslandId) return null;
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const layers = getCaveLayersForIsland(this.caveIslandId, isl?.def.tier ?? 1);
    return layers[this.caveLayerIndex] ?? null;
  }

  private hasNextCaveLayer(): boolean {
    if (!this.caveIslandId) return false;
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const layers = getCaveLayersForIsland(this.caveIslandId, isl?.def.tier ?? 1);
    return this.caveLayerIndex < layers.length - 1;
  }

  private buildCaveHudState(): CaveHudState | null {
    if (!this.inCave || !this.caveIslandId) return null;
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const layers = getCaveLayersForIsland(this.caveIslandId, isl?.def.tier ?? 1);
    const cfg = layers[this.caveLayerIndex];
    const totalWaves = cfg?.waves?.length ?? 1;
    const alive = this.caveBeasts.filter((b) => !b.dead);
    const boss = alive.find((b) => b.isBoss) ?? null;
    return {
      islandId: this.caveIslandId,
      islandName: isl?.def.name ?? this.caveIslandId,
      layer: this.caveLayerIndex + 1,
      totalLayers: layers.length,
      layerTitle: cfg?.title ?? 'Deep Cave',
      wave: Math.min(totalWaves, this.caveWaveIndex + 1),
      totalWaves,
      waveCleared: alive.length === 0 && !this.caveLayerCleared && this.caveWaveTransitionTimer > 0,
      waveCountdown: Math.max(0, Number(this.caveWaveTransitionTimer.toFixed(1))),
      gateOpen: this.caveLayerCleared,
      beastsRemaining: alive.length,
      totalBeastsInLayer: this.caveTotalBeastsInWave || this.caveTotalBeastsInLayer,
      layerCleared: this.caveLayerCleared,
      caveCleared: this.caveLayerCleared && this.caveLayerIndex >= layers.length - 1,
      chestLooted: this.caveChestLooted,
      isDragonLair: Boolean(cfg?.isDragonLair),
      bossName: boss?.name ?? null,
      bossHp: boss ? Math.max(0, Math.round(boss.hp)) : 0,
      bossMaxHp: boss ? Math.round(boss.maxHp) : 0,
    };
  }

  private disposeCaveChamber(): void {
    if (this.caveChamber) {
      this.scene.remove(this.caveChamber.group);
      this.disposeObject3D(this.caveChamber.group);
      this.caveChamber = null;
    }
    for (const b of this.caveBeasts) {
      this.scene.remove(b.rig.group);
      this.disposeObject3D(b.rig.group);
    }
    this.caveBeasts = [];
  }

  public enterCave(islandId: string): void {
    if (this.inCave) return;
    const isl = this.islands.find((i) => i.def.id === islandId);
    if (!isl) return;
    this.caveReturnPos.copy(this.playerPos);
    this.caveReturnYaw = this.playerYaw;
    this.caveIslandId = islandId;
    this.caveLayerIndex = 0;
    this.caveWaveIndex = 0;
    this.caveWaveTransitionTimer = 0;
    this.caveChestLooted = false;
    this.caveRunDefeatedKinds.clear();
    this.caveEnteredSolo = this.units.filter((u) => u.faction === 'player' && !u.dead).length === 0;
    this.inCave = true;
    this.mounted = false;
    this.drivingWagon = false;
    this.skagenTownGroup.visible = false;
    if (this.streamedTownGroup) this.streamedTownGroup.visible = false;
    this.caveSavedFog = this.scene.fog as THREE.Fog | THREE.FogExp2 | null;
    this.scene.fog = new THREE.FogExp2(islandId === 'valgard' ? 0x1a0f0c : 0x0f141e, 0.018);
    this.loadCaveLayer(0);
    const smithRank = this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp ?? 0);
    const hintText = smithRank >= SMITH_RUNE_HINT_RANK ? ` · Rune Sense: ${this.getCaveRuneHint(islandId)}` : '';
    this.showBanner(`Entered ${isl.def.name} Forest Cave — Layer 1 · Wave 1/3${hintText}`, 'gold', smithRank >= SMITH_RUNE_HINT_RANK ? 4.8 : 3.0);
    this.emitHud();
  }

  private spawnCaveWave(waveIdx: number): void {
    if (!this.caveIslandId) return;
    // Clean up dead meshes from prior wave
    for (const b of this.caveBeasts) {
      this.scene.remove(b.rig.group);
      this.disposeObject3D(b.rig.group);
    }
    this.caveBeasts = [];
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const tier = isl?.def.tier ?? 1;
    const layers = getCaveLayersForIsland(this.caveIslandId, tier);
    const cfg = layers[this.caveLayerIndex];
    if (!cfg) return;
    const waveGroups = cfg.waves?.[waveIdx] ?? cfg.beasts;
    this.caveWaveIndex = waveIdx;

    const pLv = this.getPlayerBattleLevel();
    const scaleMult = this.caveIslandId === 'skagen' ? 1.0 : 1.0 + (tier - 1) * 0.28;
    let total = 0;
    let spawnedIdx = 0;
    const totalExpected = waveGroups.reduce((s, g) => s + g.count, 0);
    for (const grp of waveGroups) {
      const def = CAVE_BEAST_DEFS[grp.kind];
      for (let i = 0; i < grp.count; i++) {
        total++;
        const level = Math.max(1, Math.round(def.baseLevel * (this.caveIslandId === 'skagen' ? 1 : 1 + (tier - 1) * 0.22)));
        const tc = getThreatColorInfo(pLv, level);
        const rig = buildCaveBeast(this.textures, grp.kind, level, tc.hex, def.name);
        // Fan out cleanly across northern half so swarms never stack inside each other
        const t = totalExpected > 1 ? spawnedIdx / (totalExpected - 1) : 0.5;
        const angle = (t - 0.5) * Math.PI * 1.15;
        const dist = totalExpected === 1 ? 9 : 11 + (spawnedIdx % 3) * 2.6;
        const bx = Math.sin(angle) * dist;
        const bz = this.caveOriginZ - Math.abs(Math.cos(angle)) * dist * 0.72 - 2.0;
        spawnedIdx++;
        rig.group.position.set(bx, 0, bz);
        this.scene.add(rig.group);
        const maxHp = Math.round(def.baseHp * scaleMult);
        this.caveBeasts.push({
          id: this.nextEntityId++,
          kind: grp.kind,
          name: def.name,
          level,
          rig,
          pos: new THREE.Vector3(bx, 0, bz),
          vel: new THREE.Vector3(),
          yaw: 0,
          hp: maxHp,
          maxHp,
          damage: Math.round(def.baseDamage * scaleMult),
          speed: def.speed * (grp.kind === 'troll' ? 0.92 + Math.random() * 0.22 : 1),
          attackRange: def.attackRange,
          attackCooldown: def.attackCooldown,
          attackTimer: 0.7 + Math.random() * 0.9,
          hitFlash: 0,
          dead: false,
          ranged: Boolean(def.ranged),
          isBoss: Boolean(def.isBoss),
          burnTimer: 0,
          burnTickTimer: 0,
          phase: Math.random() * Math.PI * 2,
          throwAnim: 0,
          strafeSign: spawnedIdx % 2 === 0 ? 1 : -1,
        });
      }
    }
    this.caveTotalBeastsInWave = total;
    this.caveTotalBeastsInLayer = total;
  }

  private loadCaveLayer(layerIdx: number): void {
    this.disposeCaveChamber();
    if (!this.caveIslandId) return;
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const tier = isl?.def.tier ?? 1;
    const layers = getCaveLayersForIsland(this.caveIslandId, tier);
    const cfg = layers[layerIdx];
    if (!cfg) return;
    this.caveLayerIndex = layerIdx;
    this.caveWaveIndex = 0;
    this.caveWaveTransitionTimer = 0;
    this.caveLayerCleared = false;
    const hasNext = layerIdx < layers.length - 1;
    this.caveChamber = buildCaveChamber(this.textures, cfg.layer, Boolean(cfg.isDragonLair), hasNext, this.caveOriginZ);
    this.scene.add(this.caveChamber.group);

    // Position player near south exit arch facing north toward beasts
    this.playerPos.set(0, 0, this.caveChamber.exitPortalPos.z - 2.2);
    this.playerYaw = Math.PI;
    this.playerVel.set(0, 0, 0);

    // Spawn Wave 1 of this layer
    this.spawnCaveWave(0);
  }

  public advanceCaveLayer(): void {
    if (!this.inCave) return;
    if (!this.caveLayerCleared) {
      this.showBanner('Clear ALL waves on this layer to unseal the gate!', 'danger', 2.4);
      return;
    }
    if (!this.hasNextCaveLayer()) return;
    this.loadCaveLayer(this.caveLayerIndex + 1);
    const cfg = this.getCurrentCaveLayerConfig();
    const totalW = cfg?.waves?.length ?? 1;
    this.showBanner(`Layer ${this.caveLayerIndex + 1}: ${cfg?.title ?? 'Deep Cave'} · Wave 1/${totalW}`, 'gold', 3.0);
    this.emitHud();
  }

  public exitCave(): void {
    if (!this.inCave) return;
    const fullyCleared = this.caveLayerCleared && !this.hasNextCaveLayer();
    if (!fullyCleared) {
      this.showBanner('Left cave early — all layers & waves have reset!', 'neutral', 3.2);
    } else if (this.caveIslandId) {
      const clearedId = this.caveIslandId;
      if (!this.save.clearedCaveIslands) this.save.clearedCaveIslands = [];
      if (!this.save.clearedCaveIslands.includes(clearedId)) {
        this.save.clearedCaveIslands.push(clearedId);
      }
      if (!this.save.earlCaveRewardedIslandIds) this.save.earlCaveRewardedIslandIds = [];
      if (!this.save.earlCaveRewardedIslandIds.includes(clearedId) && !this.save.earlCaveSummonsPending) {
        this.save.earlCaveSummonsPending = true;
        this.save.earlCavePendingIslandId = clearedId;
        this.audio.playWarHorn();
        this.showBanner(
          "Earl Hakon's Messenger arrives: 'The Earl summons you to Earl's Hall for a 1,000g gift & honors!'",
          'gold',
          6.0,
        );
      }
    }
    this.disposeCaveChamber();
    this.inCave = false;
    this.caveIslandId = null;
    this.caveLayerIndex = 0;
    this.caveWaveIndex = 0;
    this.caveWaveTransitionTimer = 0;
    this.caveLayerCleared = false;
    if (this.caveSavedFog) this.scene.fog = this.caveSavedFog;
    if (this.activeIslandId === 'skagen') this.skagenTownGroup.visible = true;
    else if (this.streamedTownGroup) this.streamedTownGroup.visible = true;
    this.playerPos.copy(this.caveReturnPos);
    this.playerYaw = this.caveReturnYaw;
    this.persistSave();
    this.emitHud();
  }

  private damageCaveBeast(
    cb: (typeof this.caveBeasts)[number],
    amount: number,
    knockDir: THREE.Vector3,
    ignite = false,
  ): void {
    if (cb.dead) return;
    // White-label threat scaling: significantly stronger player defeats weak cave foes in 1 hit!
    if (getThreatColorInfo(this.getPlayerBattleLevel(), cb.level).tier === 'easy') {
      amount = Math.max(amount * 5, cb.maxHp);
    }
    cb.hp -= amount;
    cb.hitFlash = 0.14;
    cb.rig.setHitFlash(true);
    cb.vel.addScaledVector(knockDir, cb.isBoss ? 1.8 : 4.5);
    if (ignite) {
      cb.burnTimer = 5.5;
      cb.burnTickTimer = 0.55;
      const fRig = this.ensureEntityFlame(cb, cb.rig.group, cb.isBoss ? 2.0 : 1.25, cb.isBoss ? 2.4 : 1.75, true);
      fRig.setVisible(true);
    }
    const ratio = Math.max(0, cb.hp / cb.maxHp);
    cb.rig.hpBarFill.scale.x = ratio;
    this.audio.playHit(cb.isBoss);
    this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), ignite ? 0xff6a00 : 0xd6483b, ignite ? 14 : 6, 5.2, ignite ? 0.75 : 0.6);

    if (cb.hp <= 0) {
      cb.dead = true;
      cb.burnTimer = 0;
      cb.burnFlame?.setVisible(false);
      cb.rig.group.visible = false;
      const def = CAVE_BEAST_DEFS[cb.kind];
      // Rare high-tier cave drops (NO constant plain ore drops; Moon Ore ONLY from Moonlight Golem!)
      if (def.drops.ore > 0) this.save.inventory.ore = (this.save.inventory.ore ?? 0) + def.drops.ore;
      this.save.meteoricIron = (this.save.meteoricIron ?? 0) + def.drops.meteoricIron;
      this.save.runeSteel = (this.save.runeSteel ?? 0) + def.drops.runeSteel;
      this.save.dragonBone = (this.save.dragonBone ?? 0) + def.drops.dragonBone;
      this.save.exoticIngots = (this.save.exoticIngots ?? 0) + def.drops.exoticIngots;
      if (def.drops.mithrilOre) this.save.mithrilOre = (this.save.mithrilOre ?? 0) + def.drops.mithrilOre;
      if (def.drops.adamantiumOre) this.save.adamantiumOre = (this.save.adamantiumOre ?? 0) + def.drops.adamantiumOre;
      if (def.drops.frostCrystal) this.save.frostCrystal = (this.save.frostCrystal ?? 0) + def.drops.frostCrystal;
      if (cb.kind === 'moonlight_golem' && def.drops.moonOre) {
        this.save.moonOre = (this.save.moonOre ?? 0) + def.drops.moonOre;
      }
      this.save.inventory.hides = (this.save.inventory.hides ?? 0) + def.drops.hides;
      this.save.inventory.meat = (this.save.inventory.meat ?? 0) + def.drops.meat;
      this.save.renown += cb.isBoss ? 220 : 65;
      // Tiered cave monster XP (every cave beast > normal wildlife; trolls > forest bears, bosses scale sharply)
      const caveXpRating =
        cb.kind === 'troll'
          ? 115 + cb.level * 4
          : cb.kind === 'golem'
            ? 175 + cb.level * 5
            : cb.kind === 'iron_wolf'
              ? 215 + cb.level * 5
              : cb.kind === 'giant_bear'
                ? 420 + cb.level * 8
                : cb.kind === 'hydra'
                  ? 540 + cb.level * 9
                  : cb.kind === 'moonlight_golem'
                    ? 680 + cb.level * 10
                    : cb.kind === 'dragon'
                      ? 920 + cb.level * 12
                      : cb.isBoss
                        ? 480 + cb.level * 8
                        : 150 + cb.level * 4;
      const xpRes = this.awardBattleXp(caveXpRating, `Slayed ${cb.name} (Lv.${cb.level})`, true);
      const xpTag =
        xpRes.levelsGained > 0
          ? ` +${xpRes.xpGained} XP · LVL ${this.save.playerLevel}! (+${xpRes.pointsGained} pts)`
          : ` +${xpRes.xpGained} XP`;
      this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 1.6, 0)), 0xf2c14e, 14, 7.5, 0.9);
      this.audio.playCoin();

      this.caveRunDefeatedKinds.add(cb.kind);
      let keyNotice = '';
      if (cb.kind === 'hydra' && Math.random() < 0.18) {
        this.save.runicKeys = (this.save.runicKeys ?? 0) + 1;
        keyNotice = ' + 1 RUNIC KEY!';
      } else if (cb.kind === 'dragon' && Math.random() < 0.35) {
        this.save.runicKeys = (this.save.runicKeys ?? 0) + 1;
        keyNotice = ' + 1 RUNIC KEY!';
      }
      const remaining = this.caveBeasts.filter((b) => !b.dead).length;
      if (remaining === 0) {
        const cfg = this.getCurrentCaveLayerConfig();
        const totalWaves = cfg?.waves?.length ?? 1;
        if (this.caveWaveIndex + 1 < totalWaves) {
          this.caveWaveTransitionTimer = 1.65;
          this.showBanner(
            `Wave ${this.caveWaveIndex + 1}/${totalWaves} cleared!${xpTag}${keyNotice} Wave ${this.caveWaveIndex + 2} incoming...`,
            'gold',
            xpRes.levelsGained > 0 ? 4.2 : 2.8,
          );
        } else {
          this.caveLayerCleared = true;
          // Unseal the iron/rune gate on the north descent arch!
          if (this.caveChamber) {
            this.caveChamber.nextGateMesh.visible = false;
            const gMat = this.caveChamber.nextPortalGlow.material as THREE.MeshBasicMaterial;
            gMat.color.setHex(0x38bdf8);
            gMat.opacity = 0.65;
          }
          if (this.hasNextCaveLayer()) {
            this.showBanner(`Layer ${this.caveLayerIndex + 1} cleared!${xpTag}${keyNotice} Gate unsealed — descend north!`, 'gold', 4.2);
          } else {
            if (this.caveEnteredSolo) {
              this.save.soloCaveClears = (this.save.soloCaveClears ?? 0) + 1;
            }
            const isValgard = this.caveIslandId === 'valgard';
            const smithRank = this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp ?? 0);
            const extra = isValgard && (this.save.runicKeys ?? 0) <= 0
              ? (smithRank >= SMITH_RUNE_HINT_RANK ? ' (Underworld Seal: requires Runic Key from Hydra/Dragon!)' : ' (Locked Underworld Chest — needs a Runic Key)')
              : '';
            this.showBanner(`Guardian defeated!${xpTag}${keyNotice} Open the Relic Chest north!${extra}`, 'gold', 4.6);
            if (this.caveChamber) this.caveChamber.chestMesh.visible = true;
          }
        }
      } else {
        this.showBanner(`Slayed ${cb.name}!${xpTag}${keyNotice}`, 'gold', xpRes.levelsGained > 0 ? 4.0 : 2.5);
      }
      this.persistSave();
      this.emitHud();
    }
  }

  public lootCaveChest(): void {
    if (!this.inCave || !this.caveLayerCleared || this.hasNextCaveLayer() || this.caveChestLooted) return;
    this.caveChestLooted = true;
    if (this.caveChamber) this.caveChamber.chestMesh.visible = false;
    this.save.gold += 350;
    this.save.meteoricIron = (this.save.meteoricIron ?? 0) + 4;
    this.save.runeSteel = (this.save.runeSteel ?? 0) + 3;
    let underworldUnlocked = false;
    if (this.caveIslandId === 'valgard') {
      this.save.dragonBone = (this.save.dragonBone ?? 0) + 6;
      if ((this.save.runicKeys ?? 0) > 0) {
        this.save.runicKeys = Math.max(0, (this.save.runicKeys ?? 0) - 1);
        underworldUnlocked = true;
      }
    }
    this.audio.playVictoryFanfare();
    const msg = this.rollDeepCaveLoot(underworldUnlocked);
    this.showBanner(msg, 'gold', 5.2);
    this.persistSave();
    this.emitHud();
  }

  private getClaimedRelicSet(): Set<MythicRelicId> {
    const claimed = new Set<MythicRelicId>(this.save.claimedRelicIds ?? []);
    if (this.save.mjolnirClaimed) claimed.add('mjolnir');
    for (const cw of this.save.craftedWeapons) {
      if (cw.relicId) claimed.add(cw.relicId);
      if (cw.isMjolnir || cw.uniqueFindId === MJOLNIR_UNIQUE_ID) claimed.add('mjolnir');
    }
    return claimed;
  }

  private getCaveRuneHint(islandId: string): string {
    const claimed = this.getClaimedRelicSet();
    if (islandId === 'valgard' && !claimed.has('laevateinn')) return MYTHIC_RELIC_DEFS.laevateinn.runeHint;
    if (islandId === 'skagen' && !claimed.has('mjolnir')) return MYTHIC_RELIC_DEFS.mjolnir.runeHint;
    if ((islandId === 'linden' || islandId === 'skagen') && !claimed.has('sumarbrander')) return MYTHIC_RELIC_DEFS.sumarbrander.runeHint;
    if (!claimed.has('bow_of_ullr')) return MYTHIC_RELIC_DEFS.bow_of_ullr.runeHint;
    if (!claimed.has('hofund')) return MYTHIC_RELIC_DEFS.hofund.runeHint;
    if (!claimed.has('gungnir')) return MYTHIC_RELIC_DEFS.gungnir.runeHint;
    return 'All ancient 1/1 relics have already been claimed in this realm.';
  }

  private isFarmReadyForSumarbrander(): boolean {
    return (
      (this.save.penTier ?? 1) >= 2 ||
      (this.save.coopTier ?? 1) >= 2 ||
      (this.save.pondTier ?? 1) >= 2 ||
      Boolean(this.save.penBuilt && this.save.coopBuilt && this.save.pondBuilt) ||
      this.save.farmPlots.length >= 6
    );
  }

  private rollDeepCaveLoot(underworldUnlocked = false): string {
    const roll = Math.random();
    const mythChance = this.caveEnteredSolo ? MYTHIC_SOLO_DROP_CHANCE : MYTHIC_BASE_DROP_CHANCE;
    const isl = this.islands.find((i) => i.def.id === this.caveIslandId);
    const tier = isl?.def.tier ?? 1;
    const claimed = this.getClaimedRelicSet();

    // Build qualifying 1/1 relic pool for this exact cave + run (3-Gate Discovery)
    const eligible: MythicRelicId[] = [];
    if (!claimed.has('mjolnir') && (this.caveIslandId === 'skagen' || this.caveRunDefeatedKinds.has('moonlight_golem'))) {
      eligible.push('mjolnir');
    }
    if (!claimed.has('gungnir') && this.caveIslandId !== 'skagen' && tier >= 2) {
      eligible.push('gungnir');
    }
    if (!claimed.has('sumarbrander') && (this.caveIslandId === 'linden' || this.caveIslandId === 'skagen') && this.isFarmReadyForSumarbrander()) {
      eligible.push('sumarbrander');
    }
    if (!claimed.has('hofund') && (this.caveRunDefeatedKinds.has('dragon') || this.caveIslandId !== 'skagen')) {
      eligible.push('hofund');
    }
    if (!claimed.has('laevateinn') && this.caveIslandId === 'valgard' && underworldUnlocked) {
      eligible.push('laevateinn');
    }
    if (
      !claimed.has('bow_of_ullr') &&
      this.caveRunDefeatedKinds.has('iron_wolf') &&
      this.caveRunDefeatedKinds.has('giant_bear')
    ) {
      eligible.push('bow_of_ullr');
    }

    // 0.10% base / 0.15% solo bonus Mythical 1/1 Relic drop
    if (roll < mythChance) {
      if (eligible.length > 0) {
        const picked = eligible[Math.floor(Math.random() * eligible.length)];
        const relic = createMythicRelicItem(picked, true);
        if (!this.save.claimedRelicIds) this.save.claimedRelicIds = [];
        if (!this.save.claimedRelicIds.includes(picked)) this.save.claimedRelicIds.push(picked);
        if (picked === 'mjolnir') this.save.mjolnirClaimed = true;
        this.save.craftedWeapons.push(relic);
        const pctLabel = this.caveEnteredSolo ? '0.15% SOLO' : '0.10%';
        return `MYTHICAL 1/1 DROP (${pctLabel})! You discovered a SEALED relic: ${MYTHIC_RELIC_DEFS[picked].name}! Check Inventory.`;
      }
      const myth: CraftedWeaponItem = {
        id: `cave_myth_${Date.now()}`,
        blueprintId: 'sword',
        name: 'Astral World-Cleaver',
        weaponType: 'sword',
        quality: 'Masterwork',
        rarity: 'Mythical',
        durability: 600,
        maxDurability: 600,
        damage: 88,
        sellValue: 9500,
        weight: 4.0,
        origin: 'Deep Forest Cave',
        wieldReq: { minStr: 18, minLevel: 10, minRep: 1000 },
      };
      this.save.craftedWeapons.push(myth);
      return `MYTHICAL DROP (${this.caveEnteredSolo ? '0.15%' : '0.10%'})! Found Astral World-Cleaver!`;
    }
    // 3% Legendary Weapon
    if (roll < mythChance + CAVE_LEGENDARY_DROP_CHANCE) {
      const leg: CraftedWeaponItem = {
        id: `cave_leg_${Date.now()}`,
        blueprintId: 'axe',
        name: 'Moonforged War-Axe',
        weaponType: 'axe',
        quality: 'Masterwork',
        rarity: 'Legendary',
        durability: 420,
        maxDurability: 420,
        damage: 64,
        sellValue: 2600,
        weight: 3.8,
        origin: 'Deep Forest Cave',
        wieldReq: { minStr: 14, minLevel: 8, minRep: 600 },
      };
      this.save.craftedWeapons.push(leg);
      return 'LEGENDARY DROP (3%)! Found Moonforged War-Axe!';
    }
    if (this.caveIslandId === 'valgard' && !underworldUnlocked) {
      return 'Chest Looted! +350g, +6 Dragon Bone. Underworld Seal remains locked (needs a Runic Key).';
    }
    if (underworldUnlocked) {
      return 'Underworld Seal opened with Runic Key! +350g, +4 Meteoric Iron, +3 Rune Steel, +6 Dragon Bone.';
    }
    return 'Chest Looted! +350g, +4 Meteoric Iron, +3 Rune Steel!';
  }

  private updateCave(dt: number): void {
    // Handle wave transition countdown
    if (this.caveWaveTransitionTimer > 0) {
      this.caveWaveTransitionTimer = Math.max(0, this.caveWaveTransitionTimer - dt);
      if (this.caveWaveTransitionTimer <= 0) {
        const cfg = this.getCurrentCaveLayerConfig();
        const totalWaves = cfg?.waves?.length ?? 1;
        if (this.caveWaveIndex + 1 < totalWaves) {
          this.spawnCaveWave(this.caveWaveIndex + 1);
          this.audio.playWarHorn();
          this.showBanner(`Layer ${this.caveLayerIndex + 1} · Wave ${this.caveWaveIndex + 1}/${totalWaves}!`, 'danger', 2.4);
          this.emitHud();
        }
      }
      return;
    }

    const pLv = this.getPlayerBattleLevel();
    for (const cb of this.caveBeasts) {
      if (cb.dead) continue;
      const moveSpeedNow = Math.hypot(cb.vel.x, cb.vel.z);
      const strideRate = cb.kind === 'troll' ? 4.8 : cb.kind === 'iron_wolf' ? 5.6 : cb.kind === 'golem' || cb.kind === 'moonlight_golem' ? 2.4 : 3.4;
      cb.phase += dt * (moveSpeedNow > 0.35 ? strideRate : 2.1);

      if (cb.hitFlash > 0) {
        cb.hitFlash -= dt;
        if (cb.hitFlash <= 0) cb.rig.setHitFlash(false);
      }
      if (cb.throwAnim > 0) {
        cb.throwAnim = Math.max(0, cb.throwAnim - dt * 2.6);
      }
      if (cb.burnTimer > 0 && !cb.dead) {
        cb.burnTimer -= dt;
        const fRig = this.ensureEntityFlame(cb, cb.rig.group, cb.isBoss ? 2.0 : 1.25, cb.isBoss ? 2.4 : 1.75, true);
        fRig.setVisible(true);
        fRig.animate(this.elapsed + cb.phase);
        if (Math.random() < dt * 10) {
          this.spawnParticles(cb.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7, cb.isBoss ? 1.9 : 1.2, (Math.random() - 0.5) * 0.7)), 0xff7b29, 1, 2.6, 0.5);
        }
        cb.burnTickTimer -= dt;
        if (cb.burnTickTimer <= 0) {
          cb.burnTickTimer = 0.55;
          this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xff6a00, 6, 3.4, 0.52);
          this.damageCaveBeast(cb, 14, new THREE.Vector3(0, 0, 0), false);
          if (cb.dead) continue;
        }
      } else if (cb.burnFlame?.group.visible) {
        cb.burnFlame.setVisible(false);
      }
      cb.rig.hpBar.lookAt(this.camera.position);
      const tc = getThreatColorInfo(pLv, cb.level);
      updateLevelLabelSprite(cb.rig.levelSprite, cb.level, tc.hex, cb.name);

      // Animate wings, hydra necks, tail sway & jaw snap
      if (cb.rig.wings) {
        for (let i = 0; i < cb.rig.wings.length; i++) {
          cb.rig.wings[i].rotation.z = (i === 0 ? -1 : 1) * (0.14 + Math.sin(cb.phase * 1.1) * 0.34);
        }
      }
      if (cb.rig.heads) {
        for (let i = 0; i < cb.rig.heads.length; i++) {
          cb.rig.heads[i].rotation.y = Math.sin(cb.phase * 0.8 + i * 1.4) * 0.28;
          cb.rig.heads[i].rotation.x = Math.cos(cb.phase * 0.65 + i * 1.1) * 0.14;
        }
      }
      if (cb.rig.tail) {
        cb.rig.tail.rotation.y = Math.sin(cb.phase * 1.2) * (cb.kind === 'iron_wolf' ? 0.36 : 0.2);
      }
      if (cb.rig.jaw) {
        cb.rig.jaw.rotation.x = cb.throwAnim > 0.1 ? 0.38 : 0.06 + Math.max(0, Math.sin(cb.phase * 0.8)) * 0.12;
      }

      const dx = this.playerPos.x - cb.pos.x;
      const dz = this.playerPos.z - cb.pos.z;
      const dist = Math.hypot(dx, dz);
      const nx = dx / Math.max(0.1, dist);
      const nz = dz / Math.max(0.1, dist);
      cb.yaw = Math.atan2(dx, dz);
      cb.rig.group.rotation.y = cb.yaw;

      if ((cb.frozenTimer ?? 0) > 0) {
        cb.frozenTimer = Math.max(0, (cb.frozenTimer ?? 0) - dt);
        cb.vel.multiplyScalar(Math.max(0, 1 - dt * 6));
        cb.rig.hpBar.lookAt(this.camera.position);
        const tcF = getThreatColorInfo(pLv, cb.level);
        updateLevelLabelSprite(cb.rig.levelSprite, cb.level, tcF.hex, cb.name);
        continue;
      }
      if (cb.attackTimer > 0) cb.attackTimer -= dt;
      // Small Swarm Trolls rush energetically in flanking packs between stone throws
      const desiredRange = cb.kind === 'troll' ? 6.5 : cb.ranged ? Math.max(8, cb.attackRange * 0.6) : cb.attackRange * 0.85;
      if (dist > desiredRange) {
        let tx = nx;
        let tz = nz;
        if (cb.kind === 'troll' || cb.kind === 'iron_wolf') {
          // Slight pack flanking strafe
          const strafeWeight = cb.kind === 'troll' ? 0.42 : 0.28;
          tx += -nz * strafeWeight * cb.strafeSign * Math.sin(cb.phase * 0.45);
          tz += nx * strafeWeight * cb.strafeSign * Math.sin(cb.phase * 0.45);
          const tLen = Math.hypot(tx, tz) || 1;
          tx /= tLen;
          tz /= tLen;
        }
        const s = cb.speed;
        cb.vel.x = THREE.MathUtils.damp(cb.vel.x, tx * s, 6, dt);
        cb.vel.z = THREE.MathUtils.damp(cb.vel.z, tz * s, 6, dt);
      } else {
        cb.vel.x = THREE.MathUtils.damp(cb.vel.x, 0, 8, dt);
        cb.vel.z = THREE.MathUtils.damp(cb.vel.z, 0, 8, dt);
        if (cb.attackTimer <= 0 && dist <= cb.attackRange) {
          cb.attackTimer = cb.attackCooldown * (0.88 + Math.random() * 0.24);
          cb.throwAnim = 1.0;
          if (cb.ranged) {
            const origin = cb.pos.clone().add(new THREE.Vector3(0, cb.isBoss ? 3.2 : cb.kind === 'troll' ? 1.55 : 2.3, 0));
            const target = this.playerPos.clone().add(new THREE.Vector3(0, 1.3, 0));
            const dir = target.sub(origin).normalize();
            this.spawnArrow(origin, dir.multiplyScalar(cb.kind === 'dragon' ? 24 : cb.kind === 'troll' ? 17 : 18), 'raider', cb.damage, {
              gravity: cb.kind === 'troll' ? 8.2 : 3.5,
              life: 2.8,
              isCaveHazard: true,
              isFireArrow: cb.kind === 'dragon' || cb.kind === 'hydra',
            });
          } else {
            this.damagePlayer(cb.damage, cb.name);
          }
        }
      }

      // Grounded articulated stride animation: body bob + lunge lean + alternating upper/lower legs & arms
      const speedRatio = Math.min(1, moveSpeedNow / Math.max(1, cb.speed));
      const bobAmp = cb.kind === 'troll' ? 0.11 : cb.kind === 'iron_wolf' ? 0.08 : cb.kind === 'golem' || cb.kind === 'moonlight_golem' ? 0.07 : 0.06;
      cb.rig.body.position.y = Math.abs(Math.sin(cb.phase)) * bobAmp * (0.35 + speedRatio * 0.65);
      const lungePitch = Math.sin(cb.throwAnim * Math.PI) * (cb.kind === 'troll' ? 0.34 : 0.22);
      cb.rig.body.rotation.x = lungePitch + speedRatio * (cb.kind === 'troll' ? 0.12 : 0.06);

      if (cb.rig.upperLegs && cb.rig.upperLegs.length > 0) {
        for (let i = 0; i < cb.rig.upperLegs.length; i++) {
          const isQuad = cb.rig.upperLegs.length === 4;
          const phaseOffset = isQuad ? (i === 0 || i === 3 ? 0 : Math.PI) : i * Math.PI;
          const swing = Math.sin(cb.phase + phaseOffset) * (cb.kind === 'iron_wolf' ? 0.62 : 0.48) * speedRatio;
          cb.rig.upperLegs[i].rotation.x = swing;
          if (cb.rig.lowerLegs?.[i]) {
            const bend = Math.max(0, -Math.cos(cb.phase + phaseOffset)) * (cb.kind === 'troll' ? 0.58 : 0.46) * speedRatio;
            cb.rig.lowerLegs[i].rotation.x = bend;
          }
        }
      } else {
        for (let i = 0; i < cb.rig.limbs.length; i++) {
          cb.rig.limbs[i].rotation.x = Math.sin(cb.phase + i * Math.PI) * 0.38 * speedRatio;
        }
      }
      if (cb.rig.arms) {
        for (let i = 0; i < cb.rig.arms.length; i++) {
          const armSwing = Math.sin(cb.phase + (i + 1) * Math.PI) * 0.46 * speedRatio;
          const throwBoost = i === 1 && cb.throwAnim > 0 ? -Math.sin(cb.throwAnim * Math.PI) * 1.45 : 0;
          cb.rig.arms[i].rotation.x = armSwing + throwBoost;
        }
      }

      // Soft separation between swarm beasts so packs spread naturally
      for (const other of this.caveBeasts) {
        if (other === cb || other.dead) continue;
        const ox = cb.pos.x - other.pos.x;
        const oz = cb.pos.z - other.pos.z;
        const od = Math.hypot(ox, oz);
        const minSep = cb.kind === 'troll' ? 1.7 : 2.6;
        if (od > 0.01 && od < minSep) {
          const push = (minSep - od) * 3.8 * dt;
          cb.pos.x += (ox / od) * push;
          cb.pos.z += (oz / od) * push;
        }
      }

      cb.pos.x += cb.vel.x * dt;
      cb.pos.z += cb.vel.z * dt;
      const maxR = 21.5;
      const cz = cb.pos.z - this.caveOriginZ;
      const dr = Math.hypot(cb.pos.x, cz);
      if (dr > maxR) {
        cb.pos.x *= maxR / dr;
        cb.pos.z = this.caveOriginZ + cz * (maxR / dr);
      }
      cb.rig.group.position.copy(cb.pos);
    }
  }

  private buildWieldCheckContext(weaponType?: WeaponId): WieldCheckContext {
    const statBonuses = computeEquipmentStatBonuses(this.save, weaponType);
    const s = this.save.stats ?? { str: 10, def: 10, spd: 10, dex: 10, int: 10 };
    const m = this.save.mastery ?? { sword: 1, archery: 1, shield: 1 };
    return {
      str: s.str + statBonuses.str,
      def: s.def + statBonuses.def,
      spd: s.spd + statBonuses.spd,
      dex: s.dex + statBonuses.dex,
      int: (s.int ?? 10) + (statBonuses.int ?? 0),
      battleLevel: this.getPlayerBattleLevel(),
      reputation: this.save.reputation ?? 0,
      smithRank: this.save.smithRank ?? getSmithRankFromXp(this.save.smithXp ?? 0),
      archery: m.archery ?? 1,
      shield: m.shield ?? 1,
      sword: m.sword ?? 1,
      huntsWon: this.save.huntsWon ?? 0,
      raidsWon: (this.save.raidsWon ?? 0) + (this.save.earlRaidsCompleted ?? 0),
      soloCaveCleared: (this.save.soloCaveClears ?? 0) > 0,
      farmReady: this.isFarmReadyForSumarbrander(),
    };
  }

  public getEquippedRelic(): CraftedWeaponItem | null {
    if (!this.save.equippedCraftedId) return null;
    const item = this.save.craftedWeapons.find((c) => c.id === this.save.equippedCraftedId);
    if (!item || !isMythicRelicItem(item) || item.sealed) return null;
    return item;
  }

  private getEquippedRelicId(): MythicRelicId | null {
    const item = this.getEquippedRelic();
    if (!item) return null;
    if (item.relicId) return item.relicId;
    if (item.isMjolnir || item.uniqueFindId === MJOLNIR_UNIQUE_ID) return 'mjolnir';
    return null;
  }

  public unsealRelic(id: string): boolean {
    const item = this.save.craftedWeapons.find((c) => c.id === id);
    if (!item || !isMythicRelicItem(item) || !item.sealed) return false;
    const relicId: MythicRelicId = item.relicId ?? 'mjolnir';
    const check = checkWieldCondition(item, this.buildWieldCheckContext(item.weaponType));
    if (!check.ok) {
      this.showBanner(`Not yet worthy — requires ${check.missing.join(', ')}`, 'danger', 3.4);
      return false;
    }
    item.sealed = false;
    item.awakened = true;
    item.origin = MYTHIC_RELIC_DEFS[relicId].originKnown;
    if (!this.save.awakenedRelicIds) this.save.awakenedRelicIds = [];
    if (!this.save.awakenedRelicIds.includes(relicId)) this.save.awakenedRelicIds.push(relicId);
    if (!this.save.claimedRelicIds) this.save.claimedRelicIds = [];
    if (!this.save.claimedRelicIds.includes(relicId)) this.save.claimedRelicIds.push(relicId);
    this.triggerRelicOmen(relicId);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private triggerRelicOmen(relicId: MythicRelicId): void {
    const def = MYTHIC_RELIC_DEFS[relicId];
    this.activeOmen = {
      relicId,
      name: def.name,
      title: def.title,
      omenText: def.omenTitle,
      color: def.omenColor,
      remaining: 2.8,
      duration: 2.8,
    };
    this.audio.playRelicOmen(relicId);
    this.addShake(relicId === 'mjolnir' || relicId === 'laevateinn' ? 0.55 : 0.25, 0.45);
    this.showBanner(`AWAKENED: ${def.name} — ${def.omenTitle}`, 'gold', 4.5);

    if (relicId === 'mjolnir') {
      const target = this.playerPos.clone().add(new THREE.Vector3(Math.sin(this.playerYaw) * 5, 0, Math.cos(this.playerYaw) * 5));
      const bolt = buildLightningBoltMesh(target.clone().add(new THREE.Vector3(0, 22, 0)), target);
      this.scene.add(bolt);
      this.lightningFxList.push({ group: bolt, life: 0.75 });
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0x38bdf8, 22, 8.5, 0.85);
    } else if (relicId === 'gungnir') {
      const ravens = buildOmenRavensGroup();
      ravens.group.position.copy(this.playerPos).add(new THREE.Vector3(-14, 12, -10));
      this.scene.add(ravens.group);
      this.omenFxList.push({ group: ravens.group, life: 2.8, maxLife: 2.8, kind: relicId, wings: ravens.wings });
    } else if (relicId === 'sumarbrander' || relicId === 'hofund') {
      const beam = buildOmenSunbeamMesh(relicId === 'sumarbrander' ? 0xfbbf24 : 0xf59e0b);
      beam.position.copy(this.playerPos).add(new THREE.Vector3(0, 14, 0));
      this.scene.add(beam);
      this.omenFxList.push({ group: beam, life: 2.6, maxLife: 2.6, kind: relicId });
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xfbbf24, 24, 7.5, 1.1);
    } else if (relicId === 'laevateinn') {
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xef4444, 30, 10, 1.0);
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 1.6, 0)), 0xff8c00, 18, 8.5, 0.9);
    } else if (relicId === 'bow_of_ullr') {
      this.spawnParticles(this.playerPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xbae6fd, 28, 7.0, 1.2);
    }
  }

  private buildActiveRelicHudState(): HudSnapshot['activeRelicState'] {
    const relicId = this.getEquippedRelicId();
    if (!relicId) {
      return {
        relicId: null,
        name: null,
        thrown: false,
        abilityCd: 0,
        autonomousTimer: 0,
        actionLabel: null,
        secondaryLabel: null,
      };
    }
    const def = MYTHIC_RELIC_DEFS[relicId];
    if (relicId === 'mjolnir') {
      return {
        relicId,
        name: def.name,
        thrown: Boolean(this.mjolnirThrown?.active),
        abilityCd: Math.max(0, Number(this.mjolnirLightningCd.toFixed(1))),
        autonomousTimer: 0,
        actionLabel: this.mjolnirThrown?.active ? 'Recall [T]' : 'Throw [T]',
        secondaryLabel: 'Bolt [L]',
      };
    }
    if (relicId === 'gungnir') {
      return {
        relicId,
        name: def.name,
        thrown: Boolean(this.mjolnirThrown?.active),
        abilityCd: 0,
        autonomousTimer: 0,
        actionLabel: this.mjolnirThrown?.active ? 'Recall [T]' : 'Homing Throw [T]',
        secondaryLabel: null,
      };
    }
    if (relicId === 'sumarbrander') {
      return {
        relicId,
        name: def.name,
        thrown: false,
        abilityCd: Math.max(0, Number(this.relicAbilityCd.toFixed(1))),
        autonomousTimer: Math.max(0, Number((this.autonomousBlade?.timer ?? 0).toFixed(1))),
        actionLabel: this.autonomousBlade ? 'Active' : 'Unleash Blade [T]',
        secondaryLabel: null,
      };
    }
    if (relicId === 'laevateinn') {
      return {
        relicId,
        name: def.name,
        thrown: false,
        abilityCd: Math.max(0, Number(this.relicAbilityCd.toFixed(1))),
        autonomousTimer: 0,
        actionLabel: 'Ember Dart [T]',
        secondaryLabel: null,
      };
    }
    return {
      relicId,
      name: def.name,
      thrown: false,
      abilityCd: 0,
      autonomousTimer: 0,
      actionLabel: null,
      secondaryLabel: null,
    };
  }

  public triggerActiveRelicSpecial(): void {
    const relicId = this.getEquippedRelicId();
    if (!relicId) return;
    if (relicId === 'mjolnir' || relicId === 'gungnir') {
      this.throwOrRecallMjolnir();
      return;
    }
    if (relicId === 'sumarbrander') {
      if (this.autonomousBlade) {
        this.showBanner('Sumarbrander is already unleashed!', 'neutral', 1.2);
        return;
      }
      if (this.relicAbilityCd > 0) {
        this.showBanner(`Sumarbrander recharging (${this.relicAbilityCd.toFixed(1)}s)`, 'neutral', 1.2);
        return;
      }
      const mesh = buildHoverBladeMesh(0xfbbf24);
      const pos = this.playerPos.clone().add(new THREE.Vector3(0, 1.8, 0));
      mesh.position.copy(pos);
      this.scene.add(mesh);
      this.autonomousBlade = { mesh, timer: 10.0, attackCd: 0.25, pos };
      this.relicAbilityCd = 16.0;
      this.audio.playRelicOmen('sumarbrander');
      this.showBanner('Sumarbrander flies forth to fight on its own!', 'gold', 2.2);
      this.emitHud();
      return;
    }
    if (relicId === 'laevateinn') {
      if (this.relicAbilityCd > 0) {
        this.showBanner(`Ember Dart recharging (${this.relicAbilityCd.toFixed(1)}s)`, 'neutral', 1.0);
        return;
      }
      this.relicAbilityCd = 1.6;
      this.camera.getWorldDirection(_vecA);
      const origin = this.playerPos.clone().add(new THREE.Vector3(0, 1.55, 0)).addScaledVector(_vecA, 0.8);
      this.spawnArrow(origin, _vecA.clone().normalize().multiplyScalar(38), 'player', 74, {
        gravity: 2.2,
        isPlayerShot: true,
        life: 2.4,
        isFireArrow: true,
        isEmberDart: true,
      });
      this.audio.playBowShot(0.95);
      this.spawnParticles(origin, 0xff4500, 10, 5.5, 0.45);
      this.emitHud();
    }
  }

  public isMjolnirEquipped(): boolean {
    return this.getEquippedRelicId() === 'mjolnir';
  }

  public triggerMjolnirLightning(): void {
    if (!this.isMjolnirEquipped()) return;
    if (this.mjolnirLightningCd > 0) {
      this.showBanner(`Lightning recharging (${this.mjolnirLightningCd.toFixed(1)}s)`, 'neutral', 1.2);
      return;
    }
    this.mjolnirLightningCd = MJOLNIR_LIGHTNING_COOLDOWN;
    const center = this.playerPos.clone().add(new THREE.Vector3(Math.sin(this.playerYaw) * 6, 0, Math.cos(this.playerYaw) * 6));
    const sky = center.clone().add(new THREE.Vector3(0, 18, 0));
    const bolt = buildLightningBoltMesh(sky, center);
    this.scene.add(bolt);
    this.lightningFxList.push({ group: bolt, life: 0.45 });
    this.addShake(0.6, 0.25);
    this.spawnParticles(center.clone().add(new THREE.Vector3(0, 1.0, 0)), 0x7dd3fc, 18, 9, 0.65);

    const { total: boltStats } = this.getEffectiveStats();
    const intMult = 1 + Math.max(0, boltStats.int - 10) * 0.025;
    let hits = 0;
    for (const u of this.units) {
      if (u.dead || u.faction === 'player') continue;
      if (u.pos.distanceTo(center) < 7.5) {
        this.damageUnit(u, Math.round(68 * intMult), new THREE.Vector3(0, 0.4, 0), 8, true, { armorPen: 0.8 });
        hits++;
      }
    }
    for (const a of this.animals) {
      if (a.dead) continue;
      if (a.pos.distanceTo(center) < 7.5) {
        this.damageAnimal(a, Math.round(68 * intMult), new THREE.Vector3(0, 0.4, 0));
        hits++;
      }
    }
    for (const cb of this.caveBeasts) {
      if (cb.dead) continue;
      if (cb.pos.distanceTo(center) < 8.5) {
        this.damageCaveBeast(cb, Math.round(85 * intMult), new THREE.Vector3(0, 0.4, 0), false);
        hits++;
      }
    }
    this.showBanner(`Mjölnir Lightning Strike! (${hits} hit)`, 'gold', 1.8);
    this.emitHud();
  }

  public throwOrRecallMjolnir(): void {
    const relicId = this.getEquippedRelicId();
    if (relicId !== 'mjolnir' && relicId !== 'gungnir') return;
    if (this.mjolnirThrown?.active) {
      this.mjolnirThrown.returning = true;
      this.showBanner(`Recalling ${MYTHIC_RELIC_DEFS[this.mjolnirThrown.relicKind].name}!`, 'gold', 1.2);
      this.emitHud();
      return;
    }
    const mesh = relicId === 'gungnir' ? buildGungnirMesh() : buildMjolnirMesh();
    const start = this.playerPos.clone().add(new THREE.Vector3(0, 1.5, 0));
    const dir = new THREE.Vector3(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw)).normalize();
    mesh.position.copy(start);
    this.scene.add(mesh);
    this.mjolnirThrown = {
      active: true,
      returning: false,
      relicKind: relicId,
      mesh,
      pos: start,
      dir,
      traveled: 0,
      hitIds: new Set(),
      pauseTimer: 0.25,
    };
    this.showBanner(`${MYTHIC_RELIC_DEFS[relicId].name} thrown — homing straight for its mark!`, 'gold', 1.6);
    this.emitHud();
  }

  private findNearestRelicTarget(fromPos: THREE.Vector3, maxDist: number, skipIds?: Set<number>): { id: number; pos: THREE.Vector3 } | null {
    let best: { id: number; pos: THREE.Vector3 } | null = null;
    let bestD = maxDist;
    if (this.inCave) {
      for (const cb of this.caveBeasts) {
        if (cb.dead || (skipIds && skipIds.has(cb.id))) continue;
        const d = cb.pos.distanceTo(fromPos);
        if (d < bestD) {
          bestD = d;
          best = { id: cb.id, pos: cb.pos.clone().add(new THREE.Vector3(0, cb.isBoss ? 2.0 : 1.3, 0)) };
        }
      }
    } else {
      for (const u of this.units) {
        if (u.dead || u.faction === 'player' || (skipIds && skipIds.has(u.id))) continue;
        const d = u.pos.distanceTo(fromPos);
        if (d < bestD) {
          bestD = d;
          best = { id: u.id, pos: u.pos.clone().add(new THREE.Vector3(0, 1.35, 0)) };
        }
      }
    }
    return best;
  }

  private updateMjolnirAndFx(dt: number): void {
    if (this.mjolnirLightningCd > 0) this.mjolnirLightningCd = Math.max(0, this.mjolnirLightningCd - dt);
    if (this.relicAbilityCd > 0) this.relicAbilityCd = Math.max(0, this.relicAbilityCd - dt);
    for (let i = this.lightningFxList.length - 1; i >= 0; i--) {
      this.lightningFxList[i].life -= dt;
      if (this.lightningFxList[i].life <= 0) {
        this.scene.remove(this.lightningFxList[i].group);
        this.disposeObject3D(this.lightningFxList[i].group);
        this.lightningFxList.splice(i, 1);
      }
    }
    if (this.mjolnirThrown?.active) {
      const m = this.mjolnirThrown;
      if (m.relicKind === 'mjolnir') m.mesh.rotation.x += dt * 18;
      else m.mesh.lookAt(m.pos.clone().add(m.dir));
      if (!m.returning) {
        // Homing curve guarantees Mjölnir & Gungnir never miss nearby targets
        const target = this.findNearestRelicTarget(m.pos, 26, m.hitIds);
        if (target) {
          const desired = target.pos.sub(m.pos).normalize();
          m.dir.lerp(desired, Math.min(1, dt * 10)).normalize();
        }
        if (m.traveled < 24) {
          const step = (m.relicKind === 'gungnir' ? 42 : 34) * dt;
          m.pos.addScaledVector(m.dir, step);
          m.traveled += step;
        } else {
          m.pauseTimer -= dt;
          if (m.pauseTimer <= 0) m.returning = true;
        }
      } else {
        const toPlayer = this.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)).sub(m.pos);
        const dist = toPlayer.length();
        if (dist < 1.8) {
          this.scene.remove(m.mesh);
          this.disposeObject3D(m.mesh);
          this.mjolnirThrown = null;
          this.audio.playAnvilHit(false);
          this.emitHud();
          return;
        }
        m.pos.addScaledVector(toPlayer.normalize(), 40 * dt);
      }
      m.mesh.position.copy(m.pos);
      for (const u of this.units) {
        if (u.dead || u.faction === 'player' || m.hitIds.has(u.id)) continue;
        if (u.pos.distanceTo(m.pos) < 2.4) {
          m.hitIds.add(u.id);
          this.damageUnit(u, m.relicKind === 'gungnir' ? 84 : 76, m.dir.clone(), 9, true, { armorPen: m.relicKind === 'gungnir' ? 1.0 : 0.75 });
          if (m.relicKind === 'gungnir') m.returning = true;
        }
      }
      for (const cb of this.caveBeasts) {
        if (cb.dead || m.hitIds.has(cb.id)) continue;
        if (cb.pos.distanceTo(m.pos) < (cb.isBoss ? 3.2 : 2.3)) {
          m.hitIds.add(cb.id);
          this.damageCaveBeast(cb, m.relicKind === 'gungnir' ? 96 : 88, m.dir.clone(), false);
          if (m.relicKind === 'gungnir') m.returning = true;
        }
      }
    }
  }

  private updateRelicSystems(dt: number): void {
    // Active world omen countdown
    if (this.activeOmen) {
      this.activeOmen.remaining -= dt;
      if (this.activeOmen.remaining <= 0) {
        this.activeOmen = null;
      }
    }
    // Animate transient 3D omen FX (ravens crossing sky, golden sunbeam fading)
    for (let i = this.omenFxList.length - 1; i >= 0; i--) {
      const fx = this.omenFxList[i];
      fx.life -= dt;
      if (fx.kind === 'gungnir') {
        fx.group.position.x += dt * 11;
        fx.group.position.z += dt * 5;
        if (fx.wings) {
          for (let w = 0; w < fx.wings.length; w++) {
            fx.wings[w].rotation.z = (w % 2 === 0 ? 1 : -1) * Math.sin(this.elapsed * 12 + w) * 0.6;
          }
        }
      } else if (fx.kind === 'sumarbrander' || fx.kind === 'hofund') {
        const mesh = fx.group as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, (fx.life / fx.maxLife) * 0.42);
      }
      if (fx.life <= 0) {
        this.scene.remove(fx.group);
        this.disposeObject3D(fx.group);
        this.omenFxList.splice(i, 1);
      }
    }
    // Autonomous Sumarbrander blade hovering & slashing nearby enemies
    if (this.autonomousBlade) {
      const ab = this.autonomousBlade;
      ab.timer -= dt;
      ab.attackCd -= dt;
      const target = this.findNearestRelicTarget(this.playerPos, 18);
      const orbitPos = this.playerPos.clone().add(new THREE.Vector3(Math.cos(this.elapsed * 3.0) * 2.2, 1.85 + Math.sin(this.elapsed * 4.5) * 0.25, Math.sin(this.elapsed * 3.0) * 2.2));
      const dest = target ? target.pos.clone().add(new THREE.Vector3(0, 0.2, 0)) : orbitPos;
      ab.pos.lerp(dest, Math.min(1, dt * 8.5));
      ab.mesh.position.copy(ab.pos);
      ab.mesh.rotation.y += dt * 10;
      if (target && ab.attackCd <= 0 && ab.pos.distanceTo(target.pos) < 2.2) {
        ab.attackCd = 0.72;
        if (this.inCave) {
          const cb = this.caveBeasts.find((b) => b.id === target.id && !b.dead);
          if (cb) this.damageCaveBeast(cb, 52, new THREE.Vector3(0, 0.2, 0), false);
        } else {
          const u = this.units.find((x) => x.id === target.id && !x.dead);
          if (u) this.damageUnit(u, 48, new THREE.Vector3(0, 0.2, 0), 4, false, { armorPen: 0.45 });
        }
        this.spawnParticles(ab.pos.clone(), 0xfbbf24, 6, 4.5, 0.4);
      }
      if (ab.timer <= 0) {
        this.scene.remove(ab.mesh);
        this.disposeObject3D(ab.mesh);
        this.autonomousBlade = null;
      }
    }
    // Hofund Watchful Sight highlights nearby enemies & cave beasts through fog/walls
    if (this.getEquippedRelicId() === 'hofund') {
      this.hofundPulseTimer -= dt;
      if (this.hofundPulseTimer <= 0) {
        this.hofundPulseTimer = 0.55;
        if (this.inCave) {
          for (const cb of this.caveBeasts) {
            if (!cb.dead) this.spawnParticles(cb.pos.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xfbbf24, 2, 1.5, 0.5);
          }
        } else {
          for (const u of this.units) {
            if (!u.dead && u.faction !== 'player' && u.pos.distanceTo(this.playerPos) < 42) {
              this.spawnParticles(u.pos.clone().add(new THREE.Vector3(0, 2.3, 0)), 0xfbbf24, 2, 1.4, 0.5);
            }
          }
        }
      }
    }
  }

  public mergeItem(recipeId: MergeRecipeId): boolean {
    const inv = this.save.inventory;
    if (recipeId === 'fire_torch') {
      if ((inv.wood ?? 0) < 1 || (this.save.oilCount ?? 0) < 1 || (this.save.clothCount ?? 0) < 1) {
        this.showBanner('Need 1 Timber + 1 Oil + 1 Cloth to craft a Fire Torch', 'danger', 2.4);
        return false;
      }
      inv.wood -= 1;
      this.save.oilCount = (this.save.oilCount ?? 0) - 1;
      this.save.clothCount = (this.save.clothCount ?? 0) - 1;
      this.save.litTorches = (this.save.litTorches ?? 0) + 1;
      this.save.torchLitTimer = 180;
      this.showBanner('Crafted a lit Fire Torch! Equip it from the Weapon Wheel to light up the night.', 'gold', 3.0);
    } else if (recipeId === 'animal_oil') {
      if ((inv.meat ?? 0) < 1) {
        this.showBanner('Need 1 Meat to render Oil', 'danger', 2.2);
        return false;
      }
      this.consumeAnyMeat(1);
      this.save.oilCount = (this.save.oilCount ?? 0) + 2;
      this.showBanner('Rendered +2 Oil!', 'gold', 2.0);
    } else if (recipeId === 'cloth_rag') {
      if ((inv.hides ?? 0) < 1) {
        this.showBanner('Need 1 Hide to make Cloth Rags', 'danger', 2.2);
        return false;
      }
      inv.hides -= 1;
      this.save.clothCount = (this.save.clothCount ?? 0) + 2;
      this.showBanner('Crafted +2 Cloth Rags!', 'gold', 2.0);
    } else if (recipeId === 'smelt_mithril_steel') {
      if ((inv.ore ?? 0) < 2 || (this.save.mithrilOre ?? 0) < 2) {
        this.showBanner('Need 2 Iron Ore + 2 Mithril Ore', 'danger', 2.4);
        return false;
      }
      inv.ore -= 2;
      this.save.mithrilOre = (this.save.mithrilOre ?? 0) - 2;
      this.save.mithrilSteelAlloy = (this.save.mithrilSteelAlloy ?? 0) + 1;
      this.showBanner('Smelted +1 Mithril-Steel Alloy! Temper forged weapons at Blacksmith.', 'gold', 3.0);
    } else if (recipeId === 'smelt_adamant_mithril') {
      if ((this.save.mithrilOre ?? 0) < 2 || (this.save.adamantiumOre ?? 0) < 2) {
        this.showBanner('Need 2 Mithril + 2 Adamantium Ore', 'danger', 2.4);
        return false;
      }
      this.save.mithrilOre = (this.save.mithrilOre ?? 0) - 2;
      this.save.adamantiumOre = (this.save.adamantiumOre ?? 0) - 2;
      this.save.adamantMithrilAlloy = (this.save.adamantMithrilAlloy ?? 0) + 1;
      this.showBanner('Smelted +1 Adamant-Mithril Alloy!', 'gold', 3.0);
    } else if (recipeId === 'smelt_lunar_adamant') {
      if ((this.save.adamantiumOre ?? 0) < 1 || (this.save.moonOre ?? 0) < 1) {
        this.showBanner('Need 1 Adamantium + 1 Moon Ore (from Moonlight Golem)', 'danger', 2.6);
        return false;
      }
      this.save.adamantiumOre = (this.save.adamantiumOre ?? 0) - 1;
      this.save.moonOre = (this.save.moonOre ?? 0) - 1;
      this.save.lunarAdamantAlloy = (this.save.lunarAdamantAlloy ?? 0) + 1;
      this.showBanner('Smelted +1 Lunar-Adamant Alloy! Peak hybrid metal!', 'gold', 3.2);
    } else if (recipeId === 'craft_iron_arrows') {
      if ((inv.ore ?? 0) < 1 || (inv.wood ?? 0) < 1) {
        this.showBanner('Need 1 Iron Ore + 1 Timber', 'danger', 2.2);
        return false;
      }
      inv.ore -= 1;
      inv.wood -= 1;
      if (!this.save.specialArrows) this.save.specialArrows = {};
      this.save.specialArrows.iron = (this.save.specialArrows.iron ?? 0) + 8;
      this.showBanner('Crafted +8 Iron Arrows (1.35× dmg)!', 'gold', 2.4);
    } else if (recipeId === 'craft_mithril_arrows') {
      if ((this.save.mithrilOre ?? 0) < 1 || (inv.wood ?? 0) < 1) {
        this.showBanner('Need 1 Mithril Ore + 1 Timber', 'danger', 2.2);
        return false;
      }
      this.save.mithrilOre = (this.save.mithrilOre ?? 0) - 1;
      inv.wood -= 1;
      if (!this.save.specialArrows) this.save.specialArrows = {};
      this.save.specialArrows.mithril = (this.save.specialArrows.mithril ?? 0) + 8;
      this.showBanner('Crafted +8 Mithril Arrows (1.75× dmg)!', 'gold', 2.4);
    } else if (recipeId === 'craft_adamant_arrows') {
      if ((this.save.adamantiumOre ?? 0) < 1 || (inv.wood ?? 0) < 1) {
        this.showBanner('Need 1 Adamantium Ore + 1 Timber', 'danger', 2.2);
        return false;
      }
      this.save.adamantiumOre = (this.save.adamantiumOre ?? 0) - 1;
      inv.wood -= 1;
      if (!this.save.specialArrows) this.save.specialArrows = {};
      this.save.specialArrows.adamant = (this.save.specialArrows.adamant ?? 0) + 8;
      this.showBanner('Crafted +8 Adamant Arrows (2.2× dmg)!', 'gold', 2.4);
    } else if (recipeId === 'craft_lunar_arrows') {
      if ((this.save.moonOre ?? 0) < 1 || (inv.wood ?? 0) < 1) {
        this.showBanner('Need 1 Moon Ore + 1 Timber', 'danger', 2.2);
        return false;
      }
      this.save.moonOre = (this.save.moonOre ?? 0) - 1;
      inv.wood -= 1;
      if (!this.save.specialArrows) this.save.specialArrows = {};
      this.save.specialArrows.lunar = (this.save.specialArrows.lunar ?? 0) + 10;
      this.showBanner('Crafted +10 Lunar Arrows (2.8× dmg)!', 'gold', 2.6);
    } else if (recipeId === 'craft_ice_arrows') {
      if ((this.save.frostCrystal ?? 0) < 1 || (inv.wood ?? 0) < 1) {
        this.showBanner('Need 1 Frost Crystal + 1 Timber', 'danger', 2.2);
        return false;
      }
      this.save.frostCrystal = (this.save.frostCrystal ?? 0) - 1;
      inv.wood -= 1;
      if (!this.save.specialArrows) this.save.specialArrows = {};
      this.save.specialArrows.ice = (this.save.specialArrows.ice ?? 0) + 8;
      this.showBanner('Crafted +8 Ice Arrows! Freeze foes & shatter in melee!', 'gold', 2.8);
    } else {
      return false;
    }
    this.audio.playAnvilHit(true);
    this.persistSave();
    this.emitHud();
    return true;
  }

  private getTorchGroundY(x: number, z: number): number {
    if (this.insideHouse || this.inCave) return this.playerPos.y;
    const isl = this.islands.find((i) => i.def.id === this.activeIslandId) ?? this.islands[0];
    if (isl) return walkSurfaceHeightAt(isl.def, x, z);
    return this.playerPos.y;
  }

  private ensureEntityFlame(
    entity: { burnFlame?: EntityFlameRig },
    parent: THREE.Object3D,
    yOffset: number,
    scale: number,
    withLight = false,
  ): EntityFlameRig {
    if (!entity.burnFlame) {
      const rig = buildEntityFlameGroup(scale, withLight);
      rig.group.position.set(0, yOffset, 0);
      parent.add(rig.group);
      entity.burnFlame = rig;
    }
    return entity.burnFlame;
  }

  private getTorchZoneKey(): string {
    if (this.insideHouse) return 'house';
    if (this.insideEarlHall) return 'earl_hall';
    if (this.insideTavern) return 'tavern';
    if (this.inCave) return `cave_${this.caveLayerIndex}`;
    return this.activeIslandId ?? 'skagen';
  }

  public togglePlantTorch(): void {
    if (this.holdingTorch === 'none') {
      this.showBanner('Hold a Fire Torch first (from the Weapon Wheel).', 'neutral', 2.2);
      return;
    }
    if (this.torchPlanted) {
      this.torchPlanted = false;
      this.audio.playArrowStick();
      this.showBanner('Picked up your Fire Torch.', 'neutral', 1.8);
      this.emitHud();
      return;
    }
    if (this.mode !== 'land') {
      this.showBanner('You can only plant a torch on land.', 'neutral', 2.0);
      return;
    }
    this.plantTorchInGround(false);
    this.emitHud();
  }

  private plantTorchInGround(silent = false): void {
    if (!this.torchMeshRig) {
      this.torchMeshRig = buildFireTorchMesh();
      this.scene.add(this.torchMeshRig.group);
    }
    this.camera.getWorldDirection(_vecA);
    _vecA.y = 0;
    if (_vecA.lengthSq() < 0.0001) _vecA.set(0, 0, -1);
    _vecA.normalize();
    // Place slightly ahead and left of player so the flame is clearly visible on the floor
    const sideX = _vecA.z;
    const sideZ = -_vecA.x;
    const px = this.playerPos.x + _vecA.x * 1.18 + sideX * 0.28;
    const pz = this.playerPos.z + _vecA.z * 1.18 + sideZ * 0.28;
    const py = this.getTorchGroundY(px, pz);
    this.plantedTorchPos.set(px, py, pz);
    this.plantedTorchYaw = this.playerYaw;
    this.plantedTorchZone = this.getTorchZoneKey();
    this.torchPlanted = true;
    this.torchMeshRig.group.visible = true;
    this.torchMeshRig.group.scale.setScalar(1.12);
    this.torchMeshRig.group.position.set(px, py - 0.06, pz);
    this.torchMeshRig.group.rotation.set(0.08, this.plantedTorchYaw, -0.07);
    this.torchMeshRig.setLit(this.holdingTorch === 'lit');
    if (!silent) {
      this.audio.playArrowStick();
      this.spawnParticles(new THREE.Vector3(px, py + 0.1, pz), 0x8a6d4b, 6, 2.4, 0.4);
      this.showBanner('Torch stuck on the floor — it stays there until you pick it up!', 'gold', 2.8);
    }
  }

  public toggleHoldTorch(): void {
    if (this.holdingTorch !== 'none') {
      this.holdingTorch = 'none';
      this.torchPlanted = false;
      this.arrowIgnitingTimer = 0;
      if (this.torchMeshRig) {
        this.torchMeshRig.group.visible = false;
        this.torchMeshRig.setLit(false);
      }
      this.emitHud();
      return;
    }
    if ((this.save.litTorches ?? 0) > 0) {
      this.holdingTorch = 'lit';
      if ((this.save.torchLitTimer ?? 0) <= 0) this.save.torchLitTimer = 180;
    } else if ((this.save.unlitTorches ?? 0) > 0) {
      if (this.isNearFireSource()) {
        this.save.unlitTorches = Math.max(0, (this.save.unlitTorches ?? 0) - 1);
        this.save.litTorches = (this.save.litTorches ?? 0) + 1;
        this.save.torchLitTimer = 180;
        this.holdingTorch = 'lit';
        this.showBanner('Torch lit! Tap Plant Torch anytime to stick it in the floor.', 'gold', 2.6);
      } else {
        this.holdingTorch = 'unlit';
      }
    } else {
      this.showBanner('No Fire Torch — craft one from Weapon Wheel → Craft / Merge!', 'neutral', 2.8);
      return;
    }
    if (!this.torchMeshRig) {
      this.torchMeshRig = buildFireTorchMesh();
      this.scene.add(this.torchMeshRig.group);
    }
    this.torchMeshRig.group.visible = true;
    this.torchMeshRig.setLit(this.holdingTorch === 'lit');
    this.emitHud();
  }

  public isNearFireSource(): boolean {
    if (
      this.torchPlanted &&
      this.holdingTorch === 'lit' &&
      this.getTorchZoneKey() === this.plantedTorchZone &&
      this.playerPos.distanceTo(this.plantedTorchPos) < 4.8
    ) {
      return true;
    }
    if (this.insideHouse) return true;
    if (this.activeIslandId === 'skagen') {
      if (this.playerPos.distanceTo(this.homesteadCampfirePos) < 5.5) return true;
      if (this.playerPos.distanceTo(this.smithPos) < 6.0) return true;
      for (const p of this.streetTorchPositions) {
        if (this.playerPos.distanceTo(p) < 4.5) return true;
      }
    }
    if (this.inCave && this.caveChamber) return true;
    return false;
  }

  public lightTorchAtSource(): void {
    if ((this.save.unlitTorches ?? 0) <= 0 && this.holdingTorch !== 'unlit') {
      this.showBanner('Craft an unlit Fire Torch in Weapon Wheel → Craft / Merge first!', 'neutral', 2.5);
      return;
    }
    if (!this.isNearFireSource()) {
      this.showBanner('Move near a street lamp, campfire, hearth, or forge fire to ignite!', 'neutral', 2.6);
      return;
    }
    if ((this.save.unlitTorches ?? 0) > 0) {
      this.save.unlitTorches = Math.max(0, (this.save.unlitTorches ?? 0) - 1);
      this.save.litTorches = (this.save.litTorches ?? 0) + 1;
    }
    this.save.torchLitTimer = 180;
    this.holdingTorch = 'lit';
    if (!this.torchMeshRig) {
      this.torchMeshRig = buildFireTorchMesh();
      this.scene.add(this.torchMeshRig.group);
    }
    this.torchMeshRig.group.visible = true;
    this.torchMeshRig.setLit(true);
    this.audio.playBellows();
    this.showBanner('Fire Torch ignited! Tap Plant Torch anytime to stick it in the floor.', 'gold', 2.8);
    this.persistSave();
    this.emitHud();
  }

  public igniteEquippedArrow(): void {
    if (this.holdingTorch !== 'lit' && !this.isNearFireSource()) {
      this.showBanner('Equip a lit Fire Torch or stand near fire to ignite arrows!', 'neutral', 2.5);
      return;
    }
    if ((this.save.inventory.arrows ?? 0) <= 0) {
      this.showBanner('No arrows left to ignite!', 'danger', 2.0);
      return;
    }
    if (this.arrowIgnited || this.arrowIgnitingTimer > 0) return;
    this.arrowIgnitingTimer = this.arrowIgnitingDuration;
    this.audio.playBellows();
    this.showBanner('Dipping arrowhead into the flame...', 'gold', 1.4);
    this.emitHud();
  }

  private spawnBurningTargetFlame(pos: THREE.Vector3): void {
    const flameRig = buildEntityFlameGroup(1.15, true);
    flameRig.group.position.copy(pos).add(new THREE.Vector3(0, -0.1, 0));
    flameRig.setVisible(true);
    this.scene.add(flameRig.group);
    this.burningTargets.push({ pos: pos.clone(), timer: 10.0, flameRig });
  }

  private updateTorchAndBurning(dt: number): void {
    if (this.arrowIgnitingTimer > 0) {
      this.arrowIgnitingTimer = Math.max(0, this.arrowIgnitingTimer - dt);
      if (this.weapon === 'bow' && this.fpvHands.bowArrow.visible && Math.random() < dt * 22) {
        this.fpvHands.bowArrowFlame.group.getWorldPosition(_vecTmp);
        this.spawnParticles(_vecTmp.clone(), 0xff8c1a, 1, 2.0, 0.35);
      }
      if (this.arrowIgnitingTimer <= 0) {
        if (this.weapon === 'bow' && (this.save.inventory.arrows ?? 0) > 0) {
          this.arrowIgnited = true;
          this.fpvHands.bowArrowFlame.setVisible(true);
          this.audio.playBellows();
          this.showBanner('Arrow ignited! Shoot to set enemies & animals ablaze (2.2× DMG).', 'gold', 2.4);
        }
        this.emitHud();
      }
    }

    if (this.thrownSpear?.lodged) {
      const sameZone = this.mode === 'land' && this.getTorchZoneKey() === this.thrownSpear.zone;
      if (this.thrownSpear.mesh) this.thrownSpear.mesh.visible = sameZone;
      if (this.thrownSpear.glowRing) this.thrownSpear.glowRing.visible = sameZone;
      this.thrownSpear.age += dt;
    }

    if (this.holdingTorch !== 'none' && this.torchMeshRig) {
      if (this.torchPlanted) {
        // Stay anchored permanently where the player stuck it on the floor — never follow them!
        const inSameZone = this.mode === 'land' && this.getTorchZoneKey() === this.plantedTorchZone;
        this.torchMeshRig.group.visible = inSameZone;
        if (inSameZone) {
          this.torchMeshRig.group.scale.setScalar(1.12);
          this.torchMeshRig.group.position.set(this.plantedTorchPos.x, this.plantedTorchPos.y - 0.06, this.plantedTorchPos.z);
          this.torchMeshRig.group.rotation.set(0.08, this.plantedTorchYaw, -0.07);
        }
      } else {
        // Responsive camera-space framing so BOTH shaft and roaring flame stay clearly visible on mobile portrait & desktop
        const isPortrait = this.camera.aspect < 1.0;
        const fwd = _vecA.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
        const right = _vecB.set(1, 0, 0).applyQuaternion(this.camera.quaternion).normalize();
        const up = _vecC.set(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();
        const bob = Math.sin(this.elapsed * 3.1) * 0.008;

        // Animated sweeping torch attack arc + blazing flame trail
        let swR = 0;
        let swU = 0;
        let swF = 0;
        let swRotX = 0;
        let swRotZ = 0;
        let flareBoost = 1.0;
        let showTorchArc = false;
        if (this.torchSwingAnim > 0) {
          const p = 1 - this.torchSwingAnim;
          const dir = this.torchComboDir;
          if (p < 0.22) {
            const t = p / 0.22;
            const e = 1 - Math.pow(1 - t, 3);
            swR = -dir * e * 0.16;
            swU = e * 0.14;
            swF = -e * 0.08;
            swRotX = -e * 0.22;
            swRotZ = dir * e * 0.45;
          } else if (p < 0.58) {
            const t = (p - 0.22) / 0.36;
            const e = 1 - Math.pow(1 - t, 3);
            swR = THREE.MathUtils.lerp(-dir * 0.16, dir * 0.42, e);
            swU = THREE.MathUtils.lerp(0.14, -0.06, e);
            swF = THREE.MathUtils.lerp(-0.08, 0.28, Math.sin(e * Math.PI));
            swRotX = THREE.MathUtils.lerp(-0.22, -1.08, e);
            swRotZ = THREE.MathUtils.lerp(dir * 0.45, -dir * 0.92, e);
            flareBoost = 1.0 + Math.sin(t * Math.PI) * 0.95;
            if (this.holdingTorch === 'lit') {
              showTorchArc = true;
              const fade = Math.sin(t * Math.PI);
              this.fpvHands.torchTrailMat.opacity = fade * 0.95;
              this.fpvHands.torchTrail.scale.set(dir > 0 ? 1 : -1, 1, 1);
              this.fpvHands.torchTrail.position.set(0, -0.02, -0.80);
              this.fpvHands.torchTrail.rotation.set(0.24, 0, dir * (0.95 - t * 1.45));
            }
          } else {
            const t = (p - 0.58) / 0.42;
            const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            swR = THREE.MathUtils.lerp(dir * 0.42, 0, e);
            swU = THREE.MathUtils.lerp(-0.06, 0, e);
            swRotX = THREE.MathUtils.lerp(-1.08, 0, e);
            swRotZ = THREE.MathUtils.lerp(-dir * 0.92, 0, e);
          }
        }
        if (this.fpvHands) {
          this.fpvHands.torchTrail.visible = showTorchArc;
        }

        this.torchMeshRig.group.visible = true;
        this.torchMeshRig.group.scale.setScalar((isPortrait ? 0.36 : 0.42) * (1 + (flareBoost - 1) * 0.12));
        this.torchMeshRig.group.position
          .copy(this.camera.position)
          .addScaledVector(fwd, 0.72 + swF)
          .addScaledVector(right, (isPortrait ? -0.105 : -0.24) + swR)
          .addScaledVector(up, (isPortrait ? -0.34 : -0.36) + bob + swU);
        this.torchMeshRig.group.quaternion.copy(this.camera.quaternion);
        this.torchMeshRig.group.rotateX(0.2 + swRotX);
        this.torchMeshRig.group.rotateZ(-0.14 + swRotZ);

        if (this.holdingTorch === 'lit' && this.torchSwingAnim > 0.35 && this.torchSwingAnim < 0.82 && Math.random() < dt * 36) {
          this.torchMeshRig.flameRig.group.getWorldPosition(_vecTmp);
          this.spawnParticles(_vecTmp.clone(), 0xff8c1a, 2, 2.2, 0.38);
        }
        this.torchMeshRig.light.intensity = this.holdingTorch === 'lit' ? 5.6 * flareBoost : 0;
      }

      if (this.holdingTorch === 'lit') {
        const torchVisibleNow = this.torchMeshRig.group.visible;
        if (torchVisibleNow) {
          const swingBoost = this.torchSwingAnim > 0 ? 1.0 + Math.sin((1 - this.torchSwingAnim) * Math.PI) * 0.65 : 1.0;
          this.torchMeshRig.animate(this.elapsed, (this.torchPlanted ? 1.12 : 0.95) * swingBoost);
          if (Math.random() < dt * (this.torchPlanted ? 11 : 6)) {
            this.torchMeshRig.flameRig.group.getWorldPosition(_vecTmp);
            this.spawnParticles(_vecTmp.clone(), 0xff8c1a, 1, this.torchPlanted ? 2.1 : 1.1, 0.38);
          }
        } else {
          this.torchMeshRig.light.intensity = 0;
        }
        this.save.torchLitTimer = Math.max(0, (this.save.torchLitTimer ?? 0) - dt);
        if (this.save.torchLitTimer <= 0) {
          this.save.litTorches = Math.max(0, (this.save.litTorches ?? 0) - 1);
          this.holdingTorch = 'none';
          this.torchPlanted = false;
          this.torchMeshRig.group.visible = false;
          this.torchMeshRig.setLit(false);
          if (this.fpvHands) this.fpvHands.torchTrail.visible = false;
          this.showBanner('Your Fire Torch burned out.', 'neutral', 2.2);
          this.emitHud();
        }
      } else if (this.torchMeshRig.light) {
        this.torchMeshRig.light.intensity = 0;
      }
    } else if (this.fpvHands?.torchTrail.visible) {
      this.fpvHands.torchTrail.visible = false;
    }

    for (let i = this.burningTargets.length - 1; i >= 0; i--) {
      const bt = this.burningTargets[i];
      bt.timer -= dt;
      bt.flameRig.animate(this.elapsed + i * 1.1);
      if (Math.random() < dt * 7) {
        this.spawnParticles(bt.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.25, 0.45, (Math.random() - 0.5) * 0.25)), 0xff7b29, 2, 2.5, 0.5);
      }
      if (bt.timer <= 0) {
        bt.flameRig.setVisible(false);
        this.scene.remove(bt.flameRig.group);
        this.burningTargets.splice(i, 1);
      }
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerCancelBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    this.renderer.domElement.removeEventListener('contextmenu', this.onContextMenuBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.disposeStreamedTown();
    this.moonTex?.dispose();
    this.textures.dispose();
    this.particleGeo.dispose();
    this.arrowGeo.dispose();
    this.arrowMat.dispose();
    this.arrowTipGeo.dispose();
    this.arrowTipMat.dispose();
    this.arrowFletchGeo.dispose();
    this.arrowFletchMat.dispose();
    this.arrowFletchAccentMat.dispose();
    this.arrowTrailGeo.dispose();
    this.arrowTrailMat.dispose();
    this.bloodDecalGeo.dispose();
    this.bloodDecalMat.dispose();
    this.bloodBrightMat.dispose();
    this.bloodDarkMat.dispose();
    this.sparkMat.dispose();
    for (const mat of this.particleMats.values()) mat.dispose();
    this.particleMats.clear();
    for (const pl of this.dynamicPointLights) pl.dispose();
    this.dynamicPointLights = [];
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }

  // ---- GIANT GOLDEN EAGLE EVENT, EAGLE POST & BIRD'S-EYE FLIGHT SIMULATOR ----
  private getEaglePerchGroundAnchor(): THREE.Vector3 {
    if (this.save.eaglePostBuilt) return this.eaglePostPos;
    return this.safeHousePos;
  }

  private getEaglePerchTopPos(): THREE.Vector3 {
    if (this.save.eaglePostBuilt) {
      return new THREE.Vector3(this.eaglePostPos.x, this.eaglePostPos.y + 4.42, this.eaglePostPos.z);
    }
    const skagen = this.islands.find((i) => i.def.id === 'skagen')?.def;
    const roofBase = skagen ? islandHeightAt(skagen, -95, 18) : 2.0;
    return new THREE.Vector3(-95, roofBase + 6.3, 18);
  }

  private getEagleBoarDropPos(): THREE.Vector3 {
    const skagen = this.islands.find((i) => i.def.id === 'skagen')?.def;
    if (this.save.eaglePostBuilt) {
      const bx = this.eaglePostPos.x + 1.8;
      const bz = this.eaglePostPos.z - 1.4;
      return new THREE.Vector3(bx, skagen ? islandHeightAt(skagen, bx, bz) : this.eaglePostPos.y, bz);
    }
    const bx = -86.5;
    const bz = 18;
    return new THREE.Vector3(bx, skagen ? islandHeightAt(skagen, bx, bz) : this.safeHousePos.y, bz);
  }

  private syncEagleVisuals(): void {
    const ev = this.save.eagleEventState ?? 'locked';
    const status = this.save.eagleStatus ?? 'perched';
    if (this.eaglePostMesh) this.eaglePostMesh.visible = Boolean(this.save.eaglePostBuilt);
    if (this.injuredEagleRig) {
      this.injuredEagleRig.group.visible = ev === 'spawned' && this.activeIslandId === 'skagen';
    }
    if (this.companionEagleRig) {
      if (this.eagleInFlight) {
        this.companionEagleRig.group.visible = true;
      } else if (this.eagleDepartingTimer > 0) {
        this.companionEagleRig.group.visible = true;
      } else if (ev === 'returned' && status === 'perched' && this.activeIslandId === 'skagen') {
        this.companionEagleRig.group.visible = true;
        this.companionEagleRig.group.position.copy(this.getEaglePerchTopPos());
        this.companionEagleRig.group.rotation.set(0, Math.PI * 0.4, 0);
        this.companionEagleRig.wingL.rotation.set(0.24, -0.18, 1.02);
        this.companionEagleRig.wingR.rotation.set(0.24, 0.18, -1.02);
        this.companionEagleRig.carriedPrey.visible = false;
      } else {
        this.companionEagleRig.group.visible = false;
      }
    }
    if (this.eagleBoarMesh) {
      this.eagleBoarMesh.visible = Boolean(this.save.eagleGiftPending && this.activeIslandId === 'skagen');
      if (this.eagleBoarMesh.visible) {
        this.eagleBoarMesh.position.copy(this.getEagleBoarDropPos());
      }
    }
  }

  public tendInjuredEagle(): void {
    if (this.save.eagleEventState !== 'spawned') return;
    let healNote = 'with clean water & gentle care';
    if ((this.save.inventory.meat ?? 0) > 0) {
      this.save.inventory.meat = Math.max(0, (this.save.inventory.meat ?? 0) - 1);
      this.save.eagleBond = (this.save.eagleBond ?? 0) + 15;
      healNote = 'with raw meat & gentle care (+15 Bond)';
    } else {
      this.save.eagleBond = (this.save.eagleBond ?? 0) + 8;
    }
    this.save.eagleEventState = 'saved';
    this.save.eagleSavedDay = this.save.totalDaysPassed ?? 1;
    this.save.eagleStatus = 'hunting';
    this.save.eagleReturnDay = (this.save.totalDaysPassed ?? 1) + EAGLE_HUNT_DAYS;
    this.save.reputation = (this.save.reputation ?? 0) + 50;
    this.eagleDepartingTimer = 4.2;
    this.eagleDepartingStart.copy(this.eagleClearingPos).add(new THREE.Vector3(0, 0.5, 0));
    this.audio.playEagleCry();
    this.audio.playWingbeat();
    this.spawnParticles(this.eagleClearingPos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xfbbf24, 18, 6.5, 0.9);
    this.showBanner(`Saved the Giant Golden Eagle ${healNote}! It remembers your kindness and flies into the wild (+50 Rep).`, 'gold', 5.2);
    this.syncEagleVisuals();
    this.persistSave();
    this.emitHud();
  }

  public harvestEagleBoar(): void {
    if (!this.save.eagleGiftPending) return;
    this.save.eagleGiftPending = false;
    this.save.inventory.meat = (this.save.inventory.meat ?? 0) + 5;
    this.save.inventory.hides = (this.save.inventory.hides ?? 0) + 3;
    this.save.oilCount = (this.save.oilCount ?? 0) + 2;
    this.save.gold += 45;
    this.audio.playCoin();
    this.spawnParticles(this.getEagleBoarDropPos().add(new THREE.Vector3(0, 0.6, 0)), 0xfbbf24, 14, 5.5, 0.75);
    this.showBanner('Harvested Whole Wild Boar gift! +5 Meat, +3 Hide, +2 Oil, +45g (Tusks)', 'gold', 4.0);
    this.syncEagleVisuals();
    this.persistSave();
    this.emitHud();
  }

  public buildEaglePost(): boolean {
    if (this.save.eaglePostBuilt) return false;
    if (this.save.eagleEventState !== 'returned') {
      this.showBanner('Wait until the Giant Golden Eagle returns and lands on your roof before building its post.', 'neutral', 3.4);
      return false;
    }
    const inv = this.save.inventory;
    if (
      this.save.gold < EAGLE_POST_COST.gold ||
      (inv.wood ?? 0) < EAGLE_POST_COST.wood ||
      (this.save.clothCount ?? 0) < EAGLE_POST_COST.cloth ||
      (inv.ore ?? 0) < EAGLE_POST_COST.ore
    ) {
      this.showBanner(
        `Need ${EAGLE_POST_COST.gold}g, ${EAGLE_POST_COST.wood} Timber, ${EAGLE_POST_COST.cloth} Cloth & ${EAGLE_POST_COST.ore} Ore to build Eagle Post.`,
        'danger',
        3.4,
      );
      return false;
    }
    this.save.gold -= EAGLE_POST_COST.gold;
    inv.wood = Math.max(0, (inv.wood ?? 0) - EAGLE_POST_COST.wood);
    this.save.clothCount = Math.max(0, (this.save.clothCount ?? 0) - EAGLE_POST_COST.cloth);
    inv.ore = Math.max(0, (inv.ore ?? 0) - EAGLE_POST_COST.ore);
    this.save.eaglePostBuilt = true;
    this.audio.playAnvilHit(true);
    this.spawnParticles(this.eaglePostPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xfbbf24, 18, 6.5, 0.9);
    this.showBanner('Built the Viking Eagle Post! Your Giant Golden Eagle will perch here.', 'gold', 3.8);
    this.syncEagleVisuals();
    this.persistSave();
    this.emitHud();
    return true;
  }

  public openEagleMenu(): void {
    if (this.save.eagleEventState !== 'returned' && !this.save.eaglePostBuilt) return;
    this.eagleMenuOpen = true;
    this.emitHud();
  }

  public closeEagleMenu(): void {
    this.eagleMenuOpen = false;
    this.emitHud();
  }

  public feedAndTendEagle(): void {
    if ((this.save.inventory.meat ?? 0) > 0) {
      this.save.inventory.meat = Math.max(0, (this.save.inventory.meat ?? 0) - 1);
      this.save.eagleBond = (this.save.eagleBond ?? 0) + 10;
      this.showBanner(`Fed your Giant Golden Eagle! Bond +10 (${this.save.eagleBond})`, 'gold', 2.6);
    } else {
      this.save.eagleBond = (this.save.eagleBond ?? 0) + 5;
      this.showBanner(`Gently tended the Golden Eagle! Bond +5 (${this.save.eagleBond})`, 'gold', 2.6);
    }
    this.audio.playEagleCry();
    this.spawnParticles(this.getEaglePerchTopPos(), 0xfbbf24, 12, 5.0, 0.7);
    this.persistSave();
    this.emitHud();
  }

  public sendEagleOnHunt(): void {
    if (this.save.eagleStatus === 'hunting' || this.save.eagleEventState !== 'returned') return;
    this.eagleMenuOpen = false;
    this.save.eagleStatus = 'hunting';
    this.save.eagleReturnDay = (this.save.totalDaysPassed ?? 1) + EAGLE_HUNT_DAYS;
    this.eagleReturnToastShown = false;
    this.eagleDepartingTimer = 4.0;
    this.eagleDepartingStart.copy(this.getEaglePerchTopPos());
    this.audio.playEagleCry();
    this.audio.playWingbeat();
    this.showBanner(`Giant Golden Eagle takes wing — returns in ${EAGLE_HUNT_DAYS} days (1 month)!`, 'gold', 4.0);
    this.syncEagleVisuals();
    this.persistSave();
    this.emitHud();
  }

  public enterEagleView(): void {
    if (this.save.eagleEventState !== 'returned' || this.save.eagleStatus === 'hunting' || this.inCave) return;
    this.eagleMenuOpen = false;
    this.eagleInFlight = true;
    this.save.eagleStatus = 'flying';
    const start = this.getEaglePerchTopPos();
    this.eagleFlyPos.set(start.x, start.y + 8, start.z);
    this.eagleFlyYaw = 0;
    this.eagleFlyPitch = 0;
    this.eagleBank = 0;
    this.eagleClimbHeld = false;
    this.eagleDiveHeld = false;
    this.eagleCarryingPrey = null;
    this.audio.playEagleCry();
    this.audio.playWingbeat();
    this.syncEagleVisuals();
    this.showBanner('Eagle View active — steer with joystick/WASD, Climb/Dive to scout & hunt!', 'gold', 3.4);
    this.emitHud();
  }

  public exitEagleView(): void {
    if (!this.eagleInFlight) return;
    this.eagleInFlight = false;
    this.eagleClimbHeld = false;
    this.eagleDiveHeld = false;
    this.save.eagleStatus = 'perched';
    if (this.eagleCarryingPrey) {
      this.save.eagleGiftPending = true;
      this.showBanner(`Returned to body — Golden Eagle dropped a hunted ${this.eagleCarryingPrey} below the perch!`, 'gold', 4.0);
      this.eagleCarryingPrey = null;
    } else {
      this.showBanner('Returned to your body at the farm.', 'neutral', 1.8);
    }
    this.syncEagleVisuals();
    this.emitHud();
  }

  public setEagleClimbHeld(held: boolean): void {
    this.eagleClimbHeld = held;
    if (held && this.eagleInFlight) this.audio.playWingbeat();
  }

  public setEagleDiveHeld(held: boolean): void {
    this.eagleDiveHeld = held;
  }

  private getEagleScoutHint(): string | null {
    if (!this.eagleInFlight) return null;
    let bestText: string | null = null;
    let bestDist = 260;
    // Check cave entrance
    const skagenCaveD = Math.hypot(this.eagleFlyPos.x - this.skagenCaveEntrancePos.x, this.eagleFlyPos.z - this.skagenCaveEntrancePos.z);
    if (skagenCaveD < 120 && skagenCaveD < bestDist) {
      bestDist = skagenCaveD;
      bestText = `Forest Cave · ${Math.round(skagenCaveD)}m`;
    }
    // Check wild prey
    for (const a of this.animals) {
      if (a.dead) continue;
      const d = Math.hypot(this.eagleFlyPos.x - a.pos.x, this.eagleFlyPos.z - a.pos.z);
      if (d < bestDist && d < 95) {
        bestDist = d;
        bestText = `Prey (${a.kind.toUpperCase()}) · ${Math.round(d)}m`;
      }
    }
    // Check hostile enemies / camps
    for (const u of this.units) {
      if (u.dead || u.faction === 'player') continue;
      const d = Math.hypot(this.eagleFlyPos.x - u.pos.x, this.eagleFlyPos.z - u.pos.z);
      if (d < bestDist && d < 130) {
        bestDist = d;
        bestText = `Hostile Camp · ${Math.round(d)}m`;
      }
    }
    // Check distant island silhouettes
    if (!bestText) {
      let nearestIsl: { name: string; d: number } | null = null;
      for (const isl of this.islands) {
        const d = Math.hypot(this.eagleFlyPos.x - isl.def.x, this.eagleFlyPos.z - isl.def.z);
        if (!nearestIsl || d < nearestIsl.d) nearestIsl = { name: isl.def.name, d };
      }
      if (nearestIsl) bestText = `${nearestIsl.name} · ${Math.round(nearestIsl.d)}m`;
    }
    return bestText;
  }

  private buildEagleHudState(): EagleHudState {
    const today = this.save.totalDaysPassed ?? 1;
    const daysLeft = this.save.eagleStatus === 'hunting'
      ? Math.max(0, (this.save.eagleReturnDay ?? today) - today)
      : 0;
    return {
      eventState: this.save.eagleEventState ?? 'locked',
      status: this.save.eagleStatus ?? 'perched',
      postBuilt: Boolean(this.save.eaglePostBuilt),
      giftPending: Boolean(this.save.eagleGiftPending),
      bond: this.save.eagleBond ?? 0,
      daysUntilReturn: daysLeft,
      inFlight: this.eagleInFlight,
      altitude: Math.max(0, Math.round(this.eagleFlyPos.y)),
      windKnots: Math.max(4, Math.round(11 + Math.cos(this.windAngle - this.eagleFlyYaw) * 6)),
      carryingPrey: this.eagleCarryingPrey,
      scoutHint: this.getEagleScoutHint(),
      menuOpen: this.eagleMenuOpen,
    };
  }

  private updateEagleSystem(dt: number): void {
    const ev = this.save.eagleEventState ?? 'locked';

    // 1. Unlock forest encounter once player reaches 1,000+ Reputation
    if (ev === 'locked' && (this.save.reputation ?? 0) >= EAGLE_EVENT_REP_REQ && this.activeIslandId === 'skagen' && !this.inCave) {
      this.save.eagleEventState = 'spawned';
      this.syncEagleVisuals();
      this.audio.playEagleCry();
      this.showBanner('A piercing cry echoes from the northern forest clearing...', 'gold', 4.5);
      this.persistSave();
      this.emitHud();
    }

    // 2. Injured eagle breathing/distress idle animation
    if (this.injuredEagleRig?.group.visible) {
      const breath = Math.sin(this.elapsed * 2.4) * 0.025;
      this.injuredEagleRig.group.scale.set(1.22 + breath * 0.4, 1.22 - breath * 0.7, 1.22);
      this.injuredEagleRig.head.rotation.set(Math.sin(this.elapsed * 1.1) * 0.06, Math.sin(this.elapsed * 0.7) * 0.22, Math.sin(this.elapsed * 1.4) * 0.12);
      this.injuredEagleRig.wingL.rotation.set(0.18, -0.14, 0.44 + breath * 1.8);
      this.injuredEagleRig.wingR.rotation.set(0.18, 0.14, -(0.44 + breath * 1.8));
      this.injuredEagleRig.tail.rotation.x = -0.2 + breath * 1.2;
    }

    // 2b. Perched companion eagle subtle regal idle scan
    if (this.companionEagleRig?.group.visible && !this.eagleInFlight && this.eagleDepartingTimer <= 0) {
      this.companionEagleRig.head.rotation.set(0.04, Math.sin(this.elapsed * 0.65) * 0.32, Math.sin(this.elapsed * 0.4) * 0.05);
      this.companionEagleRig.tail.rotation.x = -0.18 + Math.sin(this.elapsed * 1.8) * 0.03;
    }

    // 3. Departure circling animation after rescue or Send on Hunt
    if (this.eagleDepartingTimer > 0 && this.companionEagleRig) {
      this.eagleDepartingTimer -= dt;
      const t = 4.2 - Math.max(0, this.eagleDepartingTimer);
      this.eagleWingPhase += dt * 11;
      const angle = t * 1.6;
      const r = 4 + t * 12;
      this.companionEagleRig.group.visible = true;
      this.companionEagleRig.group.position.set(
        this.eagleDepartingStart.x + Math.cos(angle) * r,
        this.eagleDepartingStart.y + t * 9.5,
        this.eagleDepartingStart.z + Math.sin(angle) * r,
      );
      this.companionEagleRig.group.rotation.set(-0.2, -angle, 0.28);
      const flap = Math.sin(this.eagleWingPhase) * 0.56;
      this.companionEagleRig.wingL.rotation.set(0, 0, flap);
      this.companionEagleRig.wingR.rotation.set(0, 0, -flap);
      this.companionEagleRig.head.rotation.set(0, 0, 0);
      this.companionEagleRig.tail.rotation.x = -0.14 + flap * 0.1;
      if (this.eagleDepartingTimer <= 0) {
        this.syncEagleVisuals();
      }
    }

    // 4. Exactly 28-day (1-month) return check
    const today = this.save.totalDaysPassed ?? 1;
    if (
      (this.save.eagleEventState === 'saved' || this.save.eagleStatus === 'hunting') &&
      today >= (this.save.eagleReturnDay ?? 999999)
    ) {
      this.save.eagleEventState = 'returned';
      this.save.eagleStatus = 'perched';
      this.save.eagleGiftPending = true;
      this.syncEagleVisuals();
      if (!this.eagleReturnToastShown && this.activeIslandId === 'skagen') {
        this.eagleReturnToastShown = true;
        this.audio.playEagleCry();
        this.showBanner('A familiar shadow crosses your farm—the Golden Eagle has returned with a gift!', 'gold', 5.4);
      }
      this.persistSave();
      this.emitHud();
    }

    // 5. Bird's-Eye Eagle Simulator direct flight control
    if (this.eagleInFlight && this.companionEagleRig) {
      let turn = 0;
      let throttle = 0;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) turn += 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) turn -= 1;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) throttle += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) throttle -= 1;
      if (Math.abs(this.joyX) > 0.08) turn -= this.joyX;
      if (Math.abs(this.joyY) > 0.08) throttle -= this.joyY;

      const climb = this.eagleClimbHeld || this.keys.has('Space');
      const dive = this.eagleDiveHeld || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

      this.eagleFlyYaw += turn * dt * 2.1;
      this.eagleBank = THREE.MathUtils.damp(this.eagleBank, THREE.MathUtils.clamp(-turn * 0.55, -0.55, 0.55), 6, dt);
      const speed = dive ? 42 : 24 + Math.max(0, throttle) * 14 - Math.max(0, -throttle) * 10;
      this.eagleFlyPos.x += Math.sin(this.eagleFlyYaw) * speed * dt;
      this.eagleFlyPos.z += Math.cos(this.eagleFlyYaw) * speed * dt;
      const vSpeed = climb ? 18 : dive ? -22 : 0;
      this.eagleFlyPos.y = THREE.MathUtils.clamp(this.eagleFlyPos.y + vSpeed * dt, 2.2, 130);

      // Keep over ocean/islands world radius safely
      const distHome = Math.hypot(this.eagleFlyPos.x, this.eagleFlyPos.z);
      if (distHome > 1050) {
        const s = 1050 / distHome;
        this.eagleFlyPos.x *= s;
        this.eagleFlyPos.z *= s;
      }

      this.eagleWingPhase += dt * (climb ? 13 : dive ? 2.5 : 5.5);
      const flap = dive ? -0.35 : Math.sin(this.eagleWingPhase) * (climb ? 0.65 : 0.25);
      this.companionEagleRig.group.position.copy(this.eagleFlyPos);
      this.companionEagleRig.group.rotation.order = 'YXZ';
      this.companionEagleRig.group.rotation.set(dive ? 0.42 : climb ? -0.22 : 0.02, this.eagleFlyYaw, this.eagleBank);
      this.companionEagleRig.wingL.rotation.set(0, 0, flap);
      this.companionEagleRig.wingR.rotation.set(0, 0, -flap);
      this.companionEagleRig.head.rotation.set(dive ? -0.15 : 0.05, 0, 0);
      this.companionEagleRig.tail.rotation.x = dive ? -0.02 : climb ? -0.28 : -0.12 + flap * 0.08;
      this.companionEagleRig.carriedPrey.visible = Boolean(this.eagleCarryingPrey);

      // Manual aerial hunting: swoop near wild animals to snatch them!
      if (dive && !this.eagleCarryingPrey) {
        for (const a of this.animals) {
          if (a.dead) continue;
          const d = Math.hypot(this.eagleFlyPos.x - a.pos.x, this.eagleFlyPos.z - a.pos.z);
          if (d < 5.5 && this.eagleFlyPos.y < a.pos.y + 9.0) {
            a.dead = true;
            a.respawnTimer = 28;
            a.rig.group.visible = false;
            this.eagleCarryingPrey = a.kind === 'boar' ? 'Wild Boar' : a.kind === 'deer' ? 'Stag' : 'Wolf';
            this.audio.playEagleCry();
            this.spawnParticles(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xfbbf24, 12, 6.0, 0.7);
            this.showBanner(`Snatched ${this.eagleCarryingPrey}! Fly near your Eagle Post to drop it.`, 'gold', 3.4);
            this.emitHud();
            break;
          }
        }
      }

      // Drop carried prey automatically when swooping low near Eagle Post
      if (this.eagleCarryingPrey) {
        const anchor = this.getEaglePerchGroundAnchor();
        const dPost = Math.hypot(this.eagleFlyPos.x - anchor.x, this.eagleFlyPos.z - anchor.z);
        if (dPost < 9.5 && this.eagleFlyPos.y < anchor.y + 15) {
          this.save.eagleGiftPending = true;
          this.showBanner(`Delivered ${this.eagleCarryingPrey} below the Eagle Post!`, 'gold', 3.2);
          this.eagleCarryingPrey = null;
          this.syncEagleVisuals();
          this.persistSave();
          this.emitHud();
        }
      }
    }
  }
}

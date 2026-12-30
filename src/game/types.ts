export type GamePhase = 'title' | 'playing' | 'village' | 'dead' | 'victory';
export type ControlMode = 'sail' | 'land';
export type WeaponId = 'unarmed' | 'sword' | 'spear' | 'axe' | 'bow';
export type MercType = 'shield' | 'berserker' | 'archer' | 'horseman';
export type BattleOrder = 'follow' | 'charge' | 'hold';
export type BattleFormation = 'shield_wall' | 'wedge' | 'skirmish';
export type RankTier = 'Farmer' | 'Hunter' | 'Sailor' | 'Captain' | 'Jarl' | 'King';
export type VikingRankId =
  | 'bondi'
  | 'drengr'
  | 'landowner'
  | 'huskarl'
  | 'hersir'
  | 'earl'
  | 'konungr';

export interface VikingRankRequirement {
  label: string;
  met: boolean;
  progress?: string;
}

export interface VikingRankInfo {
  id: VikingRankId;
  title: string;
  subtitle: string;
  perks: string;
  tierIndex: number; // 0..6
  nextTitle: string | null;
  nextSubtitle: string | null;
  nextProgressPct: number; // 0..100
  nextSummary: string | null;
  requirements: VikingRankRequirement[];
}
export type Faction = 'player' | 'raider' | 'kingdom';
export type AnimalKind = 'deer' | 'boar' | 'wolf' | 'bear';
export type LivestockSpecies = 'pig' | 'goat' | 'sheep' | 'cow' | 'dog';
export type AnimalSex = 'male' | 'female';
export type AnimalStage = 'baby' | 'adult';
export type CameraMode = 'first';
export type CropStage = 'empty' | 'planted' | 'watered' | 'ready';
export type CropType = 'wheat' | 'carrot' | 'barley' | 'tomato' | 'pumpkin';
export type BirdSpecies = 'chicken' | 'turkey';
export type WagonTier = 0 | 1 | 2;
export type ArmorId = 'none' | 'leather' | 'mail' | 'plate';
export type CraftedQuality = 'Crude' | 'Standard' | 'Masterwork';
export type WeaponRarity = 'Common' | 'Uncommon' | 'Unique' | 'Rare' | 'Legendary' | 'Mythical';
export type UniquePerkId = 'bleed' | 'quick_draw' | 'shield_break' | 'parry_guard';

export interface UniquePerkDef {
  id: UniquePerkId;
  name: string;
  shortLabel: string;
  description: string;
}

export const UNIQUE_PERK_DEFS: Record<UniquePerkId, UniquePerkDef> = {
  bleed: {
    id: 'bleed',
    name: 'Rending Edge',
    shortLabel: 'Bleed +20%',
    description: 'Inflicts bleeding wounds dealing +20% bonus damage over 3s.',
  },
  quick_draw: {
    id: 'quick_draw',
    name: 'Swift String',
    shortLabel: 'Draw +25%',
    description: '+25% faster bow draw and quicker attack recovery.',
  },
  shield_break: {
    id: 'shield_break',
    name: 'Iron Splitter',
    shortLabel: 'Guard Break',
    description: 'Bonus shield-break pressure and extended stagger on heavy hits.',
  },
  parry_guard: {
    id: 'parry_guard',
    name: "Warden's Arc",
    shortLabel: 'Wide Parry',
    description: '+45% wider Perfect Parry window and reduced block stamina drain.',
  },
};

export function migrateWeaponRarity(raw?: string): WeaponRarity {
  if (raw === 'Common' || raw === 'Uncommon' || raw === 'Unique' || raw === 'Rare' || raw === 'Legendary' || raw === 'Mythical') {
    return raw;
  }
  if (raw === 'Normal') return 'Common';
  if (raw === 'Epic') return 'Rare';
  if (raw === 'Mystical') return 'Mythical';
  return 'Common';
}
export type BlueprintId =
  | 'spear'
  | 'bow'
  | 'sword'
  | 'axe'
  | 'warblade'
  | 'sunblade'
  | 'bp_ash_pike'
  | 'bp_pine_shortbow'
  | 'bp_iron_seax'
  | 'bp_hatchet_axe'
  | 'bp_oak_lance'
  | 'bp_horn_flatbow'
  | 'bp_raider_cleaver'
  | 'bp_bone_javelin'
  | 'bp_yew_longbow'
  | 'bp_skagen_blade'
  | 'bp_iron_halberd'
  | 'bp_recurve_bow'
  | 'bp_bear_bearded'
  | 'bp_ulfsark_sword'
  | 'bp_frost_spear'
  | 'bp_storm_bow'
  | 'bp_sea_saber'
  | 'bp_kraken_axe'
  | 'bp_amber_lance'
  | 'bp_raven_bow'
  | 'bp_ulfberht_blade'
  | 'bp_skadi_bow'
  | 'bp_valkyrie_spear'
  | 'bp_berserk_greataxe'
  | 'bp_skald_falchion'
  | 'bp_gungnir_echo'
  | 'bp_fenrir_bow'
  | 'bp_jormungandr_axe'
  | 'bp_skofnung_king'
  | 'myth_gungnir'
  | 'myth_skofnung'
  | 'myth_ymir_axe'
  | 'myth_alfheim_bow';
export type FishSpecies = 'perch' | 'trout' | 'salmon' | 'char' | 'pike' | 'sturgeon' | 'moonfin';
export type HorseGait = 'walk' | 'gallop';
export type CookedFoodId =
  | 'roasted_meat'
  | 'grilled_fish'
  | 'carrot_soup'
  | 'pumpkin_broth'
  | 'viking_stew'
  | 'seafood_chowder'
  | 'boiled_eggs'
  | 'egg_omelette'
  | 'roast_chicken'
  | 'chicken_stew';

export type MeatSpecies = 'goat' | 'cow' | 'boar' | 'wolf' | 'bear' | 'pig' | 'sheep' | 'deer';

export const MEAT_SPECIES_LIST: MeatSpecies[] = ['goat', 'pig', 'sheep', 'cow', 'deer', 'boar', 'wolf', 'bear'];

export const MEAT_DEFS: Record<MeatSpecies, { label: string; sellPrice: number }> = {
  goat: { label: 'Goat Meat', sellPrice: 22 },
  pig: { label: 'Pork', sellPrice: 26 },
  sheep: { label: 'Mutton', sellPrice: 28 },
  cow: { label: 'Beef', sellPrice: 34 },
  deer: { label: 'Venison', sellPrice: 40 },
  boar: { label: 'Boar Meat', sellPrice: 48 },
  wolf: { label: 'Wolf Meat', sellPrice: 64 },
  bear: { label: 'Bear Meat', sellPrice: 92 },
};

export type FarmhandOrder = 'plant_any' | 'harvest_only' | 'plant_only_crop';
export type ExoticItemId =
  | 'sky_ingot'
  | 'exotic_spice'
  | 'relic_saber'
  | 'runic_scroll'
  | 'amber_brazier'
  | 'varangian_cloak';
export type NpcId =
  | 'halvor'
  | 'astrid'
  | 'torvald'
  | 'freya'
  | 'bjorn'
  | 'sigrid'
  | 'orik'
  | 'gunnar'
  | 'maren'
  | 'soren'
  | 'eira'
  | 'earl_hakon'
  | 'earl_wife'
  | 'captain_olaf'
  | 'tove'
  | 'ingrid'
  | 'leif'
  | 'bram'
  | 'ragnar'
  | 'yrsa'
  | 'keld'
  | 'nora'
  | 'thormod'
  | 'sigrun'
  | 'hunter_sven'
  | 'hunter_signe'
  | 'hunter_birk'
  | 'hunter_rolf'
  | 'lumber_erik'
  | 'lumber_tord';
export type FishingState = 'idle' | 'casting' | 'bite';
export type HouseFurnitureType =
  | 'chest'
  | 'bed'
  | 'table'
  | 'chair'
  | 'weapon_rack'
  | 'rug'
  | 'shield_wall'
  | 'lantern'
  | 'hearth_pot'
  | 'amber_brazier';

export interface NpcDef {
  id: NpcId;
  name: string;
  role: string;
  level: number;
  x: number;
  z: number;
  homeX?: number;
  homeZ?: number;
  rotY: number;
  tunicColor: number;
  cloakColor: number;
  greeting: string;
  isTraveling?: boolean;
  isWealthy?: boolean;
  wealthLabel?: string;
  gender?: 'male' | 'female';
  isChild?: boolean;
  hasBeard?: boolean;
  hairColor?: number;
  hideRing?: boolean;
}

export const SKAGEN_HARBOR_SHIFT_Z = 130;

export const VILLAGE_NPCS: NpcDef[] = [
  {
    id: 'earl_hakon',
    name: 'Earl Hakon',
    role: 'Earl of Skagen',
    level: 520,
    x: 0,
    z: -56,
    homeX: 0,
    homeZ: -56,
    rotY: 0.0,
    tunicColor: 0x6b1d1d,
    cloakColor: 0xd4a442,
    greeting: 'Every hearth under my banner owes monthly tribute. Pay promptly, tend your land with pride, and serve Skagen well.',
    isWealthy: true,
    wealthLabel: 'Richest in Skagen (#1)',
  },
  {
    id: 'earl_wife',
    name: 'Lady Freydis',
    role: 'Wife of Earl Hakon',
    level: 680,
    x: 2.6,
    z: -56,
    homeX: 2.6,
    homeZ: -56,
    rotY: 0.0,
    tunicColor: 0x4b1d47,
    cloakColor: 0xd9a83c,
    greeting: 'Welcome to our hall. Mind your manners before my husband—and when the weekend feast is laid, eat and drink your fill.',
    gender: 'female',
    hairColor: 0xc9a055,
    isWealthy: true,
    wealthLabel: 'Lady of Skagen',
  },
  {
    id: 'halvor',
    name: 'Halvor',
    role: 'Village Elder & Labor Broker',
    level: 28,
    x: 23,
    z: 142 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: 89,
    homeZ: 128,
    rotY: -1.4,
    tunicColor: 0x4b5c6e,
    cloakColor: 0x8d3a2c,
    greeting: 'Your homestead lies west off the Kingsroad. Need Farmhands or Livestock Tenders? Pay me a 200g finder’s fee per worker and pay them 50g/month—I am the only broker in Skagen.',
  },
  {
    id: 'astrid',
    name: 'Astrid',
    role: 'Market Grocer',
    level: 20,
    x: 31,
    z: 154 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: 105,
    homeZ: 72,
    rotY: -1.45,
    tunicColor: 0x6f4a6b,
    cloakColor: 0x3b6e57,
    greeting: 'Produce, seeds, feed, and fingerlings right by the harbor pier! Wheat grows in 3 days; pumpkins take 30 days.',
    gender: 'female',
  },
  {
    id: 'torvald',
    name: 'Torvald',
    role: 'Master Blacksmith',
    level: 95,
    x: 26,
    z: 79,
    homeX: 105,
    homeZ: 16,
    rotY: -1.5,
    tunicColor: 0x473a32,
    cloakColor: 0x2f2a28,
    greeting: 'Apprenticeship costs 800 coins to master the forge basics. From there, only hammer and anvil raise your rank.',
  },
  {
    id: 'freya',
    name: 'Freya',
    role: 'Livestock Keeper',
    level: 26,
    x: -35,
    z: 154 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: 89,
    homeZ: 128,
    rotY: 1.4,
    tunicColor: 0x4a7542,
    cloakColor: 0x7c5c36,
    greeting: 'Inspect every breed in our harbor display pens right beside the stall before buying.',
    gender: 'female',
  },
  {
    id: 'bjorn',
    name: 'Bjorn',
    role: 'Master Butcher',
    level: 38,
    x: 61,
    z: 154 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: 103,
    homeZ: 158 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: -1.5,
    tunicColor: 0x6e2626,
    cloakColor: 0x3b2d26,
    greeting: 'Bring animals to the harbor butcher! Remember—never eat raw meat or fish; roast them over a campfire first.',
  },
  {
    id: 'gunnar',
    name: 'Gunnar',
    role: 'Stablemaster',
    level: 64,
    x: 37,
    z: 118,
    homeX: 43,
    homeZ: 118,
    rotY: -1.5,
    tunicColor: 0x5c4a34,
    cloakColor: 0x3e5240,
    greeting: 'A good horse saves your boots—gallop down the grand Kingsroad, and hitch a wagon to haul goods straight to the harbor.',
  },
  {
    id: 'maren',
    name: 'Maren',
    role: 'Tavern Keeper',
    level: 30,
    x: -35,
    z: 98,
    homeX: -43,
    homeZ: 98,
    rotY: 1.5,
    tunicColor: 0x7e4232,
    cloakColor: 0xc2933f,
    greeting: 'Every traveler craves warm stew and foaming mead. Save 24,000g and this great hall is yours to run!',
    gender: 'female',
  },
  {
    id: 'soren',
    name: 'Soren',
    role: 'Carpenter & Boatwright',
    level: 32,
    x: -53,
    z: 136 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: -65,
    homeZ: 136 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: 1.4,
    tunicColor: 0x4b6375,
    cloakColor: 0x705136,
    greeting: 'Need a sturdy Skiff, home furniture, or repair parts for pirate damage? My dockyard crew hammers day and night right beside the piers.',
  },
  {
    id: 'eira',
    name: 'Eira',
    role: 'Village Herbalist',
    level: 24,
    x: 91,
    z: 76,
    homeX: 105,
    homeZ: 72,
    rotY: -1.4,
    tunicColor: 0x3f6e59,
    cloakColor: 0x574636,
    greeting: 'Cook carrots, tomatoes, and pumpkins with water and meat at any campfire for hearty soups and stews!',
    gender: 'female',
  },
  {
    id: 'sigrid',
    name: 'Sigrid',
    role: 'Harbor Master',
    level: 34,
    x: 19,
    z: 174 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: 55,
    homeZ: 176 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: -2.2,
    tunicColor: 0x2e5f80,
    cloakColor: 0x475563,
    greeting: 'Fish off the pier for perch, trout, and salmon. For rare char, pike, sturgeon, and moonfin, sail into the deep ocean!',
    gender: 'female',
  },
  {
    id: 'orik',
    name: 'Orik',
    role: 'Town & Exotic Merchant',
    level: 40,
    x: -23,
    z: 168 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: 1.25,
    tunicColor: 0x1d7074,
    cloakColor: 0xd99b26,
    greeting: 'No turnips on my cart—only sky-iron, Eastern spices, rare relics, and gilded mantles! After Earl Hakon himself, my coffers are the fullest in all of Skagen.',
    isTraveling: true,
    isWealthy: true,
    wealthLabel: '2nd Richest · Richest After the Earl',
  },
  {
    id: 'captain_olaf',
    name: 'Captain Olaf',
    role: 'Barracks Commander',
    level: 400,
    x: -45,
    z: -35.5,
    homeX: -45,
    homeZ: -35.5,
    rotY: 0.0,
    tunicColor: 0x235278,
    cloakColor: 0xd4a442,
    greeting: 'Enlist in the Skagen Garrison and drill at the yard stations daily to sharpen weapon mastery, Shield Wall formations, and soldier standing. True levels come from hunting, caves, and battle.',
  },
  // 5 additional town NPCs
  {
    id: 'tove',
    name: 'Tove',
    role: 'Town Watchman',
    level: 78,
    x: -17,
    z: 18,
    homeX: -17,
    homeZ: 18,
    rotY: 1.55,
    tunicColor: 0x2f4e6b,
    cloakColor: 0x4b5563,
    greeting: 'Roads stay quiet near your farm gate today. Stay sharp past dusk when wolves wander close to the north palisade.',
  },
  {
    id: 'ingrid',
    name: 'Ingrid',
    role: 'Village Baker',
    level: 8,
    x: 20,
    z: 96,
    homeX: 28,
    homeZ: 96,
    rotY: -1.55,
    tunicColor: 0x8f6b47,
    cloakColor: 0xc9a97c,
    greeting: 'Fresh wheat loaves sell out before midday! Step right up to my East-Road Bakery counter here behind me.',
    gender: 'female',
  },
  {
    id: 'leif',
    name: 'Leif',
    role: 'Harbor Dockhand',
    level: 14,
    x: -19,
    z: 132 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: -19,
    homeZ: 132 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: 1.45,
    tunicColor: 0x3b5968,
    cloakColor: 0x5c4a38,
    greeting: 'Hauling timber and spice crates from dawn till sunset. Orik pays better than half the jarls on this coast—only Earl Hakon holds more silver.',
  },
  {
    id: 'bram',
    name: 'Bram',
    role: 'Lantern-Maker',
    level: 10,
    x: 55,
    z: 68,
    homeX: 55,
    homeZ: 68,
    rotY: -1.4,
    tunicColor: 0x614f3d,
    cloakColor: 0x99703d,
    greeting: 'Good tallow keeps the Kingsroad lit through fjord fog. Stop by Torvald’s forge east of here if you need fresh iron hinges.',
  },
  {
    id: 'ragnar',
    name: 'Ragnar',
    role: 'Town Crier',
    level: 12,
    x: -19,
    z: 64,
    homeX: -19,
    homeZ: 64,
    rotY: 1.5,
    tunicColor: 0x6b3a4a,
    cloakColor: 0xb88f46,
    greeting: 'Hear ye! Prices across Skagen fell by a fifth—tavern, ships, gear, and seeds alike—though fair livestock still holds its proud price!',
  },
  // 3 additional Harbor Market NPCs
  {
    id: 'yrsa',
    name: 'Yrsa',
    role: 'Cloth & Linen Trader',
    level: 18,
    x: 42,
    z: 148 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: -78,
    homeZ: 96,
    rotY: -2.2,
    tunicColor: 0x6b3f5e,
    cloakColor: 0x9e7d8f,
    greeting: 'Fine wool bolts and sailcloth for the harbor fleet. Our new West Artisan & Apothecary Hall sits right beyond the Tavern.',
    gender: 'female',
  },
  {
    id: 'keld',
    name: 'Keld',
    role: 'Salt & Spice Vendor',
    level: 22,
    x: -28,
    z: 146 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: -28,
    homeZ: 146 + SKAGEN_HARBOR_SHIFT_Z,
    rotY: 2.1,
    tunicColor: 0x7d5836,
    cloakColor: 0x3b6359,
    greeting: 'Sea salt for curing salmon and beef! My stalls do brisk trade, though nobody out-earns Orik the town merchant save Earl Hakon himself.',
  },
  {
    id: 'nora',
    name: 'Nora',
    role: 'Apothecary Stallkeeper',
    level: 16,
    x: 24,
    z: 162 + SKAGEN_HARBOR_SHIFT_Z,
    homeX: -78,
    homeZ: 96,
    rotY: -2.4,
    tunicColor: 0x336350,
    cloakColor: 0x6f8f72,
    greeting: 'Dried yarrow, spruce tea, and harbor salves at my new West Artisan & Apothecary Hall beside the Tavern yard. Cooked stews heal twice as fast!',
    gender: 'female',
  },
  // 2 rich neighboring estate farmers (ranked beneath Earl Hakon & Orik)
  {
    id: 'thormod',
    name: 'Thormod',
    role: 'Rich Estate Farmer',
    level: 35,
    x: 22,
    z: 32,
    homeX: 22,
    homeZ: 32,
    rotY: -1.55,
    tunicColor: 0x4f3b6e,
    cloakColor: 0xd9a83c,
    greeting: 'My south-ridge fields turn out pumpkins every 30 days and wagons of wheat every 3! Only Earl Hakon and Orik the merchant count more gold than me.',
    isWealthy: true,
    wealthLabel: 'Rich Estate Farmer (#3)',
  },
  {
    id: 'sigrun',
    name: 'Sigrun',
    role: 'Wealthy Grain Baron',
    level: 36,
    x: 24,
    z: 6,
    homeX: 28,
    homeZ: 96,
    rotY: -1.4,
    tunicColor: 0x245447,
    cloakColor: 0xe0b248,
    greeting: 'Six barns of barley and herds on the eastern hills make my estate the envy of Skagen—well, after the Earl’s treasury and Orik’s sea vaults.',
    isWealthy: true,
    wealthLabel: 'Rich Estate Farmer (#4)',
  },
  {
    id: 'hunter_sven',
    name: 'Sven',
    role: 'Master Hunter',
    level: 55,
    x: -56.5,
    z: -106.2,
    homeX: -56.5,
    homeZ: -106.2,
    rotY: Math.PI,
    tunicColor: 0x354f34,
    cloakColor: 0x5c3e24,
    hasBeard: true,
    hairColor: 0x4a3525,
    greeting: 'We moved the lodge west onto the fence facing the pines. Deer graze past the clearing—watch out for forest bears, and let me know if you want to rent our meat & hide locker (10g every 28 days).',
  },
  {
    id: 'hunter_signe',
    name: 'Signe',
    role: 'Forest Tracker',
    level: 42,
    x: -63.0,
    z: -110.5,
    homeX: -61.5,
    homeZ: -107.2,
    rotY: Math.PI,
    tunicColor: 0x2c4a3e,
    cloakColor: 0x6b4f35,
    gender: 'female',
    hairColor: 0x7d4c2a,
    greeting: 'Fresh bear tracks cut straight across the north trail. Keep your bow drawn and give the big browns room unless you want a charge.',
  },
  {
    id: 'hunter_birk',
    name: 'Birk',
    role: 'Trapper & Skinner',
    level: 28,
    x: -52.2,
    z: -103.8,
    homeX: -53.2,
    homeZ: -105.0,
    rotY: 2.5,
    tunicColor: 0x59442e,
    cloakColor: 0x3d3024,
    hasBeard: true,
    hairColor: 0x634832,
    greeting: 'Clean cuts save the hide! Rent our cold storage locker for 10g every 28 days if your pack gets heavy with raw meat and pelts.',
  },
  {
    id: 'hunter_rolf',
    name: 'Rolf',
    role: 'Scout Archer',
    level: 36,
    x: -49.5,
    z: -109.2,
    homeX: -51.0,
    homeZ: -107.8,
    rotY: Math.PI,
    tunicColor: 0x3e4f3a,
    cloakColor: 0x4c4034,
    hairColor: 0x3a2c22,
    greeting: 'The outpost archers right above our cabin watch our backs from the wall while we sweep the treeline for boars, bears, and stray raiders.',
  },
  {
    id: 'lumber_erik',
    name: 'Erik',
    role: 'Head Lumberjack',
    level: 38,
    x: 15.2,
    z: -120.2,
    homeX: 17.5,
    homeZ: -122.5,
    rotY: -0.65,
    tunicColor: 0x6e4429,
    cloakColor: 0x3b4d34,
    hasBeard: true,
    hairColor: 0x7c4a26,
    greeting: 'Fresh seasoned oak straight off the forest edge! Torvald the Blacksmith doesn’t sell timber—come to Tord and me whenever you need logs or planks.',
  },
  {
    id: 'lumber_tord',
    name: 'Tord',
    role: 'Sawyer & Woodcutter',
    level: 32,
    x: 23.0,
    z: -120.5,
    homeX: 21.0,
    homeZ: -122.5,
    rotY: 0.72,
    tunicColor: 0x4b5842,
    cloakColor: 0x5c3c24,
    hasBeard: true,
    hairColor: 0x423024,
    greeting: 'From ship keel beams to homestead fences, we fell and saw every stick in Skagen right here at the cabin. Need timber? Pick how many logs you want.',
  },
];

export function getNpcLevel(id: NpcId): number {
  return VILLAGE_NPCS.find((n) => n.id === id)?.level ?? 15;
}

export function computeScaledNpcCombat(level: number, isBoss = false, isEarl = false): { maxHp: number; damage: number; defensePct: number } {
  const lv = Math.max(1, Math.round(level));
  if (isEarl || lv >= 500) {
    return {
      maxHp: Math.round(1400 + lv * 22),
      damage: Math.round(45 + lv * 0.42),
      defensePct: Math.min(0.62, 0.25 + lv * 0.0007),
    };
  }
  if (isBoss) {
    return {
      maxHp: Math.round(160 + lv * 12),
      damage: Math.round(18 + lv * 0.34),
      defensePct: Math.min(0.48, 0.1 + lv * 0.0012),
    };
  }
  return {
    maxHp: Math.round(65 + lv * 7.5),
    damage: Math.round(8 + lv * 0.24),
    defensePct: Math.min(0.38, lv * 0.0015),
  };
}

export interface CropDef {
  type: CropType;
  name: string;
  seedName: string;
  seedCost: number;
  sellPrice: number;
  weight: number;
  growSeconds: number;
  growDays: number; // 3 days (wheat) up to 30 days (pumpkin)
  color: number;
  accentColor: number;
  description: string;
}

export const CROP_TYPES_LIST: CropType[] = ['wheat', 'carrot', 'barley', 'tomato', 'pumpkin'];

export const CROP_DEFS: Record<CropType, CropDef> = {
  wheat: {
    type: 'wheat',
    name: 'Wheat',
    seedName: 'Wheat Seeds',
    seedCost: 7,
    sellPrice: 31,
    weight: 2,
    growSeconds: 1080,
    growDays: 3, // 3 days
    color: 0xe5b73a,
    accentColor: 0x528f34,
    description: 'Golden staple grain · matures in 3 days',
  },
  carrot: {
    type: 'carrot',
    name: 'Carrots',
    seedName: 'Carrot Seeds',
    seedCost: 11,
    sellPrice: 46,
    weight: 2,
    growSeconds: 2520,
    growDays: 7, // 1 week
    color: 0xe87b2b,
    accentColor: 0x489c3b,
    description: 'Crisp orange roots · matures in 7 days',
  },
  barley: {
    type: 'barley',
    name: 'Barley',
    seedName: 'Barley Seeds',
    seedCost: 12,
    sellPrice: 50,
    weight: 2,
    growSeconds: 4320,
    growDays: 12, // 12 days
    color: 0xd9c77e,
    accentColor: 0x6b9444,
    description: 'Hearty northern grain · matures in 12 days',
  },
  tomato: {
    type: 'tomato',
    name: 'Tomatoes',
    seedName: 'Tomato Seeds',
    seedCost: 15,
    sellPrice: 67,
    weight: 3,
    growSeconds: 7200,
    growDays: 20, // 20 days
    color: 0xd63b2f,
    accentColor: 0x3b7d31,
    description: 'Bright staked vine fruit · matures in 20 days',
  },
  pumpkin: {
    type: 'pumpkin',
    name: 'Pumpkins',
    seedName: 'Pumpkin Seeds',
    seedCost: 23,
    sellPrice: 98,
    weight: 4,
    growSeconds: 10800,
    growDays: 30, // 30 days
    color: 0xe06b1b,
    accentColor: 0x3b6e29,
    description: 'Heavy ribbed gourds · matures in 30 days',
  },
};

export interface BirdDef {
  species: BirdSpecies;
  name: string;
  babyName: string;
  buyCost: number;
  sellBaby: number;
  sellAdult: number;
  buySilver: number;
  sellBabySilver: number;
  sellAdultSilver: number;
  eggValue: number;
  growSeconds: number;
  growDays: number; // 20 (chicken) to 42 (horse)
  eggSeconds: number;
  description: string;
}

export const BIRD_DEFS: Record<BirdSpecies, BirdDef> = {
  chicken: {
    species: 'chicken',
    name: 'Chicken',
    babyName: 'Chick',
    buyCost: 0.4,
    sellBaby: 0.28,
    sellAdult: 1.6,
    buySilver: 40, // 40s
    sellBabySilver: 28, // 28s
    sellAdultSilver: 160, // 1g 60s (4x chick cost)
    eggValue: 14,
    growSeconds: 7200,
    growDays: 20, // 20 days
    eggSeconds: 95,
    description: 'Matures in 20 days · steady eggs & hatching',
  },
  turkey: {
    species: 'turkey',
    name: 'Turkey',
    babyName: 'Poult',
    buyCost: 0.6,
    sellBaby: 0.42,
    sellAdult: 2.4,
    buySilver: 60, // 60s
    sellBabySilver: 42, // 42s
    sellAdultSilver: 240, // 2g 40s (4x poult cost)
    eggValue: 22,
    growSeconds: 9000,
    growDays: 25, // 25 days
    eggSeconds: 125,
    description: 'Matures in 25 days · rich prized eggs',
  },
};

export const COOP_BUILD_COST = 76;
export const MAX_COOP_BIRDS = 12;
export const MAX_COOP_EGGS = 10;

export interface FarmUpgradeTierDef {
  tier: 1 | 2 | 3 | 4;
  name: string;
  capacity: number;
  bonus?: number;
  barrelCapacityPct: number;
  costGold: number;
  description: string;
}

export function getBarrelCapacityMax(tier: 1 | 2 | 3 | 4): number {
  if (tier >= 4) return 500;
  if (tier === 3) return 350;
  if (tier === 2) return 200;
  return 100;
}

export const COOP_UPGRADES: Record<1 | 2 | 3 | 4, FarmUpgradeTierDef> = {
  1: { tier: 1, name: 'Timber Coop', capacity: 6, bonus: 10, barrelCapacityPct: 100, costGold: 0, description: 'Basic fenced yard & 100% starter barrels' },
  2: { tier: 2, name: 'Nesting Wing', capacity: 12, bonus: 16, barrelCapacityPct: 200, costGold: 200, description: 'Extra side nesting boxes & 200% barrels' },
  3: { tier: 3, name: 'Poultry Barn', capacity: 20, bonus: 24, barrelCapacityPct: 350, costGold: 550, description: 'Expanded roofed coop & 350% barrels' },
  4: { tier: 4, name: 'Grand Aviary', capacity: 30, bonus: 36, barrelCapacityPct: 500, costGold: 1200, description: 'Covered run, lanterns & 500% grand barrels' },
};

export function getCoopTier(save: { coopTier?: number }): 1 | 2 | 3 | 4 {
  const t = Math.round(save.coopTier ?? 1);
  return (t < 1 ? 1 : t > 4 ? 4 : t) as 1 | 2 | 3 | 4;
}

export function getMaxCoopBirds(save: { coopTier?: number }): number {
  return COOP_UPGRADES[getCoopTier(save)].capacity;
}

export function getMaxCoopEggs(save: { coopTier?: number }): number {
  return COOP_UPGRADES[getCoopTier(save)].bonus ?? MAX_COOP_EGGS;
}

export function getCoopBarrelMax(save: { coopTier?: number }): number {
  return COOP_UPGRADES[getCoopTier(save)].barrelCapacityPct;
}

export interface CoopBirdSave {
  id: string;
  species: BirdSpecies;
  sex: AnimalSex;
  stage: AnimalStage;
  ageProgress: number;
  ageDays?: number;
  eggTimer: number;
}

export interface WagonTierDef {
  tier: WagonTier;
  name: string;
  cost: number;
  cargoBonus: number;
  animalSlots: number;
  description: string;
}

export const WAGON_TIERS: WagonTierDef[] = [
  {
    tier: 0,
    name: 'No Wagon',
    cost: 0,
    cargoBonus: 0,
    animalSlots: 0,
    description: 'Carry goods in your satchel or lead animals tied together on a rope',
  },
  {
    tier: 1,
    name: 'Farm Cart',
    cost: 256,
    cargoBonus: 150,
    animalSlots: 2,
    description: '+150 hauling capacity & carries 2 live animals behind your horse',
  },
  {
    tier: 2,
    name: 'Heavy Livestock Wagon',
    cost: 760,
    cargoBonus: 260,
    animalSlots: 4,
    description: '+260 hauling capacity & carries up to 4 live animals to market',
  },
];

export const SILVER_PER_GOLD = 100;

export function getTotalSilver(wallet: { gold: number; silver?: number }): number {
  return Math.max(0, Math.round(wallet.gold) * SILVER_PER_GOLD + Math.round(wallet.silver ?? 0));
}

export function normalizeWallet(wallet: { gold: number; silver: number }): void {
  const total = Math.max(0, Math.round(wallet.gold) * SILVER_PER_GOLD + Math.round(wallet.silver ?? 0));
  wallet.gold = Math.floor(total / SILVER_PER_GOLD);
  wallet.silver = total % SILVER_PER_GOLD;
}

export function formatMoney(totalSilver: number): string {
  const neg = totalSilver < 0;
  const abs = Math.abs(Math.round(totalSilver));
  const g = Math.floor(abs / SILVER_PER_GOLD);
  const s = abs % SILVER_PER_GOLD;
  const prefix = neg ? '-' : '';
  if (g > 0 && s > 0) return `${prefix}${g.toLocaleString()}g ${s}s`;
  if (g > 0) return `${prefix}${g.toLocaleString()}g`;
  return `${prefix}${s}s`;
}

export function formatWallet(gold: number, silver = 0): string {
  return formatMoney(Math.round(gold) * SILVER_PER_GOLD + Math.round(silver));
}

export function isEverydaySilverFish(species: FishSpecies): boolean {
  return species === 'perch' || species === 'trout' || species === 'salmon';
}

export interface ConsignmentEntry {
  id: string;
  store: 'market' | 'butcher';
  label: string;
  fullValue: number; // legacy whole-gold fallback
  fullValueSilver?: number; // exact value in Silver (1 Gold = 100 Silver)
  daysLeft: number; // 5..14 in-game days
  totalDays: number;
  createdDay: number;
}

export function getConsignmentSilver(c: ConsignmentEntry): number {
  if (typeof c.fullValueSilver === 'number' && Number.isFinite(c.fullValueSilver)) {
    return Math.max(0, Math.round(c.fullValueSilver));
  }
  return Math.max(0, Math.round(c.fullValue * SILVER_PER_GOLD));
}

export const TAVERN_BUY_COST = 24000;
export const TAVERN_INN_UPGRADE_COST = 24000;
export const TAVERN_PRICES = {
  aleBuy: 16,
  foodBuy: 14,
  aleSell: 48,
  foodSell: 52,
  maxStock: 100, // default base storage (upgrades to 250 / 500 / 1,000)
};

export interface TavernStorageTierDef {
  tier: number;
  label: string;
  maxStock: number;
  costGold: number;
  costWood: number;
}

export const TAVERN_STORAGE_TIERS: TavernStorageTierDef[] = [
  { tier: 0, label: 'Base Cellar', maxStock: 100, costGold: 0, costWood: 0 },
  { tier: 1, label: 'Expanded Pantry', maxStock: 250, costGold: 360, costWood: 20 },
  { tier: 2, label: 'Vaulted Storeroom', maxStock: 500, costGold: 960, costWood: 45 },
  { tier: 3, label: 'Grand Merchant Cellar', maxStock: 1000, costGold: 2240, costWood: 90 },
];

export function getTavernMaxStock(save: Pick<SaveState, 'tavernStorageTier'>): number {
  const tier = Math.max(0, Math.min(TAVERN_STORAGE_TIERS.length - 1, save.tavernStorageTier ?? 0));
  return TAVERN_STORAGE_TIERS[tier].maxStock;
}

// ---- EMPLOYEE MANAGEMENT (Unlocks at 2,000 Reputation) ----
export const EMPLOYEE_UNLOCK_REPUTATION = 2000;
export type EmployeeRole = 'farmhand' | 'tender' | 'barkeep';

export interface EmployeeRoleDef {
  role: EmployeeRole;
  name: string;
  signFee: number;
  monthlySalary: number;
  tunicColor: number;
  cloakColor: number;
  description: string;
}

export const BASKET_MAX_ITEMS = 200;
export const CROP_BASKET_COST = 65;
export const EGG_BASKET_COST = 65;

export const WORKER_BROKER_NPC_ID: NpcId = 'halvor';
export const WORKER_FINDER_FEE = 200;
export const WORKER_MONTHLY_SALARY = 50;

export const EMPLOYEE_DEFS: Record<EmployeeRole, EmployeeRoleDef> = {
  farmhand: {
    role: 'farmhand',
    name: 'Farmhand',
    signFee: WORKER_FINDER_FEE,
    monthlySalary: WORKER_MONTHLY_SALARY,
    tunicColor: 0x4d7c43,
    cloakColor: 0x705436,
    description: 'Waters crops and harvests ready crops into your Crop Basket (up to 200). Hire through Halvor.',
  },
  tender: {
    role: 'tender',
    name: 'Livestock Tender',
    signFee: WORKER_FINDER_FEE,
    monthlySalary: WORKER_MONTHLY_SALARY,
    tunicColor: 0x8a5e32,
    cloakColor: 0x4a3b2a,
    description: 'Fills water from the well, buys feed from your Staff Feed Fund, and gathers eggs into the Straw Egg Basket (up to 200). Hire through Halvor.',
  },
  barkeep: {
    role: 'barkeep',
    name: 'Barkeep',
    signFee: 360,
    monthlySalary: 229,
    tunicColor: 0x7c2d2d,
    cloakColor: 0xd4a442,
    description: 'Serves ale & meals behind the Tavern bar and manages Inn check-ins.',
  },
};

export interface HiredEmployeeSave {
  id: string;
  name: string;
  role: EmployeeRole;
  hiredDay: number;
  active: boolean;
  unpaidMonths: number;
  order?: FarmhandOrder;
  targetCrop?: CropType;
  seedFundSilver?: number;
}

export const EMPLOYEE_NAMES = [
  'Bram', 'Tova', 'Leif', 'Klara', 'Sten', 'Ingrid', 'Oskar', 'Nora', 'Rolf', 'Helga',
];

// ---- UPSTAIRS INN ROOMS & DYNAMIC PRICING ----
export type InnBedTier = 'straw' | 'timber' | 'crafted' | 'exotic';

export const INN_BED_DEFS: Record<InnBedTier, { label: string; cost: number; bonus: number }> = {
  straw: { label: 'Straw Bed', cost: 0, bonus: 10 },
  timber: { label: 'Timber Bed', cost: 128, bonus: 30 },
  crafted: { label: 'Crafted Oak Bed', cost: 384, bonus: 70 },
  exotic: { label: 'Exotic Silk Bed', cost: 960, bonus: 130 },
};

export const INN_DECOR_DEFS = {
  chest: { label: 'Guest Chest', cost: 96, bonus: 18 },
  chair: { label: 'Carved Chair', cost: 68, bonus: 12 },
  table: { label: 'Oak Table', cost: 120, bonus: 22 },
  rug: { label: 'Woven Rug', cost: 192, bonus: 32 },
  lamp: { label: 'Brass Lantern', cost: 168, bonus: 28 },
} as const;

export type InnDecorKey = keyof typeof INN_DECOR_DEFS;

export interface InnGuestSave {
  guestName: string;
  daysLeft: number; // 1..56
  totalDays: number;
  nightlyRate: number;
  paidTotal: number;
  source: 'traveler' | 'visitor';
}

export interface InnRoomSave {
  id: string;
  name: string;
  bed: InnBedTier;
  chest: boolean;
  chair: boolean;
  table: boolean;
  rug: boolean;
  lamp: boolean;
  guest: InnGuestSave | null;
}

export function computeInnRoomRate(room: InnRoomSave): number {
  let rate = 12 + (INN_BED_DEFS[room.bed]?.bonus ?? 10);
  if (room.chest) rate += INN_DECOR_DEFS.chest.bonus;
  if (room.chair) rate += INN_DECOR_DEFS.chair.bonus;
  if (room.table) rate += INN_DECOR_DEFS.table.bonus;
  if (room.rug) rate += INN_DECOR_DEFS.rug.bonus;
  if (room.lamp) rate += INN_DECOR_DEFS.lamp.bonus;
  return rate;
}

export function createInitialInnRooms(): InnRoomSave[] {
  return [1, 2, 3, 4].map((n) => ({
    id: `room_${n}`,
    name: `Room ${n}`,
    bed: 'straw',
    chest: false,
    chair: false,
    table: false,
    rug: false,
    lamp: false,
    guest: null,
  }));
}

export const INN_GUEST_NAMES = [
  'Merchant Jorik', 'Trader Astrid', 'Skald Finn', 'Voyager Lyra', 'Scribe Hakon', 'Peddler Maren', 'Captain Tor', 'Traveler Freya',
];

export interface FishSpeciesDef {
  species: FishSpecies;
  name: string;
  fingerlingName: string;
  bodyColor: number;
  finColor: number;
  scaleMult: number;
  fingerlingCost: number;
  sellPrice: number;
  healHp: number;
  growSeconds: number;
  growDays: number;
  fishingZone: 'pier' | 'ocean';
  isRare?: boolean;
  description: string;
}

export const FISH_GROW_DAYS = 10; // All pond fish take 10 in-game days to mature
const FISH_GROW_SECONDS = FISH_GROW_DAYS * 900; // Matches 900s in-game day length

export const PIER_FISH_SPECIES: FishSpecies[] = ['perch', 'trout', 'salmon'];
export const OCEAN_FISH_SPECIES: FishSpecies[] = ['char', 'pike', 'sturgeon', 'moonfin'];
export const FISH_SPECIES_LIST: FishSpecies[] = ['perch', 'trout', 'salmon', 'char', 'pike', 'sturgeon', 'moonfin'];

export const FISH_DEFS: Record<FishSpecies, FishSpeciesDef> = {
  perch: {
    species: 'perch',
    name: 'Harbor Perch',
    fingerlingName: 'Perch Fry',
    bodyColor: 0x8ea064,
    finColor: 0xd96e3b,
    scaleMult: 0.72,
    fingerlingCost: 8,
    sellPrice: 25,
    healHp: 22,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'pier',
    isRare: false,
    description: 'Common coastal perch · matures in 10 days',
  },
  trout: {
    species: 'trout',
    name: 'Fjord Trout',
    fingerlingName: 'Trout Fingerling',
    bodyColor: 0x6ea8a1,
    finColor: 0xd69f6a,
    scaleMult: 0.85,
    fingerlingCost: 10,
    sellPrice: 32,
    healHp: 28,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'pier',
    isRare: false,
    description: 'Hardy speckled trout · matures in 10 days',
  },
  salmon: {
    species: 'salmon',
    name: 'Silver Salmon',
    fingerlingName: 'Salmon Smolt',
    bodyColor: 0xc2d1db,
    finColor: 0xe38a72,
    scaleMult: 1.0,
    fingerlingCost: 14,
    sellPrice: 51,
    healHp: 36,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'pier',
    isRare: false,
    description: 'Bright pink-fleshed salmon · matures in 10 days',
  },
  char: {
    species: 'char',
    name: 'Arctic Char',
    fingerlingName: 'Char Fry',
    bodyColor: 0xd96b43,
    finColor: 0xf4c991,
    scaleMult: 0.96,
    fingerlingCost: 21,
    sellPrice: 78,
    healHp: 45,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'ocean',
    isRare: true,
    description: 'Rare scarlet-bellied char · matures in 10 days',
  },
  pike: {
    species: 'pike',
    name: 'Northern Pike',
    fingerlingName: 'Pike Fingerling',
    bodyColor: 0x4b7447,
    finColor: 0x9ab06b,
    scaleMult: 1.24,
    fingerlingCost: 27,
    sellPrice: 106,
    healHp: 56,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'ocean',
    isRare: true,
    description: 'Rare ambush hunter · matures in 10 days',
  },
  sturgeon: {
    species: 'sturgeon',
    name: 'Royal Sturgeon',
    fingerlingName: 'Sturgeon Fry',
    bodyColor: 0x5c7288,
    finColor: 0xe0c87d,
    scaleMult: 1.48,
    fingerlingCost: 52,
    sellPrice: 213,
    healHp: 68,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'ocean',
    isRare: true,
    description: 'Rare deep-sea prized catch · matures in 10 days',
  },
  moonfin: {
    species: 'moonfin',
    name: 'Silver Moonfin',
    fingerlingName: 'Moonfin Fry',
    bodyColor: 0x9ce2f2,
    finColor: 0xffffff,
    scaleMult: 1.38,
    fingerlingCost: 72,
    sellPrice: 299,
    healHp: 82,
    growSeconds: FISH_GROW_SECONDS,
    growDays: FISH_GROW_DAYS,
    fishingZone: 'ocean',
    isRare: true,
    description: 'Legendary shimmering fish · matures in 10 days',
  },
};

export interface CookingRecipeDef {
  id: CookedFoodId;
  name: string;
  description: string;
  needsMeat?: number;
  needsFish?: number;
  needsEggs?: number;
  needsPluckedChicken?: number;
  needsWater?: number;
  needsCrops?: Partial<Record<CropType, number>>;
  hungerRestore: number;
  thirstRestore: number;
  hpRestore: number;
  vigorSeconds: number;
}

export const COOKING_RECIPES: CookingRecipeDef[] = [
  {
    id: 'roasted_meat',
    name: 'Roasted Meat',
    description: 'Fire-seared cut over hot embers. Safe to eat and filling.',
    needsMeat: 1,
    hungerRestore: 42,
    thirstRestore: 0,
    hpRestore: 35,
    vigorSeconds: 0,
  },
  {
    id: 'grilled_fish',
    name: 'Grilled Fish',
    description: 'Crispy smoked fillet cooked over the fire.',
    needsFish: 1,
    hungerRestore: 36,
    thirstRestore: 4,
    hpRestore: 32,
    vigorSeconds: 0,
  },
  {
    id: 'boiled_eggs',
    name: 'Soft-Boiled Eggs',
    description: 'Warm farm eggs simmered in spring water. Quick wholesome meal.',
    needsEggs: 2,
    needsWater: 1,
    hungerRestore: 36,
    thirstRestore: 14,
    hpRestore: 32,
    vigorSeconds: 0,
  },
  {
    id: 'egg_omelette',
    name: 'Farmstead Herb Omelette',
    description: 'Fluffy folded eggs seared with crisp sweet carrot.',
    needsEggs: 2,
    needsCrops: { carrot: 1 },
    hungerRestore: 52,
    thirstRestore: 0,
    hpRestore: 50,
    vigorSeconds: 75,
  },
  {
    id: 'roast_chicken',
    name: 'Roast Plucked Chicken',
    description: 'Whole plucked chicken spit-roasted to golden skin over embers.',
    needsPluckedChicken: 1,
    hungerRestore: 64,
    thirstRestore: 0,
    hpRestore: 62,
    vigorSeconds: 95,
  },
  {
    id: 'chicken_stew',
    name: 'Golden Chicken & Egg Stew',
    description: 'Rich hearth kettle of plucked chicken, egg, carrot, and spring water.',
    needsPluckedChicken: 1,
    needsEggs: 1,
    needsCrops: { carrot: 1 },
    needsWater: 1,
    hungerRestore: 88,
    thirstRestore: 54,
    hpRestore: 95,
    vigorSeconds: 180,
  },
  {
    id: 'carrot_soup',
    name: 'Carrot Soup',
    description: 'Warm sweet broth restoring hunger, thirst, and mild vigor.',
    needsCrops: { carrot: 2 },
    needsWater: 1,
    hungerRestore: 38,
    thirstRestore: 42,
    hpRestore: 45,
    vigorSeconds: 60,
  },
  {
    id: 'pumpkin_broth',
    name: 'Pumpkin Barley Broth',
    description: 'Golden autumn potage with long-lasting warmth and stamina.',
    needsCrops: { pumpkin: 1, barley: 1 },
    needsWater: 1,
    hungerRestore: 56,
    thirstRestore: 50,
    hpRestore: 58,
    vigorSeconds: 90,
  },
  {
    id: 'seafood_chowder',
    name: 'Fjord Seafood Chowder',
    description: 'Rich kettle of fresh fish, carrot, and spring water.',
    needsFish: 1,
    needsCrops: { carrot: 1 },
    needsWater: 1,
    hungerRestore: 64,
    thirstRestore: 54,
    hpRestore: 70,
    vigorSeconds: 120,
  },
  {
    id: 'viking_stew',
    name: 'Hearty Viking Stew',
    description: 'Feast-grade meat, grain, tomato, and water for peak vigor.',
    needsMeat: 1,
    needsCrops: { wheat: 1, tomato: 1 },
    needsWater: 1,
    hungerRestore: 75,
    thirstRestore: 48,
    hpRestore: 80,
    vigorSeconds: 150,
  },
];

export type BakeryItemId =
  | 'honey_loaf'
  | 'barley_flatbread'
  | 'berry_tart'
  | 'meat_pie'
  | 'cardamom_bun'
  | 'harvest_galette';

export interface BakeryItemDef {
  id: BakeryItemId;
  name: string;
  priceSilver: number;
  hungerRestore: number;
  thirstRestore: number;
  hpRestore: number;
  vigorSeconds: number;
  description: string;
}

export const BAKERY_ITEMS: BakeryItemDef[] = [
  {
    id: 'barley_flatbread',
    name: 'Rye & Barley Flatbread',
    priceSilver: 15,
    hungerRestore: 26,
    thirstRestore: 0,
    hpRestore: 14,
    vigorSeconds: 0,
    description: 'Crisp hearth-baked northern flatbread dusted with sea salt.',
  },
  {
    id: 'honey_loaf',
    name: 'Honey Wheat Loaf',
    priceSilver: 20,
    hungerRestore: 32,
    thirstRestore: 0,
    hpRestore: 20,
    vigorSeconds: 0,
    description: 'Warm golden crust brushed with wild fjord honey.',
  },
  {
    id: 'cardamom_bun',
    name: 'Warm Cardamom Bun',
    priceSilver: 24,
    hungerRestore: 20,
    thirstRestore: 0,
    hpRestore: 16,
    vigorSeconds: 60,
    description: 'Swirled spiced pastry for brisk mornings on the road.',
  },
  {
    id: 'berry_tart',
    name: 'Fjord Berry Tart',
    priceSilver: 29,
    hungerRestore: 22,
    thirstRestore: 12,
    hpRestore: 28,
    vigorSeconds: 30,
    description: 'Flaky butter crust filled with tart lingonberries and cream.',
  },
  {
    id: 'meat_pie',
    name: 'Spiced Meat Pie',
    priceSilver: 40,
    hungerRestore: 48,
    thirstRestore: 0,
    hpRestore: 42,
    vigorSeconds: 45,
    description: 'Savory beef and herb hand-pie baked until bubbling hot.',
  },
  {
    id: 'harvest_galette',
    name: 'Golden Pumpkin Galette',
    priceSilver: 46,
    hungerRestore: 52,
    thirstRestore: 18,
    hpRestore: 46,
    vigorSeconds: 90,
    description: 'Ingrid’s signature sweet roasted pumpkin and barley pastry.',
  },
];

export const BAKERY_ITEM_IDS: BakeryItemId[] = BAKERY_ITEMS.map((b) => b.id);

export function createEmptyBakeryItems(): Record<BakeryItemId, number> {
  return {
    honey_loaf: 0,
    barley_flatbread: 0,
    berry_tart: 0,
    meat_pie: 0,
    cardamom_bun: 0,
    harvest_galette: 0,
  };
}

export type TavernDineItemId =
  | 'harbor_ale'
  | 'honey_mead'
  | 'dark_stout'
  | 'lamb_stew'
  | 'salmon_plate'
  | 'boar_platter'
  | 'skalds_feast';

export interface TavernDineItemDef {
  id: TavernDineItemId;
  name: string;
  category: 'drink' | 'meal';
  priceSilver: number;
  hungerRestore: number;
  thirstRestore: number;
  hpRestore: number;
  staminaRestore: number;
  vigorSeconds: number;
  description: string;
}

export const TAVERN_DINE_MENU: TavernDineItemDef[] = [
  {
    id: 'harbor_ale',
    name: 'Cold Harbor Ale',
    category: 'drink',
    priceSilver: 14,
    hungerRestore: 4,
    thirstRestore: 38,
    hpRestore: 10,
    staminaRestore: 35,
    vigorSeconds: 45,
    description: 'Crisp foam-topped northern ale poured straight from the oak keg. Dine-in only.',
  },
  {
    id: 'honey_mead',
    name: 'Spiced Honey Mead',
    category: 'drink',
    priceSilver: 26,
    hungerRestore: 6,
    thirstRestore: 48,
    hpRestore: 20,
    staminaRestore: 55,
    vigorSeconds: 90,
    description: 'Warm golden mead steeped with clover honey and juniper berries. Dine-in only.',
  },
  {
    id: 'dark_stout',
    name: 'Frostpeak Dark Stout',
    category: 'drink',
    priceSilver: 34,
    hungerRestore: 10,
    thirstRestore: 52,
    hpRestore: 28,
    staminaRestore: 75,
    vigorSeconds: 120,
    description: 'Rich roasted malt ale prized by raiders after long voyages. Dine-in only.',
  },
  {
    id: 'lamb_stew',
    name: 'Hearth Lamb Stew',
    category: 'meal',
    priceSilver: 32,
    hungerRestore: 52,
    thirstRestore: 14,
    hpRestore: 46,
    staminaRestore: 45,
    vigorSeconds: 60,
    description: 'Steaming wooden bowl of slow-simmered lamb, barley, and root herbs. Dine-in only.',
  },
  {
    id: 'salmon_plate',
    name: 'Seared Fjord Salmon',
    category: 'meal',
    priceSilver: 38,
    hungerRestore: 56,
    thirstRestore: 10,
    hpRestore: 58,
    staminaRestore: 55,
    vigorSeconds: 90,
    description: 'Butter-charred fjord salmon with dill and toasted rye. Dine-in only.',
  },
  {
    id: 'boar_platter',
    name: 'Roast Boar Platter',
    category: 'meal',
    priceSilver: 48,
    hungerRestore: 74,
    thirstRestore: 12,
    hpRestore: 72,
    staminaRestore: 70,
    vigorSeconds: 120,
    description: 'Carved hearth-roasted boar served sizzling on an oak trencher. Dine-in only.',
  },
  {
    id: 'skalds_feast',
    name: "Skald's Feast",
    category: 'meal',
    priceSilver: 68,
    hungerRestore: 100,
    thirstRestore: 65,
    hpRestore: 100,
    staminaRestore: 100,
    vigorSeconds: 210,
    description: 'Full hall spread of roast meats, salmon, bread, and honey mead. Dine-in only.',
  },
];

export interface NpcRequest {
  id: string;
  npcId: NpcId;
  npcName: string;
  title: string;
  kind: 'hides' | 'fish' | 'crops' | 'ore' | 'wolves' | 'craft';
  target: number;
  progress: number;
  rewardGold: number;
  rewardRenown: number;
}

export interface PondFishSave {
  id: string;
  species: FishSpecies;
  progress: number; // 0..1 fingerling -> grown (10 in-game days)
  ageDays?: number;
  breedCooldown?: number; // in-game days until this fish can breed again
  stage: 'fingerling' | 'grown';
}

export const POND_BUILD_COST = 96;
export const MAX_POND_FISH = 10;

export const POND_UPGRADES: Record<1 | 2 | 3 | 4, FarmUpgradeTierDef> = {
  1: { tier: 1, name: 'Dug Pond', capacity: 10, bonus: 1.0, barrelCapacityPct: 100, costGold: 0, description: 'Small earthen basin & 100% feed barrel' },
  2: { tier: 2, name: 'Stone-Lined Basin', capacity: 20, bonus: 1.25, barrelCapacityPct: 200, costGold: 280, description: 'Reinforced stone bank & 200% feed barrel' },
  3: { tier: 3, name: 'Fishery Dock', capacity: 35, bonus: 1.55, barrelCapacityPct: 350, costGold: 720, description: 'Expanded pond, pier lantern & 350% barrel' },
  4: { tier: 4, name: 'Royal Hatchery', capacity: 50, bonus: 2.0, barrelCapacityPct: 500, costGold: 1500, description: 'Stone-coped pond, 2x growth & 500% barrel' },
};

export function getPondTier(save: { pondTier?: number }): 1 | 2 | 3 | 4 {
  const t = Math.round(save.pondTier ?? 1);
  return (t < 1 ? 1 : t > 4 ? 4 : t) as 1 | 2 | 3 | 4;
}

export function getMaxPondFish(save: { pondTier?: number }): number {
  return POND_UPGRADES[getPondTier(save)].capacity;
}

export function getPondGrowthMult(save: { pondTier?: number }): number {
  return POND_UPGRADES[getPondTier(save)].bonus ?? 1.0;
}

export function getPondBarrelMax(save: { pondTier?: number }): number {
  return POND_UPGRADES[getPondTier(save)].barrelCapacityPct;
}

export const BASE_FARM_PLOTS = 6;
export const MAX_FARM_PLOTS = 20;
export const FARM_PLOTS_PER_UPGRADE = 3;

export function getFarmPlotUpgradeCostGold(currentPlots: number): number {
  const added = Math.max(0, currentPlots - BASE_FARM_PLOTS);
  const step = Math.floor(added / FARM_PLOTS_PER_UPGRADE);
  return 120 + step * 140;
}

export const EXTRA_CHEST_COST = 800;
export const BASE_CHEST_STORAGE = 300;
export const EXTRA_CHEST_BONUS = 120;

export interface HouseFurnitureDef {
  type: HouseFurnitureType;
  name: string;
  cost: number;
  wallMounted?: boolean;
  description: string;
}

export const HOUSE_FURNITURE_DEFS: Record<HouseFurnitureType, HouseFurnitureDef> = {
  chest: {
    type: 'chest',
    name: 'Storage Chest',
    cost: EXTRA_CHEST_COST,
    description: 'Adds +120 extra storage slots inside your house',
  },
  bed: {
    type: 'bed',
    name: 'Viking Timber Bed',
    cost: 112,
    description: 'Sleep to restore full HP/stamina and advance to morning',
  },
  table: {
    type: 'table',
    name: 'Feast Table',
    cost: 72,
    description: 'Sturdy oak hall table for your homestead interior',
  },
  chair: {
    type: 'chair',
    name: 'Carved Chair',
    cost: 36,
    description: 'Simple Norse timber seat beside the hearth or table',
  },
  weapon_rack: {
    type: 'weapon_rack',
    name: 'Weapon Rack',
    cost: 128,
    description: 'Display & quickly swap your unlocked weapons indoors',
  },
  rug: {
    type: 'rug',
    name: 'Woven Wool Rug',
    cost: 52,
    description: 'Warm red-gold patterned rug for the cabin floor',
  },
  shield_wall: {
    type: 'shield_wall',
    name: 'Wall Shield',
    cost: 60,
    wallMounted: true,
    description: 'Painted Viking round shield mounted on a cabin wall',
  },
  lantern: {
    type: 'lantern',
    name: 'Iron Lantern',
    cost: 64,
    description: 'Warm flickering candlelight brightening your home',
  },
  hearth_pot: {
    type: 'hearth_pot',
    name: 'Cooking Hearth Pot',
    cost: 88,
    description: 'Simmer fresh fish or meat indoors to restore full health',
  },
  amber_brazier: {
    type: 'amber_brazier',
    name: 'Baltic Amber Brazier',
    cost: 232,
    description: 'Exotic carved bronze-and-amber brazier sold by Orik the Town Merchant',
  },
};

export interface HouseItemSave {
  id: string;
  type: HouseFurnitureType;
  x: number; // local cabin coord (-5..5)
  z: number; // local cabin coord (-4.2..4.2)
  rotY: number;
}

export interface ArmorDef {
  id: ArmorId;
  name: string;
  cost: number;
  sellValue: number;
  defensePct: number; // 0..0.48
  weight: number;
  description: string;
}

export const ARMOR_DEFS: Record<ArmorId, ArmorDef> = {
  none: {
    id: 'none',
    name: 'Tunic',
    cost: 0,
    sellValue: 0,
    defensePct: 0,
    weight: 0,
    description: 'Simple wool tunic offering no armor',
  },
  leather: {
    id: 'leather',
    name: 'Boiled Leather',
    cost: 96,
    sellValue: 65,
    defensePct: 0.18,
    weight: 3,
    description: 'Supple stitched hide reducing damage by 18%',
  },
  mail: {
    id: 'mail',
    name: 'Iron Chain Mail',
    cost: 272,
    sellValue: 185,
    defensePct: 0.34,
    weight: 7,
    description: 'Linked iron rings blocking 34% of incoming blows',
  },
  plate: {
    id: 'plate',
    name: 'Jarl Scale Plate',
    cost: 608,
    sellValue: 410,
    defensePct: 0.48,
    weight: 10,
    description: 'Layered steel scales deflecting 48% of damage',
  },
};

// ---- 5-STAT RPG COMBAT PROGRESSION (+ INTELLIGENCE) & LEVELING ----
export type CombatStatKey = 'str' | 'def' | 'spd' | 'dex' | 'int';
export interface CombatStats {
  str: number;
  def: number;
  spd: number;
  dex: number;
  int: number;
}

export const STAT_KEYS: CombatStatKey[] = ['str', 'def', 'spd', 'dex', 'int'];

export const STAT_META: Record<CombatStatKey, { label: string; short: string; desc: string; barColor: string }> = {
  str: {
    label: 'Strength',
    short: 'STR',
    desc: 'Melee damage, carry capacity & timber/ore power',
    barColor: '#ef4444',
  },
  def: {
    label: 'Defense',
    short: 'DEF',
    desc: 'Damage reduction, max HP toughness & block mitigation',
    barColor: '#38bdf8',
  },
  spd: {
    label: 'Speed',
    short: 'SPD',
    desc: 'Movement speed & faster weapon recovery',
    barColor: '#34d399',
  },
  dex: {
    label: 'Dexterity',
    short: 'DEX',
    desc: 'Critical hits, evasion, dodge cost & bow precision',
    barColor: '#fbbf24',
  },
  int: {
    label: 'Intelligence',
    short: 'INT',
    desc: 'Norse Magic potency, lower backfire risk, smith precision & max Focus',
    barColor: '#a78bfa',
  },
};

export const INITIAL_COMBAT_STATS: CombatStats = { str: 10, def: 10, spd: 10, dex: 10, int: 10 };
export const MAX_STAT_LEVEL = Number.POSITIVE_INFINITY;

export function statXpForNext(level: number): number {
  return Math.round(55 + level * 4.5 + Math.pow(Math.max(0, level - 8), 1.35) * 2.2);
}

export function playerLevelXpForNext(level: number): number {
  const lv = Math.max(1, Math.round(level));
  if (lv >= 200) {
    const over = lv - 200;
    return Math.round(300_000 + over * 18_500 + Math.pow(over, 1.55) * 420);
  }
  if (lv >= 60) {
    const over = lv - 60;
    const t = over / 140; // 0 at Lv. 60 -> 1 at Lv. 200
    return Math.round(21_500 + over * 1_150 + Math.pow(t, 1.95) * 117_500);
  }
  return Math.round(80 + lv * 42 + Math.pow(lv - 1, 1.48) * 14);
}

/**
 * Awards 10 to 30 allocatable stat points per level up (scales with tier & milestones).
 */
export function statPointsForLevel(newLevel: number): number {
  const lv = Math.max(1, Math.round(newLevel));
  if (lv % 10 === 0) return Math.min(30, 22 + Math.floor(lv / 20) * 2);
  if (lv % 5 === 0) return Math.min(28, 16 + Math.floor(lv / 15) * 2);
  return Math.min(24, 10 + Math.floor((lv - 1) / 8) * 2);
}

export function computeMaxFocus(totalInt: number): number {
  return Math.round(50 + Math.max(0, totalInt) * 5);
}

export function formationXpForNext(level: number): number {
  return Math.round(45 + level * 14 + Math.pow(Math.max(0, level - 1), 1.25) * 4);
}

export type NorseRitualId = 'seidr' | 'galdr' | 'rune_ward';
export interface NorseRitualDef {
  id: NorseRitualId;
  name: string;
  school: 'Seiðr' | 'Galdr' | 'Rune Magic';
  focusCost: number;
  baseBackfirePct: number;
  minIntRecommended: number;
  description: string;
}

export const NORSE_RITUAL_DEFS: Record<NorseRitualId, NorseRitualDef> = {
  seidr: {
    id: 'seidr',
    name: 'Seiðr Mending Chant',
    school: 'Seiðr',
    focusCost: 24,
    baseBackfirePct: 36,
    minIntRecommended: 20,
    description: 'Restores HP & Stamina scaled by Intelligence.',
  },
  galdr: {
    id: 'galdr',
    name: 'Galdr War-Verse',
    school: 'Galdr',
    focusCost: 30,
    baseBackfirePct: 42,
    minIntRecommended: 28,
    description: 'Bolsters combat vigor, focus regen & warband morale.',
  },
  rune_ward: {
    id: 'rune_ward',
    name: 'Carve Protection Rune',
    school: 'Rune Magic',
    focusCost: 36,
    baseBackfirePct: 48,
    minIntRecommended: 35,
    description: 'Grants a temporary runic barrier & restores Focus on success.',
  },
};

export function computeRitualBackfireChance(totalInt: number, baseBackfirePct: number): number {
  const reduction = Math.max(0, totalInt - 10) * 0.95;
  return Math.max(0.03, Math.min(0.65, (baseBackfirePct - reduction) / 100));
}

export type ShrineBlessingKind = 'harvest' | 'calm_seas' | 'fortune';
export interface ShrineBlessingDef {
  id: ShrineBlessingKind;
  name: string;
  durationDays: number;
  description: string;
}

export const SHRINE_BLESSING_DEFS: Record<ShrineBlessingKind, ShrineBlessingDef> = {
  harvest: {
    id: 'harvest',
    name: 'Freyr’s Harvest Blessing',
    durationDays: 3,
    description: '+35% crop yield on harvests for 3 days.',
  },
  calm_seas: {
    id: 'calm_seas',
    name: 'Njörðr’s Calm Seas',
    durationDays: 3,
    description: '+20% sailing speed & steadier waters for 3 days.',
  },
  fortune: {
    id: 'fortune',
    name: 'Norns’ Fortune Blessing',
    durationDays: 3,
    description: 'Higher gold & material luck from chests & fishing for 3 days (never Mythical relics).',
  },
};

// ---- WEAPON MASTERY PROGRESSION (Sword, Archery, Shield/Block: Lv. 1..100) ----
export type WeaponMasteryKey = 'sword' | 'archery' | 'shield';
export interface WeaponMasteryLevels {
  sword: number;
  archery: number;
  shield: number;
}
export const MASTERY_KEYS: WeaponMasteryKey[] = ['sword', 'archery', 'shield'];
export const INITIAL_MASTERY_LEVELS: WeaponMasteryLevels = { sword: 1, archery: 1, shield: 1 };
export const MAX_MASTERY_LEVEL = 100;
export const ARROW_BUNDLE_SIZE = 12;
export const ARROW_BUNDLE_SILVER = 22;
export const MAX_ARROWS = 60;
export const FISHING_ROD_COST_SILVER = 53;
export const FISHING_ROD_MAX_USES = 20;

export const MASTERY_META: Record<WeaponMasteryKey, { label: string; short: string; desc: string; barColor: string }> = {
  sword: {
    label: 'Sword Mastery',
    short: 'Sword',
    desc: 'Boosts slash damage, combo speed & armor penetration',
    barColor: '#f97316',
  },
  archery: {
    label: 'Archery Mastery',
    short: 'Archery',
    desc: 'Faster draw, steadier aim, flatter arc & crit damage',
    barColor: '#a3e635',
  },
  shield: {
    label: 'Shield/Block Mastery',
    short: 'Shield',
    desc: 'Less block stamina drain, wider Perfect Parry & durability',
    barColor: '#60a5fa',
  },
};

export function masteryXpForNext(level: number): number {
  return Math.round(40 + level * 6.5 + Math.pow(Math.max(0, level - 1), 1.28) * 2.0);
}

// Anti-spam Barracks training limits & survival costs
export const MAX_DAILY_TRAINING_TOTAL = 3;
export const MAX_DAILY_TRAINING_PER_STAT = 1;
export const TRAINING_HOURS_COST = 2.5;
export const TRAINING_STAMINA_COST = 52;
export const TRAINING_HUNGER_COST = 22;
export const TRAINING_THIRST_COST = 26;
export const TRAINING_MIN_NEED_PCT = 30;

// Earl's Raiding Party gate (Age 18 + Enlisted + Combat Stats)
export const EARL_RAID_MIN_AGE = 18;
export const EARL_RAID_REQ_STATS: CombatStats = { str: 20, def: 18, spd: 16, dex: 16, int: 10 };
export const EARL_RAID_DURATION_MIN_DAYS = 26;
export const EARL_RAID_DURATION_MAX_DAYS = 32; // ~1 month voyage
export const EARL_RAID_COOLDOWN_DAYS = 14;

export interface EarlRaidReport {
  targetName: string;
  daysTaken: number;
  gold: number;
  plunder: number;
  ore: number;
  hides: number;
  reputation: number;
  exoticFound: string | null;
  statXp: CombatStats;
}

// Wearable gear slots with flat +Stat bonuses
export type HelmetId = 'none' | 'leather_cap' | 'iron_helm' | 'gjermundbu';
export type BootsId = 'none' | 'wool_wraps' | 'leather_boots' | 'iron_greaves';
export type GauntletsId = 'none' | 'cloth_wraps' | 'hide_bracers' | 'steel_gauntlets';

export interface GearBonusDef {
  id: string;
  name: string;
  cost: number;
  bonuses: Partial<CombatStats>;
  description: string;
}

export const ARMOR_STAT_BONUSES: Record<ArmorId, Partial<CombatStats>> = {
  none: {},
  leather: { def: 3, spd: 1 },
  mail: { def: 6, str: 1 },
  plate: { def: 10, str: 2 },
};

export const WEAPON_STAT_BONUSES: Record<WeaponId, Partial<CombatStats>> = {
  unarmed: {},
  spear: { str: 2, dex: 2 },
  bow: { dex: 4, spd: 1 },
  sword: { str: 3, def: 2 },
  axe: { str: 5, def: 1 },
};

export const RARITY_STAT_BONUS: Record<WeaponRarity, number> = {
  Common: 0,
  Uncommon: 1,
  Unique: 2,
  Rare: 3,
  Legendary: 5,
  Mythical: 8,
};

export const HELMET_DEFS: Record<HelmetId, GearBonusDef> = {
  none: { id: 'none', name: 'Bare Head', cost: 0, bonuses: {}, description: 'No headgear equipped' },
  leather_cap: { id: 'leather_cap', name: 'Leather Cap', cost: 60, bonuses: { def: 2, dex: 1 }, description: 'Light stitched cap for scouts' },
  iron_helm: { id: 'iron_helm', name: 'Iron Nasal Helm', cost: 176, bonuses: { def: 4, str: 1 }, description: 'Riveted iron helm worn by town guards' },
  gjermundbu: { id: 'gjermundbu', name: 'Gjermundbu Spectacle Helm', cost: 432, bonuses: { def: 7, str: 2, dex: 1 }, description: 'Lordly Viking steel helm' },
};

export const BOOTS_DEFS: Record<BootsId, GearBonusDef> = {
  none: { id: 'none', name: 'Simple Sandals', cost: 0, bonuses: {}, description: 'Basic worn footwear' },
  wool_wraps: { id: 'wool_wraps', name: 'Wool Leg-Wraps', cost: 52, bonuses: { spd: 2 }, description: 'Warm tight bindings for nimble footing' },
  leather_boots: { id: 'leather_boots', name: 'Ranger Leather Boots', cost: 148, bonuses: { spd: 4, dex: 1 }, description: 'Tough soles built for long marches' },
  iron_greaves: { id: 'iron_greaves', name: 'Iron-Shod Greaves', cost: 344, bonuses: { def: 4, spd: 3 }, description: 'Balanced war-boots protecting shins' },
};

export const GAUNTLETS_DEFS: Record<GauntletsId, GearBonusDef> = {
  none: { id: 'none', name: 'Bare Hands', cost: 0, bonuses: {}, description: 'No hand protection equipped' },
  cloth_wraps: { id: 'cloth_wraps', name: 'Linen Grip Wraps', cost: 56, bonuses: { dex: 2 }, description: 'Steady grip for bows and blades' },
  hide_bracers: { id: 'hide_bracers', name: 'Studded Hide Bracers', cost: 156, bonuses: { str: 2, def: 2, dex: 1 }, description: 'Reinforced cuffs for melee brawls' },
  steel_gauntlets: { id: 'steel_gauntlets', name: 'Steel War Gauntlets', cost: 384, bonuses: { str: 4, def: 3, dex: 2 }, description: 'Heavy plate gloves forged for war' },
};

export function formatStatBonusSummary(bonuses: Partial<CombatStats>): string {
  const parts: string[] = [];
  for (const k of STAT_KEYS) {
    const v = bonuses[k] ?? 0;
    if (v > 0) parts.push(`+${v} ${STAT_META[k].short}`);
  }
  return parts.length > 0 ? parts.join(' · ') : 'No stat bonus';
}

export type EnlistKitId = 'bow' | 'sword' | 'spear_bow';

export const ENLIST_ARMOR_BONUS = 10;

export interface EnlistKitDef {
  id: EnlistKitId;
  title: string;
  shortLabel: string;
  weapons: WeaponId[];
  arrows: number;
  armorBonus: number;
  description: string;
}

export const ENLIST_STARTER_KITS: EnlistKitDef[] = [
  {
    id: 'bow',
    title: 'Bow & Arrows',
    shortLabel: 'Bow & Arrows',
    weapons: ['bow'],
    arrows: 24,
    armorBonus: ENLIST_ARMOR_BONUS,
    description: 'Basic Bow, 24 Arrows & +10 Garrison Armor',
  },
  {
    id: 'sword',
    title: 'Basic Sword',
    shortLabel: 'Sword',
    weapons: ['sword'],
    arrows: 0,
    armorBonus: ENLIST_ARMOR_BONUS,
    description: 'Basic Sword & +10 Garrison Armor',
  },
  {
    id: 'spear_bow',
    title: 'Spear & Bow',
    shortLabel: 'Spear & Bow',
    weapons: ['spear', 'bow'],
    arrows: 12,
    armorBonus: ENLIST_ARMOR_BONUS,
    description: 'Basic Spear, Basic Bow, 12 Arrows & +10 Garrison Armor',
  },
];

export function computeEquipmentStatBonuses(
  save: Pick<
    SaveState,
    'armor' | 'helmet' | 'boots' | 'gauntlets' | 'hasVarangianCloak' | 'craftedWeapons' | 'equippedCraftedId'
  > & { enlistArmorBonus?: number },
  activeWeapon: WeaponId = 'unarmed',
): CombatStats {
  const out: CombatStats = { str: 0, def: 0, spd: 0, dex: 0, int: 0 };
  const add = (b?: Partial<CombatStats>) => {
    if (!b) return;
    out.str += b.str ?? 0;
    out.def += b.def ?? 0;
    out.spd += b.spd ?? 0;
    out.dex += b.dex ?? 0;
    out.int += b.int ?? 0;
  };
  add(ARMOR_STAT_BONUSES[save.armor ?? 'none']);
  add(HELMET_DEFS[save.helmet ?? 'none']?.bonuses);
  add(BOOTS_DEFS[save.boots ?? 'none']?.bonuses);
  add(GAUNTLETS_DEFS[save.gauntlets ?? 'none']?.bonuses);
  if (save.hasVarangianCloak) {
    add({ def: 3, spd: 2, dex: 2 });
  }
  if ((save.enlistArmorBonus ?? 0) > 0) {
    out.def += save.enlistArmorBonus ?? 0;
  }
  add(WEAPON_STAT_BONUSES[activeWeapon]);
  if (save.equippedCraftedId) {
    const crafted = (save.craftedWeapons ?? []).find(
      (c) => c.id === save.equippedCraftedId && c.weaponType === activeWeapon,
    );
    if (crafted) {
      const rBonus = RARITY_STAT_BONUS[migrateWeaponRarity(crafted.rarity)] ?? 0;
      if (rBonus > 0) {
        out.str += rBonus;
        if (activeWeapon === 'bow') out.dex += rBonus;
        else if (activeWeapon === 'sword') out.def += Math.max(1, Math.floor(rBonus * 0.75));
        else if (activeWeapon === 'spear') out.dex += Math.max(1, Math.floor(rBonus * 0.75));
        else if (activeWeapon === 'axe') out.str += Math.max(1, Math.floor(rBonus * 0.5));
      }
    }
  }
  return out;
}

export const MAX_MERCHANT_BLUEPRINTS = 30;

export const NORMAL_WEAPON_PRICE_MULT = 0.9;

export interface ForgeBlueprintDef {
  id: BlueprintId;
  name: string;
  weaponType: WeaponId;
  minSkill: number;
  requiresOwnership?: boolean;
  merchantSold?: boolean;
  merchantCost?: number;
  blueprintTier?: WeaponRarity;
  minSmithRank?: number;
  meteoricIronCost?: number;
  runeSteelCost?: number;
  dragonBoneCost?: number;
  originLabel?: string;
  oreCost: number;
  woodCost: number;
  hideCost: number;
  baseDamage: number;
  baseSell: number;
  weight: number;
  description: string;
}

export function getBlueprintMerchantPrice(baseCost: number, merchantPriceMult: number): number {
  return Math.max(45, Math.round(baseCost * (1.5 - merchantPriceMult * 0.5)));
}

export const FORGE_BLUEPRINTS: ForgeBlueprintDef[] = [
  // Core starter & compound blueprints (5)
  {
    id: 'spear',
    name: 'Iron Spear',
    weaponType: 'spear',
    minSkill: 1,
    oreCost: 2,
    woodCost: 1,
    hideCost: 0,
    baseDamage: 27,
    baseSell: 126,
    weight: 3,
    description: 'Reach weapon ideal for hunting & mounted charges',
  },
  {
    id: 'bow',
    name: 'Reinforced Bow',
    weaponType: 'bow',
    minSkill: 2,
    oreCost: 1,
    woodCost: 3,
    hideCost: 1,
    baseDamage: 28,
    baseSell: 176,
    weight: 2,
    description: 'Laminated ash bow with iron nocks and taut cord',
  },
  {
    id: 'sword',
    name: 'Viking Broadsword',
    weaponType: 'sword',
    minSkill: 2,
    oreCost: 3,
    woodCost: 1,
    hideCost: 1,
    baseDamage: 31,
    baseSell: 234,
    weight: 4,
    description: 'Balanced steel blade paired with oak shield',
  },
  {
    id: 'axe',
    name: 'Bearded Dane Axe',
    weaponType: 'axe',
    minSkill: 3,
    oreCost: 4,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 52,
    baseSell: 347,
    weight: 6,
    description: 'Heavy cleaver forged to shatter shields',
  },
  {
    id: 'warblade',
    name: 'Jarl Warblade',
    weaponType: 'sword',
    minSkill: 4,
    requiresOwnership: true,
    oreCost: 5,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 44,
    baseSell: 620,
    weight: 4,
    description: 'Masterwork lordly blade exclusive to compound owners',
  },

  // 30 Merchant-Purchasable Weapon Blueprints
  // Normal (7 — reduced 10%)
  {
    id: 'bp_ash_pike',
    name: 'Ashwood Pike',
    weaponType: 'spear',
    minSkill: 1,
    merchantSold: true,
    merchantCost: 126,
    blueprintTier: 'Common',
    oreCost: 2,
    woodCost: 2,
    hideCost: 0,
    baseDamage: 28,
    baseSell: 135,
    weight: 3,
    description: 'Light militia pike balanced for swift thrusts',
  },
  {
    id: 'bp_pine_shortbow',
    name: 'Pine Scout Bow',
    weaponType: 'bow',
    minSkill: 1,
    merchantSold: true,
    merchantCost: 144,
    blueprintTier: 'Common',
    oreCost: 1,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 27,
    baseSell: 155,
    weight: 2,
    description: 'Compact woodland bow built for fast draws',
  },
  {
    id: 'bp_iron_seax',
    name: 'Iron Seax',
    weaponType: 'sword',
    minSkill: 1,
    merchantSold: true,
    merchantCost: 162,
    blueprintTier: 'Common',
    oreCost: 2,
    woodCost: 1,
    hideCost: 1,
    baseDamage: 30,
    baseSell: 175,
    weight: 3,
    description: 'Sturdy single-edged Viking utility blade',
  },
  {
    id: 'bp_hatchet_axe',
    name: 'Skirmish Hatchet',
    weaponType: 'axe',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 198,
    blueprintTier: 'Common',
    oreCost: 3,
    woodCost: 2,
    hideCost: 0,
    baseDamage: 46,
    baseSell: 215,
    weight: 5,
    description: 'Quick-swinging raiding hatchet for coastal landings',
  },
  {
    id: 'bp_oak_lance',
    name: 'Oak Boar Spear',
    weaponType: 'spear',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 216,
    blueprintTier: 'Common',
    oreCost: 3,
    woodCost: 2,
    hideCost: 0,
    baseDamage: 32,
    baseSell: 230,
    weight: 3,
    description: 'Winged hunting spear designed to halt charging beasts',
  },
  {
    id: 'bp_horn_flatbow',
    name: 'Horn Flatbow',
    weaponType: 'bow',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 252,
    blueprintTier: 'Common',
    oreCost: 2,
    woodCost: 3,
    hideCost: 1,
    baseDamage: 31,
    baseSell: 265,
    weight: 2,
    description: 'Horn-reinforced limbs add steady snap and range',
  },
  {
    id: 'bp_raider_cleaver',
    name: 'Raider Broad Cleaver',
    weaponType: 'axe',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 288,
    blueprintTier: 'Common',
    oreCost: 4,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 52,
    baseSell: 300,
    weight: 6,
    description: 'Wide-bearded raiding axe built for heavy chops',
  },

  // Unique (7)
  {
    id: 'bp_bone_javelin',
    name: 'Carved Bone Spear',
    weaponType: 'spear',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 360,
    blueprintTier: 'Uncommon',
    oreCost: 3,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 36,
    baseSell: 340,
    weight: 3,
    description: 'Whale-bone collar reinforces a barbed fjord spearhead',
  },
  {
    id: 'bp_yew_longbow',
    name: 'Yew Fjord Longbow',
    weaponType: 'bow',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 390,
    blueprintTier: 'Uncommon',
    oreCost: 2,
    woodCost: 4,
    hideCost: 1,
    baseDamage: 35,
    baseSell: 375,
    weight: 2,
    description: 'Tall seasoned yew bow favored by cliffside sentries',
  },
  {
    id: 'bp_skagen_blade',
    name: 'Skagen Hearthblade',
    weaponType: 'sword',
    minSkill: 2,
    merchantSold: true,
    merchantCost: 420,
    blueprintTier: 'Uncommon',
    oreCost: 4,
    woodCost: 1,
    hideCost: 1,
    baseDamage: 38,
    baseSell: 410,
    weight: 4,
    description: 'Pattern-welded blade etched with Skagen knotwork',
  },
  {
    id: 'bp_iron_halberd',
    name: 'Iron Boarding Spear',
    weaponType: 'spear',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 460,
    blueprintTier: 'Uncommon',
    oreCost: 4,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 40,
    baseSell: 455,
    weight: 4,
    description: 'Hooked longship polearm made to clear enemy decks',
  },
  {
    id: 'bp_recurve_bow',
    name: 'Sinew Recurve Bow',
    weaponType: 'bow',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 490,
    blueprintTier: 'Uncommon',
    oreCost: 2,
    woodCost: 4,
    hideCost: 2,
    baseDamage: 39,
    baseSell: 485,
    weight: 2,
    description: 'Stepped eastern recurve limbs built for horseback shots',
  },
  {
    id: 'bp_bear_bearded',
    name: 'Bear-Crest Dane Axe',
    weaponType: 'axe',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 540,
    blueprintTier: 'Uncommon',
    oreCost: 4,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 59,
    baseSell: 530,
    weight: 6,
    description: 'Fur-wrapped ash haft crowned by a broad steel crescent',
  },
  {
    id: 'bp_ulfsark_sword',
    name: 'Ulfsark War Sword',
    weaponType: 'sword',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 590,
    blueprintTier: 'Uncommon',
    oreCost: 4,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 42,
    baseSell: 580,
    weight: 4,
    description: 'Wolf-pommeled broadsword carried by champion raiders',
  },

  // Rare (7 — strictly higher than Normal & Unique)
  {
    id: 'sunblade',
    name: 'Sunfire Runeblade',
    weaponType: 'sword',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 720,
    blueprintTier: 'Rare',
    oreCost: 6,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 56,
    baseSell: 980,
    weight: 4,
    description: 'Exotic rune-etched blueprint sold by Orik the Traveling Merchant',
  },
  {
    id: 'bp_frost_spear',
    name: 'Rime-Tipped Spear',
    weaponType: 'spear',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 780,
    blueprintTier: 'Rare',
    oreCost: 5,
    woodCost: 2,
    hideCost: 1,
    baseDamage: 47,
    baseSell: 760,
    weight: 3,
    description: 'Pale-quenched steel leaf head that cuts through mail',
  },
  {
    id: 'bp_storm_bow',
    name: 'Galehorn Warbow',
    weaponType: 'bow',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 840,
    blueprintTier: 'Rare',
    oreCost: 3,
    woodCost: 4,
    hideCost: 2,
    baseDamage: 46,
    baseSell: 820,
    weight: 2,
    description: 'Heavy draw bow that drives shafts against sea wind',
  },
  {
    id: 'bp_sea_saber',
    name: 'Fjord Raider Saber',
    weaponType: 'sword',
    minSkill: 3,
    merchantSold: true,
    merchantCost: 920,
    blueprintTier: 'Rare',
    oreCost: 5,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 49,
    baseSell: 900,
    weight: 3,
    description: 'Curved steel blade modeled after southern trade guards',
  },
  {
    id: 'bp_kraken_axe',
    name: 'Sea-Reaver Great Axe',
    weaponType: 'axe',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1020,
    blueprintTier: 'Rare',
    oreCost: 6,
    woodCost: 3,
    hideCost: 2,
    baseDamage: 69,
    baseSell: 1020,
    weight: 6,
    description: 'Long-hafted shipwright axe etched with tentacle bands',
  },
  {
    id: 'bp_amber_lance',
    name: 'Baltic Amber Lance',
    weaponType: 'spear',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1100,
    blueprintTier: 'Rare',
    oreCost: 5,
    woodCost: 3,
    hideCost: 2,
    baseDamage: 52,
    baseSell: 1120,
    weight: 4,
    description: 'Cavalry lance inlaid with glowing Baltic amber rings',
  },
  {
    id: 'bp_raven_bow',
    name: 'Raven-Feather Bow',
    weaponType: 'bow',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1220,
    blueprintTier: 'Rare',
    oreCost: 3,
    woodCost: 5,
    hideCost: 2,
    baseDamage: 51,
    baseSell: 1200,
    weight: 2,
    description: 'Dark-stained warbow balanced for lethal accuracy',
  },

  // Epic (5)
  {
    id: 'bp_ulfberht_blade',
    name: 'Ulfberht Frankish Blade',
    weaponType: 'sword',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1550,
    blueprintTier: 'Rare',
    oreCost: 6,
    woodCost: 2,
    hideCost: 2,
    baseDamage: 61,
    baseSell: 1540,
    weight: 4,
    description: 'Crucible-steel sword bearing the famed northern smith mark',
  },
  {
    id: 'bp_skadi_bow',
    name: "Skadi's Huntbow",
    weaponType: 'bow',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1750,
    blueprintTier: 'Rare',
    oreCost: 4,
    woodCost: 5,
    hideCost: 3,
    baseDamage: 59,
    baseSell: 1720,
    weight: 2,
    description: 'Frost-lacquered composite bow prized by mountain hunters',
  },
  {
    id: 'bp_valkyrie_spear',
    name: 'Valkyrie Winged Spear',
    weaponType: 'spear',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 1980,
    blueprintTier: 'Rare',
    oreCost: 6,
    woodCost: 3,
    hideCost: 2,
    baseDamage: 63,
    baseSell: 1940,
    weight: 3,
    description: 'Wing-guarded spear balanced for sweeping dueling strikes',
  },
  {
    id: 'bp_berserk_greataxe',
    name: 'Blood-Iron Greataxe',
    weaponType: 'axe',
    minSkill: 4,
    merchantSold: true,
    merchantCost: 2200,
    blueprintTier: 'Rare',
    oreCost: 7,
    woodCost: 3,
    hideCost: 2,
    baseDamage: 82,
    baseSell: 2180,
    weight: 7,
    description: 'Massive iron beard designed to split oak shields in one blow',
  },
  {
    id: 'bp_skald_falchion',
    name: 'Gilded Varangian Falchion',
    weaponType: 'sword',
    minSkill: 5,
    merchantSold: true,
    merchantCost: 2450,
    blueprintTier: 'Rare',
    oreCost: 6,
    woodCost: 2,
    hideCost: 3,
    baseDamage: 67,
    baseSell: 2420,
    weight: 4,
    description: 'Gold-inlaid saber forged after Miklagard palace patterns',
  },

  // Legendary (4)
  {
    id: 'bp_gungnir_echo',
    name: 'Sky-Iron Rune Spear',
    weaponType: 'spear',
    minSkill: 5,
    merchantSold: true,
    merchantCost: 3400,
    blueprintTier: 'Legendary',
    oreCost: 8,
    woodCost: 4,
    hideCost: 2,
    baseDamage: 74,
    baseSell: 3250,
    weight: 3,
    description: 'Star-forged spear pattern echoed from ancient hall sagas',
  },
  {
    id: 'bp_fenrir_bow',
    name: 'Fenrir-Fang Warbow',
    weaponType: 'bow',
    minSkill: 5,
    merchantSold: true,
    merchantCost: 3900,
    blueprintTier: 'Legendary',
    oreCost: 5,
    woodCost: 6,
    hideCost: 3,
    baseDamage: 71,
    baseSell: 3680,
    weight: 2,
    description: 'Ivory-tipped heavy warbow drawn only by seasoned Jarls',
  },
  {
    id: 'bp_jormungandr_axe',
    name: 'World-Serpent Dane Axe',
    weaponType: 'axe',
    minSkill: 5,
    merchantSold: true,
    merchantCost: 4600,
    blueprintTier: 'Legendary',
    oreCost: 9,
    woodCost: 4,
    hideCost: 3,
    baseDamage: 96,
    baseSell: 4300,
    weight: 7,
    description: 'Colossal rune-bound axe etched with coiled ocean serpents',
  },
  {
    id: 'bp_skofnung_king',
    name: 'High-King Runeblade',
    weaponType: 'sword',
    minSkill: 5,
    merchantSold: true,
    merchantCost: 5400,
    blueprintTier: 'Legendary',
    oreCost: 9,
    woodCost: 3,
    hideCost: 3,
    baseDamage: 84,
    baseSell: 5100,
    weight: 4,
    description: 'Crowned sovereign blade pattern worthy of the archipelago throne',
  },
  // Mythical-Tier Recipes (STRICTLY Rank 96–100 + non-purchasable relics)
  {
    id: 'myth_gungnir',
    name: 'Gungnir, Oath-Spear',
    weaponType: 'spear',
    minSkill: 5,
    minSmithRank: 96,
    blueprintTier: 'Mythical',
    originLabel: 'Origin: ???',
    oreCost: 12,
    woodCost: 6,
    hideCost: 3,
    meteoricIronCost: 2,
    runeSteelCost: 2,
    dragonBoneCost: 1,
    baseDamage: 122,
    baseSell: 65000,
    weight: 3,
    description: 'Relic spear bound in rune-steel that never misses its mark.',
  },
  {
    id: 'myth_alfheim_bow',
    name: 'Starfall Greatbow',
    weaponType: 'bow',
    minSkill: 5,
    minSmithRank: 96,
    blueprintTier: 'Mythical',
    originLabel: 'Origin: ???',
    oreCost: 6,
    woodCost: 8,
    hideCost: 4,
    meteoricIronCost: 1,
    runeSteelCost: 2,
    dragonBoneCost: 2,
    baseDamage: 126,
    baseSell: 82000,
    weight: 2,
    description: 'Ancient yew warbow strung with sinew and starlight.',
  },
  {
    id: 'myth_ymir_axe',
    name: 'Ymir’s Sundering Axe',
    weaponType: 'axe',
    minSkill: 5,
    minSmithRank: 97,
    blueprintTier: 'Mythical',
    originLabel: 'Origin: ???',
    oreCost: 16,
    woodCost: 8,
    hideCost: 4,
    meteoricIronCost: 3,
    runeSteelCost: 2,
    dragonBoneCost: 2,
    baseDamage: 158,
    baseSell: 118000,
    weight: 6,
    description: 'Colossal cleaver quenched in glacier melt and ancient runes.',
  },
  {
    id: 'myth_skofnung',
    name: 'Skofnung, Sunfire Sovereign',
    weaponType: 'sword',
    minSkill: 5,
    minSmithRank: 98,
    blueprintTier: 'Mythical',
    originLabel: 'Origin: ???',
    oreCost: 14,
    woodCost: 6,
    hideCost: 4,
    meteoricIronCost: 3,
    runeSteelCost: 3,
    dragonBoneCost: 2,
    baseDamage: 148,
    baseSell: 160000,
    weight: 4,
    description: 'Pinnacle Mythical blade forged only by Rank 96–100 grandmasters.',
  },
];

export interface WeaponRarityDef {
  id: WeaponRarity;
  label: string;
  rankGate: string;
  color: string;
  borderClass: string;
  badgeClass: string;
  dmgMult: number;
  sellMult: number;
  durability: number;
  bowSpeedMult: number;
  bowGravityMult: number;
  bowRangeMult: number;
  attackSpeedMult: number;
  armorPenBonus: number;
  critBonus: number;
  parryWindowMult: number;
  description: string;
}

export const WEAPON_RARITY_ORDER: WeaponRarity[] = ['Common', 'Uncommon', 'Unique', 'Rare', 'Legendary', 'Mythical'];

export const WEAPON_RARITY_DEFS: Record<WeaponRarity, WeaponRarityDef> = {
  Common: {
    id: 'Common',
    label: 'Common',
    rankGate: 'Bóndi / Starter',
    color: '#A0A0A0',
    borderClass: 'border-[#A0A0A0]/45',
    badgeClass: 'bg-[#A0A0A0]/15 text-[#D6D6D6] border-[#A0A0A0]/50',
    dmgMult: 1.0,
    sellMult: 1.0,
    durability: 100,
    bowSpeedMult: 1.0,
    bowGravityMult: 1.0,
    bowRangeMult: 1.0,
    attackSpeedMult: 1.0,
    armorPenBonus: 0,
    critBonus: 0,
    parryWindowMult: 1.0,
    description: 'Low damage, basic range, 100 durability (cannot be repaired).',
  },
  Uncommon: {
    id: 'Uncommon',
    label: 'Uncommon',
    rankGate: 'Drengr / Landowner',
    color: '#4CAF50',
    borderClass: 'border-[#4CAF50]/55',
    badgeClass: 'bg-[#4CAF50]/20 text-[#9BE79E] border-[#4CAF50]/55',
    dmgMult: 1.18,
    sellMult: 1.4,
    durability: 200,
    bowSpeedMult: 1.16,
    bowGravityMult: 0.86,
    bowRangeMult: 1.22,
    attackSpeedMult: 1.08,
    armorPenBonus: 0.06,
    critBonus: 0.04,
    parryWindowMult: 1.1,
    description: 'Modest bump in damage, range, and draw/swing speed (cannot be repaired).',
  },
  Unique: {
    id: 'Unique',
    label: 'Unique',
    rankGate: '1-of-1 World Find',
    color: '#FF8C00',
    borderClass: 'border-[#FF8C00]/65',
    badgeClass: 'bg-[#FF8C00]/20 text-[#FFD08A] border-[#FF8C00]/65',
    dmgMult: 1.32,
    sellMult: 2.0,
    durability: 600,
    bowSpeedMult: 1.24,
    bowGravityMult: 0.78,
    bowRangeMult: 1.32,
    attackSpeedMult: 1.12,
    armorPenBonus: 0.1,
    critBonus: 0.07,
    parryWindowMult: 1.2,
    description: 'Named 1-of-1 relic with a signature passive perk.',
  },
  Rare: {
    id: 'Rare',
    label: 'Rare',
    rankGate: 'Húskarl',
    color: '#2196F3',
    borderClass: 'border-[#2196F3]/60',
    badgeClass: 'bg-[#2196F3]/20 text-[#90CAF9] border-[#2196F3]/60',
    dmgMult: 1.5,
    sellMult: 2.8,
    durability: 400,
    bowSpeedMult: 1.38,
    bowGravityMult: 0.66,
    bowRangeMult: 1.48,
    attackSpeedMult: 1.18,
    armorPenBonus: 0.18,
    critBonus: 0.1,
    parryWindowMult: 1.25,
    description: 'High raw damage, flatter arrow arc & strong armor pierce.',
  },
  Legendary: {
    id: 'Legendary',
    label: 'Legendary',
    rankGate: 'Hersir / Earl',
    color: '#FFD700',
    borderClass: 'border-[#FFD700]/75',
    badgeClass: 'bg-[#FFD700]/20 text-[#FFE97D] border-[#FFD700]/75 shadow-[0_0_8px_rgba(255,215,0,0.28)]',
    dmgMult: 1.82,
    sellMult: 4.8,
    durability: 800,
    bowSpeedMult: 1.6,
    bowGravityMult: 0.48,
    bowRangeMult: 1.78,
    attackSpeedMult: 1.28,
    armorPenBonus: 0.28,
    critBonus: 0.16,
    parryWindowMult: 1.42,
    description: 'Heavy damage, long velocity arrows, fast swings & crit bonuses.',
  },
  Mythical: {
    id: 'Mythical',
    label: 'Mythical',
    rankGate: 'Konungr Relic',
    color: '#D500F9',
    borderClass: 'border-[#D500F9]/80',
    badgeClass: 'bg-[#D500F9]/22 text-[#F3B3FF] border-[#D500F9]/80 shadow-[0_0_12px_rgba(213,0,249,0.42)]',
    dmgMult: 2.25,
    sellMult: 1.0, // Mythical sell prices use computeMysticalSellValue (20k–200k gold)
    durability: 1000,
    bowSpeedMult: 1.85,
    bowGravityMult: 0.3,
    bowRangeMult: 2.2,
    attackSpeedMult: 1.38,
    armorPenBonus: 0.4,
    critBonus: 0.24,
    parryWindowMult: 1.65,
    description: 'Peak relic tier: maximum range, near-flat arc & devastating power.',
  },
};

/**
 * Keep weapon base damage at full 100% until heavily worn (<35% durability),
 * then ease down gently to at worst 78% just before breaking.
 */
export function getWeaponDurabilityDamageMult(curDur: number, maxDur: number): number {
  if (maxDur <= 0) return 1.0;
  const ratio = Math.max(0, Math.min(1, curDur / maxDur));
  if (ratio >= 0.35) return 1.0;
  const wearFrac = (0.35 - ratio) / 0.35; // 0..1
  return 1.0 - wearFrac * 0.22; // 1.00 -> 0.78
}

export interface UniqueWorldFindDef {
  id: string;
  blueprintId: BlueprintId;
  name: string;
  weaponType: WeaponId;
  damage: number;
  weight: number;
  sellValue: number;
  perk: UniquePerkId;
  sourceHint: string;
  description: string;
}

export const UNIQUE_WORLD_FINDS: UniqueWorldFindDef[] = [
  {
    id: 'uniq_crimson_seax',
    blueprintId: 'bp_iron_seax',
    name: "Bloodfang's Seax",
    weaponType: 'sword',
    damage: 44,
    weight: 3,
    sellValue: 920,
    perk: 'bleed',
    sourceHint: 'Raid Chests & Raider Captains',
    description: 'Notched iron blade recovered from a fallen river-raider. Inflicts Rending Edge bleed.',
  },
  {
    id: 'uniq_gale_recurve',
    blueprintId: 'bp_recurve_bow',
    name: "Hawk-Eye's Recurve",
    weaponType: 'bow',
    damage: 46,
    weight: 2,
    sellValue: 1120,
    perk: 'quick_draw',
    sourceHint: 'Coastal Raid Chests',
    description: 'Bone-tipped hunting bow strung for lightning draws and longer reach.',
  },
  {
    id: 'uniq_oak_breaker',
    blueprintId: 'bp_bear_bearded',
    name: "Skoll's Shield-Cleaver",
    weaponType: 'axe',
    damage: 68,
    weight: 6,
    sellValue: 1380,
    perk: 'shield_break',
    sourceHint: 'Buried Hoards & Island Bosses',
    description: 'Broad-bearded iron axe that shatters enemy shields on impact.',
  },
  {
    id: 'uniq_wardens_pike',
    blueprintId: 'bp_iron_halberd',
    name: "Hakon's Watch-Spear",
    weaponType: 'spear',
    damage: 50,
    weight: 3,
    sellValue: 1240,
    perk: 'parry_guard',
    sourceHint: "Earl's Raid Parties",
    description: 'Balanced guard spear granting wider Perfect Parry timing.',
  },
];

export function isRarityRepairable(rarity: WeaponRarity = 'Common'): boolean {
  return rarity !== 'Common' && rarity !== 'Uncommon';
}

const MYSTICAL_SELL_TABLE: Partial<Record<BlueprintId, Record<CraftedQuality, number>>> = {
  spear: { Crude: 20000, Standard: 32000, Masterwork: 45000 },
  bow: { Crude: 30000, Standard: 48000, Masterwork: 68000 },
  sword: { Crude: 42000, Standard: 65000, Masterwork: 95000 },
  axe: { Crude: 60000, Standard: 92000, Masterwork: 128000 },
  warblade: { Crude: 90000, Standard: 135000, Masterwork: 172000 },
  sunblade: { Crude: 120000, Standard: 160000, Masterwork: 200000 },
};

export function computeMysticalSellValue(blueprintId: BlueprintId, quality: CraftedQuality): number {
  const row = MYSTICAL_SELL_TABLE[blueprintId];
  if (row) return row[quality] ?? row.Standard;
  const bp = FORGE_BLUEPRINTS.find((b) => b.id === blueprintId);
  const base = bp ? bp.baseSell : 300;
  const qMult = quality === 'Masterwork' ? 1.3 : quality === 'Standard' ? 1.0 : 0.72;
  return Math.round(Math.min(240000, Math.max(20000, base * 38 * qMult)));
}

export interface MysticalShopWeaponDef {
  id: string;
  blueprintId: BlueprintId;
  name: string;
  weaponType: WeaponId;
  damage: number;
  buyCost: number;
  sellValue: number;
  weight: number;
  description: string;
}

// Mythical gear is STRICTLY unbuyable — zero items may ever be sold by any vendor.
export const MYSTICAL_SHOP_WEAPONS: MysticalShopWeaponDef[] = [];

// World-discovery relic templates (Origin: "???") — dropped only via rare endgame exploration/bosses.
export const MYTHICAL_RELIC_CATALOG: MysticalShopWeaponDef[] = [
  {
    id: 'relic_gungnir',
    blueprintId: 'myth_gungnir',
    name: 'Gungnir, Oath-Spear',
    weaponType: 'spear',
    damage: 124,
    buyCost: 0,
    sellValue: 65000,
    weight: 3,
    description: 'Rune-bound reach spear steeped in sea-fire',
  },
  {
    id: 'relic_alfheim_bow',
    blueprintId: 'myth_alfheim_bow',
    name: 'Starfall Greatbow',
    weaponType: 'bow',
    damage: 128,
    buyCost: 0,
    sellValue: 82000,
    weight: 2,
    description: 'Ancient yew warbow that looses howling shafts',
  },
  {
    id: 'relic_skofnung',
    blueprintId: 'myth_skofnung',
    name: 'Skofnung, Sunfire Sovereign',
    weaponType: 'sword',
    damage: 152,
    buyCost: 0,
    sellValue: 160000,
    weight: 4,
    description: 'Peak mythical blade — forged of starlight and sky-iron',
  },
  {
    id: 'relic_ymir_axe',
    blueprintId: 'myth_ymir_axe',
    name: 'Ymir’s Sundering Axe',
    weaponType: 'axe',
    damage: 162,
    buyCost: 0,
    sellValue: 128000,
    weight: 6,
    description: 'Titan cleaver capable of rending iron shields',
  },
];

/**
 * Returns the repair cost in **Silver** (100s = 1g), scaled from 80s up to 10g (1000s)
 * depending on weapon rarity rank and fraction of durability missing.
 */
export function getWeaponRepairCost(item: CraftedWeaponItem): number {
  const rarity = migrateWeaponRarity(item.rarity);
  if (!isRarityRepairable(rarity)) return 0;
  const maxDur = item.maxDurability ?? WEAPON_RARITY_DEFS[rarity].durability;
  const curDur = Math.max(0, Math.min(maxDur, item.durability ?? maxDur));
  if (curDur >= maxDur || maxDur <= 0) return 0;
  const missingFrac = (maxDur - curDur) / maxDur;
  const fullRepairSilverByRarity: Record<WeaponRarity, number> = {
    Common: 0,
    Uncommon: 0,
    Unique: 480,     // up to 4g 80s
    Rare: 340,       // up to 3g 40s
    Legendary: 720,  // up to 7g 20s
    Mythical: 1000,  // up to 10g
  };
  const fullSilver = fullRepairSilverByRarity[rarity];
  return Math.min(1000, Math.max(80, Math.round(fullSilver * missingFrac)));
}

export const SMITH_RANK_NAMES = ['Uninitiated', 'Apprentice', 'Journeyman', 'Master', 'Grandmaster', 'Mythical'] as const;
export const SMITH_APPRENTICESHIP_FULL_COST = 1500;
export const SMITH_APPRENTICESHIP_COST = 800;
export const SMITH_MAX_RANK = 100;
// Cumulative XP for tier milestones [unused, Tier1(Rank1), Tier2(Rank21), Tier3(Rank46), Tier4(Rank76), Tier5(Rank96), Max(Rank100)]
export const SMITH_RANK_XP_THRESHOLDS = [0, 0, 3200, 21200, 106200, 346200, 596200];

// Precomputed cumulative XP table for Blacksmith Ranks 1..100 (steep multi-year exponential curve)
export const SMITH_RANK_XP_TABLE: number[] = (() => {
  const table: number[] = [0, 0]; // index 0 unused, rank 1 starts at 0 XP
  const anchors: { r: number; xp: number }[] = [
    { r: 1, xp: 0 },
    { r: 21, xp: 3200 },    // Journeyman / Uncommon (~1-4 months)
    { r: 46, xp: 21200 },   // Master / Rare (~6-12 months)
    { r: 76, xp: 106200 },  // Grandmaster / Legendary (~1-2 years)
    { r: 96, xp: 346200 },  // Mythical (~2-4+ years)
    { r: 100, xp: 596200 }, // Pinnacle Mythical Master
  ];
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    const span = b.r - a.r;
    for (let r = a.r + 1; r <= b.r; r++) {
      const t = (r - a.r) / span;
      // Exponential curve within each tier bracket
      const curved = Math.pow(t, 1.55);
      table[r] = Math.round(a.xp + (b.xp - a.xp) * curved);
    }
  }
  return table;
})();

export function getSmithRankFromXp(xp: number): number {
  const safeXp = Math.max(0, xp || 0);
  let rank = 1;
  for (let r = 2; r <= SMITH_MAX_RANK; r++) {
    if (safeXp >= SMITH_RANK_XP_TABLE[r]) rank = r;
    else break;
  }
  return rank;
}

export function getSmithTierFromRank(rank: number): number {
  if (rank >= 96) return 5; // Mythical
  if (rank >= 76) return 4; // Grandmaster / Legendary
  if (rank >= 46) return 3; // Master / Rare
  if (rank >= 21) return 2; // Journeyman / Uncommon
  return 1;                 // Apprentice / Common
}

export function getSmithRankRangeLabel(tier: number): string {
  if (tier === 1) return 'Ranks 1–20';
  if (tier === 2) return 'Ranks 21–45';
  if (tier === 3) return 'Ranks 46–75';
  if (tier === 4) return 'Ranks 76–95';
  return 'Ranks 96–100';
}

// Hard diminishing returns for forging below your current tier
export function getSmithXpMultiplier(smithTier: number, blueprintMinSkill: number): number {
  const diff = smithTier - blueprintMinSkill;
  if (diff <= 0) return 1.0;  // Tier-appropriate or higher: 100% XP
  if (diff === 1) return 0.22; // 1 tier below: 22% XP
  if (diff === 2) return 0.08; // 2 tiers below: 8% XP
  return 0.0;                  // 3+ tiers below: 0% XP (completely outleveled)
}

export function getForgeXpReward(
  blueprintMinSkill: number,
  quality: CraftedQuality,
  smithTier: number,
  usedSkyIron = false,
): number {
  const baseByTier: Record<number, number> = {
    1: 28,
    2: 85,
    3: 220,
    4: 520,
    5: 950,
  };
  const qMult = quality === 'Masterwork' ? 1.32 : quality === 'Standard' ? 1.0 : 0.65;
  const skyMult = usedSkyIron ? 1.65 : 1.0;
  const drMult = getSmithXpMultiplier(smithTier, blueprintMinSkill);
  const raw = (baseByTier[Math.max(1, Math.min(5, blueprintMinSkill))] ?? 28) * qMult * skyMult * drMult;
  return drMult === 0 ? 0 : Math.max(1, Math.round(raw));
}

export function getForgeStaminaCost(blueprintMinSkill: number): number {
  return 24 + Math.max(1, Math.min(5, blueprintMinSkill)) * 6; // 30..54 stamina per forge
}

export function getForgeWoodFuelCost(blueprintMinSkill: number): number {
  if (blueprintMinSkill >= 4) return 3;
  if (blueprintMinSkill >= 3) return 2;
  return 1;
}

export function getForgeTimeAdvance(blueprintMinSkill: number): number {
  // Fraction of an in-game 24h day consumed by heating, hammering & quenching
  return 0.1 + Math.max(1, Math.min(5, blueprintMinSkill)) * 0.04; // 0.14 (~3.4h) -> 0.30 (~7.2h)
}

// Odds by smithLevel/tier (1..5): [Common, Uncommon, Unique, Rare, Legendary, Mythical] (sum = 100)
// Master rank (Tier 3, Ranks 46–75) has EXACTLY 5% for Rare.
// Unique items are strictly 1-of-1 world finds (0% forged).
export const SMITH_RARITY_ODDS: Record<number, [number, number, number, number, number, number]> = {
  1: [88, 12, 0, 0, 0, 0],   // Apprentice (Ranks 1–20): 0% Rare
  2: [64, 34, 0, 2, 0, 0],   // Journeyman (Ranks 21–45): 2% Rare
  3: [35, 60, 0, 5, 0, 0],   // Master (Ranks 46–75): EXACTLY 5% Rare
  4: [16, 55, 0, 24, 5, 0],  // Grandmaster (Ranks 76–95): 24% Rare, 5% Legendary
  5: [5, 32, 0, 46, 14, 3],  // Mythical (Ranks 96–100): 46% Rare, 14% Legendary, 3% Mythical
};

export function getForgeTierChance(smithLevel: number, rarity: WeaponRarity): number {
  const lv = Math.max(1, Math.min(5, smithLevel));
  const odds = SMITH_RARITY_ODDS[lv] ?? SMITH_RARITY_ODDS[1];
  const idx =
    rarity === 'Common' ? 0
      : rarity === 'Uncommon' ? 1
        : rarity === 'Unique' ? 2
          : rarity === 'Rare' ? 3
            : rarity === 'Legendary' ? 4
              : 5;
  return odds[idx] ?? 0;
}

export function rollWeaponRarity(
  smithLevel: number,
  hammerScore: number,
  usedSkyIron = false,
): WeaponRarity {
  const lv = Math.max(1, Math.min(5, smithLevel));
  const base = SMITH_RARITY_ODDS[lv] ?? SMITH_RARITY_ODDS[1];
  const luckBonus = Math.max(-0.12, hammerScore - 0.5) * 0.4 + (usedSkyIron ? 0.32 : 0);
  const wCommon = base[0] > 0 ? Math.max(1, base[0] * (1 - luckBonus * 0.55)) : 0;
  const wUncommon = base[1] > 0 ? Math.max(2, base[1] * (1 + luckBonus * 0.12)) : 0;
  const wRare = base[3] > 0 ? Math.max(0.5, base[3] * (1 + luckBonus * 0.4)) : 0;
  const wLeg = lv >= 4 && base[4] > 0 ? base[4] * (1 + luckBonus * 0.65) : 0;
  const wMyth = lv >= 5 && base[5] > 0 ? base[5] * (1 + luckBonus * 0.8) : 0;
  const total = wCommon + wUncommon + wRare + wLeg + wMyth;
  if (total <= 0) {
    if (base[0] > 0) return 'Common';
    if (base[1] > 0) return 'Uncommon';
    if (base[3] > 0) return 'Rare';
    if (base[4] > 0) return 'Legendary';
    return 'Mythical';
  }
  let r = Math.random() * total;
  if (wCommon > 0 && (r -= wCommon) <= 0) return 'Common';
  if (wUncommon > 0 && (r -= wUncommon) <= 0) return 'Uncommon';
  if (wRare > 0 && (r -= wRare) <= 0) return 'Rare';
  if (wLeg > 0 && (r -= wLeg) <= 0) return 'Legendary';
  if (wMyth > 0) return 'Mythical';
  if (wLeg > 0) return 'Legendary';
  if (wRare > 0) return 'Rare';
  if (wUncommon > 0) return 'Uncommon';
  return 'Common';
}

export interface MerchantGearOffer {
  id: string;
  name: string;
  weaponType: Exclude<WeaponId, 'unarmed'>;
  rarity: Exclude<WeaponRarity, 'Mythical'>;
  damage: number;
  costGold: number;
  sold: boolean;
}

export interface MerchantStapleDef {
  id: 'firewood' | 'rations' | 'iron_ore_bundle';
  name: string;
  baseCost: number;
  description: string;
}

export const MERCHANT_STAPLE_ITEMS: MerchantStapleDef[] = [
  {
    id: 'firewood',
    name: 'Tinder & Firewood (×5)',
    baseCost: 18,
    description: 'Dry birch kindling & split logs for campfires and forge fuel.',
  },
  {
    id: 'rations',
    name: 'Voyage Rations (×2)',
    baseCost: 28,
    description: 'Cured meat & salt-fish packs ready to restore hunger on the road.',
  },
];

export interface MerchantStockState {
  visitNumber: number;
  exoticItemIds: ExoticItemId[];
  oreBundleAvailable: boolean;
  oreBundleQty: number;
  oreBundleCost: number;
  oreBundleSold: boolean;
  blueprintIds: BlueprintId[];
  gearOffers: MerchantGearOffer[];
}

export interface EarlVoyageState {
  active: boolean;
  targetName: string;
  totalDays: number;
  daysElapsed: number;
  progress: number; // 0..1
  warbandCount: number; // 100 men total
  shipCount: number; // 2 ships
  playerShipMen: number; // 50 men
  escortShipMen: number; // 50 men
}

export function generateRotatingMerchantStock(visitNumber: number): MerchantStockState {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Pick 2-3 rotating exotic items each visit (staples are always stocked separately)
  const exoticPool: ExoticItemId[] = ['sky_ingot', 'exotic_spice', 'amber_brazier', 'varangian_cloak'];
  const exoticItemIds = shuffle(exoticPool).slice(0, 2 + (Math.random() < 0.6 ? 1 : 0));

  // Rotate 6-8 weapon blueprints from the merchant pool (rankless — forged tier depends on smithing skill!)
  const allMerchantBps = FORGE_BLUEPRINTS.filter((b) => b.merchantSold).map((b) => b.id);
  const blueprintIds = shuffle(allMerchantBps).slice(0, 6 + Math.floor(Math.random() * 3));

  // Rotate 2-3 ready-forged weapons/gear (Common -> Uncommon -> Rare -> Legendary; NEVER Mythical!)
  const gearTemplates: { name: string; weaponType: Exclude<WeaponId, 'unarmed'>; baseDmg: number; baseCost: number }[] = [
    { name: 'Skagen Seax', weaponType: 'sword', baseDmg: 28, baseCost: 145 },
    { name: 'Fjord Broadaxe', weaponType: 'axe', baseDmg: 36, baseCost: 185 },
    { name: 'Ash War-Spear', weaponType: 'spear', baseDmg: 26, baseCost: 135 },
    { name: 'Recurve Hunter Bow', weaponType: 'bow', baseDmg: 24, baseCost: 155 },
    { name: 'Ulfsark Blade', weaponType: 'sword', baseDmg: 34, baseCost: 220 },
    { name: 'Bear-Cleaver Axe', weaponType: 'axe', baseDmg: 42, baseCost: 265 },
    { name: 'Yew Longbow', weaponType: 'bow', baseDmg: 30, baseCost: 240 },
    { name: 'Iron Halberd', weaponType: 'spear', baseDmg: 33, baseCost: 210 },
  ];
  const rollOfferRarity = (): Exclude<WeaponRarity, 'Mythical'> => {
    const r = Math.random();
    if (r < 0.42) return 'Common';
    if (r < 0.74) return 'Uncommon';
    if (r < 0.93) return 'Rare';
    return 'Legendary';
  };
  const gearOffers: MerchantGearOffer[] = shuffle(gearTemplates)
    .slice(0, 2 + (Math.random() < 0.65 ? 1 : 0))
    .map((tpl, idx) => {
      const rarity = rollOfferRarity();
      const rDef = WEAPON_RARITY_DEFS[rarity];
      return {
        id: `mgear_${visitNumber}_${idx}_${tpl.weaponType}`,
        name: `${rarity} ${tpl.name}`,
        weaponType: tpl.weaponType,
        rarity,
        damage: Math.round(tpl.baseDmg * rDef.dmgMult),
        costGold: Math.round(tpl.baseCost * rDef.sellMult * 1.15),
        sold: false,
      };
    });

  const oreBundleQty = 3 + Math.floor(Math.random() * 5);
  return {
    visitNumber,
    exoticItemIds,
    oreBundleAvailable: Math.random() < 0.85,
    oreBundleQty,
    oreBundleCost: oreBundleQty * (22 + Math.floor(Math.random() * 9)),
    oreBundleSold: false,
    blueprintIds,
    gearOffers,
  };
}

export interface ExoticGoodDef {
  id: ExoticItemId;
  name: string;
  baseCost: number;
  sellHint: string;
  description: string;
}

export const EXOTIC_GOODS: ExoticGoodDef[] = [
  {
    id: 'sky_ingot',
    name: 'Sky-Iron Ingot',
    baseCost: 132,
    sellHint: 'Forge Boost',
    description: 'Meteorite ingot consumed automatically at the forge for boosted Rare–Mystical odds.',
  },
  {
    id: 'exotic_spice',
    name: 'Saffron & Silk Dyes',
    baseCost: 92,
    sellHint: 'Luxury Trade',
    description: 'Rare eastern cargo prized by noble halls and tavern keepers (+185g resale on voyages).',
  },
  {
    id: 'relic_saber',
    name: 'Varangian Curved Saber',
    baseCost: 780,
    sellHint: 'Rare/Epic Blade',
    description: 'Exotic foreign steel blade added directly to your crafted armory.',
  },
  {
    id: 'runic_scroll',
    name: 'Sunfire Runeblade Scroll',
    baseCost: 720,
    sellHint: 'Rare Blueprint',
    description: 'Unlocks the exotic Sunfire Runeblade blueprint at the Blacksmith forge.',
  },
  {
    id: 'amber_brazier',
    name: 'Baltic Amber Brazier',
    baseCost: 232,
    sellHint: 'Unique Furniture',
    description: 'Glowing carved amber brazier you can place inside your cabin.',
  },
  {
    id: 'varangian_cloak',
    name: 'Gilded Varangian Mantle',
    baseCost: 496,
    sellHint: 'Exotic Armor',
    description: 'Silk-lined imperial cloak that grants +20 Max HP and +6% raid speed.',
  },
];

export const MONTHS_PER_YEAR = 13;
export const DAYS_PER_MONTH = 28;
export const DAYS_PER_YEAR = MONTHS_PER_YEAR * DAYS_PER_MONTH; // 364 days/year
export const EARLSHIP_GOLD_COST = 12000;
export const EARLSHIP_PEOPLE_DISTRIBUTION_GOLD = 50;
export const EARLSHIP_RENOWN_REQ = 250;

// Reputation System (slow-growing prestige gated for challenging/dethroning the Earl)
// Adjust REPUTATION_GAIN_MULT for balance/testing (1 = standard slow progression)
export const REPUTATION_GAIN_MULT = 1;
export const EARL_CHALLENGE_REPUTATION = 1_000_000;

export interface ReputationLogEntry {
  id: string;
  source: string;
  amount: number;
  day: number;
}

export function formatCalendarDate(totalDaysPassed: number): { day: number; month: number; year: number; label: string } {
  const idx = Math.max(0, Math.floor(totalDaysPassed) - 1);
  const year = Math.floor(idx / DAYS_PER_YEAR) + 1;
  const rem = idx % DAYS_PER_YEAR;
  const month = Math.floor(rem / DAYS_PER_MONTH) + 1;
  const day = (rem % DAYS_PER_MONTH) + 1;
  return { day, month, year, label: `Day ${day} · Mo ${month} · Yr ${year}` };
}

export const WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

export function getWeekdayIndex(totalDaysPassed: number): number {
  const idx = Math.max(0, Math.floor(totalDaysPassed) - 1);
  return idx % 7; // 0=Mon .. 5=Sat, 6=Sun
}

export function getWeekdayName(totalDaysPassed: number): string {
  return WEEKDAY_NAMES[getWeekdayIndex(totalDaysPassed)];
}

/** Saturday morning (06:00+) through Sunday evening (up to 21:00). */
export function isWeekendFeastActive(totalDaysPassed: number, timeOfDay: number): boolean {
  const wd = getWeekdayIndex(totalDaysPassed);
  if (wd === 5) return timeOfDay >= 0.25; // Saturday morning onwards
  if (wd === 6) return timeOfDay <= 0.875; // Sunday through evening (21:00)
  return false;
}

// ---- SPECIAL GOD-GIVEN SEED ----
export const GOD_SEED_LIFESPAN_MONTHS = 13; // 1 full in-game year (13 months × 28 days)
export const GOD_SEED_HARVEST_INTERVAL_DAYS = DAYS_PER_MONTH; // Yields once every 28 days
export const GOD_SEED_WATERINGS_REQUIRED = 6; // Must be watered 6 times before taking root and growing
export const GOD_SEED_XP_BOOST_DAYS = 3;
export const GOD_SEED_XP_BOOST_MULT = 0.15; // +15% XP boost for 3 in-game days
export const GOD_SEED_ORIK_SELL_GOLD = 400; // Exclusive sale to Orik the Merchant
export const GOD_SEED_REDROP_CHANCE = 0.008; // 0.80% chance after expiry

export function hasActiveGodSeed(save: Pick<SaveState, 'godSeeds' | 'farmPlots'>): boolean {
  if ((save.godSeeds ?? 0) > 0) return true;
  return (save.farmPlots ?? []).some((p) => Boolean(p.isGodSeed));
}

// ---- SHIP REPAIR PARTS & WEEKEND FEAST ----
export const SHIP_REPAIR_PART_COST_GOLD = 25;
export const SHIP_REPAIR_PART_HP = 65;
export const FEAST_ALE_DAMAGE_BOOST_MULT = 1.25;
export const FEAST_ALE_BOOST_HOURS = 24;

// ---- TUTORIAL & FATHER'S CIPHERED LETTER (Acrostic hidden until 500,000 Reputation) ----
export type TutorialStage =
  | 'dock_elder'
  | 'go_farm'
  | 'sleep_bed'
  | 'open_chest'
  | 'earl_summon'
  | 'done';

export type OlafHorseQuestStage =
  | 'not_started'
  | 'approach'
  | 'fetch_horse'
  | 'return_horse'
  | 'done';

export type TownWelcomeStage =
  | 'not_started'
  | 'bram_approach'
  | 'bram_wagon'
  | 'driving_ox_wagon'
  | 'astrid_call'
  | 'bjorn_call'
  | 'ingrid_visit'
  | 'torvald_visit'
  | 'torvald_timber'
  | 'maren_call'
  | 'orik_dock_meet'
  | 'ale_wagon'
  | 'driving_ale_wagon'
  | 'done';

export const BLESSED_SAND_DAYS_REDUCTION = 10;
export const INGRID_WELCOME_BAKERY_QTY = 20;
export const TORVALD_TIMBER_QTY = 50;
export const TORVALD_FIRST_WEAPON_DISCOUNT = 0.3;
export const ALE_WAGON_BARREL_COUNT = 4;

export const FATHER_LETTER_SECRET_REVEAL_REP = 500_000;
export const FATHER_LETTER_DECODED_MESSAGE = "DON'T TRUST HARKON";
// First letters spell: D-O-N-T-T-R-U-S-T-H-A-R-K-O-N
export const FATHER_LETTER_LINES: string[] = [
  'Dear son, by the time you read these pages my voyage will have carried me beyond the fjord.',
  'Old memories of our mornings together by the hearth still bring me peace.',
  'Never forget to tend the soil with patience, for honest work keeps the winter away.',
  'Take care of the two little piglets I left behind so they grow strong for the farm.',
  'Trust in the kindness of the neighbors who helped raise our roof and mend our fences.',
  'Remember to rest well each night and keep fresh water close beside the door.',
  'Under the floorboards and inside this chest I set aside a small sum for your start.',
  'Seed and silver will carry you far if you spend them with a steady heart.',
  'The harbor tides turn gently at dawn when you are ready to see the wider world.',
  'Hold onto hope whenever the northern winds blow cold across the ridge.',
  'Always speak plainly with the village folk and lend a hand where it is needed.',
  'Raise your chin when the road grows steep, just as your mother used to say.',
  'Keep the hearth fire lit on quiet evenings so this house always feels like home.',
  'Our family name is built on patience, courage, and quiet duty to Skagen.',
  'Now go forward in peace, knowing I was proud of you every single day.',
];
export const FATHER_LETTER_POSTSCRIPT =
  'P.S. Before I left, I tucked a rare God-Given Seed into the chest alongside the gold. To plant it, walk to any empty soil plot on our farm and press it into the earth, then water it 6 times with your bucket so the roots take hold and begin to grow. Once it takes root, it will yield once every 28-day month for one full year (13 months), granting +15% XP for 3 days after each harvest. Do not sell it to ordinary town shops — only Orik the traveling merchant knows its true worth (400 Gold).';

export function formatAnimalAge(ageDays = 0): string {
  const d = Math.max(0, Math.floor(ageDays));
  if (d < DAYS_PER_MONTH) return `${d}d`;
  const m = Math.floor(d / DAYS_PER_MONTH);
  const rem = d % DAYS_PER_MONTH;
  return rem > 0 ? `${m}m ${rem}d` : `${m}m`;
}

export type MythicRelicId =
  | 'mjolnir'
  | 'gungnir'
  | 'sumarbrander'
  | 'hofund'
  | 'laevateinn'
  | 'bow_of_ullr';

export interface WieldCondition {
  minStr?: number;
  minDef?: number;
  minSpd?: number;
  minDex?: number;
  minInt?: number;
  minLevel?: number;
  minRep?: number;
  minSmithRank?: number;
  minArchery?: number;
  minShield?: number;
  minSword?: number;
  minHuntsWon?: number;
  minRaidsWon?: number;
  requiresSoloCaveClear?: boolean;
  requiresFarmBuilt?: boolean;
}

export interface CraftedWeaponItem {
  id: string;
  blueprintId: BlueprintId;
  name: string;
  weaponType: WeaponId;
  quality: CraftedQuality;
  rarity?: WeaponRarity;
  durability?: number;
  maxDurability?: number;
  damage: number;
  sellValue: number;
  weight: number;
  uniquePerk?: UniquePerkId;
  isUniqueWorldFind?: boolean;
  uniqueFindId?: string;
  origin?: string;
  wieldReq?: WieldCondition;
  isMjolnir?: boolean;
  relicId?: MythicRelicId;
  sealed?: boolean;
  awakened?: boolean;
}

export function isMythicRelicItem(item: Pick<CraftedWeaponItem, 'isMjolnir' | 'relicId' | 'uniqueFindId'>): boolean {
  return Boolean(item.isMjolnir || item.relicId || item.uniqueFindId === MJOLNIR_UNIQUE_ID);
}

export interface WieldCheckContext {
  str: number;
  def?: number;
  spd?: number;
  dex?: number;
  int?: number;
  battleLevel: number;
  reputation: number;
  smithRank: number;
  archery?: number;
  shield?: number;
  sword?: number;
  huntsWon?: number;
  raidsWon?: number;
  soloCaveCleared?: boolean;
  farmReady?: boolean;
}

export function getDefaultWieldReq(item: CraftedWeaponItem): WieldCondition | undefined {
  if (item.wieldReq) return item.wieldReq;
  if (item.relicId) return MYTHIC_RELIC_DEFS[item.relicId].wieldReq;
  if (item.isMjolnir) return MYTHIC_RELIC_DEFS.mjolnir.wieldReq;
  const r = item.rarity ?? 'Common';
  if (r === 'Mythical') return { minStr: 1000, minInt: 30, minLevel: 24, minRep: 15000 };
  if (r === 'Legendary') return { minStr: 18, minLevel: 10, minRep: 900 };
  if (r === 'Unique') return { minStr: 12, minLevel: 6 };
  if (r === 'Rare') return { minStr: 10, minLevel: 4 };
  return undefined;
}

export function checkWieldCondition(
  item: CraftedWeaponItem,
  ctx: WieldCheckContext,
): { ok: boolean; missing: string[]; req?: WieldCondition } {
  const req = getDefaultWieldReq(item);
  if (!req) return { ok: true, missing: [] };
  const missing: string[] = [];
  if (req.minStr !== undefined && ctx.str < req.minStr) {
    missing.push(`STR ${ctx.str}/${req.minStr}`);
  }
  if (req.minDef !== undefined && (ctx.def ?? 0) < req.minDef) {
    missing.push(`DEF ${ctx.def ?? 0}/${req.minDef}`);
  }
  if (req.minSpd !== undefined && (ctx.spd ?? 0) < req.minSpd) {
    missing.push(`SPD ${ctx.spd ?? 0}/${req.minSpd}`);
  }
  if (req.minDex !== undefined && (ctx.dex ?? 0) < req.minDex) {
    missing.push(`DEX ${ctx.dex ?? 0}/${req.minDex}`);
  }
  if (req.minInt !== undefined && (ctx.int ?? 0) < req.minInt) {
    missing.push(`INT ${ctx.int ?? 0}/${req.minInt}`);
  }
  if (req.minLevel !== undefined && ctx.battleLevel < req.minLevel) {
    missing.push(`Lv ${ctx.battleLevel}/${req.minLevel}`);
  }
  if (req.minRep !== undefined && ctx.reputation < req.minRep) {
    missing.push(`Rep ${ctx.reputation}/${req.minRep}`);
  }
  if (req.minSmithRank !== undefined && ctx.smithRank < req.minSmithRank) {
    missing.push(`Smith R${ctx.smithRank}/${req.minSmithRank}`);
  }
  if (req.minArchery !== undefined && (ctx.archery ?? 1) < req.minArchery) {
    missing.push(`Archery ${ctx.archery ?? 1}/${req.minArchery}`);
  }
  if (req.minShield !== undefined && (ctx.shield ?? 1) < req.minShield) {
    missing.push(`Shield ${ctx.shield ?? 1}/${req.minShield}`);
  }
  if (req.minSword !== undefined && (ctx.sword ?? 1) < req.minSword) {
    missing.push(`Blade/Spear ${ctx.sword ?? 1}/${req.minSword}`);
  }
  if (req.minHuntsWon !== undefined && (ctx.huntsWon ?? 0) < req.minHuntsWon) {
    missing.push(`Hunts ${ctx.huntsWon ?? 0}/${req.minHuntsWon}`);
  }
  if (req.minRaidsWon !== undefined && (ctx.raidsWon ?? 0) < req.minRaidsWon) {
    missing.push(`Raids ${ctx.raidsWon ?? 0}/${req.minRaidsWon}`);
  }
  if (req.requiresSoloCaveClear && !ctx.soloCaveCleared) {
    missing.push('Solo Cave Clear');
  }
  if (req.requiresFarmBuilt && !ctx.farmReady) {
    missing.push('Built Farm (Pen/Coop/Pond)');
  }
  return { ok: missing.length === 0, missing, req };
}

export function computePlayerBattleLevel(
  stats: CombatStats,
  statBonuses: CombatStats,
  mastery: WeaponMasteryLevels,
  maxHp: number,
  smithRank = 1,
): number {
  const totalStats =
    stats.str + statBonuses.str +
    stats.def + statBonuses.def +
    stats.spd + statBonuses.spd +
    stats.dex + statBonuses.dex;
  const totalMastery = (mastery.sword ?? 1) + (mastery.archery ?? 1) + (mastery.shield ?? 1);
  const hpFactor = Math.max(0, maxHp - 100) / 14;
  const raw = 1 + (totalStats - 40) * 0.28 + (totalMastery - 3) * 0.55 + hpFactor + (smithRank - 1) * 0.1;
  return Math.max(1, Math.round(raw));
}

export function getThreatColorInfo(
  playerLevel: number,
  entityLevel: number,
): { label: string; hex: string; tier: 'easy' | 'even' | 'hard' } {
  const diff = entityLevel - playerLevel;
  if (diff >= 2) return { label: 'Red', hex: '#ef4444', tier: 'hard' };
  if (diff <= -2) return { label: 'White', hex: '#f8fafc', tier: 'easy' };
  return { label: 'Orange', hex: '#fb923c', tier: 'even' };
}

export const MJOLNIR_UNIQUE_ID = 'unique_mjolnir_1of1';
export const MJOLNIR_LIGHTNING_COOLDOWN = 6.0;
export const MYTHIC_BASE_DROP_CHANCE = 0.001; // 0.10%
export const MYTHIC_SOLO_DROP_CHANCE = 0.0015; // 0.15% solo bonus
export const SMITH_RUNE_HINT_RANK = 96;

export interface MythicRelicDef {
  id: MythicRelicId;
  name: string;
  title: string;
  weaponType: Exclude<WeaponId, 'unarmed'>;
  damage: number;
  weight: number;
  perk: UniquePerkId;
  originKnown: string;
  runeHint: string;
  passiveSummary: string;
  omenTitle: string;
  omenColor: string;
  wieldReq: WieldCondition;
}

export const MYTHIC_RELIC_DEFS: Record<MythicRelicId, MythicRelicDef> = {
  mjolnir: {
    id: 'mjolnir',
    name: 'Mjölnir',
    title: "Thor's Storm-Hammer",
    weaponType: 'axe',
    damage: 98,
    weight: 4.5,
    perk: 'shield_break',
    originKnown: 'Storm Sanctum (Moonlight Golem)',
    runeHint: 'Runes of thunder sleep where moonlight turns to stone.',
    passiveSummary: 'Lightning strike on hit/L · Homing throw never misses & auto-returns (T)',
    omenTitle: 'The sky fractures with thunder!',
    omenColor: '#38bdf8',
    wieldReq: { minStr: 1000, minDef: 55, minInt: 25, minLevel: 25, minRep: 15000, minRaidsWon: 3 },
  },
  gungnir: {
    id: 'gungnir',
    name: 'Gungnir',
    title: "Odin's Oath-Spear",
    weaponType: 'spear',
    damage: 94,
    weight: 3.8,
    perk: 'shield_break',
    originKnown: 'High-Tier External Island Vault',
    runeHint: 'Only a lone wolf who walks the deep without mercs may lift the All-Father’s spear.',
    passiveSummary: 'Unstoppable thrust ignores shields · Homing spear throw never misses (T)',
    omenTitle: 'A deep war-horn echoes as ravens darken the sky!',
    omenColor: '#94a3b8',
    wieldReq: { minStr: 1000, minSpd: 55, minDex: 55, minInt: 45, minLevel: 30, minSword: 20, minRep: 20000, requiresSoloCaveClear: true },
  },
  sumarbrander: {
    id: 'sumarbrander',
    name: 'Sumarbrander',
    title: 'Sword of Summer (Freyr)',
    weaponType: 'sword',
    damage: 92,
    weight: 3.4,
    perk: 'quick_draw',
    originKnown: 'Fertile Summer Cave Vault',
    runeHint: 'The blade of summer wakes only for a prosperous homestead.',
    passiveSummary: 'Autonomous blade hovers & slashes nearby foes on its own (T)',
    omenTitle: 'A golden sunburst sweeps across the fjord!',
    omenColor: '#fbbf24',
    wieldReq: { minStr: 1000, minInt: 40, minRep: 25000, minLevel: 22, requiresFarmBuilt: true },
  },
  hofund: {
    id: 'hofund',
    name: 'Hofund',
    title: "Heimdall's Watch-Blade",
    weaponType: 'sword',
    damage: 90,
    weight: 3.6,
    perk: 'parry_guard',
    originKnown: 'Coastal Watchtower Cave / Dragon Guardian',
    runeHint: 'Forged to watch the horizon and punish raiders at the gate.',
    passiveSummary: 'Watchful Sight reveals hidden foes · +80% counter-parry damage',
    omenTitle: 'A shimmering gold-rainbow flare lights the horizon!',
    omenColor: '#f59e0b',
    wieldReq: { minStr: 1000, minDef: 60, minInt: 35, minLevel: 26, minShield: 20, minRaidsWon: 5, minRep: 18000 },
  },
  laevateinn: {
    id: 'laevateinn',
    name: 'Lævateinn',
    title: "Surtr's Ember-Blade",
    weaponType: 'sword',
    damage: 95,
    weight: 3.5,
    perk: 'bleed',
    originKnown: 'Locked Underworld Chest (Valgard Dragon Cave)',
    runeHint: 'Locked behind an underworld seal — demands a Runic Key from Hydra or Dragon.',
    passiveSummary: 'Fires scorching ember darts (T) & ignites enemies and wood',
    omenTitle: 'Crimson sparks erupt as the earth rumbles below!',
    omenColor: '#ef4444',
    wieldReq: { minStr: 1000, minInt: 60, minSmithRank: 65, minLevel: 32, minRep: 22000, requiresSoloCaveClear: true },
  },
  bow_of_ullr: {
    id: 'bow_of_ullr',
    name: 'Bow of Ullr',
    title: 'Hunter of the Frozen Peaks',
    weaponType: 'bow',
    damage: 88,
    weight: 2.9,
    perk: 'quick_draw',
    originKnown: 'Deepest Forest/Frozen Cave (Wolves + Giant Bear)',
    runeHint: 'Appears after felling Iron-Fang Wolves and the Giant Bear in a single descent.',
    passiveSummary: 'Zero-gravity flat trajectory · Fast draw · +45% dmg vs beasts',
    omenTitle: 'An icy northern wind sweeps across the ridges!',
    omenColor: '#7dd3fc',
    wieldReq: { minStr: 1000, minDex: 65, minSpd: 50, minInt: 30, minLevel: 28, minArchery: 22, minHuntsWon: 35 },
  },
};

export interface ActiveOmenState {
  relicId: MythicRelicId;
  name: string;
  title: string;
  omenText: string;
  color: string;
  remaining: number;
  duration: number;
}

export function createMythicRelicItem(relicId: MythicRelicId, startSealed = true): CraftedWeaponItem {
  const def = MYTHIC_RELIC_DEFS[relicId];
  return {
    id: `crafted_relic_${relicId}`,
    blueprintId: def.weaponType,
    name: `${def.name} (${def.title})`,
    weaponType: def.weaponType,
    quality: 'Masterwork',
    rarity: 'Mythical',
    durability: 9999,
    maxDurability: 9999,
    damage: def.damage,
    sellValue: 0,
    weight: def.weight,
    uniquePerk: def.perk,
    isUniqueWorldFind: true,
    uniqueFindId: relicId === 'mjolnir' ? MJOLNIR_UNIQUE_ID : `unique_relic_${relicId}`,
    origin: startSealed ? '???' : def.originKnown,
    wieldReq: { ...def.wieldReq },
    isMjolnir: relicId === 'mjolnir',
    relicId,
    sealed: startSealed,
    awakened: !startSealed,
  };
}

export function createMjolnirItem(): CraftedWeaponItem {
  return createMythicRelicItem('mjolnir', true);
}

export type CaveBeastKind =
  | 'troll'
  | 'golem'
  | 'iron_wolf'
  | 'giant_bear'
  | 'hydra'
  | 'moonlight_golem'
  | 'dragon';

export interface CaveBeastDef {
  kind: CaveBeastKind;
  name: string;
  baseLevel: number;
  baseHp: number;
  baseDamage: number;
  speed: number;
  attackRange: number;
  attackCooldown: number;
  scale: number;
  ranged?: boolean;
  isBoss?: boolean;
  drops: {
    ore: number;
    meteoricIron: number;
    runeSteel: number;
    dragonBone: number;
    exoticIngots: number;
    mithrilOre?: number;
    adamantiumOre?: number;
    frostCrystal?: number;
    moonOre?: number;
    hides: number;
    meat: number;
  };
}

export const MAX_WILDLIFE_LEVEL = 50;
export const MIN_CAVE_MONSTER_LEVEL = 60;

export function rollWildAnimalLevel(
  kind: 'deer' | 'boar' | 'wolf' | 'bear',
  slotIndex?: number,
): number {
  const bands: Record<'deer' | 'boar' | 'wolf' | 'bear', [number, number][]> = {
    deer: [
      [2, 10],
      [11, 20],
      [21, 30],
    ],
    boar: [
      [4, 15],
      [16, 28],
      [29, 42],
    ],
    wolf: [
      [6, 18],
      [19, 34],
      [35, MAX_WILDLIFE_LEVEL],
    ],
    bear: [
      [14, 24],
      [25, 38],
      [39, MAX_WILDLIFE_LEVEL],
    ],
  };
  const speciesBands = bands[kind];
  const [minLv, maxLv] =
    typeof slotIndex === 'number'
      ? speciesBands[Math.abs(slotIndex) % speciesBands.length]
      : speciesBands[Math.floor(Math.random() * speciesBands.length)];
  const lv = minLv + Math.floor(Math.random() * (maxLv - minLv + 1));
  return Math.max(1, Math.min(MAX_WILDLIFE_LEVEL, lv));
}

export function computeWildAnimalStats(
  kind: 'deer' | 'boar' | 'wolf' | 'bear',
  level: number,
): { maxHp: number; damage: number; xpRating: number; renown: number } {
  const lv = Math.max(1, Math.min(MAX_WILDLIFE_LEVEL, Math.round(level)));
  const baseHp = kind === 'bear' ? 990 : kind === 'wolf' ? 296 : kind === 'boar' ? 62 : 42;
  const baseLv = kind === 'bear' ? 14 : kind === 'wolf' ? 6 : kind === 'boar' ? 4 : 2;
  const baseDmg = kind === 'bear' ? 144 : kind === 'wolf' ? 48 : kind === 'boar' ? 9 : 0;
  const lvDelta = Math.max(0, lv - baseLv);
  const hpMult = 1 + lvDelta * 0.085 + Math.pow(lvDelta / 18, 1.55) * 0.45;
  const dmgMult = 1 + lvDelta * 0.048;
  const maxHp = Math.round(baseHp * hpMult);
  const damage = baseDmg > 0 ? Math.round(baseDmg * dmgMult) : 0;
  const baseRating = kind === 'bear' ? 110 : kind === 'wolf' ? 48 : kind === 'boar' ? 14 : 9;
  const xpRating = Math.round(baseRating + lv * 2.1);
  const baseRenown = kind === 'bear' ? 72 : kind === 'wolf' ? 28 : 6;
  const renown = Math.round(baseRenown + lvDelta * 0.7);
  return { maxHp, damage, xpRating, renown };
}

export const CAVE_BEAST_DEFS: Record<CaveBeastKind, CaveBeastDef> = {
  troll: {
    kind: 'troll',
    name: 'Swarm Troll',
    baseLevel: 60,
    baseHp: 120,
    baseDamage: 18,
    speed: 4.9,
    attackRange: 14.5,
    attackCooldown: 1.65,
    scale: 0.78,
    ranged: true,
    drops: { ore: 0, meteoricIron: 1, runeSteel: 0, dragonBone: 0, exoticIngots: 0, mithrilOre: 1, frostCrystal: 1, hides: 1, meat: 1 },
  },
  golem: {
    kind: 'golem',
    name: 'Stone Golem',
    baseLevel: 64,
    baseHp: 280,
    baseDamage: 28,
    speed: 2.4,
    attackRange: 3.2,
    attackCooldown: 2.0,
    scale: 1.5,
    drops: { ore: 0, meteoricIron: 2, runeSteel: 1, dragonBone: 0, exoticIngots: 1, mithrilOre: 2, adamantiumOre: 1, hides: 0, meat: 0 },
  },
  iron_wolf: {
    kind: 'iron_wolf',
    name: 'Iron-Fang Wolf',
    baseLevel: 67,
    baseHp: 165,
    baseDamage: 26,
    speed: 6.9,
    attackRange: 2.4,
    attackCooldown: 1.15,
    scale: 1.12,
    drops: { ore: 0, meteoricIron: 2, runeSteel: 1, dragonBone: 0, exoticIngots: 0, mithrilOre: 1, frostCrystal: 2, hides: 3, meat: 2 },
  },
  giant_bear: {
    kind: 'giant_bear',
    name: 'Giant Bear Beast',
    baseLevel: 71,
    baseHp: 520,
    baseDamage: 40,
    speed: 4.1,
    attackRange: 3.6,
    attackCooldown: 1.85,
    scale: 1.75,
    isBoss: true,
    drops: { ore: 0, meteoricIron: 3, runeSteel: 2, dragonBone: 1, exoticIngots: 1, mithrilOre: 3, adamantiumOre: 2, frostCrystal: 2, hides: 5, meat: 4 },
  },
  hydra: {
    kind: 'hydra',
    name: 'Cave Hydra',
    baseLevel: 76,
    baseHp: 680,
    baseDamage: 46,
    speed: 3.0,
    attackRange: 14,
    attackCooldown: 1.9,
    scale: 1.85,
    ranged: true,
    isBoss: true,
    drops: { ore: 0, meteoricIron: 3, runeSteel: 3, dragonBone: 2, exoticIngots: 2, mithrilOre: 3, adamantiumOre: 2, frostCrystal: 3, hides: 4, meat: 3 },
  },
  moonlight_golem: {
    kind: 'moonlight_golem',
    name: 'Moonlight Golem',
    baseLevel: 82,
    baseHp: 880,
    baseDamage: 56,
    speed: 2.8,
    attackRange: 4.0,
    attackCooldown: 1.75,
    scale: 2.05,
    isBoss: true,
    // Moon Ore ONLY drops from Moonlight Golem in the deepest cave layer!
    drops: { ore: 0, meteoricIron: 5, runeSteel: 4, dragonBone: 2, exoticIngots: 3, mithrilOre: 4, adamantiumOre: 3, frostCrystal: 3, moonOre: 2, hides: 0, meat: 0 },
  },
  dragon: {
    kind: 'dragon',
    name: 'Elder Frost-Fire Dragon',
    baseLevel: 90,
    baseHp: 1320,
    baseDamage: 72,
    speed: 4.8,
    attackRange: 20,
    attackCooldown: 2.0,
    scale: 2.4,
    ranged: true,
    isBoss: true,
    drops: { ore: 0, meteoricIron: 7, runeSteel: 6, dragonBone: 6, exoticIngots: 5, mithrilOre: 5, adamantiumOre: 4, frostCrystal: 4, hides: 6, meat: 6 },
  },
};

export interface CaveLayerConfig {
  layer: number; // 1-based
  title: string;
  subtitle: string;
  beasts: { kind: CaveBeastKind; count: number }[];
  waves: { kind: CaveBeastKind; count: number }[][];
  isDeepest?: boolean;
  isDragonLair?: boolean;
}

export const CAVE_LEGENDARY_DROP_CHANCE = 0.03; // 3%
export const CAVE_MYTHICAL_DROP_CHANCE = 0.001; // 0.10%

export function getCaveLayersForIsland(islandId: string, tier: number): CaveLayerConfig[] {
  const isHome = islandId === 'skagen';
  const isDragonIsland = islandId === 'valgard';
  const extra = isHome ? 0 : Math.min(2, Math.floor((tier - 1) / 2));
  const layers: CaveLayerConfig[] = [
    {
      layer: 1,
      title: 'Trolls’ Hollow',
      subtitle: 'Small stone-throwing Swarm Trolls',
      beasts: [{ kind: 'troll', count: 4 + extra }],
      waves: [
        [{ kind: 'troll', count: 4 + extra }],
        [{ kind: 'troll', count: 5 + extra }],
        [{ kind: 'troll', count: 6 + extra }],
      ],
    },
    {
      layer: 2,
      title: 'Golem Vault',
      subtitle: 'Heavy Stone Golems',
      beasts: [{ kind: 'golem', count: 2 + extra }],
      waves: [
        [{ kind: 'golem', count: 2 + extra }],
        [{ kind: 'golem', count: 2 }, { kind: 'troll', count: 3 + extra }],
        [{ kind: 'golem', count: 3 + extra }],
      ],
    },
    {
      layer: 3,
      title: 'Iron-Fang Den',
      subtitle: 'Fast flanking wolf pack',
      beasts: [{ kind: 'iron_wolf', count: 4 + extra }],
      waves: [
        [{ kind: 'iron_wolf', count: 4 + extra }],
        [{ kind: 'iron_wolf', count: 5 + extra }],
        [{ kind: 'iron_wolf', count: 4 + extra }, { kind: 'golem', count: 1 }],
      ],
    },
    {
      layer: 4,
      title: 'Bear Cavern',
      subtitle: 'Giant Bear Beast',
      beasts: [{ kind: 'giant_bear', count: 1 }],
      waves: [
        [{ kind: 'iron_wolf', count: 3 + extra }],
        [{ kind: 'troll', count: 3 + extra }, { kind: 'iron_wolf', count: 2 }],
        [{ kind: 'giant_bear', count: 1 }, { kind: 'iron_wolf', count: 2 }],
      ],
    },
    {
      layer: 5,
      title: 'Hydra Abyss',
      subtitle: 'Multi-headed serpent',
      beasts: [{ kind: 'hydra', count: 1 }],
      waves: [
        [{ kind: 'golem', count: 2 }, { kind: 'troll', count: 3 + extra }],
        [{ kind: 'iron_wolf', count: 4 + extra }, { kind: 'golem', count: 1 }],
        [{ kind: 'hydra', count: 1 }],
      ],
    },
    {
      layer: 6,
      title: isDragonIsland ? 'Dragon’s Sanctum' : 'Moonlight Sanctum',
      subtitle: isDragonIsland ? 'Elder Dragon Guardian' : 'Moonlight Golem Guardian',
      beasts: isDragonIsland
        ? [{ kind: 'dragon', count: 1 }]
        : [{ kind: 'moonlight_golem', count: 1 }],
      waves: [
        [{ kind: 'troll', count: 4 + extra }, { kind: 'golem', count: 2 }],
        [{ kind: 'giant_bear', count: 1 }, { kind: 'iron_wolf', count: 3 + extra }],
        [isDragonIsland ? { kind: 'dragon', count: 1 } : { kind: 'moonlight_golem', count: 1 }],
      ],
      isDeepest: true,
      isDragonLair: isDragonIsland,
    },
  ];
  return layers;
}

export interface CaveHudState {
  islandId: string;
  islandName: string;
  layer: number;
  totalLayers: number;
  layerTitle: string;
  wave: number;
  totalWaves: number;
  waveCleared: boolean;
  waveCountdown: number;
  gateOpen: boolean;
  beastsRemaining: number;
  totalBeastsInLayer: number;
  layerCleared: boolean;
  caveCleared: boolean;
  chestLooted: boolean;
  isDragonLair: boolean;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
}

export const PICKAXE_COST = 75;
export const MAX_HITCHED_HORSES = 4;

export type ArrowType = 'standard' | 'iron' | 'mithril' | 'adamant' | 'lunar' | 'ice';
export type SpecialArrowType = Exclude<ArrowType, 'standard'>;

export const ARROW_TYPE_LIST: ArrowType[] = ['standard', 'iron', 'mithril', 'adamant', 'lunar', 'ice'];

export const ARROW_TYPE_DEFS: Record<ArrowType, { label: string; shortLabel: string; dmgMult: number; color: string; hex: number; note: string }> = {
  standard: { label: 'Wood Arrow', shortLabel: 'Wood', dmgMult: 1.0, color: '#e5e7eb', hex: 0xc2b280, note: 'Standard hunting arrow' },
  iron: { label: 'Iron Arrow', shortLabel: 'Iron', dmgMult: 1.35, color: '#cbd5e1', hex: 0x94a3b8, note: '+35% dmg · Bleed DoT (6 dmg/tick)' },
  mithril: { label: 'Mithril Arrow', shortLabel: 'Mithril', dmgMult: 1.75, color: '#6ee7b7', hex: 0x34d399, note: '+75% dmg · Armor-Pierce + Spirit-Burn (+25% vuln)' },
  adamant: { label: 'Adamant Arrow', shortLabel: 'Adamant', dmgMult: 2.2, color: '#c084fc', hex: 0xa855f7, note: '+120% dmg · Void-Burn DoT + Stagger' },
  lunar: { label: 'Lunar Arrow', shortLabel: 'Lunar', dmgMult: 2.8, color: '#93c5fd', hex: 0x60a5fa, note: '+180% dmg · Moonburn DoT + True Pierce + Slow' },
  ice: { label: 'Ice Arrow', shortLabel: 'Ice', dmgMult: 1.25, color: '#7dd3fc', hex: 0x38bdf8, note: 'Freezes solid + Frostbite DoT · Melee shatters 2×+45!' },
};

export type AlloyKey =
  | 'mithrilSteelAlloy'
  | 'moonIronAlloy'
  | 'adamantMithrilAlloy'
  | 'lunarAdamantAlloy'
  | 'trinityStarAlloy';

export const ALLOY_DEFS: Record<AlloyKey, { label: string; bonusDamage: number; bonusDurability: number; color: string }> = {
  mithrilSteelAlloy: { label: 'Mithril-Steel Alloy', bonusDamage: 8, bonusDurability: 60, color: '#6ee7b7' },
  moonIronAlloy: { label: 'Moon-Iron Alloy', bonusDamage: 13, bonusDurability: 95, color: '#c4b5fd' },
  adamantMithrilAlloy: { label: 'Adamant-Mithril Alloy', bonusDamage: 16, bonusDurability: 115, color: '#c084fc' },
  lunarAdamantAlloy: { label: 'Lunar-Adamant Alloy', bonusDamage: 26, bonusDurability: 180, color: '#93c5fd' },
  trinityStarAlloy: { label: 'Trinity Star Alloy', bonusDamage: 40, bonusDurability: 260, color: '#fde047' },
};

export type SmeltOreKey = 'ore' | 'mithrilOre' | 'adamantiumOre' | 'moonOre' | 'frostCrystal';

export interface AlloyBlueprintDef {
  id: string;
  alloyKey: AlloyKey;
  recipeId: MergeRecipeId;
  name: string;
  description: string;
  blueprintCostGold: number;
  minSmithLevel: number;
  xpReward: number;
  inputs: { label: string; key: SmeltOreKey; qty: number }[];
  color: string;
}

export const ALLOY_BLUEPRINTS: AlloyBlueprintDef[] = [
  {
    id: 'bp_mithril_steel',
    alloyKey: 'mithrilSteelAlloy',
    recipeId: 'smelt_mithril_steel',
    name: 'Mithril-Steel Blueprint',
    description: 'Melt Iron Ore & Mithril Ore together into a resilient bright alloy ingot.',
    blueprintCostGold: 120,
    minSmithLevel: 1,
    xpReward: 42,
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Mithril Ore', key: 'mithrilOre', qty: 2 },
    ],
    color: '#6ee7b7',
  },
  {
    id: 'bp_moon_iron',
    alloyKey: 'moonIronAlloy',
    recipeId: 'smelt_moon_iron',
    name: 'Moon-Iron Blueprint',
    description: 'Fuse Iron Ore & Moonlight Ore together in the furnace fire for shimmering lunar steel.',
    blueprintCostGold: 180,
    minSmithLevel: 1,
    xpReward: 58,
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
    ],
    color: '#c4b5fd',
  },
  {
    id: 'bp_adamant_mithril',
    alloyKey: 'adamantMithrilAlloy',
    recipeId: 'smelt_adamant_mithril',
    name: 'Adamant-Mithril Blueprint',
    description: 'Combine Mithril Ore & Adamantium Ore under intense bellows heat.',
    blueprintCostGold: 260,
    minSmithLevel: 2,
    xpReward: 78,
    inputs: [
      { label: 'Mithril Ore', key: 'mithrilOre', qty: 2 },
      { label: 'Adamantium Ore', key: 'adamantiumOre', qty: 2 },
    ],
    color: '#c084fc',
  },
  {
    id: 'bp_lunar_adamant',
    alloyKey: 'lunarAdamantAlloy',
    recipeId: 'smelt_lunar_adamant',
    name: 'Lunar-Adamant Blueprint',
    description: 'Smelt Adamantium Ore with rare Moonlight Ore for peak dual-ore power.',
    blueprintCostGold: 340,
    minSmithLevel: 2,
    xpReward: 96,
    inputs: [
      { label: 'Adamantium Ore', key: 'adamantiumOre', qty: 1 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
    ],
    color: '#93c5fd',
  },
  {
    id: 'bp_trinity_star',
    alloyKey: 'trinityStarAlloy',
    recipeId: 'smelt_trinity_star',
    name: 'Trinity Star Blueprint',
    description: 'Throw Iron, Mithril, Moonlight, Adamantium & Frost Crystal all into the fire together!',
    blueprintCostGold: 520,
    minSmithLevel: 3,
    xpReward: 150,
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Mithril Ore', key: 'mithrilOre', qty: 2 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
      { label: 'Adamantium Ore', key: 'adamantiumOre', qty: 1 },
      { label: 'Frost Crystal', key: 'frostCrystal', qty: 1 },
    ],
    color: '#fde047',
  },
];

export const KENNEL_BUILD_COST = 90;
export const KENNEL_MAX_DOGS = 4;

export type MergeRecipeId =
  | 'fire_torch'
  | 'animal_oil'
  | 'cloth_rag'
  | 'fire_arrows'
  | 'smelt_mithril_steel'
  | 'smelt_moon_iron'
  | 'smelt_adamant_mithril'
  | 'smelt_lunar_adamant'
  | 'smelt_trinity_star'
  | 'craft_iron_arrows'
  | 'craft_mithril_arrows'
  | 'craft_adamant_arrows'
  | 'craft_lunar_arrows'
  | 'craft_ice_arrows';

export interface MergeRecipeDef {
  id: MergeRecipeId;
  name: string;
  description: string;
  inputs: {
    label: string;
    key: 'wood' | 'oil' | 'cloth' | 'meat' | 'hides' | 'arrows' | 'ore' | 'mithrilOre' | 'adamantiumOre' | 'frostCrystal' | 'moonOre';
    qty: number;
  }[];
  outputLabel: string;
  outputQty: number;
  category?: 'survival' | 'alloy' | 'arrows';
}

export const MERGE_RECIPES: MergeRecipeDef[] = [
  {
    id: 'fire_torch',
    name: 'Fire Torch',
    description: 'Handheld torch that illuminates your surroundings at night. Select from the Weapon Wheel to hold, and ignite bow arrows on the fly for 2× damage!',
    inputs: [
      { label: 'Timber', key: 'wood', qty: 1 },
      { label: 'Oil', key: 'oil', qty: 1 },
      { label: 'Cloth', key: 'cloth', qty: 1 },
    ],
    outputLabel: 'Fire Torch',
    outputQty: 1,
    category: 'survival',
  },
  {
    id: 'animal_oil',
    name: 'Rendered Oil',
    description: 'Render meat fat into lamp & torch oil.',
    inputs: [{ label: 'Meat', key: 'meat', qty: 1 }],
    outputLabel: 'Oil',
    outputQty: 2,
    category: 'survival',
  },
  {
    id: 'cloth_rag',
    name: 'Cloth Rags',
    description: 'Strip hides into wrapped cloth rags for torches.',
    inputs: [{ label: 'Hides', key: 'hides', qty: 1 }],
    outputLabel: 'Cloth',
    outputQty: 2,
    category: 'survival',
  },
  {
    id: 'smelt_mithril_steel',
    name: 'Smelt Mithril-Steel',
    description: 'Fuse Iron & Mithril ores into a gleaming alloy ingot. Temper weapons at the Blacksmith (+8 dmg, +60 dur).',
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Mithril', key: 'mithrilOre', qty: 2 },
    ],
    outputLabel: 'Mithril-Steel Alloy',
    outputQty: 1,
    category: 'alloy',
  },
  {
    id: 'smelt_moon_iron',
    name: 'Smelt Moon-Iron',
    description: 'Fuse Iron Ore & Moonlight Ore together (requires Moon-Iron Blueprint). (+13 dmg, +95 dur).',
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
    ],
    outputLabel: 'Moon-Iron Alloy',
    outputQty: 1,
    category: 'alloy',
  },
  {
    id: 'smelt_adamant_mithril',
    name: 'Smelt Adamant-Mithril',
    description: 'Combine Mithril & Adamantium ores into an ultra-dense hybrid alloy (+16 dmg, +115 dur).',
    inputs: [
      { label: 'Mithril', key: 'mithrilOre', qty: 2 },
      { label: 'Adamantium', key: 'adamantiumOre', qty: 2 },
    ],
    outputLabel: 'Adamant-Mithril Alloy',
    outputQty: 1,
    category: 'alloy',
  },
  {
    id: 'smelt_lunar_adamant',
    name: 'Smelt Lunar-Adamant',
    description: 'Smelt rare Moon Ore (Moonlight Golem drop) with Adamantium for peak alloy power (+26 dmg, +180 dur).',
    inputs: [
      { label: 'Adamantium Ore', key: 'adamantiumOre', qty: 1 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
    ],
    outputLabel: 'Lunar-Adamant Alloy',
    outputQty: 1,
    category: 'alloy',
  },
  {
    id: 'smelt_trinity_star',
    name: 'Smelt Trinity Star Alloy',
    description: 'Melt Iron, Mithril, Moonlight, Adamantium & Frost Crystal all together (requires blueprint). (+40 dmg, +260 dur).',
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 2 },
      { label: 'Mithril Ore', key: 'mithrilOre', qty: 2 },
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
      { label: 'Adamantium Ore', key: 'adamantiumOre', qty: 1 },
      { label: 'Frost Crystal', key: 'frostCrystal', qty: 1 },
    ],
    outputLabel: 'Trinity Star Alloy',
    outputQty: 1,
    category: 'alloy',
  },
  {
    id: 'craft_iron_arrows',
    name: 'Iron-Tipped Arrows',
    description: 'Forged iron arrowheads dealing 1.35× bow damage.',
    inputs: [
      { label: 'Iron Ore', key: 'ore', qty: 1 },
      { label: 'Timber', key: 'wood', qty: 1 },
    ],
    outputLabel: 'Iron Arrows',
    outputQty: 8,
    category: 'arrows',
  },
  {
    id: 'craft_mithril_arrows',
    name: 'Mithril Arrows',
    description: 'Light silver-green arrowheads dealing 1.75× bow damage.',
    inputs: [
      { label: 'Mithril', key: 'mithrilOre', qty: 1 },
      { label: 'Timber', key: 'wood', qty: 1 },
    ],
    outputLabel: 'Mithril Arrows',
    outputQty: 8,
    category: 'arrows',
  },
  {
    id: 'craft_adamant_arrows',
    name: 'Adamant Arrows',
    description: 'Heavy violet-edged arrowheads dealing 2.2× bow damage.',
    inputs: [
      { label: 'Adamantium', key: 'adamantiumOre', qty: 1 },
      { label: 'Timber', key: 'wood', qty: 1 },
    ],
    outputLabel: 'Adamant Arrows',
    outputQty: 8,
    category: 'arrows',
  },
  {
    id: 'craft_lunar_arrows',
    name: 'Lunar Arrows',
    description: 'Moon-forged arrowheads dealing 2.8× bow damage.',
    inputs: [
      { label: 'Moon Ore', key: 'moonOre', qty: 1 },
      { label: 'Timber', key: 'wood', qty: 1 },
    ],
    outputLabel: 'Lunar Arrows',
    outputQty: 10,
    category: 'arrows',
  },
  {
    id: 'craft_ice_arrows',
    name: 'Ice Arrows',
    description: 'Freeze enemies for 4s on hit. Smashing a frozen foe in melee shatters the ice for 2× + 45 bonus damage!',
    inputs: [
      { label: 'Frost Crystal', key: 'frostCrystal', qty: 1 },
      { label: 'Timber', key: 'wood', qty: 1 },
    ],
    outputLabel: 'Ice Arrows',
    outputQty: 8,
    category: 'arrows',
  },
];


export const FORGE_RENTAL_COST = 32;
export const FORGE_RENTAL_DURATION_SEC = 180; // generous 3 real min rental window (~1 full work day)
export const FORGE_CRAFTS_PER_RENTAL = 3;
export const BLACKSMITH_OWN_COST = 8000;
export const SMITH_INCOME_PER_MIN = 45;
export const SMITH_TRAIN_COSTS = [0, 0, 0, 0, 0]; // 800g one-time fee via SMITH_APPRENTICESHIP_COST; ranks grow purely by forging!
export const SMITH_XP_PER_LEVEL = 100;
export const SMITH_CREW_BONUS_PER_WEAPON = 0.08;
export const MAX_CREW_FORGED_GEAR = 6;


export interface LivestockDef {
  species: LivestockSpecies;
  name: string;
  babyName: string;
  buyCost: number;
  sellBaby: number;
  sellAdult: number;
  buySilver: number;
  sellBabySilver: number;
  sellAdultSilver: number;
  butcherMeat: number;
  butcherHides: number;
  growSeconds: number;
  growDays: number; // 20 (chicken) to 42 (horse)
  breedCooldown: number;
  role: string;
}

export const LIVESTOCK_DEFS: Record<LivestockSpecies, LivestockDef> = {
  pig: {
    species: 'pig',
    name: 'Pig',
    babyName: 'Piglet',
    buyCost: 3,
    sellBaby: 2.1,
    sellAdult: 12,
    buySilver: 300, // 3g
    sellBabySilver: 210, // 2g 10s
    sellAdultSilver: 1200, // 12g (4x piglet cost)
    butcherMeat: 3,
    butcherHides: 1,
    growSeconds: 7920,
    growDays: 22, // 22 days
    breedCooldown: 320,
    role: 'Hearty pink pig · matures in 22 days',
  },
  goat: {
    species: 'goat',
    name: 'Goat',
    babyName: 'Kid',
    buyCost: 2.25,
    sellBaby: 1.55,
    sellAdult: 9,
    buySilver: 225, // 2g 25s
    sellBabySilver: 155, // 1g 55s
    sellAdultSilver: 900, // 9g (4x kid cost)
    butcherMeat: 3,
    butcherHides: 2,
    growSeconds: 8640,
    growDays: 24, // 24 days
    breedCooldown: 350,
    role: 'Horned Nordic goat · matures in 24 days',
  },
  sheep: {
    species: 'sheep',
    name: 'Sheep',
    babyName: 'Lamb',
    buyCost: 2.25,
    sellBaby: 1.55,
    sellAdult: 9.5,
    buySilver: 225, // 2g 25s
    sellBabySilver: 155, // 1g 55s
    sellAdultSilver: 950, // 9g 50s (~4.2x lamb cost)
    butcherMeat: 3,
    butcherHides: 2,
    growSeconds: 9360,
    growDays: 26, // 26 days
    breedCooldown: 370,
    role: 'Thick wool fleece · matures in 26 days',
  },
  cow: {
    species: 'cow',
    name: 'Cow',
    babyName: 'Calf',
    buyCost: 7.5,
    sellBaby: 5.25,
    sellAdult: 30,
    buySilver: 750, // 7g 50s
    sellBabySilver: 525, // 5g 25s
    sellAdultSilver: 3000, // 30g (4x calf cost)
    butcherMeat: 6,
    butcherHides: 3,
    growSeconds: 10800,
    growDays: 30, // 30 days
    breedCooldown: 420,
    role: 'Highland cattle · matures in 30 days',
  },
  dog: {
    species: 'dog',
    name: 'Guard Dog',
    babyName: 'Pup',
    buyCost: 2,
    sellBaby: 1.4,
    sellAdult: 8,
    buySilver: 200, // 2g
    sellBabySilver: 140, // 1g 40s
    sellAdultSilver: 800, // 8g (4x pup cost)
    butcherMeat: 0,
    butcherHides: 0,
    growSeconds: 10080,
    growDays: 28, // 28 days
    breedCooldown: 380,
    role: 'Patrols your pen & attacks wolves · matures in 28 days',
  },
};

export const PEN_BUILD_COST = 48;
export const MAX_PEN_ANIMALS = 12;
export const MAX_GUARD_DOGS = 4;

export const PEN_UPGRADES: Record<1 | 2 | 3 | 4, FarmUpgradeTierDef> = {
  1: { tier: 1, name: 'Split-Rail Pen', capacity: 4, barrelCapacityPct: 100, costGold: 0, description: 'Starter wooden paddock & 100% barrels' },
  2: { tier: 2, name: 'Braced Paddock', capacity: 8, barrelCapacityPct: 200, costGold: 250, description: 'Double rails, extra trough & 200% barrels' },
  3: { tier: 3, name: 'Sheltered Ranch', capacity: 14, barrelCapacityPct: 350, costGold: 650, description: 'Covered timber lean-to & 350% barrels' },
  4: { tier: 4, name: 'Jarl’s Homestead', capacity: 20, barrelCapacityPct: 500, costGold: 1400, description: 'Fortified ranch pen & 500% grand barrels' },
};

export function getPenTier(save: { penTier?: number }): 1 | 2 | 3 | 4 {
  const t = Math.round(save.penTier ?? 1);
  return (t < 1 ? 1 : t > 4 ? 4 : t) as 1 | 2 | 3 | 4;
}

export function getMaxPenAnimals(save: { penTier?: number }): number {
  return PEN_UPGRADES[getPenTier(save)].capacity;
}

export function getPenBarrelMax(save: { penTier?: number }): number {
  return PEN_UPGRADES[getPenTier(save)].barrelCapacityPct;
}

export const HORSE_STABLE_BUILD_COST = 144;
export const HORSE_PRICE = 14; // Working Horse base price (~14g 40s, +20%)
export const HORSE_PRICE_SILVER = 1440; // 14g 40s (+20%)
export const OX_PRICE_SILVER = Math.round(HORSE_PRICE_SILVER * 0.9); // 12g 96s (10% cheaper than regular horse)
export const WARHORSE_PRICE_SILVER = 5400; // 54g (+20%, Earl's Steed / Warhorse)
export const FOAL_PRICE_SILVER = Math.round(HORSE_PRICE_SILVER * 0.55); // 7g 92s (buy young foal to raise)
export const WAR_FOAL_PRICE_SILVER = Math.round(WARHORSE_PRICE_SILVER * 0.55); // 29g 70s (buy warhorse foal)
export const HORSE_SELL_ADULT_SILVER = 2800; // 28g adult horse sale (strong return over foal cost)
export const OX_SELL_ADULT_SILVER = 2500; // 25g adult ox sale
export const WARHORSE_SELL_ADULT_SILVER = 9600; // 96g adult warhorse sale
export const HORSE_GROW_DAYS = 42; // 1.5 months (42 days)
export const MAX_STABLE_HORSES = 4;
export const MAX_OX_HITCH_SLOTS = 4;
export const HORSE_COATS = [0x6b4426, 0x3b2c22, 0x9c7b52, 0x7a7f85] as const;
export const OX_COATS = [0x4a382c, 0x2e241e, 0x6f5542, 0x8d7b68] as const;
export const WARHORSE_COATS = [0x1f242c, 0x5c1f1f, 0xd8d3c8] as const;
export const HORSE_NAMES = ['Skadi', 'Baldr', 'Valkyr', 'Stormur'] as const;
export const OX_NAMES = ['Bram', 'Korn', 'Taurus', 'Grettir'] as const;
export const WARHORSE_NAMES = ['Sleipnir', 'Hrímfaxi', 'Gyllir', 'Svaðilfari'] as const;

export interface TownBlacksmithInfo {
  id: string;
  name: string;
  role: string;
  greeting: string;
}

export const TOWN_BLACKSMITH_NPCS: Record<string, TownBlacksmithInfo> = {
  linden: {
    id: 'smith_keld_linden',
    name: 'Keld Ironbrow',
    role: 'Linden Holm Master Smith',
    greeting: 'Welcome to my smithy on Linden Holm. I deal in coastal steel, repairs, and honest coin—no connection to old Torvald over in Skagen.',
  },
  birka: {
    id: 'smith_ragna_birka',
    name: 'Ragna Anvilhand',
    role: 'Birka Cove Armorer & Smith',
    greeting: 'Sharp steel keeps the merchants safe at Birka Cove. Browse my racks or rent my anvil for a day.',
  },
  ironfjord: {
    id: 'smith_stein_ironfjord',
    name: 'Stein Hammerfall',
    role: 'Ironfjord High Forge Master',
    greeting: 'Best iron ore in the archipelago runs through my hearth. Bring good silver and leave with stronger blades.',
  },
  ravenrock: {
    id: 'smith_bodil_ravenrock',
    name: 'Bodil Emberforge',
    role: 'Ravenrock Stronghold Smith',
    greeting: 'I forge for Jarls and seasoned raiders alike. Torvald has his own shop in Skagen—here, you trade by my hammer.',
  },
  valgard: {
    id: 'smith_egil_valgard',
    name: 'Egil Slagbeard',
    role: 'Valgard Royal Weaponsmith',
    greeting: 'You stand at the royal forge of Valgard. Only fine steel leaves these tongs.',
  },
};

export function getTownBlacksmith(islandId?: string | null, islandName?: string | null): TownBlacksmithInfo {
  if (islandId && TOWN_BLACKSMITH_NPCS[islandId]) {
    return TOWN_BLACKSMITH_NPCS[islandId];
  }
  const safeName = islandName || 'Outpost';
  return {
    id: `smith_${islandId || 'town'}`,
    name: 'Oskar Steelwright',
    role: `${safeName} Town Blacksmith`,
    greeting: `Welcome to ${safeName}'s forge. I run this smithy independently from Skagen.`,
  };
}

export type AnimalMarketKey = LivestockSpecies | BirdSpecies | 'horse' | 'warhorse' | 'ox';

export interface AnimalMarketEntry {
  mult: number; // e.g. 0.78..1.28
  pct: number; // integer percent swing, e.g. -22 or +28
  reason: string;
}

export type AnimalMarketMap = Record<AnimalMarketKey, AnimalMarketEntry>;

export const ANIMAL_MARKET_KEYS: AnimalMarketKey[] = [
  'chicken',
  'turkey',
  'dog',
  'goat',
  'sheep',
  'pig',
  'cow',
  'horse',
  'warhorse',
  'ox',
];

const MARKET_DOWN_REASONS = ['Harbor surplus', 'Bumper herd', 'Easy forage', 'Low demand'];
const MARKET_UP_REASONS = ['Winter shortage', 'High demand', 'Jarl levy', 'Scarce stock'];

export function rollMonthlyAnimalMarket(month: number, isWinter = false): AnimalMarketMap {
  const out = {} as AnimalMarketMap;
  ANIMAL_MARKET_KEYS.forEach((key, idx) => {
    // Deterministic-feel seeded entropy mixed with Math.random so every month feels fresh
    const biasUp = isWinter ? 0.64 : 0.5;
    const goUp = Math.random() < biasUp;
    // Swing roughly ±20% to ±30%
    const mag = 20 + Math.floor(Math.random() * 11);
    const pct = goUp ? mag : -mag;
    const mult = Number((1 + pct / 100).toFixed(2));
    const pool = goUp ? MARKET_UP_REASONS : MARKET_DOWN_REASONS;
    const reason = pool[(month + idx + Math.floor(Math.random() * pool.length)) % pool.length];
    out[key] = { mult, pct, reason };
  });
  return out;
}

export function getAnimalMarketPriceSilver(
  baseSilver: number,
  key: AnimalMarketKey,
  market?: AnimalMarketMap,
): number {
  const mult = market?.[key]?.mult ?? 1;
  return Math.max(1, Math.round(baseSilver * mult));
}

export interface HorseSave {
  id: string;
  name: string;
  tier?: 'work' | 'war' | 'ox';
  sex?: AnimalSex;
  stage?: 'foal' | 'adult';
  ageProgress?: number; // 0..1 foal -> adult
  breedCooldown?: number; // seconds left before eligible to breed
  motherId?: string;
  coatColor: number;
  water: number; // 0..100
  feed: number; // 0..100
  health: number; // 0..100
  stamina: number; // 0..100
  homeSlot: number; // 0..3 stall index inside player Horse Stable
  ageDays?: number;
  stayX?: number;
  stayZ?: number;
  stayYaw?: number;
  returningHome?: boolean;
}

export interface LivestockSave {
  id: string;
  species: LivestockSpecies;
  sex: AnimalSex;
  stage: AnimalStage;
  ageProgress: number; // 0..1 baby -> adult
  ageDays?: number;
  breedCooldown: number; // seconds left before eligible to breed
  hunger?: number; // 0..100 (primarily for guard dogs fed meat)
  fedPower?: number; // bonus scale/strength from meat feedings (0..1)
  transit?: 'at_pen' | 'at_dealer' | 'in_wagon' | 'leading';
  transitPurpose?: 'to_pen' | 'to_butcher';
}

export interface ShipTierDef {
  level: number; // 1..4
  name: string;
  cost: number;
  maxCrew: number;
  maxCargo: number;
  maxHp: number;
  speedBonus: number;
  scale: number;
  description: string;
}

export const SHIP_TIERS: ShipTierDef[] = [
  {
    level: 1,
    name: 'Skiff',
    cost: 3000,
    maxCrew: 5,
    maxCargo: 100,
    maxHp: 140,
    speedBonus: 0,
    scale: 0.78,
    description: 'Small coastal vessel for trading voyages and light raids',
  },
  {
    level: 2,
    name: 'Longboat',
    cost: 10000,
    maxCrew: 25,
    maxCargo: 250,
    maxHp: 240,
    speedBonus: 3.2,
    scale: 0.96,
    description: 'Nimble raider built to cross open sea and assault villages',
  },
  {
    level: 3,
    name: 'Drakkar',
    cost: 20800,
    maxCrew: 60,
    maxCargo: 450,
    maxHp: 380,
    speedBonus: 6.0,
    scale: 1.12,
    description: 'Heavy war galley built for sieges and sea battles',
  },
  {
    level: 4,
    name: 'Great Flagship',
    cost: 38400,
    maxCrew: 100,
    maxCargo: 700,
    maxHp: 560,
    speedBonus: 8.8,
    scale: 1.28,
    description: 'A floating fortress carrying an army and immense plunder',
  },
];

export type ShipUpgradeKey = 'hull' | 'cargo' | 'sail' | 'crew';

export interface ShipUpgradeTierDef {
  gold: number;
  wood: number;
  ore: number;
  bonus: number;
  label: string;
}

export interface ShipUpgradeDef {
  key: ShipUpgradeKey;
  name: string;
  shortLabel: string;
  description: string;
  tiers: ShipUpgradeTierDef[];
}

export const SHIP_UPGRADE_DEFS: Record<ShipUpgradeKey, ShipUpgradeDef> = {
  hull: {
    key: 'hull',
    name: 'Hull Reinforcement',
    shortLabel: 'Hull Armor',
    description: 'Iron strapping & thick oak ribs raise max Hull HP',
    tiers: [
      { gold: 180, wood: 6, ore: 4, bonus: 80, label: '+80 Hull HP' },
      { gold: 420, wood: 12, ore: 10, bonus: 100, label: '+100 Hull HP' },
      { gold: 850, wood: 20, ore: 18, bonus: 130, label: '+130 Hull HP' },
    ],
  },
  cargo: {
    key: 'cargo',
    name: 'Cargo Hold Expansion',
    shortLabel: 'Cargo Hold',
    description: 'Lashed crates & barrels expand deck storage capacity',
    tiers: [
      { gold: 160, wood: 8, ore: 2, bonus: 120, label: '+120 Cargo' },
      { gold: 380, wood: 14, ore: 6, bonus: 180, label: '+180 Cargo' },
      { gold: 780, wood: 22, ore: 12, bonus: 250, label: '+250 Cargo' },
    ],
  },
  sail: {
    key: 'sail',
    name: 'Sail & Oars Rigging',
    shortLabel: 'Sail & Oars',
    description: 'Broader wool sails & balanced ash oars boost speed & Oar Boost',
    tiers: [
      { gold: 150, wood: 5, ore: 2, bonus: 14, label: '+14% Speed' },
      { gold: 360, wood: 10, ore: 6, bonus: 14, label: '+14% Speed' },
      { gold: 720, wood: 16, ore: 10, bonus: 16, label: '+16% Speed' },
    ],
  },
  crew: {
    key: 'crew',
    name: 'Crew Quarters',
    shortLabel: 'Crew Berths',
    description: 'Extra thwarts & gear lockers let you sail with more crew',
    tiers: [
      { gold: 200, wood: 8, ore: 3, bonus: 3, label: '+3 Max Crew' },
      { gold: 450, wood: 14, ore: 8, bonus: 3, label: '+3 Max Crew' },
      { gold: 900, wood: 20, ore: 14, bonus: 4, label: '+4 Max Crew' },
    ],
  },
};

export const SHIP_UPGRADE_KEYS: ShipUpgradeKey[] = ['hull', 'cargo', 'sail', 'crew'];

export function getShipUpgradeBonus(
  key: ShipUpgradeKey,
  level: number,
): number {
  const tiers = SHIP_UPGRADE_DEFS[key].tiers;
  const clamped = Math.max(0, Math.min(tiers.length, Math.floor(level || 0)));
  let total = 0;
  for (let i = 0; i < clamped; i++) total += tiers[i].bonus;
  return total;
}

export function getShipUpgradeLevel(
  save: Partial<Pick<SaveState, 'shipHullUpgrade' | 'shipCargoUpgrade' | 'shipSailUpgrade' | 'shipCrewUpgrade'>>,
  key: ShipUpgradeKey,
): number {
  const raw =
    key === 'hull'
      ? save.shipHullUpgrade
      : key === 'cargo'
        ? save.shipCargoUpgrade
        : key === 'sail'
          ? save.shipSailUpgrade
          : save.shipCrewUpgrade;
  return Math.max(0, Math.min(3, Math.floor(raw ?? 0)));
}

export function getShipMaxHp(
  save: Pick<SaveState, 'hasShip' | 'shipLevel' | 'shipHullUpgrade'>,
): number {
  if (!save.hasShip) return 140;
  const base = SHIP_TIERS[Math.min(3, Math.max(0, save.shipLevel - 1))].maxHp;
  return base + getShipUpgradeBonus('hull', save.shipHullUpgrade ?? 0);
}

export function getShipSpeedMult(
  save: Pick<SaveState, 'shipSailUpgrade'>,
): number {
  return 1 + getShipUpgradeBonus('sail', save.shipSailUpgrade ?? 0) / 100;
}


export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  key: string;
  damage: number;
  range: number;
  arc: number;
  cooldown: number;
  knockback: number;
  breaksShield: boolean;
  canBlock: boolean;
  horseBonus: number;
  unlockCost: number;
  sellValue: number;
  weight: number;
  speedLabel: string;
  blockLabel: string;
  description: string;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  unarmed: {
    id: 'unarmed',
    name: 'Fists',
    shortName: 'Fists',
    key: '0',
    damage: 9,
    range: 2.1,
    arc: 0.95,
    cooldown: 0.45,
    knockback: 3,
    breaksShield: false,
    canBlock: false,
    horseBonus: 1.0,
    unlockCost: 0,
    sellValue: 0,
    weight: 0,
    speedLabel: 'Fast',
    blockLabel: 'None',
    description: 'Bare hands — earn coins for a real weapon',
  },
  spear: {
    id: 'spear',
    name: 'Hunting Spear',
    shortName: 'Spear',
    key: '1',
    damage: 25,
    range: 4.8,
    arc: 0.45,
    cooldown: 0.54,
    knockback: 10,
    breaksShield: false,
    canBlock: false,
    horseBonus: 1.75,
    unlockCost: 48,
    sellValue: 24,
    weight: 3,
    speedLabel: 'Medium',
    blockLabel: 'Low',
    description: 'Affordable reach weapon, great for hunting boars and wolves',
  },
  bow: {
    id: 'bow',
    name: 'Hunting Bow',
    shortName: 'Bow',
    key: '2',
    damage: 24,
    range: 34,
    arc: 0.25,
    cooldown: 0.62,
    knockback: 5,
    breaksShield: false,
    canBlock: false,
    horseBonus: 1.0,
    unlockCost: 36,
    sellValue: 18,
    weight: 2,
    speedLabel: 'Steady',
    blockLabel: 'None',
    description: 'Pick off deer and raiders from safe distance',
  },
  sword: {
    id: 'sword',
    name: 'Sword & Shield',
    shortName: 'Sword',
    key: '3',
    damage: 26,
    range: 3.1,
    arc: 1.05,
    cooldown: 0.4,
    knockback: 7,
    breaksShield: false,
    canBlock: true,
    horseBonus: 1.1,
    unlockCost: 72,
    sellValue: 36,
    weight: 4,
    speedLabel: 'Fast',
    blockLabel: 'High',
    description: 'Balanced blade paired with active shield block',
  },
  axe: {
    id: 'axe',
    name: 'Dane Axe',
    shortName: 'Axe',
    key: '4',
    damage: 46,
    range: 3.6,
    arc: 1.35,
    cooldown: 0.84,
    knockback: 19,
    breaksShield: true,
    canBlock: false,
    horseBonus: 1.2,
    unlockCost: 148,
    sellValue: 74,
    weight: 6,
    speedLabel: 'Heavy',
    blockLabel: 'Breaks',
    description: 'Heavy sweep that shatters shields and launches foes',
  },
};

export interface MercDef {
  type: MercType;
  name: string;
  cost: number;
  hp: number;
  damage: number;
  speed: number;
  range: number;
  attackCooldown: number;
  role: string;
}

export const MERC_DEFS: Record<MercType, MercDef> = {
  shield: {
    type: 'shield',
    name: 'Shield-Bearer',
    cost: 36,
    hp: 105,
    damage: 14,
    speed: 6.1,
    range: 2.5,
    attackCooldown: 0.85,
    role: 'Holds the line and absorbs blows',
  },
  berserker: {
    type: 'berserker',
    name: 'Berserker',
    cost: 56,
    hp: 82,
    damage: 28,
    speed: 7.4,
    range: 2.9,
    attackCooldown: 0.62,
    role: 'Fast charger that breaks shields',
  },
  archer: {
    type: 'archer',
    name: 'Archer',
    cost: 52,
    hp: 58,
    damage: 18,
    speed: 5.9,
    range: 26,
    attackCooldown: 1.55,
    role: 'Covers your line with arcing arrows',
  },
  horseman: {
    type: 'horseman',
    name: 'Horseman',
    cost: 96,
    hp: 120,
    damage: 26,
    speed: 10.6,
    range: 3.6,
    attackCooldown: 0.9,
    role: 'Mounted flanker with strong charge',
  },
};

export const MARKET_PRICES = {
  seedBuy: 7,
  cropSell: 31,
  meatSell: 34,
  meatBuy: 36,
  hideSell: 48,
  hideBuy: 50,
  eggSell: 15,
  pluckedChickenSell: 38,
  feedBuy: 6,
  feedSell: 3,
  fishSell: 28,
  fishHeal: 35,
  fingerlingBuy: 12,
  oreBuy: 20,
  oreSell: 15,
  woodBuy: 7,
  woodSell: 5,
  meatHeal: 45,
  plunderSell: 1, // direct gold value per unit if traded
};

export const SEED_WEIGHT = 0;

export const CARGO_WEIGHTS = {
  crops: 0,
  meat: 0,
  hides: 0,
  eggs: 0,
  feed: 0,
  fish: 0,
  ore: 0,
  wood: 0,
  plunder: 0,
};

export const MISC_STASH_WEIGHTS = {
  exoticIngots: 0,
  exoticSpices: 0,
  meteoricIron: 0,
  runeSteel: 0,
  dragonBone: 0,
  mithrilOre: 0,
  adamantiumOre: 0,
  frostCrystal: 0,
  moonOre: 0,
  mithrilSteelAlloy: 0,
  moonIronAlloy: 0,
  adamantMithrilAlloy: 0,
  lunarAdamantAlloy: 0,
  trinityStarAlloy: 0,
} as const;

export type MiscStashKey = keyof typeof MISC_STASH_WEIGHTS;

export const MISC_STASH_ITEMS: { key: MiscStashKey; label: string; weight: number }[] = [
  { key: 'exoticIngots', label: 'Sky-Iron Ingot', weight: 0 },
  { key: 'exoticSpices', label: 'Saffron & Silk Dyes', weight: 0 },
  { key: 'meteoricIron', label: 'Meteoric Iron', weight: 0 },
  { key: 'runeSteel', label: 'Rune-Steel', weight: 0 },
  { key: 'dragonBone', label: 'Dragon-Bone', weight: 0 },
  { key: 'mithrilOre', label: 'Mithril Ore', weight: 0 },
  { key: 'adamantiumOre', label: 'Adamantium Ore', weight: 0 },
  { key: 'frostCrystal', label: 'Frost Crystal', weight: 0 },
  { key: 'moonOre', label: 'Moon Ore', weight: 0 },
  { key: 'mithrilSteelAlloy', label: 'Mithril-Steel Alloy', weight: 0 },
  { key: 'moonIronAlloy', label: 'Moon-Iron Alloy', weight: 0 },
  { key: 'adamantMithrilAlloy', label: 'Adamant-Mithril Alloy', weight: 0 },
  { key: 'lunarAdamantAlloy', label: 'Lunar-Adamant Alloy', weight: 0 },
  { key: 'trinityStarAlloy', label: 'Trinity Star Alloy', weight: 0 },
];

export const SAFE_HOUSE_MAX_CARGO = 300;

export const BASE_INVENTORY_SLOTS = 50;
export const LEATHER_BAG_COST = 144;
export const LEATHER_BAG_BONUS_SLOTS = 30;
export const LEATHER_BAG_BONUS_WEIGHT = 0;
export const MAX_EXTRA_LEATHER_BAGS = 1; // Strictly 1 personal player bag on foot

export const MAX_HORSE_SADDLEBAGS = 2; // Up to 2 extra saddlebags attached to an owned horse
export const SADDLEBAG_COST = 176;
export const SADDLEBAG_BONUS_SLOTS = 30;
export const SADDLEBAG_BONUS_WEIGHT = 25;

export const TASK_BOARD_UNLOCK_REPUTATION = 500;

export type TaskBoardKind =
  | 'wood'
  | 'ore'
  | 'fish'
  | 'crops'
  | 'hides'
  | 'meat'
  | 'exotic_spice'
  | 'sky_ingot'
  | 'rare_fish'
  | 'hunts';

export interface TaskBoardEntry {
  id: string;
  title: string;
  poster: string;
  origin: string;
  kind: TaskBoardKind;
  target: number;
  rewardGold: number;
  rewardRep: number;
  crossTown?: boolean;
  description: string;
}

export const TASK_BOARD_POOL: TaskBoardEntry[] = [
  {
    id: 'tb_timber_pier',
    title: 'Pier Timber Repair',
    poster: 'Sigrid · Harbor Master',
    origin: 'Skagen Harbor',
    kind: 'wood',
    target: 6,
    rewardGold: 95,
    rewardRep: 18,
    description: 'Deliver 6 timber logs to reinforce the south docking pilings.',
  },
  {
    id: 'tb_ore_smith',
    title: 'Iron Ore Shipment',
    poster: 'Torvald · Blacksmith',
    origin: 'Skagen Forge',
    kind: 'ore',
    target: 4,
    rewardGold: 135,
    rewardRep: 24,
    description: 'Supply 4 iron ore chunks for garrison spear tips.',
  },
  {
    id: 'tb_pier_fish',
    title: 'Smokehouse Catch',
    poster: 'Bjorn · Butcher',
    origin: 'Skagen Market',
    kind: 'fish',
    target: 4,
    rewardGold: 145,
    rewardRep: 22,
    description: 'Deliver 4 fresh fish caught from the harbor pier or pond.',
  },
  {
    id: 'tb_crop_crate',
    title: 'Provision Crates',
    poster: 'Astrid · Grocer',
    origin: 'Skagen Market',
    kind: 'crops',
    target: 5,
    rewardGold: 165,
    rewardRep: 26,
    description: 'Bring 5 harvested crops to stock the harbor supply barge.',
  },
  {
    id: 'tb_wolf_bounty',
    title: 'Roadside Wolf Bounty',
    poster: 'Captain Olaf',
    origin: 'Skagen Barracks',
    kind: 'hunts',
    target: 2,
    rewardGold: 220,
    rewardRep: 40,
    description: 'Hunt 2 wild beasts past the north palisade to protect trade wagons.',
  },
  {
    id: 'tb_hide_tanner',
    title: 'Northern Fur Order',
    poster: 'Birka Traders Guild',
    origin: 'Birka Cove (Cross-Town)',
    kind: 'hides',
    target: 3,
    rewardGold: 240,
    rewardRep: 45,
    crossTown: true,
    description: 'Trade captains from Birka Cove pay richly for 3 cured animal hides.',
  },
  {
    id: 'tb_exotic_spice',
    title: 'Saffron & Silk Commission',
    poster: 'Noble Hall of Linden',
    origin: 'Linden Holm (Cross-Town)',
    kind: 'exotic_spice',
    target: 1,
    rewardGold: 360,
    rewardRep: 70,
    crossTown: true,
    description: 'Source 1 Saffron & Silk Dye from Orik the Exotic Trader or distant voyages.',
  },
  {
    id: 'tb_sky_iron',
    title: 'Star-Metal Forge Order',
    poster: 'Master Smith of Ironfjord',
    origin: 'Ironfjord (Cross-Town)',
    kind: 'sky_ingot',
    target: 1,
    rewardGold: 460,
    rewardRep: 95,
    crossTown: true,
    description: 'Deliver 1 Sky-Iron Ingot bought from Orik or won on northern raids.',
  },
  {
    id: 'tb_rare_fish',
    title: 'Deep-Sea Banquet Catch',
    poster: 'Jarl Court Steward',
    origin: 'Ravenrock (Cross-Town)',
    kind: 'rare_fish',
    target: 1,
    rewardGold: 420,
    rewardRep: 85,
    crossTown: true,
    description: 'Sail into open ocean and land 1 rare fish (Char, Pike, Sturgeon, or Moonfin).',
  },
  {
    id: 'tb_salt_meat',
    title: 'Longship Rations',
    poster: 'Valgard Outpost Agent',
    origin: 'Valgard Sea Route (Cross-Town)',
    kind: 'meat',
    target: 4,
    rewardGold: 210,
    rewardRep: 38,
    crossTown: true,
    description: 'Deliver 4 cuts of meat for departing coastal merchant crews.',
  },
  ...buildExtendedBoardTasks(),
];

export const TASK_BOARD_WAVE_SIZE = 10;

export function getNextTaskBoardWave(completedIds: string[]): string[] {
  const completed = new Set(completedIds);
  const remaining = TASK_BOARD_POOL.filter((t) => !completed.has(t.id));
  return remaining.slice(0, TASK_BOARD_WAVE_SIZE).map((t) => t.id);
}

function buildExtendedBoardTasks(): TaskBoardEntry[] {
  const posters = [
    { poster: 'Sigrid · Harbor Master', origin: 'Skagen Harbor', crossTown: false },
    { poster: 'Torvald · Blacksmith', origin: 'Skagen Forge', crossTown: false },
    { poster: 'Bjorn · Butcher', origin: 'Skagen Market', crossTown: false },
    { poster: 'Astrid · Grocer', origin: 'Skagen Market', crossTown: false },
    { poster: 'Captain Olaf', origin: 'Skagen Barracks', crossTown: false },
    { poster: 'Birka Traders Guild', origin: 'Birka Cove (Cross-Town)', crossTown: true },
    { poster: 'Noble Hall of Linden', origin: 'Linden Holm (Cross-Town)', crossTown: true },
    { poster: 'Master Smith of Ironfjord', origin: 'Ironfjord (Cross-Town)', crossTown: true },
    { poster: 'Jarl Court Steward', origin: 'Ravenrock (Cross-Town)', crossTown: true },
    { poster: 'Valgard Outpost Agent', origin: 'Valgard Sea Route (Cross-Town)', crossTown: true },
  ];

  const templates: {
    kind: TaskBoardKind;
    titles: string[];
    baseTarget: number;
    targetStep: number;
    baseGold: number;
    goldStep: number;
    baseRep: number;
    repStep: number;
    desc: (n: number, origin: string) => string;
  }[] = [
    {
      kind: 'wood',
      titles: ['Slipway Plank', 'Watchtower Fuel', 'Longhouse Beam', 'Oar Shaft', 'Dock Piling', 'Shipyard Oak', 'Palisade Stake', 'Beacon Timber', 'Wagon Axle', 'Jetty Support'],
      baseTarget: 7, targetStep: 2, baseGold: 115, goldStep: 22, baseRep: 20, repStep: 4,
      desc: (n, o) => `Deliver ${n} timber logs for construction and repairs at ${o}.`,
    },
    {
      kind: 'ore',
      titles: ['Spearhead Ore', 'Nail Forge', 'Chainmail Iron', 'Anchor Iron', 'Rivet Smelt', 'Shield Boss Ore', 'Helm Ingot', 'Quarry Vein', 'Foundry Load', 'War-Axe Ore'],
      baseTarget: 5, targetStep: 2, baseGold: 155, goldStep: 28, baseRep: 26, repStep: 5,
      desc: (n, o) => `Supply ${n} iron ore chunks for the smiths serving ${o}.`,
    },
    {
      kind: 'fish',
      titles: ['Smokehouse Catch', 'Salt-Barrel Fish', 'Dockside Haul', 'Harbor Kettle', 'Crew Mess Fish', 'Tidewater Catch', 'Market Fillet', 'Winter Brine', 'Pier Supper', 'Galley Supply'],
      baseTarget: 5, targetStep: 2, baseGold: 165, goldStep: 26, baseRep: 24, repStep: 4,
      desc: (n, o) => `Deliver ${n} fresh fish caught from piers, ponds, or coastal waters to ${o}.`,
    },
    {
      kind: 'crops',
      titles: ['Granary Sack', 'Voyage Grain', 'Harvest Levy', 'Provision Crate', 'Bakery Flour', 'Barracks Produce', 'Trading Wheat', 'Winter Pantry', 'Tavern Harvest', 'Storehouse Crop'],
      baseTarget: 6, targetStep: 2, baseGold: 180, goldStep: 28, baseRep: 28, repStep: 5,
      desc: (n, o) => `Bring ${n} harvested crops to keep storehouses stocked at ${o}.`,
    },
    {
      kind: 'hunts',
      titles: ['Forest Stalker', 'Pack Thinning', 'Road Patrol', 'Boar Clearing', 'Hunter Tribute', 'Timberline Cull', 'Border Sweep', 'Fang Bounty', 'Predator Watch', 'Wilds Purge'],
      baseTarget: 3, targetStep: 2, baseGold: 245, goldStep: 42, baseRep: 44, repStep: 8,
      desc: (n) => `Hunt ${n} wild beasts beyond the settlements to safeguard trade routes.`,
    },
    {
      kind: 'hides',
      titles: ['Winter Fur', 'Tanner Bale', 'Cloak Pelt', 'Boots Leather', 'Saddle Hide', 'Caravan Fleece', 'Shield Backing', 'Tent Pelt', 'Noble Mantle', 'Frost-Guard Hide'],
      baseTarget: 4, targetStep: 1, baseGold: 255, goldStep: 38, baseRep: 48, repStep: 7,
      desc: (n, o) => `Deliver ${n} cured animal hides requested by leatherworkers at ${o}.`,
    },
    {
      kind: 'exotic_spice',
      titles: ['Saffron Charter', 'Silk Dye Lot', 'Amber Spice', 'Feast Seasoning', 'Gilded Incense', 'Royal Saffron', 'Merchant Crate', 'Crimson Dye', 'Eastern Trade', 'Banquet Spice'],
      baseTarget: 1, targetStep: 0, baseGold: 380, goldStep: 34, baseRep: 72, repStep: 6,
      desc: (n, o) => `Source ${n} Saffron & Silk Dye from Orik the Exotic Trader or distant voyages for ${o}.`,
    },
    {
      kind: 'sky_ingot',
      titles: ['Star-Metal Lot', 'Meteorite Order', 'Runic Bar', 'Sky-Iron Tithe', 'High-Forge Bar', 'Sovereign Ingot', 'Vault Alloy', 'Legend Smelt', 'Astrolabe Iron', 'Jarl Blade Bar'],
      baseTarget: 1, targetStep: 0, baseGold: 480, goldStep: 44, baseRep: 96, repStep: 9,
      desc: (n, o) => `Deliver ${n} Sky-Iron Ingot bought from Orik or won on northern raids to ${o}.`,
    },
    {
      kind: 'rare_fish',
      titles: ['Oceanic Trophy', 'Sturgeon Bounty', 'Moonfin Request', 'Ice-Char Order', 'Silver Pike', 'Court Banquet', 'Deep-Water Prize', 'Captain Catch', 'Rare Haul', 'Fjord Delicacy'],
      baseTarget: 1, targetStep: 0, baseGold: 435, goldStep: 38, baseRep: 86, repStep: 8,
      desc: (n, o) => `Sail into open ocean and land ${n} rare fish (Char, Pike, Sturgeon, or Moonfin) for ${o}.`,
    },
    {
      kind: 'meat',
      titles: ['Salted Rations', 'Hearth Roast', 'Guardhouse Meat', 'Longship Jerky', 'Smoked Haunch', 'Caravan Cuts', 'Feast Platter', 'Outpost Beef', 'Winter Brisket', 'Sea-Crew Meat'],
      baseTarget: 5, targetStep: 2, baseGold: 225, goldStep: 32, baseRep: 40, repStep: 6,
      desc: (n, o) => `Deliver ${n} cuts of meat for crews and garrisons supplied through ${o}.`,
    },
  ];

  const batchLabels = [
    'Batch II', 'Batch III', 'Batch IV', 'Batch V', 'Batch VI',
    'Batch VII', 'Batch VIII', 'Batch IX', 'Batch X', 'Batch XI',
  ];

  const extra: TaskBoardEntry[] = [];
  for (let wave = 0; wave < 10; wave++) {
    const waveNum = wave + 2;
    const waveLabel = batchLabels[wave];
    const scaled = wave + 1;
    for (let i = 0; i < 10; i++) {
      const tpl = templates[i];
      const pIdx = (i + wave * 3) % posters.length;
      const p = posters[pIdx];
      const target = tpl.baseTarget + Math.floor(scaled * tpl.targetStep * (tpl.kind === 'rare_fish' || tpl.kind === 'exotic_spice' || tpl.kind === 'sky_ingot' ? 1 : 0.65));
      const finalTarget =
        tpl.kind === 'rare_fish' || tpl.kind === 'exotic_spice' || tpl.kind === 'sky_ingot'
          ? 1 + (wave >= 5 ? 1 : 0) + (wave >= 9 ? 1 : 0)
          : target;
      const title = `${tpl.titles[(i + wave) % tpl.titles.length]} (${waveLabel})`;
      extra.push({
        id: `tb_w${waveNum}_${String(i + 1).padStart(2, '0')}`,
        title,
        poster: p.poster,
        origin: p.origin,
        kind: tpl.kind,
        target: finalTarget,
        rewardGold: tpl.baseGold + wave * tpl.goldStep,
        rewardRep: tpl.baseRep + wave * tpl.repStep,
        crossTown: p.crossTown || undefined,
        description: tpl.desc(finalTarget, p.origin.replace(' (Cross-Town)', '')),
      });
    }
  }
  return extra;
}

export type EarlTaskKind =
  | 'wood'
  | 'ore'
  | 'fish'
  | 'crops'
  | 'hides'
  | 'meat'
  | 'eggs'
  | 'cooked_food'
  | 'hunts'
  | 'rare_fish'
  | 'plunder'
  | 'exotic_spice'
  | 'sky_ingot'
  | 'raids';

export type EarlTaskDifficulty = 'Hard' | 'Very Hard' | 'Sea Expedition';

export interface EarlTaskDef {
  id: string;
  title: string;
  kind: EarlTaskKind;
  target: number;
  difficulty: EarlTaskDifficulty;
  requiresBoat: boolean;
  minRep: number;
  rewardGold: number;
  rewardRep: number;
  description: string;
}

export const EARL_TASKS: EarlTaskDef[] = [
  // 12 Hard / Very Hard Land Tasks (300g - 940g) — Reputation-locked (0 - 4,750 Rep)
  {
    id: 'earl_t01',
    title: 'Watch-Road Timber Fuel',
    kind: 'wood',
    target: 200,
    difficulty: 'Hard',
    requiresBoat: false,
    minRep: 0,
    rewardGold: 300,
    rewardRep: 35,
    description: 'Deliver 200 timber logs to keep Skagen watchtower braziers burning all month.',
  },
  {
    id: 'earl_t02',
    title: 'Barracks Egg Ration',
    kind: 'eggs',
    target: 24,
    difficulty: 'Hard',
    requiresBoat: false,
    minRep: 250,
    rewardGold: 350,
    rewardRep: 45,
    description: 'Supply 24 fresh farm eggs for Earl Hakon’s morning garrison mess.',
  },
  {
    id: 'earl_t03',
    title: 'Palisade Timber Levy',
    kind: 'wood',
    target: 220,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 500,
    rewardGold: 400,
    rewardRep: 55,
    description: 'Haul 220 heavy timber logs to reinforce the north compound palisade.',
  },
  {
    id: 'earl_t04',
    title: 'Winter Grain Hoard',
    kind: 'crops',
    target: 25,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 800,
    rewardGold: 460,
    rewardRep: 65,
    description: 'Deliver 25 harvested crops to fill the Earl’s stone granary vaults.',
  },
  {
    id: 'earl_t05',
    title: 'Harbor Smokehouse Tithe',
    kind: 'fish',
    target: 18,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 1150,
    rewardGold: 520,
    rewardRep: 75,
    description: 'Catch and deliver 18 fresh fish to salt for the winter longhouse.',
  },
  {
    id: 'earl_t06',
    title: 'Shield-Bearer Meat Quota',
    kind: 'meat',
    target: 16,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 1500,
    rewardGold: 580,
    rewardRep: 85,
    description: 'Turn in 16 cuts of raw meat for the garrison butcher block.',
  },
  {
    id: 'earl_t07',
    title: 'Garrison Iron Tribute',
    kind: 'ore',
    target: 15,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 1950,
    rewardGold: 640,
    rewardRep: 95,
    description: 'Mine and haul 15 iron ore chunks from beyond the north palisade.',
  },
  {
    id: 'earl_t08',
    title: 'Warband Kettle Feast',
    kind: 'cooked_food',
    target: 8,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 2400,
    rewardGold: 700,
    rewardRep: 105,
    description: 'Cook and deliver 8 hearty meals to fuel the Earl’s evening feast.',
  },
  {
    id: 'earl_t09',
    title: 'Huskarl Fur Cloaks',
    kind: 'hides',
    target: 14,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 2950,
    rewardGold: 760,
    rewardRep: 115,
    description: 'Deliver 14 cured animal hides to line the guard captain’s winter cloaks.',
  },
  {
    id: 'earl_t10',
    title: 'Northern Pack Cull',
    kind: 'hunts',
    target: 5,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 3500,
    rewardGold: 820,
    rewardRep: 130,
    description: 'Track and slay 5 wild beasts threatening Skagen’s outlying roads.',
  },
  {
    id: 'earl_t11',
    title: 'High-Hall Armor Ore',
    kind: 'ore',
    target: 22,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 4100,
    rewardGold: 880,
    rewardRep: 145,
    description: 'Deliver 22 iron ore chunks to forge new mail for the royal houseguard.',
  },
  {
    id: 'earl_t12',
    title: 'Beast Master’s Bounty',
    kind: 'hunts',
    target: 8,
    difficulty: 'Very Hard',
    requiresBoat: false,
    minRep: 4750,
    rewardGold: 940,
    rewardRep: 160,
    description: 'Eliminate 8 dangerous wild beasts in a single Earl’s commission.',
  },

  // 8 Hard Boat / Sea Expedition Tasks (1,010g - 1,500g) — Reputation-locked (5,400 - 10,000 Rep)
  {
    id: 'earl_t13',
    title: 'Deep-Sea Char Charter',
    kind: 'rare_fish',
    target: 2,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 5400,
    rewardGold: 1010,
    rewardRep: 175,
    description: 'Sail into open ocean and land 2 rare fish (Char, Pike, Sturgeon, or Moonfin).',
  },
  {
    id: 'earl_t14',
    title: 'Sea-Lane Plunder Quota',
    kind: 'plunder',
    target: 5,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 6050,
    rewardGold: 1080,
    rewardRep: 190,
    description: 'Sail across the fjord, raid enemy shores, and deliver 5 plunder crates.',
  },
  {
    id: 'earl_t15',
    title: 'Eastern Silk Levy',
    kind: 'exotic_spice',
    target: 2,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 6700,
    rewardGold: 1150,
    rewardRep: 205,
    description: 'Acquire 2 crates of Saffron & Silk Dyes via sea raids or Orik’s exotic trade.',
  },
  {
    id: 'earl_t16',
    title: 'Leviathan Catch Tribute',
    kind: 'rare_fish',
    target: 4,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 7350,
    rewardGold: 1220,
    rewardRep: 220,
    description: 'Voyage far beyond the breakwater and bring back 4 rare ocean fish.',
  },
  {
    id: 'earl_t17',
    title: 'Meteorite Forge Cargo',
    kind: 'sky_ingot',
    target: 2,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 8000,
    rewardGold: 1290,
    rewardRep: 240,
    description: 'Deliver 2 Sky-Iron Ingots won on distant voyages or exotic merchant deals.',
  },
  {
    id: 'earl_t18',
    title: 'Raider Fleet Spoils',
    kind: 'plunder',
    target: 10,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 8650,
    rewardGold: 1360,
    rewardRep: 260,
    description: 'Bring back 10 plunder crates seized from fortified coastal strongholds.',
  },
  {
    id: 'earl_t19',
    title: 'Coastal War Expedition',
    kind: 'raids',
    target: 2,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 9300,
    rewardGold: 1430,
    rewardRep: 280,
    description: 'Launch your boat and complete 2 successful raids for the Earl’s banner.',
  },
  {
    id: 'earl_t20',
    title: 'Sovereign Sea Conquest',
    kind: 'raids',
    target: 3,
    difficulty: 'Sea Expedition',
    requiresBoat: true,
    minRep: 10000,
    rewardGold: 1500,
    rewardRep: 320,
    description: 'Command your ship across the archipelago and win 3 victorious raids.',
  },
];

export type OffHandItemId = 'none' | 'shield' | 'waterskin' | 'fishing_rod';

export type HotbarSlotKind = 'weapon' | 'tool' | 'food' | 'water' | 'empty';

export interface HotbarSlotConfig {
  kind: HotbarSlotKind;
  id: string;
  label: string;
}

export const DEFAULT_HOTBAR_SLOTS: HotbarSlotConfig[] = [
  { kind: 'tool', id: 'axe', label: 'Axe' },
  { kind: 'tool', id: 'fishing_rod', label: 'Rod' },
  { kind: 'weapon', id: 'best', label: 'Weapon' },
  { kind: 'food', id: 'best', label: 'Food' },
];

export type DroppableItemKey =
  | keyof StashState
  | `cooked:${CookedFoodId}`;

export interface DroppedItemSave {
  id: string;
  itemKey: DroppableItemKey;
  label: string;
  qty: number;
  x: number;
  y: number;
  z: number;
  islandId: string | null;
  insideHouse: boolean;
  insideEarlHall: boolean;
}

export type InventoryCategory =
  | 'all'
  | 'gear'
  | 'food'
  | 'seeds'
  | 'materials'
  | 'merge'
  | 'misc';

export type StashSupplyKey =
  | 'arrows'
  | 'fireArrows'
  | 'unlitTorches'
  | 'oilCount'
  | 'clothCount'
  | 'runicKeys';

export const STASH_SUPPLY_ITEMS: { key: StashSupplyKey; label: string; weight: number }[] = [
  { key: 'arrows', label: 'Arrows', weight: 0 },
  { key: 'unlitTorches', label: 'Fire Torches', weight: 0 },
  { key: 'oilCount', label: 'Animal Oil', weight: 0 },
  { key: 'clothCount', label: 'Cloth Rags', weight: 0 },
  { key: 'runicKeys', label: 'Runic Keys', weight: 0 },
];

export const COOKED_FOOD_STASH_WEIGHT = 0;
export const BAKERY_ITEM_STASH_WEIGHT = 0;
export const STANDARD_WEAPON_STASH_WEIGHT = 0;

export interface StashState {
  crops: number;
  meat: number;
  hides: number;
  eggs?: number;
  pluckedChickens?: number;
  feed: number;
  fish: number;
  ore: number;
  wood: number;
  plunder: number;
  cropsByType?: Partial<Record<CropType, number>>;
  meatBySpecies?: Partial<Record<MeatSpecies, number>>;
  seedsByCrop?: Partial<Record<CropType, number>>;
  fingerlingsBySpecies?: Partial<Record<FishSpecies, number>>;
  exoticIngots?: number;
  exoticSpices?: number;
  meteoricIron?: number;
  runeSteel?: number;
  dragonBone?: number;
  mithrilOre?: number;
  adamantiumOre?: number;
  frostCrystal?: number;
  moonOre?: number;
  mithrilSteelAlloy?: number;
  adamantMithrilAlloy?: number;
  lunarAdamantAlloy?: number;
  moonIronAlloy?: number;
  trinityStarAlloy?: number;
  weapons?: CraftedWeaponItem[];
  standardWeapons?: WeaponId[];
  cookedFoods?: Partial<Record<CookedFoodId, number>>;
  bakeryItems?: Partial<Record<BakeryItemId, number>>;
  arrows?: number;
  fireArrows?: number;
  unlitTorches?: number;
  oilCount?: number;
  clothCount?: number;
  runicKeys?: number;
}

export type StashItemKey = Exclude<
  keyof StashState,
  | 'cropsByType'
  | 'meatBySpecies'
  | 'seedsByCrop'
  | 'fingerlingsBySpecies'
  | 'exoticIngots'
  | 'exoticSpices'
  | 'meteoricIron'
  | 'runeSteel'
  | 'dragonBone'
  | 'mithrilOre'
  | 'adamantiumOre'
  | 'frostCrystal'
  | 'moonOre'
  | 'mithrilSteelAlloy'
  | 'adamantMithrilAlloy'
  | 'lunarAdamantAlloy'
  | 'moonIronAlloy'
  | 'trinityStarAlloy'
  | 'weapons'
  | 'standardWeapons'
  | 'cookedFoods'
  | 'bakeryItems'
  | 'arrows'
  | 'fireArrows'
  | 'unlitTorches'
  | 'oilCount'
  | 'clothCount'
  | 'runicKeys'
>;

export interface InventoryState {
  seeds: number;
  crops: number;
  seedsByCrop: Record<CropType, number>;
  cropsByType: Record<CropType, number>;
  meat: number;
  meatBySpecies?: Partial<Record<MeatSpecies, number>>;
  hides: number;
  eggs: number;
  pluckedChickens?: number;
  feed: number;
  fish: number;
  fingerlings: number;
  fishBySpecies: Record<FishSpecies, number>;
  fingerlingsBySpecies: Record<FishSpecies, number>;
  ore: number;
  wood: number;
  plunder: number;
  waterCharges: number; // max 6
  arrows?: number; // quiver arrows (max MAX_ARROWS)
}

export interface FarmPlotSave {
  stage: CropStage;
  progress: number; // 0..1 when watered
  cropType?: CropType;
  isGodSeed?: boolean;
  godSeedMonthsHarvested?: number; // 0..13
  godSeedDaysIntoCycle?: number; // 0..28
  godSeedWaterings?: number; // 0..6 required before growing
}

export interface IslandDef {
  id: string;
  name: string;
  x: number;
  z: number;
  radius: number;
  maxHeight: number;
  dockAngle: number;
  tier: number;
  initialOwner: Faction;
  taxPerMin: number;
  chests: number;
  chestGold: number;
  garrison: Partial<Record<MercType, number>>;
  buildings: number;
  hasWalls: boolean;
  isHome?: boolean;
  isCapital?: boolean;
  regionalPriceMult?: number;
  factionColor?: number;
  description: string;
  color: number;
}

export interface TavernLodgingOption {
  days: 1 | 3 | 7;
  label: string;
  costSilver: number;
  hpRestorePct: number;
  description: string;
}

export const TAVERN_LODGING_OPTIONS: TavernLodgingOption[] = [
  { days: 1, label: '1 Night', costSilver: 25, hpRestorePct: 1, description: 'Full sleep, heal wounds & advance 1 day' },
  { days: 3, label: '3 Nights', costSilver: 65, hpRestorePct: 1, description: 'Recover deeply & advance 3 days safely' },
  { days: 7, label: '1 Week', costSilver: 130, hpRestorePct: 1, description: 'Extended lodging & full health/stamina reset' },
];

export const ISLAND_DEFS: IslandDef[] = [
  {
    id: 'skagen',
    name: 'Skagen',
    x: 0,
    z: 0,
    radius: 212,
    maxHeight: 6.8,
    dockAngle: Math.PI * 0.5,
    tier: 1,
    initialOwner: 'player',
    taxPerMin: 35,
    chests: 0,
    chestGold: 0,
    garrison: { shield: 0 },
    buildings: 5,
    hasWalls: false,
    isHome: true,
    regionalPriceMult: 1.0,
    factionColor: 0x3b82f6,
    description: 'Your sprawling homeland with enclosed homestead, barracks, distant market, deep woods, and harbor',
    color: 0x5c823e,
  },
  {
    id: 'linden',
    name: 'Linden Holm',
    x: 680,
    z: 260,
    radius: 122,
    maxHeight: 7.4,
    dockAngle: Math.PI * 1.15,
    tier: 1,
    initialOwner: 'raider',
    taxPerMin: 55,
    chests: 4,
    chestGold: 135,
    garrison: { shield: 3, berserker: 1, archer: 1 },
    buildings: 6,
    hasWalls: true,
    regionalPriceMult: 1.08,
    factionColor: 0xb91c1c,
    description: 'Full-scale coastal trading village with timber docks, tavern & town well',
    color: 0x678842,
  },
  {
    id: 'birka',
    name: 'Birka Cove',
    x: -700,
    z: 320,
    radius: 130,
    maxHeight: 8.2,
    dockAngle: -Math.PI * 0.15,
    tier: 2,
    initialOwner: 'raider',
    taxPerMin: 80,
    chests: 5,
    chestGold: 175,
    garrison: { shield: 3, archer: 2, berserker: 2 },
    buildings: 7,
    hasWalls: true,
    regionalPriceMult: 0.94,
    factionColor: 0xd97706,
    description: 'Bustling merchant cove rich with silver chests & bargain trade goods',
    color: 0x597e43,
  },
  {
    id: 'ironfjord',
    name: 'Ironfjord',
    x: 780,
    z: -560,
    radius: 138,
    maxHeight: 10.2,
    dockAngle: Math.PI * 0.78,
    tier: 2,
    initialOwner: 'raider',
    taxPerMin: 110,
    chests: 5,
    chestGold: 225,
    garrison: { shield: 4, archer: 2, berserker: 2 },
    buildings: 7,
    hasWalls: true,
    regionalPriceMult: 1.15,
    factionColor: 0x991b1b,
    description: 'Fortified ironworking town defended by watchtowers & smiths',
    color: 0x527143,
  },
  {
    id: 'ravenrock',
    name: 'Ravenrock',
    x: -800,
    z: -590,
    radius: 146,
    maxHeight: 11.4,
    dockAngle: Math.PI * 0.25,
    tier: 3,
    initialOwner: 'kingdom',
    taxPerMin: 145,
    chests: 6,
    chestGold: 290,
    garrison: { shield: 4, berserker: 3, archer: 2, horseman: 1 },
    buildings: 8,
    hasWalls: true,
    regionalPriceMult: 1.18,
    factionColor: 0x6d28d9,
    description: 'Walled Jarl stronghold with mead hall, stone ramparts & rich vaults',
    color: 0x4b6a41,
  },
  {
    id: 'valgard',
    name: 'Valgard',
    x: 0,
    z: -1080,
    radius: 158,
    maxHeight: 13.6,
    dockAngle: Math.PI * 0.5,
    tier: 4,
    initialOwner: 'kingdom',
    taxPerMin: 220,
    chests: 7,
    chestGold: 380,
    garrison: { shield: 5, berserker: 3, archer: 3, horseman: 2 },
    buildings: 9,
    hasWalls: true,
    isCapital: true,
    regionalPriceMult: 1.25,
    factionColor: 0xbe123c,
    description: 'The crowned King seat overlooking the northern fjord — famed for hidden relics',
    color: 0x456040,
  },
];

export type RaidTierLabel = 'Small Coastal Town' | 'Mid-Sized Market Town' | 'Fortified Stronghold';

export interface OffshoreRaidProfile {
  tierLabel: RaidTierLabel;
  defendersMin: number;
  defendersMax: number;
  poolGoldMin: number;
  poolGoldMax: number;
  poolSilverMin: number;
  poolSilverMax: number;
  poolLivestockMin: number;
  poolLivestockMax: number;
  poolFoodMin: number;
  poolFoodMax: number;
  poolAleMin: number;
  poolAleMax: number;
  poolPlunderMin: number;
  poolPlunderMax: number;
  rareGearChance: number;
}

export function getOffshoreRaidProfile(tier: number, islandId?: string): OffshoreRaidProfile {
  if (islandId === 'valgard' || tier >= 4) {
    return {
      tierLabel: 'Fortified Stronghold',
      defendersMin: 295,
      defendersMax: 300,
      poolGoldMin: 8800,
      poolGoldMax: 10000,
      poolSilverMin: 420,
      poolSilverMax: 850,
      poolLivestockMin: 10,
      poolLivestockMax: 16,
      poolFoodMin: 45,
      poolFoodMax: 70,
      poolAleMin: 16,
      poolAleMax: 24,
      poolPlunderMin: 220,
      poolPlunderMax: 340,
      rareGearChance: 0.9,
    };
  }
  if (islandId === 'ravenrock' || tier === 3) {
    return {
      tierLabel: 'Fortified Stronghold',
      defendersMin: 260,
      defendersMax: 300,
      poolGoldMin: 6800,
      poolGoldMax: 9200,
      poolSilverMin: 320,
      poolSilverMax: 680,
      poolLivestockMin: 8,
      poolLivestockMax: 14,
      poolFoodMin: 36,
      poolFoodMax: 58,
      poolAleMin: 12,
      poolAleMax: 20,
      poolPlunderMin: 170,
      poolPlunderMax: 260,
      rareGearChance: 0.78,
    };
  }
  if (islandId === 'ironfjord') {
    return {
      tierLabel: 'Mid-Sized Market Town',
      defendersMin: 115,
      defendersMax: 150,
      poolGoldMin: 3400,
      poolGoldMax: 4500,
      poolSilverMin: 200,
      poolSilverMax: 450,
      poolLivestockMin: 5,
      poolLivestockMax: 9,
      poolFoodMin: 24,
      poolFoodMax: 40,
      poolAleMin: 8,
      poolAleMax: 14,
      poolPlunderMin: 105,
      poolPlunderMax: 165,
      rareGearChance: 0.48,
    };
  }
  if (islandId === 'birka' || tier === 2) {
    return {
      tierLabel: 'Mid-Sized Market Town',
      defendersMin: 80,
      defendersMax: 115,
      poolGoldMin: 2500,
      poolGoldMax: 3400,
      poolSilverMin: 160,
      poolSilverMax: 340,
      poolLivestockMin: 4,
      poolLivestockMax: 8,
      poolFoodMin: 18,
      poolFoodMax: 32,
      poolAleMin: 6,
      poolAleMax: 12,
      poolPlunderMin: 80,
      poolPlunderMax: 130,
      rareGearChance: 0.35,
    };
  }
  return {
    tierLabel: 'Small Coastal Town',
    defendersMin: 24,
    defendersMax: 46,
    poolGoldMin: 650,
    poolGoldMax: 780,
    poolSilverMin: 60,
    poolSilverMax: 160,
    poolLivestockMin: 2,
    poolLivestockMax: 4,
    poolFoodMin: 10,
    poolFoodMax: 18,
    poolAleMin: 4,
    poolAleMax: 8,
    poolPlunderMin: 35,
    poolPlunderMax: 65,
    rareGearChance: 0.16,
  };
}

export interface RaidSpoilsReport {
  id: string;
  targetName: string;
  tierLabel: RaidTierLabel;
  mode: 'personal' | 'earl';
  playerSharePct: 100 | 60 | 15;
  deductedLabel: string;
  defendersTotal: number;
  defendersSlain: number;
  totalGold: number;
  totalSilver: number;
  totalLivestock: number;
  totalFood: number;
  totalAle: number;
  totalPlunder: number;
  totalGear: string[];
  playerGold: number;
  playerSilver: number;
  playerLivestock: number;
  playerFood: number;
  playerAle: number;
  playerPlunder: number;
  playerGear: string[];
  deductedGold: number;
  deductedSilver: number;
  deductedLivestock: number;
  deductedFood: number;
  deductedAle: number;
  deductedPlunder: number;
  livestockNote?: string;
}

export interface HeirOption {
  id: string;
  name: string;
  trait: string;
  bonus: string;
  hpBonus: number;
  damageBonus: number;
  speedBonus: number;
}

export const HEIR_POOL: HeirOption[] = [
  {
    id: 'bjorn',
    name: 'Bjorn Ironside',
    trait: 'Shield-Wall Heir',
    bonus: '+25 Max HP',
    hpBonus: 25,
    damageBonus: 0,
    speedBonus: 0,
  },
  {
    id: 'astrid',
    name: 'Astrid Red-Oar',
    trait: 'Swift Raider',
    bonus: '+15% Sail & Run Speed',
    hpBonus: 0,
    damageBonus: 0,
    speedBonus: 0.15,
  },
  {
    id: 'torsten',
    name: 'Torsten Bearhand',
    trait: 'Heavy Cleaver',
    bonus: '+20% Weapon Damage',
    hpBonus: 0,
    damageBonus: 0.2,
    speedBonus: 0,
  },
];

export interface IslandSaveState {
  id: string;
  owner: Faction;
  fortLevel: number;
  chestsLeft: number;
  taxBank: number;
}

export interface SaveState {
  leaderName: string;
  generation: number;
  age: number;
  ageProgress: number; // 0..1 per year
  gold: number;
  silver: number; // 0..99 remainder; 100 Silver = 1 Gold
  renown: number;
  reputation: number;
  reputationLog: ReputationLogEntry[];
  raidsWon: number;
  huntsWon: number;
  hasShip: boolean;
  shipLevel: number; // 1..4 (only active when hasShip is true)
  shipHullUpgrade?: number; // 0..3
  shipCargoUpgrade?: number; // 0..3
  shipSailUpgrade?: number; // 0..3
  shipCrewUpgrade?: number; // 0..3
  weaponLevel: number; // 1..4
  hasHorse: boolean;
  horseStableBuilt: boolean;
  horses: HorseSave[];
  activeHorseId: string | null;
  leadingHorseId: string | null;
  hitchedHorseId: string | null;
  hitchedHorseIds?: string[];
  wagonTier: WagonTier;
  ownedWagons?: (1 | 2)[];
  wagonAnimalIds: string[];
  leadingAnimalId: string | null;
  leadingAnimalIds?: string[];
  selectedSeed: CropType;
  unlockedWeapons: WeaponId[];
  armor: ArmorId;
  ownedArmors: ArmorId[];
  hasPickaxe?: boolean;
  specialArrows?: Partial<Record<SpecialArrowType, number>>;
  selectedArrowType?: ArrowType;
  smithApprenticed: boolean; // paid 1,000g one-time apprenticeship fee
  smithLevel: number; // 1..5 tier gate (Apprentice -> Journeyman -> Master -> Grandmaster -> Mythical)
  smithRank?: number; // 1..100 fine-grained multi-year rank
  smithXp: number; // cumulative forging XP (0..596,200)
  forgeRentalTimeLeft: number; // real seconds remaining on daily rental
  forgeCraftsLeft: number; // crafts remaining in current rental
  ownsBlacksmith: boolean;
  smithIncomeBank: number;
  hasRunicBlueprint: boolean;
  ownedBlueprintIds?: BlueprintId[];
  hasVarangianCloak: boolean;
  exoticIngots: number;
  exoticSpices: number;
  craftedWeapons: CraftedWeaponItem[];
  equippedCraftedId: string | null;
  claimedUniqueIds?: string[];
  meteoricIron?: number;
  runeSteel?: number;
  dragonBone?: number;
  mithrilOre?: number;
  adamantiumOre?: number;
  frostCrystal?: number;
  moonOre?: number;
  mithrilSteelAlloy?: number;
  moonIronAlloy?: number;
  adamantMithrilAlloy?: number;
  lunarAdamantAlloy?: number;
  trinityStarAlloy?: number;
  learnedAlloyBlueprints?: AlloyKey[];
  earlCaveSummonsPending?: boolean;
  earlCavePendingIslandId?: string | null;
  earlCaveRewardedIslandIds?: string[];
  lootedShrineIslandIds?: string[];
  blessedShrineDays?: Record<string, number>;
  eagleEventState?: EagleEventState;
  eagleSavedDay?: number;
  eagleStatus?: EagleCompanionStatus;
  eagleReturnDay?: number;
  eaglePostBuilt?: boolean;
  eagleGiftPending?: boolean;
  eagleBond?: number;
  crewForgedCount: number; // forged weapons given to crew for bonus ATK
  taxMonth: number;
  taxOwed: number;
  taxDueDays: number;
  taxPaidMonths: number;
  ownsSkagenTitle: boolean;
  lastRaidMonth?: number;
  raidsRepelled?: number;
  banditsKilledTotal?: number;
  crew: Record<MercType, number>;
  inventory: InventoryState;
  safeHouse: StashState;
  farmPlots: FarmPlotSave[];
  penBuilt: boolean;
  kennelBuilt?: boolean;
  penTier?: number;
  livestock: LivestockSave[];
  penWater: number; // 0..100 manually filled water trough
  penFeed: number; // 0..100 manually filled food trough
  coopBuilt: boolean;
  coopTier?: number;
  coopBirds: CoopBirdSave[];
  coopWater: number;
  coopFeed: number;
  coopEggs: number;
  coopHatchTimer: number;
  pondBuilt: boolean;
  pondTier?: number;
  pondFeed: number; // 0..100
  pondFish: PondFishSave[];
  consignments: ConsignmentEntry[];
  ownsTavern: boolean;
  tavernAle: number;
  tavernFood: number;
  tavernGoldBank: number;
  tavernTotalServed: number;
  tavernInnBuilt: boolean;
  tavernStorageTier: number;
  innRooms: InnRoomSave[];
  employees: HiredEmployeeSave[];
  wagesOwed: number;
  lastPayrollMonth: number;
  staffFundSilver: number;
  cropBasketBuilt: boolean;
  cropBasketItems: Partial<Record<CropType, number>>;
  eggBasketBuilt: boolean;
  eggBasketCount: number;
  activeRequest: NpcRequest | null;
  nextRequestCooldown: number;
  houseGoldVault: number;
  houseItems: HouseItemSave[];
  ownedHouseFurniture: HouseFurnitureType[];
  dayProgress: number; // 0..1 inside current year (4 seasons)
  timeOfDay: number; // 0..1 daily clock (0.25 dawn, 0.5 noon, 0.78 sunset, 0 night)
  totalDaysPassed: number;
  lastSleptDay?: number;
  animalMarket?: AnimalMarketMap;
  animalMarketMonth?: number;
  islands: Record<string, IslandSaveState>;
  hpBonus: number;
  damageBonus: number;
  speedBonus: number;
  kingAchieved: boolean;
  hunger: number;
  thirst: number;
  cookedFoods: Record<CookedFoodId, number>;
  bakeryItems?: Record<BakeryItemId, number>;
  vigorTimer: number;
  enlisted: boolean;
  enlistKit?: EnlistKitId | null;
  enlistArmorBonus?: number;
  stats: CombatStats;
  statXp: CombatStats;
  playerLevel?: number;
  playerXp?: number;
  statPoints?: number;
  formationLevel?: number;
  formationXp?: number;
  shrineBlessing?: ShrineBlessingKind | null;
  shrineBlessingUntilDay?: number;
  lastPrayDay?: number;
  shrinePrayDays?: number;
  magicScrollRevealed?: boolean;
  magicUnlocked?: boolean;
  hunterStorageRented?: boolean;
  hunterStorageOverdue?: boolean;
  hunterStorageNextDueDay?: number;
  hunterStorageMeat?: number;
  hunterStorageHides?: number;
  lastOrikDay?: number;
  orikVisitCount?: number;
  trainingSessionsToday: number;
  trainedStatsToday: CombatStatKey[];
  lastTrainedStat: CombatStatKey | null;
  consecutiveSameStatDays: number;
  trainedYesterdayStat: CombatStatKey | null;
  helmet: HelmetId;
  ownedHelmets: HelmetId[];
  boots: BootsId;
  ownedBoots: BootsId[];
  gauntlets: GauntletsId;
  ownedGauntlets: GauntletsId[];
  joinedEarlParty: boolean;
  earlRaidCooldownDays: number;
  earlRaidsCompleted: number;
  extraLeatherBags: number;
  horseSaddlebags: number;
  activeBoardTaskIds: string[];
  completedBoardTasks: string[];
  taskBoardDay: number;
  offHand: OffHandItemId;
  hasFishingRod: boolean;
  fishingRodDurability: number;
  normalWeaponDurability: Partial<Record<WeaponId, number>>;
  wagonStorage: StashState;
  hotbarSlots: HotbarSlotConfig[];
  droppedItems: DroppedItemSave[];
  mastery: WeaponMasteryLevels;
  masteryXp: WeaponMasteryLevels;
  trainedMasteriesToday: WeaponMasteryKey[];
  activeEarlTaskId: string | null;
  completedEarlTaskIds: string[];
  earlTaskStartCount: number;
  mjolnirClaimed?: boolean;
  oilCount?: number;
  clothCount?: number;
  unlitTorches?: number;
  litTorches?: number;
  torchLitTimer?: number;
  fireArrows?: number;
  clearedCaveIslands?: string[];
  runicKeys?: number;
  soloCaveClears?: number;
  claimedRelicIds?: MythicRelicId[];
  awakenedRelicIds?: MythicRelicId[];
  // Opening tutorial, Father's secret note, God-Given Seed, Weekend Feast & Ship Repair Parts
  tutorialStage?: TutorialStage;
  homeChestClaimed?: boolean;
  earlIntroCompleted?: boolean;
  earlWifeGiftClaimed?: boolean;
  earlDefeated?: boolean;
  olafHorseQuestStage?: OlafHorseQuestStage;
  townWelcomeStage?: TownWelcomeStage;
  blessedSand?: number;
  ingridGiftClaimed?: boolean;
  torvaldIntroDone?: boolean;
  torvaldFirstWeaponDiscountUsed?: boolean;
  marenIntroDone?: boolean;
  orikUnlocked?: boolean;
  orikIntroDone?: boolean;
  fatherNoteOwned?: boolean;
  fatherNoteDecoded?: boolean;
  fatherNoteRevealPending?: boolean;
  godSeeds?: number;
  godSeedEverExpired?: boolean;
  xpBoostUntilDay?: number;
  lastFeastClaimDay?: number;
  feastAles?: number;
  aleBoostHoursLeft?: number;
  shipRepairParts?: number;
}

export const SAVE_STORAGE_KEY = 'fjordfall_save_v4';

export function createInitialSave(): SaveState {
  const islands: Record<string, IslandSaveState> = {};
  for (const def of ISLAND_DEFS) {
    islands[def.id] = {
      id: def.id,
      owner: def.initialOwner,
      fortLevel: def.hasWalls ? 1 : 0,
      chestsLeft: def.chests,
      taxBank: 0,
    };
  }
  return {
    leaderName: 'Erik',
    generation: 1,
    age: 16,
    ageProgress: 0,
    gold: 28,
    silver: 0,
    renown: 0,
    reputation: 0,
    reputationLog: [],
    raidsWon: 0,
    huntsWon: 0,
    hasShip: false,
    shipLevel: 1,
    shipHullUpgrade: 0,
    shipCargoUpgrade: 0,
    shipSailUpgrade: 0,
    shipCrewUpgrade: 0,
    weaponLevel: 1,
    hasHorse: false,
    horseStableBuilt: false,
    horses: [],
    activeHorseId: null,
    leadingHorseId: null,
    hitchedHorseId: null,
    hitchedHorseIds: [],
    wagonTier: 0,
    ownedWagons: [],
    wagonAnimalIds: [],
    leadingAnimalId: null,
    leadingAnimalIds: [],
    selectedSeed: 'wheat',
    unlockedWeapons: ['unarmed'],
    armor: 'none',
    ownedArmors: ['none'],
    hasPickaxe: false,
    specialArrows: { iron: 0, mithril: 0, adamant: 0, lunar: 0, ice: 0 },
    selectedArrowType: 'standard',
    smithApprenticed: false,
    smithLevel: 1,
    smithXp: 0,
    forgeRentalTimeLeft: 0,
    forgeCraftsLeft: 0,
    ownsBlacksmith: false,
    smithIncomeBank: 0,
    hasRunicBlueprint: false,
    ownedBlueprintIds: [],
    hasVarangianCloak: false,
    exoticIngots: 0,
    exoticSpices: 0,
    craftedWeapons: [],
    equippedCraftedId: null,
    claimedUniqueIds: [],
    crewForgedCount: 0,
    taxMonth: 1,
    taxOwed: 0,
    taxDueDays: 0,
    taxPaidMonths: 0,
    ownsSkagenTitle: false,
    crew: {
      shield: 0,
      berserker: 0,
      archer: 0,
      horseman: 0,
    },
    inventory: {
      seeds: 3,
      crops: 0,
      seedsByCrop: { wheat: 3, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 },
      cropsByType: { wheat: 0, carrot: 0, barley: 0, tomato: 0, pumpkin: 0 },
      meat: 0,
      hides: 0,
      eggs: 0,
      feed: 2,
      fish: 0,
      fingerlings: 0,
      fishBySpecies: { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 },
      fingerlingsBySpecies: { perch: 0, trout: 0, salmon: 0, char: 0, pike: 0, sturgeon: 0, moonfin: 0 },
      ore: 0,
      wood: 2,
      plunder: 0,
      waterCharges: 4,
      arrows: 24,
    },
    safeHouse: {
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
    },
    farmPlots: [
      { stage: 'empty', progress: 0, cropType: 'wheat' },
      { stage: 'empty', progress: 0, cropType: 'wheat' },
      { stage: 'empty', progress: 0, cropType: 'wheat' },
      { stage: 'empty', progress: 0, cropType: 'wheat' },
      { stage: 'empty', progress: 0, cropType: 'wheat' },
      { stage: 'empty', progress: 0, cropType: 'wheat' },
    ],
    penBuilt: false,
    penTier: 1,
    livestock: [
      {
        id: 'father_pig_male',
        species: 'pig',
        sex: 'male',
        stage: 'baby',
        ageProgress: 0,
        ageDays: 0,
        breedCooldown: 0,
      },
      {
        id: 'father_pig_female',
        species: 'pig',
        sex: 'female',
        stage: 'baby',
        ageProgress: 0,
        ageDays: 0,
        breedCooldown: 0,
      },
    ],
    penWater: 55,
    penFeed: 45,
    coopBuilt: false,
    coopTier: 1,
    coopBirds: [],
    coopWater: 60,
    coopFeed: 50,
    coopEggs: 0,
    coopHatchTimer: 0,
    pondBuilt: false,
    pondTier: 1,
    pondFeed: 50,
    pondFish: [],
    consignments: [],
    ownsTavern: false,
    tavernAle: 0,
    tavernFood: 0,
    tavernGoldBank: 0,
    tavernTotalServed: 0,
    tavernInnBuilt: false,
    tavernStorageTier: 0,
    innRooms: createInitialInnRooms(),
    employees: [],
    wagesOwed: 0,
    lastPayrollMonth: 1,
    staffFundSilver: 0,
    cropBasketBuilt: false,
    cropBasketItems: {},
    eggBasketBuilt: false,
    eggBasketCount: 0,
    activeRequest: null,
    nextRequestCooldown: 35,
    houseGoldVault: 0,
    houseItems: [
      { id: 'starter_chest', type: 'chest', x: -3.2, z: -2.4, rotY: 0 },
    ],
    ownedHouseFurniture: [],
    dayProgress: 0,
    timeOfDay: 22 / 24, // New game spawns at 10:00 PM (22:00) on the Skagen docks
    totalDaysPassed: 1,
    lastSleptDay: 0,
    animalMarket: rollMonthlyAnimalMarket(1, false),
    animalMarketMonth: 1,
    islands,
    hpBonus: 0,
    damageBonus: 0,
    speedBonus: 0,
    kingAchieved: false,
    hunger: 50,
    thirst: 70,
    cookedFoods: {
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
    },
    bakeryItems: createEmptyBakeryItems(),
    vigorTimer: 0,
    enlisted: false,
    enlistKit: null,
    enlistArmorBonus: 0,
    stats: { ...INITIAL_COMBAT_STATS },
    statXp: { str: 0, def: 0, spd: 0, dex: 0, int: 0 },
    playerLevel: 1,
    playerXp: 0,
    statPoints: 0,
    formationLevel: 1,
    formationXp: 0,
    shrineBlessing: null,
    shrineBlessingUntilDay: 0,
    lastPrayDay: 0,
    shrinePrayDays: 0,
    magicScrollRevealed: false,
    magicUnlocked: false,
    hunterStorageRented: false,
    hunterStorageOverdue: false,
    hunterStorageNextDueDay: 0,
    hunterStorageMeat: 0,
    hunterStorageHides: 0,
    lastOrikDay: 1,
    orikVisitCount: 1,
    trainingSessionsToday: 0,
    trainedStatsToday: [],
    lastTrainedStat: null,
    consecutiveSameStatDays: 0,
    trainedYesterdayStat: null,
    helmet: 'none',
    ownedHelmets: ['none'],
    boots: 'none',
    ownedBoots: ['none'],
    gauntlets: 'none',
    ownedGauntlets: ['none'],
    joinedEarlParty: false,
    earlRaidCooldownDays: 0,
    earlRaidsCompleted: 0,
    extraLeatherBags: 0,
    horseSaddlebags: 0,
    activeBoardTaskIds: getNextTaskBoardWave([]),
    mjolnirClaimed: false,
    oilCount: 2,
    clothCount: 2,
    unlitTorches: 0,
    litTorches: 0,
    torchLitTimer: 0,
    fireArrows: 0,
    clearedCaveIslands: [],
    completedBoardTasks: [],
    taskBoardDay: 1,
    activeEarlTaskId: null,
    completedEarlTaskIds: [],
    earlTaskStartCount: 0,
    offHand: 'waterskin',
    hasFishingRod: false,
    fishingRodDurability: 0,
    normalWeaponDurability: {},
    wagonStorage: {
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
    },
    hotbarSlots: DEFAULT_HOTBAR_SLOTS.map((s) => ({ ...s })),
    droppedItems: [],
    mastery: { ...INITIAL_MASTERY_LEVELS },
    masteryXp: { sword: 0, archery: 0, shield: 0 },
    trainedMasteriesToday: [],
    tutorialStage: 'dock_elder',
    homeChestClaimed: false,
    earlIntroCompleted: false,
    earlWifeGiftClaimed: false,
    earlDefeated: false,
    olafHorseQuestStage: 'not_started',
    townWelcomeStage: 'not_started',
    blessedSand: 0,
    ingridGiftClaimed: false,
    torvaldIntroDone: false,
    torvaldFirstWeaponDiscountUsed: false,
    marenIntroDone: false,
    orikUnlocked: false,
    orikIntroDone: false,
    fatherNoteOwned: false,
    fatherNoteDecoded: false,
    fatherNoteRevealPending: false,
    godSeeds: 0,
    godSeedEverExpired: false,
    xpBoostUntilDay: 0,
    lastFeastClaimDay: 0,
    feastAles: 0,
    aleBoostHoursLeft: 0,
    shipRepairParts: 0,
  };
}

export function getStashSlotsUsed(inv: StashState): number {
  let slots = 0;
  // Base stacked goods (1 slot per distinct item type with qty > 0)
  const cropTypes = inv.cropsByType ?? {};
  const hasTypedCrops = Object.values(cropTypes).some((q) => (q ?? 0) > 0);
  if (hasTypedCrops) {
    for (const q of Object.values(cropTypes)) if ((q ?? 0) > 0) slots++;
  } else if ((inv.crops ?? 0) > 0) {
    slots++;
  }
  const meatTypes = inv.meatBySpecies ?? {};
  const typedMeatSum = Object.values(meatTypes).reduce((s, q) => s + (q ?? 0), 0);
  for (const q of Object.values(meatTypes)) if ((q ?? 0) > 0) slots++;
  if ((inv.meat ?? 0) > typedMeatSum) slots++;

  if ((inv.hides ?? 0) > 0) slots++;
  if ((inv.eggs ?? 0) > 0) slots++;
  if ((inv.pluckedChickens ?? 0) > 0) slots++;
  if ((inv.feed ?? 0) > 0) slots++;
  if ((inv.fish ?? 0) > 0) slots++;
  if ((inv.ore ?? 0) > 0) slots++;
  if ((inv.wood ?? 0) > 0) slots++;
  if ((inv.plunder ?? 0) > 0) slots++;

  // Seeds & fingerlings (1 slot per distinct crop/species)
  for (const q of Object.values(inv.seedsByCrop ?? {})) if ((q ?? 0) > 0) slots++;
  for (const q of Object.values(inv.fingerlingsBySpecies ?? {})) if ((q ?? 0) > 0) slots++;

  // Misc & exotics
  if ((inv.exoticIngots ?? 0) > 0) slots++;
  if ((inv.exoticSpices ?? 0) > 0) slots++;
  if ((inv.meteoricIron ?? 0) > 0) slots++;
  if ((inv.runeSteel ?? 0) > 0) slots++;
  if ((inv.dragonBone ?? 0) > 0) slots++;
  if ((inv.mithrilOre ?? 0) > 0) slots++;
  if ((inv.adamantiumOre ?? 0) > 0) slots++;
  if ((inv.frostCrystal ?? 0) > 0) slots++;
  if ((inv.moonOre ?? 0) > 0) slots++;
  if ((inv.mithrilSteelAlloy ?? 0) > 0) slots++;
  if ((inv.adamantMithrilAlloy ?? 0) > 0) slots++;
  if ((inv.lunarAdamantAlloy ?? 0) > 0) slots++;
  if ((inv.moonIronAlloy ?? 0) > 0) slots++;
  if ((inv.trinityStarAlloy ?? 0) > 0) slots++;

  // Cooked foods & bakery items
  for (const q of Object.values(inv.cookedFoods ?? {})) if ((q ?? 0) > 0) slots++;
  for (const q of Object.values(inv.bakeryItems ?? {})) if ((q ?? 0) > 0) slots++;

  // Supplies
  if ((inv.arrows ?? 0) > 0) slots++;
  if ((inv.unlitTorches ?? 0) > 0) slots++;
  if ((inv.oilCount ?? 0) > 0) slots++;
  if ((inv.clothCount ?? 0) > 0) slots++;
  if ((inv.runicKeys ?? 0) > 0) slots++;

  // Individual weapons (1 slot per weapon)
  slots += (inv.weapons ?? []).length;
  slots += (inv.standardWeapons ?? []).length;
  return slots;
}

export function getCargoUsed(inv: StashState): number {
  return getStashSlotsUsed(inv);
}

export function getHouseMaxStorage(save: SaveState): number {
  const chestCount = Math.max(1, (save.houseItems ?? []).filter((i) => i.type === 'chest').length);
  return BASE_CHEST_STORAGE + (chestCount - 1) * EXTRA_CHEST_BONUS;
}

export function getInventorySlotsMax(save: SaveState): number {
  const playerBagCount = Math.min(MAX_EXTRA_LEATHER_BAGS, save.extraLeatherBags ?? 0);
  const saddleCount =
    (save.horses?.length ?? 0) > 0 || save.hasHorse
      ? Math.min(MAX_HORSE_SADDLEBAGS, save.horseSaddlebags ?? 0)
      : 0;
  return (
    BASE_INVENTORY_SLOTS +
    playerBagCount * LEATHER_BAG_BONUS_SLOTS +
    saddleCount * SADDLEBAG_BONUS_SLOTS
  );
}

export function getInventorySlotsUsed(save: SaveState): number {
  let slots = 0;
  const inv = save.inventory;

  // Stacked crops (1 slot per distinct crop type)
  const cropTypes = inv.cropsByType ?? ({} as Record<CropType, number>);
  const hasTypedCrops = Object.values(cropTypes).some((q) => (q ?? 0) > 0);
  if (hasTypedCrops) {
    for (const q of Object.values(cropTypes)) if ((q ?? 0) > 0) slots++;
  } else if ((inv.crops ?? 0) > 0) {
    slots++;
  }

  // Stacked meats (1 slot per distinct meat species + generic cut if any)
  const meatTypes = inv.meatBySpecies ?? {};
  const typedMeatSum = Object.values(meatTypes).reduce((s, q) => s + (q ?? 0), 0);
  for (const q of Object.values(meatTypes)) if ((q ?? 0) > 0) slots++;
  if ((inv.meat ?? 0) > typedMeatSum) slots++;

  if ((inv.hides ?? 0) > 0) slots++;
  if ((inv.eggs ?? 0) > 0) slots++;
  if ((inv.pluckedChickens ?? 0) > 0) slots++;
  if ((inv.feed ?? 0) > 0) slots++;
  if ((inv.ore ?? 0) > 0) slots++;
  if ((inv.wood ?? 0) > 0) slots++;
  if ((inv.plunder ?? 0) > 0) slots++;

  // Fish (1 slot per species, or 1 if generic)
  const fishSpecies = inv.fishBySpecies ?? ({} as Record<FishSpecies, number>);
  const hasTypedFish = Object.values(fishSpecies).some((q) => (q ?? 0) > 0);
  if (hasTypedFish) {
    for (const q of Object.values(fishSpecies)) if ((q ?? 0) > 0) slots++;
  } else if ((inv.fish ?? 0) > 0) {
    slots++;
  }

  // Seeds & fingerlings (1 slot per distinct type)
  for (const q of Object.values(inv.seedsByCrop ?? {})) if ((q ?? 0) > 0) slots++;
  for (const q of Object.values(inv.fingerlingsBySpecies ?? {})) if ((q ?? 0) > 0) slots++;

  // Cooked food & bakery (1 slot per recipe stack)
  for (const q of Object.values(save.cookedFoods ?? {})) if ((q ?? 0) > 0) slots++;
  for (const q of Object.values(save.bakeryItems ?? {})) if ((q ?? 0) > 0) slots++;

  // Misc, exotic & crafting supplies
  if ((save.exoticIngots ?? 0) > 0) slots++;
  if ((save.exoticSpices ?? 0) > 0) slots++;
  if ((save.meteoricIron ?? 0) > 0) slots++;
  if ((save.runeSteel ?? 0) > 0) slots++;
  if ((save.dragonBone ?? 0) > 0) slots++;
  if ((save.mithrilOre ?? 0) > 0) slots++;
  if ((save.adamantiumOre ?? 0) > 0) slots++;
  if ((save.frostCrystal ?? 0) > 0) slots++;
  if ((save.moonOre ?? 0) > 0) slots++;
  if ((save.mithrilSteelAlloy ?? 0) > 0) slots++;
  if ((save.adamantMithrilAlloy ?? 0) > 0) slots++;
  if ((save.lunarAdamantAlloy ?? 0) > 0) slots++;
  if ((save.moonIronAlloy ?? 0) > 0) slots++;
  if ((save.trinityStarAlloy ?? 0) > 0) slots++;
  if (save.hasPickaxe) slots++;
  for (const q of Object.values(save.specialArrows ?? {})) if ((q ?? 0) > 0) slots++;
  if ((save.oilCount ?? 0) > 0) slots++;
  if ((save.clothCount ?? 0) > 0) slots++;
  if ((save.unlitTorches ?? 0) > 0 || (save.litTorches ?? 0) > 0) slots++;
  if ((save.runicKeys ?? 0) > 0) slots++;

  // Weapons (1 slot per crafted weapon)
  slots += (save.craftedWeapons ?? []).length;
  return slots;
}

export function getCropBasketTotal(save: Pick<SaveState, 'cropBasketItems'>): number {
  return Object.values(save.cropBasketItems ?? {}).reduce((a, b) => a + (b || 0), 0);
}

export function getWagonStorageMax(save: SaveState): number {
  return WAGON_TIERS[save.wagonTier ?? 0]?.cargoBonus ?? 0;
}

export function getMaxCargo(save: SaveState): number {
  return getInventorySlotsMax(save);
}

export function getMaxCrew(save: SaveState): number {
  if (!save.hasShip) return 0;
  const crewUpgradeBonus = getShipUpgradeBonus('crew', save.shipCrewUpgrade ?? 0);
  return SHIP_TIERS[Math.min(3, Math.max(0, save.shipLevel - 1))].maxCrew + crewUpgradeBonus;
}

export const HERSIR_REP_REQ = 150_000;
export const HERSIR_RAIDS_REQ = 2;
export const HERSIR_REQ_STATS: CombatStats = { str: 28, def: 24, spd: 22, dex: 22, int: 14 };
export const KONUNGR_TOWNS_REQ = 3;

export function computeTier(save: SaveState): RankTier {
  const ownedCount = Object.values(save.islands).filter((i) => i.owner === 'player').length;
  const crewTotal =
    save.crew.shield + save.crew.berserker + save.crew.archer + save.crew.horseman;
  if (save.islands.valgard?.owner === 'player' || ownedCount >= 5) return 'King';
  if (save.islands.ravenrock?.owner === 'player' || ownedCount >= 3 || save.renown >= 220)
    return 'Jarl';
  if (save.hasShip && (crewTotal >= 6 || ownedCount >= 2 || save.renown >= 70)) return 'Captain';
  if (save.hasShip) return 'Sailor';
  if (save.unlockedWeapons.some((w) => w !== 'unarmed') || save.huntsWon > 0) return 'Hunter';
  return 'Farmer';
}

export function computeVikingRankInfo(save: SaveState): VikingRankInfo {
  const rep = Math.max(0, Math.round(save.reputation ?? 0));
  const age = save.age ?? 16;
  const enlisted = Boolean(save.enlisted);
  const stats = save.stats ?? INITIAL_COMBAT_STATS;
  const raids = (save.raidsWon ?? 0) + (save.earlRaidsCompleted ?? 0);
  const ownedIslands = Object.values(save.islands).filter((i) => i.owner === 'player').length;
  const isEarl = Boolean(save.ownsSkagenTitle);

  const meetsHuskarlStats =
    stats.str >= EARL_RAID_REQ_STATS.str &&
    stats.def >= EARL_RAID_REQ_STATS.def &&
    stats.spd >= EARL_RAID_REQ_STATS.spd &&
    stats.dex >= EARL_RAID_REQ_STATS.dex;

  const meetsHersirStats =
    stats.str >= HERSIR_REQ_STATS.str &&
    stats.def >= HERSIR_REQ_STATS.def &&
    stats.spd >= HERSIR_REQ_STATS.spd &&
    stats.dex >= HERSIR_REQ_STATS.dex;

  const isKonungr = isEarl && (ownedIslands >= KONUNGR_TOWNS_REQ || save.islands.valgard?.owner === 'player');
  const isHersir = rep >= HERSIR_REP_REQ && raids >= HERSIR_RAIDS_REQ && meetsHersirStats;
  const isHuskarl = enlisted && age >= EARL_RAID_MIN_AGE && meetsHuskarlStats;
  const isLandowner = rep >= EMPLOYEE_UNLOCK_REPUTATION;

  if (isKonungr) {
    return {
      id: 'konungr',
      title: 'Konungr',
      subtitle: 'High King of the Fjord',
      perks: 'Rule multiple towns, collect tribute, command full armies.',
      tierIndex: 6,
      nextTitle: null,
      nextSubtitle: null,
      nextProgressPct: 100,
      nextSummary: null,
      requirements: [],
    };
  }

  if (isEarl) {
    const reqs: VikingRankRequirement[] = [
      { label: 'Rule Skagen as Earl', met: true },
      { label: 'Conquer towns across the sea', met: ownedIslands >= KONUNGR_TOWNS_REQ, progress: `${ownedIslands}/${KONUNGR_TOWNS_REQ} Towns` },
    ];
    return {
      id: 'earl',
      title: 'Earl',
      subtitle: 'Ruler of Skagen',
      perks: 'Rules Earl’s Town House, commands the Barracks army & collects town taxes.',
      tierIndex: 5,
      nextTitle: 'Konungr',
      nextSubtitle: 'High King',
      nextProgressPct: Math.min(100, Math.round((ownedIslands / KONUNGR_TOWNS_REQ) * 100)),
      nextSummary: `${ownedIslands} / ${KONUNGR_TOWNS_REQ} Towns conquered`,
      requirements: reqs,
    };
  }

  if (isHersir) {
    const reqs: VikingRankRequirement[] = [
      { label: 'Reputation', met: rep >= EARL_CHALLENGE_REPUTATION, progress: `${rep.toLocaleString()} / ${EARL_CHALLENGE_REPUTATION.toLocaleString()} Rep` },
      { label: 'Defeat Earl Hakon & his garrison', met: isEarl },
    ];
    return {
      id: 'hersir',
      title: 'Hersir',
      subtitle: 'War Captain',
      perks: 'Directly command squads in Shield Wall, Wedge & Skirmish formations.',
      tierIndex: 4,
      nextTitle: 'Earl',
      nextSubtitle: 'Town Ruler',
      nextProgressPct: Math.min(100, Math.round((rep / EARL_CHALLENGE_REPUTATION) * 100)),
      nextSummary: `${rep.toLocaleString()} / ${EARL_CHALLENGE_REPUTATION.toLocaleString()} Rep`,
      requirements: reqs,
    };
  }

  if (isHuskarl) {
    const reqs: VikingRankRequirement[] = [
      { label: 'Reputation', met: rep >= HERSIR_REP_REQ, progress: `${rep.toLocaleString()} / ${HERSIR_REP_REQ.toLocaleString()} Rep` },
      { label: 'Raid victories', met: raids >= HERSIR_RAIDS_REQ, progress: `${raids}/${HERSIR_RAIDS_REQ} Raids` },
      { label: `Stats ${HERSIR_REQ_STATS.str}/${HERSIR_REQ_STATS.def}/${HERSIR_REQ_STATS.spd}/${HERSIR_REQ_STATS.dex}`, met: meetsHersirStats, progress: `${stats.str}/${stats.def}/${stats.spd}/${stats.dex}` },
    ];
    const metCount = reqs.filter((r) => r.met).length;
    const pct = Math.min(99, Math.round(((rep / HERSIR_REP_REQ) * 0.5 + (Math.min(raids, HERSIR_RAIDS_REQ) / HERSIR_RAIDS_REQ) * 0.25 + (metCount / reqs.length) * 0.25) * 100));
    return {
      id: 'huskarl',
      title: 'Húskarl',
      subtitle: "Earl's Raider",
      perks: "Join the Earl’s raiding parties for loot, XP & rapid Reputation.",
      tierIndex: 3,
      nextTitle: 'Hersir',
      nextSubtitle: 'War Captain',
      nextProgressPct: pct,
      nextSummary: `${rep.toLocaleString()} / ${HERSIR_REP_REQ.toLocaleString()} Rep`,
      requirements: reqs,
    };
  }

  if (isLandowner) {
    const reqs: VikingRankRequirement[] = [
      { label: 'Enlist at the Barracks', met: enlisted },
      { label: `Age ${EARL_RAID_MIN_AGE}+`, met: age >= EARL_RAID_MIN_AGE, progress: `Age ${age}` },
      { label: `Stats ${EARL_RAID_REQ_STATS.str}/${EARL_RAID_REQ_STATS.def}/${EARL_RAID_REQ_STATS.spd}/${EARL_RAID_REQ_STATS.dex}`, met: meetsHuskarlStats, progress: `${stats.str}/${stats.def}/${stats.spd}/${stats.dex}` },
    ];
    const pct = Math.min(100, Math.round((reqs.filter((r) => r.met).length / reqs.length) * 100));
    return {
      id: 'landowner',
      title: 'Landowner',
      subtitle: 'Prosperous Freeman',
      perks: 'Hire Farmhands/Tenders on payroll & own/expand the Mead Hall Tavern.',
      tierIndex: 2,
      nextTitle: 'Húskarl',
      nextSubtitle: "Earl's Raider",
      nextProgressPct: pct,
      nextSummary: `Age ${EARL_RAID_MIN_AGE}+, Enlisted & Raid Stats`,
      requirements: reqs,
    };
  }

  if (enlisted) {
    const reqs: VikingRankRequirement[] = [
      { label: 'Reputation', met: rep >= EMPLOYEE_UNLOCK_REPUTATION, progress: `${rep.toLocaleString()} / ${EMPLOYEE_UNLOCK_REPUTATION.toLocaleString()} Rep` },
    ];
    return {
      id: 'drengr',
      title: 'Drengr',
      subtitle: 'Barracks Recruit',
      perks: 'Full access to STR/DEF/SPD/DEX Barracks training & guard uniform.',
      tierIndex: 1,
      nextTitle: 'Landowner',
      nextSubtitle: 'Prosperous Freeman',
      nextProgressPct: Math.min(100, Math.round((rep / EMPLOYEE_UNLOCK_REPUTATION) * 100)),
      nextSummary: `${rep.toLocaleString()} / ${EMPLOYEE_UNLOCK_REPUTATION.toLocaleString()} Rep`,
      requirements: reqs,
    };
  }

  return {
    id: 'bondi',
    title: 'Bóndi',
    subtitle: 'Free Farmer',
    perks: 'Own your starter farmstead, fish the pier, craft & trade at Skagen harbor.',
    tierIndex: 0,
    nextTitle: 'Drengr',
    nextSubtitle: 'Barracks Recruit',
    nextProgressPct: 0,
    nextSummary: 'Enlist at the Barracks',
    requirements: [{ label: 'Enlist at the Barracks inside Earl’s compound', met: false }],
  };
}

export const ENLISTED_RANK_SALARIES: Record<VikingRankId, number> = {
  bondi: 0,
  drengr: 5,      // lowest enlisted rank: 5g monthly
  landowner: 15,
  huskarl: 30,
  hersir: 50,
  earl: 65,
  konungr: 80,    // highest rank: 80g monthly
};

export function getEnlistedMonthlySalary(save: SaveState): number {
  if (!save.enlisted) return 0;
  const rank = computeVikingRankInfo(save);
  return ENLISTED_RANK_SALARIES[rank.id] ?? 5;
}

export interface RankUpMilestone {
  prevTitle: string;
  newTitle: string;
  newSubtitle: string;
  perks: string;
  tierIndex: number;
  monthlySalary: number;
  nextTitle: string | null;
  nextSummary: string | null;
}

export interface MinimapSnapshot {
  playerX: number;
  playerZ: number;
  playerYaw: number;
  shipX: number;
  shipZ: number;
  shipYaw: number;
  hasShip: boolean;
  mode: ControlMode;
  windAngle: number;
  tutorialTarget?: { x: number; z: number; label: string } | null;
  islands: {
    id: string;
    name: string;
    x: number;
    z: number;
    radius: number;
    owner: Faction;
    underAttack: boolean;
    hasTax: boolean;
    chestsLeft: number;
  }[];
  landmarks?: {
    safeHouse: { x: number; z: number };
    pen: { x: number; z: number };
    coop?: { x: number; z: number };
    pond: { x: number; z: number };
    smith: { x: number; z: number };
    market: { x: number; z: number };
    butcher: { x: number; z: number };
    stable?: { x: number; z: number };
    horseStable?: { x: number; z: number };
    tavern?: { x: number; z: number };
    earlHall?: { x: number; z: number };
    barracks?: { x: number; z: number };
    watchtower?: { x: number; z: number };
    campfire?: { x: number; z: number };
    harborWell?: { x: number; z: number };
    earlCompound?: { x: number; z: number };
    forest: { x: number; z: number };
    merchant?: { x: number; z: number } | null;
    taskBoard?: { x: number; z: number };
  };
  enemyShips: { x: number; z: number }[];
  rocks: { x: number; z: number; r: number }[];
}

export interface ContextPrompt {
  key: string;
  label: string;
  shortLabel: string;
  action:
    | 'land'
    | 'land_with_earl'
    | 'board_earl_raid'
    | 'board'
    | 'dock'
    | 'dock_ship'
    | 'mount'
    | 'claim'
    | 'collect_tax'
    | 'plant'
    | 'water'
    | 'harvest'
    | 'well'
    | 'market'
    | 'stash'
    | 'livestock'
    | 'butcher'
    | 'stable'
    | 'tavern'
    | 'open_tavern_dine'
    | 'build_pen'
    | 'upgrade_pen'
    | 'manage_pen'
    | 'unload_animals'
    | 'fill_trough_water'
    | 'fill_trough_feed'
    | 'build_coop'
    | 'upgrade_coop'
    | 'coop_water'
    | 'coop_feed'
    | 'coop_eggs'
    | 'coop_manage'
    | 'crop_basket'
    | 'egg_basket'
    | 'buy_crop_basket'
    | 'buy_egg_basket'
    | 'build_pond'
    | 'upgrade_pond'
    | 'manage_pond'
    | 'stock_pond'
    | 'stock_caught_pond'
    | 'feed_pond'
    | 'harvest_pond'
    | 'upgrade_farm_plots'
    | 'cast_fish'
    | 'reel_fish'
    | 'smith'
    | 'mine_ore'
    | 'chop_wood'
    | 'cut_tree'
    | 'feed_dog'
    | 'build_kennel'
    | 'kennel_manage'
    | 'build_horse_stable'
    | 'horse_stable_water'
    | 'horse_stable_feed'
    | 'mount_horse'
    | 'mount_runaway_horse'
    | 'drive_bram_wagon'
    | 'drive_ale_wagon'
    | 'apply_blessed_sand'
    | 'lead_horse'
    | 'send_horse_home'
    | 'hitch_horse'
    | 'unhitch_horse'
    | 'drive_wagon'
    | 'talk_npc'
    | 'enter_house'
    | 'exit_house'
    | 'enter_earl_hall'
    | 'exit_earl_hall'
    | 'claim_feast'
    | 'open_tutorial_chest'
    | 'plant_god_seed'
    | 'sleep_bed'
    | 'rest_chair'
    | 'cook_hearth'
    | 'house_rack'
    | 'pickup_furniture'
    | 'drink_well'
    | 'fill_water'
    | 'inspect'
    | 'open_cooking'
    | 'pier_fish'
    | 'train_str'
    | 'train_def'
    | 'train_spd'
    | 'train_dex'
    | 'train_sword'
    | 'train_archery'
    | 'train_shield'
    | 'climb_ladder'
    | 'descend_ladder'
    | 'pickup_arrow'
    | 'pickup_spear'
    | 'wagon_storage'
    | 'pickup_bundle'
    | 'task_board'
    | 'enter_tavern'
    | 'exit_tavern'
    | 'trigger_raid'
    | 'loot_shrine'
    | 'pray_shrine'
    | 'read_magic_scroll'
    | 'hunter_storage'
    | 'tend_eagle'
    | 'harvest_eagle_boar'
    | 'build_eagle_post'
    | 'eagle_perch_menu'
    | 'enter_cave'
    | 'exit_cave'
    | 'next_cave_layer'
    | 'light_torch'
    | 'ignite_arrow'
    | 'pickup_torch'
    | 'loot_cave_chest'
    | 'loot_bandit'
    | 'talk_employee';
  targetId?: string;
  plotIndex?: number;
  inspectDetail?: string;
}

export type GraphicsQuality = 'low' | 'medium' | 'high';

export interface GameSettings {
  volume: number; // 0..1
  muted: boolean;
  touchSensitivity: number; // 0.4..2.0
  graphicsQuality: GraphicsQuality;
}

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  volume: 0.85,
  muted: false,
  touchSensitivity: 1.0,
  graphicsQuality: 'high',
};

export const SETTINGS_STORAGE_KEY = 'fjordfall_settings_v1';

export interface EventBanner {
  text: string;
  tone: 'gold' | 'danger' | 'neutral';
  id: number;
}

export interface HudSnapshot {
  phase: GamePhase;
  mode: ControlMode;
  cameraMode: CameraMode;
  leaderName: string;
  generation: number;
  age: number;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
  dayOfYear: number;
  calendarDay: number;
  calendarMonth: number;
  calendarYear: number;
  totalDaysPassed: number;
  timeOfDay: number;
  timeLabel: string;
  phaseOfDay: 'Dawn' | 'Day' | 'Sunset' | 'Dusk' | 'Night';
  tier: RankTier;
  gold: number;
  silver: number;
  renown: number;
  reputation: number;
  reputationLog: ReputationLogEntry[];
  earlChallengeActive: boolean;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  hunger: number;
  thirst: number;
  cookedFoods: Record<CookedFoodId, number>;
  bakeryItems: Record<BakeryItemId, number>;
  vigorTimer: number;
  horseGait: HorseGait;
  cookingOpen: boolean;
  tavernDineOpen: boolean;
  pierFishingOpen: boolean;
  onPier: boolean;
  walkingOnShip: boolean;
  voyageFastEnabled: boolean;
  voyageTimeScale: number;
  voyageSlowReason: string | null;
  shipHp: number;
  shipMaxHp: number;
  hasShip: boolean;
  shipName: string;
  shipLevel: number;
  shipHullUpgrade: number;
  shipCargoUpgrade: number;
  shipSailUpgrade: number;
  shipCrewUpgrade: number;
  cargoUsed: number;
  cargoMax: number;
  safeHouseUsed: number;
  safeHouseMax: number;
  safeHouse: StashState;
  penBuilt: boolean;
  penTier: 1 | 2 | 3 | 4;
  penMaxAnimals: number;
  livestock: LivestockSave[];
  penWater: number;
  penFeed: number;
  penBarrelMax: number;
  coopBuilt: boolean;
  coopTier: 1 | 2 | 3 | 4;
  coopMaxBirds: number;
  coopMaxEggs: number;
  coopBirds: CoopBirdSave[];
  coopWater: number;
  coopFeed: number;
  coopBarrelMax: number;
  coopEggs: number;
  wagonTier: WagonTier;
  ownedWagons?: (1 | 2)[];
  wagonAnimalIds: string[];
  leadingAnimalId: string | null;
  leadingAnimalIds: string[];
  wagonNearPen: boolean;
  wagonNearButcher: boolean;
  wagonNearDealer: boolean;
  playerNearPen: boolean;
  playerNearButcher: boolean;
  animalsToUnloadCount: number;
  animalsInTransitToButcherCount: number;
  selectedSeed: CropType;
  consignments: ConsignmentEntry[];
  ownsTavern: boolean;
  tavernAle: number;
  tavernFood: number;
  tavernMaxStock: number;
  tavernStorageTier: number;
  tavernInnBuilt: boolean;
  innRooms: InnRoomSave[];
  tavernGoldBank: number;
  tavernTotalServed: number;
  tavernPatrons: number;
  insideTavern: boolean;
  employees: HiredEmployeeSave[];
  wagesOwed: number;
  monthlyPayroll: number;
  staffFundSilver: number;
  cropBasketBuilt: boolean;
  cropBasketItems: Partial<Record<CropType, number>>;
  cropBasketTotal: number;
  eggBasketBuilt: boolean;
  eggBasketCount: number;
  pondBuilt: boolean;
  pondTier: 1 | 2 | 3 | 4;
  pondMaxFish: number;
  pondGrowthMult: number;
  pondFeed: number;
  pondBarrelMax: number;
  pondFish: PondFishSave[];
  farmPlotCount?: number;
  maxFarmPlots?: number;
  fishingState: FishingState;
  insideHouse: boolean;
  insideEarlHall: boolean;
  nearHomeHouse?: boolean;
  skagenRaidActive?: boolean;
  skagenRaidBanditsLeft?: number;
  skagenRaidPhase?: 'idle' | 'approaching' | 'fighting' | 'retreating';
  skagenRaidMoraleBroken?: boolean;
  skagenRaidInitialCount?: number;
  raidsRepelled?: number;
  banditsKilledTotal?: number;
  houseGoldVault: number;
  houseItems: HouseItemSave[];
  ownedHouseFurniture: HouseFurnitureType[];
  placingFurniture: HouseFurnitureType | null;
  merchantHere: boolean;
  merchantTimeLeft: number;
  merchantNextDays?: number;
  merchantPriceMult: number;
  visitorBoatHere: boolean;
  activeRequest: NpcRequest | null;
  talkingNpcId: NpcId | null;
  maxCrew: number;
  inventory: InventoryState;
  initialTab: 'market' | 'smith' | 'stash' | 'livestock' | 'butcher' | 'stable' | 'pen' | 'coop' | 'kennel' | 'pond' | 'tavern' | 'house' | 'shipyard' | 'armory' | 'crew' | 'realm';
  armor: ArmorId;
  ownedArmors: ArmorId[];
  smithApprenticed: boolean;
  smithLevel: number;
  smithRank: number;
  smithXp: number;
  forgeRentalTimeLeft: number;
  forgeCraftsLeft: number;
  ownsBlacksmith: boolean;
  smithIncomeBank: number;
  hasRunicBlueprint: boolean;
  ownedBlueprintIds: BlueprintId[];
  hasVarangianCloak: boolean;
  exoticIngots: number;
  exoticSpices: number;
  meteoricIron: number;
  runeSteel: number;
  dragonBone: number;
  mithrilOre: number;
  adamantiumOre: number;
  frostCrystal: number;
  moonOre: number;
  mithrilSteelAlloy: number;
  moonIronAlloy?: number;
  adamantMithrilAlloy: number;
  lunarAdamantAlloy: number;
  trinityStarAlloy?: number;
  learnedAlloyBlueprints?: AlloyKey[];
  kennelBuilt?: boolean;
  dogSleepingIds?: string[];
  hasPickaxe: boolean;
  specialArrows: Record<SpecialArrowType, number>;
  selectedArrowType: ArrowType;
  earlCaveSummonsPending: boolean;
  craftedWeapons: CraftedWeaponItem[];
  equippedCraftedId: string | null;
  crewForgedCount: number;
  taxMonth: number;
  taxOwed: number;
  taxDueDays: number;
  taxPaidMonths: number;
  monthlyTaxRate: number;
  ownsSkagenTitle: boolean;
  mounted: boolean;
  drivingWagon: boolean;
  hasHorse: boolean;
  canMountHorse: boolean;
  horseStableBuilt: boolean;
  horses: HorseSave[];
  activeHorseId: string | null;
  leadingHorseId: string | null;
  hitchedHorseId: string | null;
  hitchedHorseIds: string[];
  blocking: boolean;
  weapon: WeaponId;
  unlockedWeapons: WeaponId[];
  order: BattleOrder;
  formation: BattleFormation;
  inShieldWall: boolean;
  battleActive: boolean;
  armyMoralePlayer: number;
  armyMoraleEnemy: number;
  enemyRouting: boolean;
  bloodFlash: number;
  sleepFade: number;
  animalMarket: AnimalMarketMap;
  rankInfo: VikingRankInfo;
  crew: Record<MercType, number>;
  aliveAllies: number;
  activeIslandId: string | null;
  activeIslandName: string | null;
  activeIslandOwner: Faction | null;
  activeIslandPeaceful: boolean;
  activeIslandPriceMult: number;
  arrivalChoiceIslandId: string | null;
  activeIslandEnemies: number;
  activeIslandChests: number;
  ownedCount: number;
  totalIslands: number;
  totalTaxReady: number;
  weaponLevel: number;
  speedKnots: number;
  windBoost: boolean;
  contextPrompt: ContextPrompt | null;
  secondaryPrompt: ContextPrompt | null;
  banner: EventBanner | null;
  underAttackIsland: string | null;
  hasSave: boolean;
  muted: boolean;
  islands: Record<string, IslandSaveState>;
  minimap: MinimapSnapshot;
  deathCause: string;
  diedOfOldAge: boolean;
  ransomCost: number;
  raidsWon: number;
  huntsWon: number;
  enlisted: boolean;
  enlistKit: EnlistKitId | null;
  enlistArmorBonus: number;
  stats: CombatStats;
  statXp: CombatStats;
  statBonuses: CombatStats;
  trainingSessionsToday: number;
  trainedStatsToday: CombatStatKey[];
  lastTrainedStat: CombatStatKey | null;
  consecutiveSameStatDays: number;
  helmet: HelmetId;
  ownedHelmets: HelmetId[];
  boots: BootsId;
  ownedBoots: BootsId[];
  gauntlets: GauntletsId;
  ownedGauntlets: GauntletsId[];
  joinedEarlParty: boolean;
  earlRaidCooldownDays: number;
  earlRaidsCompleted: number;
  lastEarlRaidReport: EarlRaidReport | null;
  lastRaidSpoils?: RaidSpoilsReport | null;
  offshoreRaidActive?: boolean;
  offshoreRaidRemaining?: number;
  offshoreRaidTotal?: number;
  offshoreRaidTierLabel?: RaidTierLabel | null;
  extraLeatherBags: number;
  horseSaddlebags: number;
  activeBoardTaskIds: string[];
  completedBoardTasks: string[];
  inventorySlotsUsed: number;
  inventorySlotsMax: number;
  overEncumbered: boolean;
  offHand: OffHandItemId;
  hasFishingRod: boolean;
  fishingRodDurability: number;
  normalWeaponDurability: Partial<Record<WeaponId, number>>;
  wagonStorage: StashState;
  wagonStorageUsed: number;
  wagonStorageMax: number;
  hotbarSlots: HotbarSlotConfig[];
  mastery: WeaponMasteryLevels;
  masteryXp: WeaponMasteryLevels;
  trainedMasteriesToday: WeaponMasteryKey[];
  arrows: number;
  spearThrown: boolean;
  spearThrownDist: number;
  thrownSpearIds?: string[];
  spearChargePct: number;
  bowDrawPct: number;
  swordChargePct: number;
  swordComboStep: number;
  shieldDurability: number;
  shieldOnBack: boolean;
  parryFlash: number;
  headshotFlash: number;
  climbingLadder: boolean;
  monthlySalary: number;
  activeEarlTaskId: string | null;
  completedEarlTaskIds: string[];
  earlTaskStartCount: number;
  rankUpMilestone: RankUpMilestone | null;
  merchantStock: MerchantStockState | null;
  earlVoyage: EarlVoyageState | null;
  playerLevel: number;
  playerXp: number;
  playerXpNext: number;
  statPoints: number;
  focus: number;
  maxFocus: number;
  formationLevel: number;
  formationXp: number;
  shrineBlessing: ShrineBlessingKind | null;
  shrineBlessingDaysLeft: number;
  shrinePrayDays: number;
  shrinePrayedToday: boolean;
  magicScrollRevealed: boolean;
  magicUnlocked: boolean;
  hunterStorage: {
    rented: boolean;
    overdue: boolean;
    nextDueDay: number;
    daysLeft: number;
    meat: number;
    hides: number;
    used: number;
    max: number;
    weeklyCost: number;
  };
  runicWardTimer: number;
  inCave: boolean;
  caveState: CaveHudState | null;
  torchState: {
    unlit: number;
    lit: number;
    holding: 'none' | 'unlit' | 'lit';
    litTimer: number;
    planted?: boolean;
  };
  oilCount: number;
  clothCount: number;
  fireArrows: number;
  arrowIgnited: boolean;
  arrowIgniting?: boolean;
  nearFireSource: boolean;
  activeEmployeeId: string | null;
  mjolnirState: {
    owned: boolean;
    equipped: boolean;
    thrown: boolean;
    lightningCd: number;
  };
  runicKeys: number;
  soloCaveClears: number;
  awakenedRelicIds: MythicRelicId[];
  activeOmen: ActiveOmenState | null;
  activeRelicState: {
    relicId: MythicRelicId | null;
    name: string | null;
    thrown: boolean;
    abilityCd: number;
    autonomousTimer: number;
    actionLabel: string | null;
    secondaryLabel: string | null;
  };
  eagleState: EagleHudState;
  tutorialStage: TutorialStage;
  homeChestClaimed: boolean;
  earlIntroCompleted: boolean;
  earlWifeGiftClaimed: boolean;
  earlDefeated: boolean;
  olafHorseQuestStage: OlafHorseQuestStage;
  ridingRunawayHorse: boolean;
  townWelcomeStage: TownWelcomeStage;
  drivingBramWagon: boolean;
  drivingAleWagon: boolean;
  blessedSand: number;
  torvaldIntroDone: boolean;
  torvaldFirstWeaponDiscountUsed: boolean;
  marenIntroDone: boolean;
  orikUnlocked: boolean;
  orikIntroDone: boolean;
  welcomeDialogSpeaker:
    | 'earl_hakon'
    | 'earl_wife'
    | 'captain_olaf_horse'
    | 'bram_wagon'
    | 'astrid_intro'
    | 'bjorn_intro'
    | 'ingrid_intro'
    | 'torvald_intro'
    | 'maren_intro'
    | 'orik_intro'
    | null;
  fatherNoteOwned: boolean;
  fatherNoteDecoded: boolean;
  fatherNoteRevealPending: boolean;
  godSeeds: number;
  godSeedActivePlanted: boolean;
  godSeedEverExpired: boolean;
  xpBoostDaysLeft: number;
  weekdayName: string;
  weekendFeastActive: boolean;
  feastClaimedToday: boolean;
  feastAles: number;
  aleBoostHoursLeft: number;
  shipRepairParts: number;
}

export type EagleEventState = 'locked' | 'spawned' | 'saved' | 'returned';
export type EagleCompanionStatus = 'perched' | 'flying' | 'hunting';

export const EAGLE_EVENT_REP_REQ = 1000;
export const EAGLE_HUNT_DAYS = 28;
export const EAGLE_POST_COST = {
  gold: 35,
  wood: 6,
  cloth: 3,
  ore: 2,
};

export interface EagleHudState {
  eventState: EagleEventState;
  status: EagleCompanionStatus;
  postBuilt: boolean;
  giftPending: boolean;
  bond: number;
  daysUntilReturn: number;
  inFlight: boolean;
  altitude: number;
  windKnots: number;
  carryingPrey: string | null;
  scoutHint: string | null;
  menuOpen: boolean;
}


import type { EraId } from './eras';
import type { ResourceId } from './resources';

export type Cost = Partial<Record<ResourceId, number>>;

export interface TechNode {
  id: string;
  name: string;
  emoji: string;
  era: EraId;
  prerequisites: string[];
  /** 1–2 sentences: what it is. */
  description: string;
  /** 1–3 sentences: the real-world science or how it's made. */
  science: string;
  /**
   * Survival Mode: what it's made of, as relative weights (1–5). logic/resources.ts turns
   * them into amounts. Every material must be gatherable before this node is reachable.
   */
  cost?: Cost;
  /** Survival Mode: speeds up gathering by ½ / 1 / 2 times the material's base rate (level 1 / 2 / 3). */
  boost?: Partial<Record<ResourceId, 1 | 2 | 3>>;
  milestone?: boolean;
  /** Shown in the milestone celebration. */
  funFact?: string;
  fictional?: boolean;
}

/**
 * Single source of truth for the tree. To add a technology, append an entry here —
 * layout, edges, progress and validation all derive from this list.
 */
export const TECH_TREE: readonly TechNode[] = [
  {
    id: 'fire',
    name: 'Fire',
    emoji: '🔥',
    era: 'stone',
    prerequisites: [],
    description:
      'Controlled flame for heat, light, cooking and every high-temperature process to come.',
    science:
      'Friction from a spinning drill heats wood dust past roughly 300 °C, its ignition point. Combustion is fuel reacting with oxygen, releasing stored chemical energy as heat and light.',
    cost: { wood: 3, stone: 1 },
  },
  {
    id: 'stone_tools',
    name: 'Stone Tools',
    emoji: '🪓',
    era: 'stone',
    prerequisites: [],
    description: 'Sharp edges and hammers shaped from rock — the first machines.',
    science:
      'Flint and obsidian break with a conchoidal fracture, leaving curved edges sharper than steel. Striking the core at the right angle controls where flakes split off.',
    cost: { stone: 4 },
    boost: { stone: 2, wood: 1 },
  },
  {
    id: 'rope',
    name: 'Rope & Cordage',
    emoji: '🪢',
    era: 'stone',
    prerequisites: ['stone_tools'],
    description: 'Twisted plant fibres that tie, lift, bind and pull.',
    science:
      'Twisting fibres in one direction and plying strands in the opposite direction locks them together by friction, so the rope is far stronger than any single fibre.',
    cost: { wood: 3 },
    boost: { wood: 1 },
  },
  {
    id: 'pottery',
    name: 'Clay Pottery',
    emoji: '🏺',
    era: 'stone',
    prerequisites: ['fire'],
    description: 'Fire-hardened clay vessels that hold water, food and chemicals.',
    science:
      'Clay is made of tiny plate-like mineral crystals. Firing above about 600 °C drives out bound water and fuses the particles into a hard ceramic that no longer softens when wet.',
    cost: { clay: 4, stone: 1 },
    boost: { clay: 1 },
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    emoji: '⬛',
    era: 'stone',
    prerequisites: ['fire'],
    description: 'Nearly pure carbon fuel that burns hotter and cleaner than raw wood.',
    science:
      'Heating wood with very little air (pyrolysis) drives off water and volatile compounds without letting it burn, leaving porous carbon that reaches much higher temperatures.',
    cost: { wood: 4, clay: 2 },
    boost: { charcoal: 1 },
  },
  {
    id: 'lime',
    name: 'Lime (from seashells)',
    emoji: '🐚',
    era: 'stone',
    prerequisites: ['fire'],
    description: 'A caustic white powder that is a key ingredient in building, soap and glass.',
    science:
      'Shells are mostly calcium carbonate. Roasting them above about 850 °C releases carbon dioxide and leaves calcium oxide (quicklime), which becomes slaked lime when mixed with water.',
    cost: { shells: 4, stone: 1 },
  },
  {
    id: 'mortar',
    name: 'Mortar & Cement',
    emoji: '🧱',
    era: 'stone',
    prerequisites: ['lime'],
    description: 'A paste that binds stones and bricks into lasting walls.',
    science:
      'Lime mortar sets as calcium hydroxide slowly absorbs carbon dioxide from the air and turns back into rock-hard calcium carbonate. Adding volcanic ash lets it set even underwater.',
    cost: { shells: 4, stone: 3 },
  },
  {
    id: 'sulfur',
    name: 'Sulfur Collection',
    emoji: '🌋',
    era: 'chemistry',
    prerequisites: ['stone_tools'],
    description: 'Gathering the yellow crystals that form around volcanic vents and hot springs.',
    science:
      'Volcanic gases carry hydrogen sulfide and sulfur dioxide, which react near vents and deposit elemental sulfur. It melts at only 115 °C, so it can be purified by gentle heating.',
    cost: { stone: 3, clay: 1 },
    boost: { sulfur: 2 },
  },
  {
    id: 'sulfuric_acid',
    name: 'Sulfuric Acid',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['sulfur', 'pottery'],
    description:
      'The workhorse acid of chemistry, used for batteries, medicines and countless reactions.',
    science:
      'Burning sulfur gives sulfur dioxide; with oxygen and a catalyst (or old-style nitrate methods) it becomes sulfur trioxide, which dissolves in water to form H₂SO₄. Glazed ceramic resists the acid.',
    cost: { sulfur: 4, clay: 2 },
    milestone: true,
    funFact:
      'Sulfuric acid is produced in greater quantity than almost any other industrial chemical — so much that economists once used its output as a gauge of a nation’s industrial strength.',
  },
  {
    id: 'soap',
    name: 'Soap',
    emoji: '🧼',
    era: 'chemistry',
    prerequisites: ['lime', 'pottery'],
    description: 'A cleaner that lifts grease and germs away with water.',
    science:
      'Boiling fat with a strong alkali (saponification) splits it into glycerol and fatty-acid salts. Each soap molecule has a water-loving head and an oil-loving tail, so it wraps oil into rinsable droplets.',
    cost: { shells: 3, wood: 2 },
  },
  {
    id: 'distillation',
    name: 'Distillation & Alcohol',
    emoji: '⚗️',
    era: 'chemistry',
    prerequisites: ['pottery', 'fire'],
    description: 'Separating liquids by boiling and re-condensing them, producing strong alcohol.',
    science:
      'Ethanol boils at 78 °C, below water’s 100 °C, so gentle heating makes vapour richer in alcohol. Cooling that vapour in a separate vessel collects a more concentrated liquid.',
    cost: { clay: 3, wood: 2 },
  },
  {
    id: 'bellows',
    name: 'Bellows',
    emoji: '🌬️',
    era: 'metallurgy',
    prerequisites: ['rope', 'stone_tools'],
    description: 'A hand- or foot-pumped air bag that blasts oxygen into a fire.',
    science:
      'Forcing extra air into burning charcoal supplies more oxygen per second, so the fire releases heat faster and can climb past 1,100 °C, hot enough to smelt metal.',
    cost: { wood: 4, clay: 2 },
  },
  {
    id: 'furnace',
    name: 'Furnace',
    emoji: '♨️',
    era: 'metallurgy',
    prerequisites: ['charcoal', 'bellows', 'pottery'],
    description: 'An insulated clay chamber that traps and concentrates intense heat.',
    science:
      'Thick refractory clay walls slow heat loss, while charcoal plus forced air keeps the core extremely hot. The charcoal also produces carbon monoxide, which pulls oxygen out of metal ores.',
    cost: { clay: 4, stone: 3, charcoal: 2 },
    boost: { charcoal: 1 },
  },
  {
    id: 'iron',
    name: 'Iron Smelting',
    emoji: '⚒️',
    era: 'metallurgy',
    prerequisites: ['furnace', 'iron_sand'],
    description: 'Extracting usable iron metal from rusty-red ore.',
    science:
      'Iron ore is iron oxide. In a hot furnace, carbon monoxide strips away the oxygen (reduction), leaving spongy iron that is hammered to squeeze out slag.',
    cost: { iron_ore: 5, charcoal: 4, clay: 2 },
    boost: { iron_ore: 2 },
    milestone: true,
    funFact:
      'Most of the iron in Earth’s crust was forged inside long-dead stars — iron is where stellar fusion stops releasing energy.',
  },
  {
    id: 'copper',
    name: 'Copper Smelting',
    emoji: '🥉',
    era: 'metallurgy',
    prerequisites: ['furnace', 'malachite'],
    description: 'Producing soft, reddish copper — the best everyday conductor of electricity.',
    science:
      'Green and blue copper minerals are reduced by charcoal at around 1,100 °C. Molten copper sinks below the lighter slag and can be poured into moulds.',
    cost: { copper_ore: 5, charcoal: 3 },
    boost: { copper_ore: 1 },
  },
  {
    id: 'wire',
    name: 'Copper Wire',
    emoji: '➰',
    era: 'metallurgy',
    prerequisites: ['copper'],
    description: 'Thin, flexible strands of copper that carry electric current.',
    science:
      'Copper is ductile: pulling a rod through ever-smaller holes in a hard die stretches it into wire without breaking. Its loosely held outer electrons let current flow with little resistance.',
    cost: { copper_ore: 5, charcoal: 1 },
  },
  {
    id: 'magnet',
    name: 'Magnet',
    emoji: '🧲',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description:
      'A piece of iron that attracts other iron and always points north when free to turn.',
    science:
      'Iron contains tiny regions called domains, each a little magnet. Stroking it with a lodestone — or striking it while it lies north–south — lines the domains up so their fields add together.',
    cost: { iron_ore: 5, charcoal: 2 },
  },
  {
    id: 'steel',
    name: 'Steel',
    emoji: '🔩',
    era: 'industry',
    prerequisites: ['iron', 'charcoal'],
    description:
      'Iron alloyed with a little carbon — harder, tougher and springier than plain iron.',
    science:
      'Adding roughly 0.2–1.5 % carbon wedges atoms into iron’s crystal lattice, blocking the slip that lets metal bend. Quenching and tempering then tune the balance of hardness and toughness.',
    cost: { iron_ore: 4, charcoal: 3 },
    boost: { steel: 2 },
  },
  {
    id: 'glass',
    name: 'Glass',
    emoji: '🪟',
    era: 'optics',
    prerequisites: ['furnace', 'lime'],
    description: 'A transparent solid for vessels, windows and lab equipment.',
    science:
      'Silica sand melts at a very high temperature; adding soda ash and lime lowers the melting point and stabilises the result. When cooled, the atoms freeze in a disordered, non-crystalline state that lets light through.',
    cost: { stone: 5, shells: 4, charcoal: 3 },
    boost: { glass: 2 },
    milestone: true,
    funFact:
      'Glass is not a slow-flowing liquid — old windows are thicker at the bottom because of how panes were made and installed, not because the glass sagged.',
  },
  {
    id: 'lens',
    name: 'Lens',
    emoji: '🔍',
    era: 'optics',
    prerequisites: ['glass'],
    description: 'Curved, polished glass that bends light to magnify or focus it.',
    science:
      'Light slows down in glass, so it bends (refracts) at the surface. A convex shape bends rays from every part of the lens towards a single focal point.',
    cost: { glass: 5, stone: 2 },
  },
  {
    id: 'microscope',
    name: 'Microscope',
    emoji: '🔬',
    era: 'optics',
    prerequisites: ['lens'],
    description:
      'An instrument that reveals cells, microbes and crystals invisible to the naked eye.',
    science:
      'An objective lens forms an enlarged image of a tiny specimen, and an eyepiece magnifies that image again. Total magnification is the product of the two.',
    cost: { glass: 4, wood: 2 },
  },
  {
    id: 'telescope',
    name: 'Telescope',
    emoji: '🔭',
    era: 'optics',
    prerequisites: ['lens'],
    description: 'A tube of lenses that brings distant objects close.',
    science:
      'A large objective lens gathers far more light than the eye’s pupil and focuses it into an image, which the eyepiece then magnifies. Bigger lenses reveal fainter and finer detail.',
    cost: { glass: 4, wood: 3 },
  },
  {
    id: 'battery',
    name: 'Voltaic Battery',
    emoji: '🔋',
    era: 'electricity',
    prerequisites: ['copper', 'sulfuric_acid'],
    description: 'A stack of metals and acid that produces a steady electric current.',
    science:
      'Two different metals in an acid electrolyte have different tendencies to give up electrons. Connecting them with a wire lets electrons flow from one to the other — a chemical reaction turned into current.',
    cost: { copper_ore: 4, sulfur: 3 },
    boost: { power: 2 },
  },
  {
    id: 'generator',
    name: 'Generator',
    emoji: '⚙️',
    era: 'electricity',
    prerequisites: ['magnet', 'wire', 'battery'],
    description: 'A machine that turns motion into electricity.',
    science:
      'Moving a magnet past a coil of wire changes the magnetic field through the coil, which pushes electrons along the wire (electromagnetic induction). Spin it continuously and you get continuous power.',
    cost: { copper_ore: 5, iron_ore: 4, wood: 2 },
    boost: { power: 3 },
    milestone: true,
    funFact:
      'Nearly every power station on Earth — coal, nuclear, hydro or wind — ends in the same trick: spinning a magnet near coils of wire.',
  },
  {
    id: 'light_bulb',
    name: 'Light Bulb',
    emoji: '💡',
    era: 'electricity',
    prerequisites: ['generator', 'glass', 'charcoal'],
    description: 'Electric light from a glowing filament sealed in glass.',
    science:
      'Current heats a thin carbon filament until it glows white-hot (incandescence). Removing the air from the bulb stops the filament from burning away.',
    cost: { glass: 4, power: 2, charcoal: 2 },
    boost: { clay: 1 },
  },
  {
    id: 'sulfa_drug',
    name: 'Sulfa Drug',
    emoji: '💊',
    era: 'medicine',
    prerequisites: ['sulfuric_acid', 'distillation', 'glass'],
    description:
      'One of the first antibacterial medicines, able to stop infections like pneumonia.',
    science:
      'Sulfonamides look so similar to a molecule bacteria need for making folic acid that they jam the enzyme responsible. The bacteria stop multiplying, giving the immune system time to win.',
    cost: { sulfur: 5, glass: 3, charcoal: 2 },
    milestone: true,
    funFact:
      'Sulfa drugs were the first medicines that could reliably cure bacterial infections from inside the body, saving countless lives before penicillin was mass-produced.',
  },
  {
    id: 'vacuum_tube',
    name: 'Vacuum Tube',
    emoji: '🔆',
    era: 'communication',
    prerequisites: ['light_bulb'],
    description: 'A glass valve that controls and amplifies electric signals.',
    science:
      'A heated filament in a vacuum boils off electrons, which fly to a positive plate. A wire grid between them acts like a tap: a small voltage on the grid controls a much larger current.',
    cost: { glass: 4, iron_ore: 2, charcoal: 1 },
  },
  {
    id: 'radio',
    name: 'Radio',
    emoji: '📻',
    era: 'communication',
    prerequisites: ['vacuum_tube', 'battery', 'wire'],
    description: 'Sending voices across great distances through the air.',
    science:
      'An oscillating current in an antenna radiates electromagnetic waves. A receiver tuned to the same frequency picks up the tiny signal, and amplifiers make it strong enough to hear.',
    cost: { copper_ore: 4, glass: 3, power: 2, iron_ore: 1 },
    boost: { wood: 1 },
    milestone: true,
    funFact:
      'Radio waves travel at the speed of light — a message can circle the Earth about seven times in a single second.',
  },
  {
    id: 'telephone',
    name: 'Telephone',
    emoji: '☎️',
    era: 'communication',
    prerequisites: ['radio'],
    description: 'Two-way voice conversation over a wire or radio link.',
    science:
      'A microphone turns sound pressure into a varying electric current; at the other end, a speaker uses that current to move a diaphragm and recreate the sound wave.',
    cost: { copper_ore: 4, power: 2, wood: 1 },
    boost: { charcoal: 1 },
  },
  {
    id: 'steam_engine',
    name: 'Steam Engine',
    emoji: '🚂',
    era: 'industry',
    prerequisites: ['steel', 'fire'],
    description: 'An engine that turns boiling water into mechanical work.',
    science:
      'Water expands about 1,600 times when it becomes steam. Letting that pressure push a piston, then condensing or venting the steam, converts heat into repeated motion.',
    cost: { steel: 4, charcoal: 2, clay: 1 },
    boost: { iron_ore: 3, wood: 2 },
  },
  {
    id: 'engine',
    name: 'Internal Combustion Engine',
    emoji: '⛽',
    era: 'industry',
    prerequisites: ['steel', 'distillation'],
    description: 'A compact engine that burns fuel inside its own cylinders.',
    science:
      'A fuel–air mixture is compressed and ignited, and the hot expanding gas drives a piston. A crankshaft turns the piston’s back-and-forth motion into rotation.',
    cost: { charcoal: 2, steel: 5 },
  },
  {
    id: 'car',
    name: 'Automobile',
    emoji: '🚗',
    era: 'industry',
    prerequisites: ['engine', 'steel'],
    description: 'A self-propelled vehicle that moves people and cargo over land.',
    science:
      'Gears transmit the engine’s rotation to the wheels, trading speed for force as needed. A steel frame carries the load, while steering geometry lets the front wheels turn smoothly.',
    cost: { steel: 5, clay: 1, charcoal: 2 },
    boost: { wood: 1, stone: 1 },
    milestone: true,
    funFact:
      'Some of the earliest cars ran on plant-derived alcohol — fuel you could distil yourself.',
  },
  {
    id: 'nitric_acid',
    name: 'Nitric Acid',
    emoji: '🫗',
    era: 'endgame',
    prerequisites: ['sulfuric_acid', 'distillation'],
    description: 'A powerful oxidising acid for fertilisers, dyes and advanced chemistry.',
    science:
      'Heating saltpetre (potassium nitrate) with sulfuric acid releases nitric acid vapour, which is distilled off and condensed. It readily donates oxygen to other substances.',
    cost: { sulfur: 3, stone: 1 },
  },
  {
    id: 'revival_fluid',
    name: 'Revival Fluid',
    emoji: '✨',
    era: 'endgame',
    prerequisites: ['nitric_acid', 'distillation'],
    description:
      'A fictional mixture from the story that undoes petrification. Real chemistry gets you its ingredients, not its effect.',
    science:
      'Mixing nitric acid with concentrated alcohol is genuinely hazardous and the reaction is energetic. No real solution can reverse turning to stone — this node is a nod to the fiction.',
    cost: { sulfur: 4, wood: 2, clay: 1 },
    boost: { wood: 2, stone: 2 },
    milestone: true,
    fictional: true,
    funFact:
      'Real aqua regia — a mix of nitric and hydrochloric acid — is one of the few liquids that can dissolve gold.',
  },
  // --- Dr. Stone wiki: Inventions and Discoveries ---
  {
    id: 'grass_skirt',
    name: 'Grass Skirt',
    emoji: '🌿',
    era: 'stone',
    prerequisites: [],
    description:
      'A simple wrap of long grasses or vines tied around the waist – the most basic body covering.',
    science:
      'Grass and vine stems are bundles of cellulose fibres stiffened by lignin, so they bend without snapping. Overlapping many strands sheds rain and shades the skin, much like a thatched roof.',
    cost: { wood: 3, shells: 1 },
  },
  {
    id: 'bow_drill',
    name: 'Bow Drill',
    emoji: '🪵',
    era: 'stone',
    prerequisites: ['rope', 'stone_tools'],
    description:
      'A bow whose string spins a wooden spindle against a board to light fires without matches.',
    science:
      'Sawing the bow spins the spindle rapidly against a wooden hearth board. Friction heats the wood dust in the notch past roughly 350 °C, where it smoulders into an ember that can be blown into flame in dry tinder.',
    cost: { wood: 3, stone: 1 },
  },
  {
    id: 'traps',
    name: 'Snare Traps',
    emoji: '🪤',
    era: 'stone',
    prerequisites: ['rope'],
    description:
      'Cord nooses and trigger sticks that catch small animals while the hunter is elsewhere.',
    science:
      'A snare is a loop that tightens as an animal pushes through it. A bent sapling or hanging weight stores elastic or gravitational energy, released when a light trigger is disturbed to jerk the noose closed.',
    cost: { stone: 3, wood: 2 },
  },
  {
    id: 'leather_hide',
    name: 'Leather Hide',
    emoji: '🦌',
    era: 'stone',
    prerequisites: ['stone_tools', 'traps'],
    description:
      'Animal skin scraped, cured and softened into a tough, flexible material for clothes and gear.',
    science:
      'Raw skin rots because bacteria digest its collagen. Tanning with bark tannins, smoke or fats cross-links the collagen fibres, so the hide stays supple, resists decay and sheds water.',
    cost: { shells: 3, stone: 2 },
  },
  {
    id: 'clothing',
    name: 'Hide Clothing',
    emoji: '👘',
    era: 'stone',
    prerequisites: ['leather_hide'],
    description:
      'Garments stitched from cured hides that keep the body warm and protected from wind and thorns.',
    science:
      'Clothing traps a layer of still air next to the skin. Air conducts heat poorly, so the body loses warmth far more slowly than when wind constantly strips away the warm boundary layer.',
    cost: { shells: 3, stone: 1 },
  },
  {
    id: 'wicker_basket',
    name: 'Wicker Basket',
    emoji: '🧺',
    era: 'stone',
    prerequisites: ['stone_tools'],
    description:
      'A container woven from pliable twigs or reeds for gathering and storing food and materials.',
    science:
      'Flexible rods such as willow are woven over and under rigid stakes. Friction at every crossing and the tension in the bent strands lock the weave together, spreading loads across the whole structure.',
    cost: { wood: 3 },
    boost: { shells: 1, clay: 1 },
  },
  {
    id: 'salt',
    name: 'Sea Salt',
    emoji: '🧂',
    era: 'chemistry',
    prerequisites: ['fire', 'pottery'],
    description:
      'Crystals boiled out of seawater, used to season food and keep meat and fish from spoiling.',
    science:
      'Seawater holds about 3.5% dissolved salts. Boiling or sun-drying it concentrates the brine until sodium chloride crystallises. Salt preserves food by drawing water out of microbes through osmosis.',
    cost: { clay: 3, wood: 2 },
    boost: { salt: 2 },
  },
  {
    id: 'wine',
    name: 'Grape Wine',
    emoji: '🍷',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description:
      'Fermented grape juice – a drink, and a source of alcohol that can be concentrated by distillation.',
    science:
      'Yeasts on grape skins ferment sugar without oxygen: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Fermentation stops at roughly 12–15% alcohol, when ethanol becomes toxic to the yeast itself.',
    cost: { clay: 4, wood: 2 },
  },
  {
    id: 'fur_clothing',
    name: 'Fur Clothing',
    emoji: '🧥',
    era: 'stone',
    prerequisites: ['clothing'],
    description:
      'Hides worn with the fur left on, giving much better protection against bitter cold.',
    science:
      'Dense underfur traps far more still air than bare leather, and many animal hairs are crimped or hollow, adding extra insulation. That is why fur outperforms plain hide in freezing weather.',
    cost: { stone: 3, shells: 2 },
  },
  {
    id: 'sodium_carbonate',
    name: 'Soda Ash (Sodium Carbonate)',
    emoji: '🌊',
    era: 'chemistry',
    prerequisites: ['fire'],
    description:
      'Soda ash, an alkaline salt recovered from burnt seaweed and used to make glass and soap.',
    science:
      'Burning salt-loving seaweeds leaves ash rich in sodium carbonate (Na₂CO₃). Soaking the ash dissolves the soda, and boiling the filtered liquid recovers it. As a flux it lowers the melting point of silica.',
    cost: { wood: 3, shells: 1 },
  },
  {
    id: 'crossbow',
    name: 'Crossbow',
    emoji: '🏹',
    era: 'stone',
    prerequisites: ['rope', 'stone_tools'],
    description:
      'A bow mounted crosswise on a stock with a trigger, letting a shot be aimed while the string is held drawn.',
    science:
      'A catch holds the drawn string so the shooter need not hold the tension. The bent limbs store elastic strain energy, which is transferred to the bolt as kinetic energy when the trigger releases the catch.',
    cost: { wood: 4, stone: 2 },
  },
  {
    id: 'bronze',
    name: 'Bronze',
    emoji: '🔔',
    era: 'metallurgy',
    prerequisites: ['copper'],
    description:
      'A hard, golden alloy of copper and tin, cast into tools, bells and polished mirrors.',
    science:
      "Bronze is copper alloyed with roughly 10–12% tin. Tin atoms distort copper's crystal lattice and block slipping planes, so the alloy is harder than either metal, and it melts near 950 °C – below copper's 1,085 °C.",
    cost: { copper_ore: 5, charcoal: 3, clay: 1 },
    boost: { stone: 1 },
  },
  {
    id: 'sextant',
    name: 'Sextant',
    emoji: '🧭',
    era: 'transport',
    prerequisites: ['bronze'],
    description:
      'A navigation instrument that measures the angle between a star or the Sun and the horizon to fix position.',
    science:
      "Two mirrors bring a celestial body into line with the horizon; because of the double reflection, the angle read is twice the mirror's rotation. The Sun's noon altitude gives latitude; longitude also needs accurate time.",
    cost: { copper_ore: 4, charcoal: 1 },
  },
  {
    id: 'raft',
    name: 'Raft',
    emoji: '🛶',
    era: 'transport',
    prerequisites: ['rope'],
    description:
      'Logs or bamboo lashed into a flat platform for floating people and cargo across water.',
    science:
      "A raft floats because it displaces a weight of water greater than its own (Archimedes' principle). Dry wood and hollow bamboo are less dense than water, and a wide platform resists tipping.",
    cost: { wood: 5 },
    boost: { wood: 1 },
  },
  {
    id: 'potassium_nitrate',
    name: 'Saltpetre (Potassium Nitrate)',
    emoji: '⚪',
    era: 'chemistry',
    prerequisites: ['pottery'],
    description: 'Saltpetre, a crystalline nitrate salt that supplies the oxygen in black powder.',
    science:
      'Nitrates form where bacteria oxidise nitrogen from dung or guano. Leaching the soil, adding potash to swap in potassium and crystallising the solution yields KNO₃, which releases oxygen when heated.',
    cost: { stone: 3, shells: 1 },
    boost: { wood: 1 },
  },
  {
    id: 'glucose',
    name: 'Glucose',
    emoji: '🍬',
    era: 'chemistry',
    prerequisites: ['distillation'],
    description:
      'A simple sugar, here added to explosive mixtures as an extra fuel to make them burn more fiercely.',
    science:
      'Glucose (C₆H₁₂O₆) is the sugar plants make by photosynthesis. It is obtained by breaking down starch with acid or enzymes, or from sweet fruit juice. Mixed with an oxidiser such as saltpetre, it burns very rapidly.',
    cost: { wood: 3, clay: 1 },
  },
  {
    id: 'gunpowder',
    name: 'Black Powder',
    emoji: '💥',
    era: 'chemistry',
    prerequisites: ['sulfur', 'charcoal', 'potassium_nitrate'],
    description:
      'The oldest chemical explosive, used for signals, fireworks, blasting and propelling projectiles.',
    science:
      "Black powder is about 75% saltpetre, 15% charcoal and 10% sulfur. The nitrate supplies oxygen so the charcoal burns without air, while sulfur lowers the ignition point. The hot gases occupy hundreds of times the powder's volume.",
    cost: { charcoal: 4, sulfur: 3, stone: 2 },
    boost: { stone: 2 },
  },
  {
    id: 'pulley',
    name: 'Pulley',
    emoji: '🏗️',
    era: 'stone',
    prerequisites: ['rope', 'stone_tools'],
    description: 'Grooved wheels and rope arranged to lift heavy loads with far less effort.',
    science:
      'Rope running through several movable pulleys shares the load across many rope segments. With n supporting segments the pull needed drops to about 1/n of the weight – but the rope must be hauled n times as far.',
    cost: { wood: 3, stone: 2 },
    boost: { stone: 2 },
  },
  {
    id: 'go_kart',
    name: 'Makeshift Chassis',
    emoji: '🛒',
    era: 'transport',
    prerequisites: ['pulley'],
    description:
      'A motorless wheeled frame built from salvaged pulley wheels that coasts downhill under gravity.',
    science:
      'Wheels swap sliding friction for much smaller rolling resistance, so gravity alone can accelerate a cart down a slope. A smooth axle turning in a greased bearing keeps energy losses low.',
    cost: { wood: 4, stone: 2 },
  },
  {
    id: 'soap_bubbles',
    name: 'Soap Bubbles',
    emoji: '🫧',
    era: 'chemistry',
    prerequisites: ['soap'],
    description:
      'Thin, shimmering spheres of soapy water blown through a loop – a striking, harmless spectacle.',
    science:
      "Soap molecules crowd the water's surface, lowering surface tension and stabilising a thin film. The film is about as thick as a wavelength of light, so reflections from its two faces interfere into swirling colours.",
    cost: { shells: 3, wood: 1 },
  },
  {
    id: 'electrostatic_generator',
    name: 'Sulfur-Ball Electrostatic Generator',
    emoji: '⚡',
    era: 'electricity',
    prerequisites: ['sulfur', 'leather_hide'],
    description:
      'A turning ball of sulfur rubbed with leather to build up static charge for sparks and experiments.',
    science:
      'Rubbing two materials transfers electrons between them (the triboelectric effect). Sulfur grabs electrons readily and, as an insulator, holds the negative charge – enough to throw sparks of several thousand volts.',
    cost: { sulfur: 4, wood: 2 },
  },
  {
    id: 'malachite',
    name: 'Malachite & Chalcanthite',
    emoji: '🟢',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'Green and blue copper minerals that signal nearby copper deposits and can be smelted for metal.',
    science:
      'Malachite is copper carbonate hydroxide, Cu₂CO₃(OH)₂; chalcanthite is hydrated copper sulfate, CuSO₄·5H₂O. Both form where copper ores weather near the surface. Heating malachite with charcoal yields copper.',
    cost: { stone: 4, wood: 2 },
    boost: { copper_ore: 2 },
  },
  {
    id: 'corundum',
    name: 'Corundum',
    emoji: '💎',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'An extremely hard mineral used as an abrasive for grinding and polishing other materials.',
    science:
      'Corundum is crystalline aluminium oxide, Al₂O₃, rated 9 on the Mohs scale – only diamond is much harder. Traces of chromium turn it into red ruby; iron and titanium make blue sapphire.',
    cost: { stone: 4, wood: 1 },
    boost: { stone: 1 },
  },
  {
    id: 'galena',
    name: 'Galena (Lead Ore)',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'A heavy, silvery ore of lead that often carries silver and can act as a radio detector crystal.',
    science:
      'Galena is lead sulfide, PbS, forming shiny cubic crystals. Roasting drives off sulfur dioxide to leave lead oxide, which charcoal reduces to lead. As a semiconductor, its crystal faces let current flow mainly one way.',
    cost: { stone: 4, clay: 1 },
  },
  {
    id: 'cinnabar',
    name: 'Cinnabar (Mercury Ore)',
    emoji: '🔴',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'A bright red mineral that is both a pigment and the main ore of mercury – and highly toxic.',
    science:
      'Cinnabar is mercury sulfide, HgS. Roasting it in air at about 580 °C releases mercury vapour that condenses to liquid metal: HgS + O₂ → Hg + SO₂. The vapour is poisonous, so it must never be inhaled.',
    cost: { stone: 4, shells: 2 },
  },
  {
    id: 'gold',
    name: 'Gold',
    emoji: '🥇',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'A soft, gleaming metal found as nuggets and flakes, prized for ornaments and for never tarnishing.',
    science:
      'Gold (atomic number 79) is so unreactive that it occurs as native metal. At 19.3 g/cm³ it is far denser than sand, so swirling river sediment in a pan lets gold sink while lighter grains wash away.',
    cost: { clay: 4, wood: 3 },
    boost: { gold: 2 },
  },
  {
    id: 'golden_spear',
    name: 'Golden Spear',
    emoji: '🔱',
    era: 'metallurgy',
    prerequisites: ['gold', 'furnace'],
    description:
      'A spear crowned with a gleaming gold head, valued more as a prestigious gift than as a weapon.',
    science:
      'Gold is soft (Mohs 2.5–3) and melts at 1,064 °C, so it is easily cast or beaten into thin sheet over a harder core. Since it never corrodes, it stays bright indefinitely – a big reason it has always signalled wealth.',
    cost: { gold: 5, wood: 3 },
  },
  {
    id: 'natural_magnet',
    name: 'Lodestone',
    emoji: '🧲',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description: 'A naturally magnetic rock that attracts iron and points north when hung freely.',
    science:
      "Lodestone is magnetite, Fe₃O₄, that has been strongly magnetised – probably by the huge currents of lightning strikes. Suspended freely, it aligns with Earth's magnetic field, making it the first compass.",
    cost: { stone: 4, shells: 1 },
  },
  {
    id: 'iron_sand',
    name: 'Iron Sand',
    emoji: '⚫',
    era: 'metallurgy',
    prerequisites: ['natural_magnet'],
    description:
      'Black grains of iron-rich mineral gathered from riverbeds with a magnet, used as iron ore.',
    science:
      'Rivers draining volcanic rock sort heavy, dark magnetite grains into black sand deposits. A magnet drawn through the sand lifts these out from the lighter quartz, giving a concentrated iron ore.',
    cost: { wood: 4, stone: 2 },
    boost: { iron_ore: 2 },
  },
  {
    id: 'scale',
    name: 'Balance Scale',
    emoji: '⚖️',
    era: 'stone',
    prerequisites: ['rope', 'stone_tools'],
    description:
      'A balance beam with two pans, used to measure out exact proportions of ingredients.',
    science:
      'The beam pivots at its centre and levels when the torques – mass times distance from the pivot – on each side are equal. Comparing an unknown against standard weights gives precise mass ratios.',
    cost: { stone: 3, clay: 1 },
  },
  {
    id: 'blast_furnace_2',
    name: 'Blast Furnace (Level 2)',
    emoji: '🏭',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description:
      'An upgraded iron furnace with mechanical air pumps for hotter, faster and more reliable smelting.',
    science:
      'Pumps force air into a tall shaft of charcoal and ore. Burning charcoal makes carbon monoxide, which strips oxygen from the ore (Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂); a stronger blast pushes temperatures well above 1,200 °C.',
    cost: { clay: 5, iron_ore: 3, charcoal: 3 },
    boost: { iron_ore: 2, charcoal: 1 },
  },
  {
    id: 'millet_flour',
    name: 'Millet Flour',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['stone_tools'],
    description: 'Ground millet grain – a staple starch for porridge, flatbreads and noodles.',
    science:
      'Millet seeds are mostly starch granules inside a tough hull. Grinding between stones cracks the hull and shatters the kernel into fine flour, exposing starch that swells and gelatinises when cooked in water.',
    cost: { stone: 3 },
    boost: { wood: 1 },
  },
  {
    id: 'sodium_hydroxide',
    name: 'Sodium Hydroxide (Lye)',
    emoji: '🧴',
    era: 'chemistry',
    prerequisites: ['lime', 'pottery'],
    description:
      'Lye, a powerful caustic alkali used for soap, food processing and chemical synthesis.',
    science:
      'Slaked lime reacts with dissolved soda ash: Ca(OH)₂ + Na₂CO₃ → 2 NaOH + CaCO₃, and the chalk settles out. Today NaOH is made by electrolysing brine. It is highly corrosive and breaks down fats and proteins.',
    cost: { shells: 4, wood: 2 },
  },
  {
    id: 'potassium_carbonate',
    name: 'Potash (Potassium Carbonate)',
    emoji: '🪣',
    era: 'chemistry',
    prerequisites: ['fire', 'pottery'],
    description:
      'Potash, a white alkaline salt leached from wood ash, used in noodles, soap and glass.',
    science:
      "Wood ash is rich in potassium carbonate, K₂CO₃. Soaking ash in water and boiling the liquid down in pots – the origin of the word 'pot-ash' – leaves the salt behind. Its alkalinity firms up noodle dough.",
    cost: { wood: 4, clay: 1 },
  },
  {
    id: 'millet_noodles',
    name: 'Millet Noodles',
    emoji: '🍝',
    era: 'agriculture',
    prerequisites: ['millet_flour', 'potassium_carbonate'],
    description:
      'Springy noodles made from millet flour and alkaline water, the base of a hearty soup.',
    science:
      "Alkaline salts raise the dough's pH, changing how proteins bond and starch gelatinises, which makes noodles firmer and chewier. The alkali also turns natural flavonoid pigments yellow, giving noodles their colour.",
    cost: { clay: 3, shells: 2 },
  },
  {
    id: 'ramen',
    name: 'Ramen',
    emoji: '🍜',
    era: 'agriculture',
    prerequisites: ['millet_noodles', 'salt', 'sodium_hydroxide'],
    description:
      'A bowl of noodles in rich salted broth with meat, egg and spring onion – a powerful morale booster.',
    science:
      'Simmering bones dissolves collagen into gelatine, giving broth body. Browning meat triggers the Maillard reaction between amino acids and sugars, forming hundreds of savoury flavour compounds.',
    cost: { salt: 4, clay: 2, shells: 1 },
    boost: { stone: 1, wood: 1 },
  },
  {
    id: 'ramen_cart',
    name: 'Ramen Cart',
    emoji: '🛒',
    era: 'agriculture',
    prerequisites: ['ramen', 'pulley'],
    description:
      'A wheeled food stall with built-in stoves, a roof and a sign for serving hot noodles anywhere.',
    science:
      'Wheels let one person move a heavy load because rolling resistance is far smaller than dragging friction. The stone fireboxes act as thermal mass, storing heat and releasing it slowly to keep the pots hot.',
    cost: { wood: 4, stone: 2, salt: 1 },
  },
  {
    id: 'lacquer',
    name: 'Lacquer',
    emoji: '🎨',
    era: 'chemistry',
    prerequisites: ['stone_tools'],
    description:
      'A hard, glossy tree-sap coating that waterproofs objects and insulates electrical parts.',
    science:
      'Lacquer tree sap contains urushiol, which the enzyme laccase polymerises in warm, humid air into a tough plastic-like film. The cured coat resists water, acids and electricity, but the raw sap causes severe rashes.',
    cost: { wood: 4 },
  },
  {
    id: 'lightning_rod',
    name: 'Lightning Rod',
    emoji: '🌩️',
    era: 'electricity',
    prerequisites: ['golden_spear', 'wire'],
    description:
      'A tall metal spike on high ground, wired to earth, that draws lightning strikes to one chosen point.',
    science:
      "A pointed conductor concentrates the electric field at its tip, helping a lightning leader connect there. The strike's current – tens of thousands of amperes – flows down a thick conductor into the ground.",
    cost: { copper_ore: 4, stone: 2, gold: 1 },
  },
  {
    id: 'strong_magnet',
    name: 'Strong Magnet',
    emoji: '🧲',
    era: 'electricity',
    prerequisites: ['magnet', 'lightning_rod', 'lacquer'],
    description:
      "A powerful permanent magnet created by passing a lightning strike's current through a coil around iron.",
    science:
      'Current in a coil creates a magnetic field along its axis. A brief, enormous pulse forces the magnetic domains in the iron core into alignment; in hard steel they stay aligned, leaving a strong permanent magnet.',
    cost: { iron_ore: 5, copper_ore: 2 },
    boost: { iron_ore: 2 },
  },
  {
    id: 'bamboo_filament',
    name: 'Carbonised Bamboo Filament',
    emoji: '🎋',
    era: 'electricity',
    prerequisites: ['charcoal'],
    description:
      'A thread of baked bamboo that glows brightly when current passes through it – the heart of a light bulb.',
    science:
      'Heating bamboo fibre sealed away from air drives off everything but carbon, leaving a conductive thread. Current heats it to around 2,000 °C so it glows; in a vacuum it cannot burn, so early bulbs lasted over 1,000 hours.',
    cost: { wood: 4, charcoal: 2 },
  },
  {
    id: 'candle',
    name: 'Tallow Candle',
    emoji: '🕯️',
    era: 'stone',
    prerequisites: ['fire', 'pottery'],
    description: 'Animal fat in a dish with a fibre wick, giving steady light after dark.',
    science:
      'The flame melts the fat, which climbs the wick by capillary action and vaporises. The vapour, not the liquid, burns with oxygen to make CO₂ and water, while glowing soot particles give off the yellow light.',
    cost: { clay: 3, shells: 1 },
  },
  {
    id: 'herbal_paste',
    name: 'Herbal Poultice',
    emoji: '🌿',
    era: 'medicine',
    prerequisites: ['stone_tools'],
    description:
      'Crushed medicinal plants spread on wounds and bruises to soothe them and help healing.',
    science:
      'Many plants contain tannins that tighten tissue and slow bleeding, plus phenolic compounds that inhibit bacteria and calm inflammation. Crushing ruptures the plant cells, releasing these chemicals onto the skin.',
    cost: { wood: 3, stone: 2 },
  },
  {
    id: 'teeth_twig',
    name: 'Teeth-Cleaning Twig',
    emoji: '🪥',
    era: 'medicine',
    prerequisites: [],
    description: 'A twig chewed into a frayed brush for scrubbing teeth – the original toothbrush.',
    science:
      "Chewing splits the twig's fibres into bristles that scrape away plaque. Some trees, such as the arak or 'miswak' tree, also contain fluoride, silica and antibacterial compounds that help protect teeth.",
    cost: { wood: 2 },
  },
  {
    id: 'quartz_sand',
    name: 'Quartz Sand',
    emoji: '⏳',
    era: 'optics',
    prerequisites: ['stone_tools'],
    description: 'Clean, pale sand of quartz grains – the main raw ingredient for making glass.',
    science:
      "Quartz is silicon dioxide, SiO₂, one of the commonest minerals in Earth's crust. Pure silica melts only above about 1,700 °C, so soda or potash is added as a flux to make glass workable at far lower temperatures.",
    cost: { shells: 4, stone: 2 },
  },
  {
    id: 'lens_polisher',
    name: 'Lens Grinding Wheel',
    emoji: '🛞',
    era: 'optics',
    prerequisites: ['glass'],
    description:
      'A hand-cranked grinding wheel for shaping and polishing glass into accurate lenses.',
    science:
      "Rubbing glass against a curved tool with ever-finer abrasive grit wears it into a spherical surface, because only a sphere fits a matching sphere in every position. Final polishing removes scratches smaller than light's wavelength.",
    cost: { stone: 4, wood: 3, glass: 1 },
  },
  {
    id: 'eye_chart',
    name: 'Eye Chart',
    emoji: '👁️',
    era: 'medicine',
    prerequisites: ['charcoal'],
    description:
      'A board of shapes in shrinking sizes used to measure how sharply someone can see.',
    science:
      "Visual acuity is the smallest detail the eye can resolve at a set distance. Standard charts size their symbols so the critical gaps on the 'normal vision' line span one arcminute – one sixtieth of a degree.",
    cost: { charcoal: 3, clay: 2 },
  },
  {
    id: 'melon_glasses',
    name: 'Eyeglasses',
    emoji: '👓',
    era: 'optics',
    prerequisites: ['lens', 'eye_chart', 'lens_polisher'],
    description:
      'Eyeglasses with concave lenses that let a short-sighted wearer see distant objects clearly.',
    science:
      "In short sight, the eye focuses distant light in front of the retina. A diverging (concave) lens spreads incoming rays slightly so the eye's own lens brings them to a sharp focus exactly on the retina.",
    cost: { glass: 4, wood: 2 },
  },
  {
    id: 'obsidian_insulation',
    name: 'Obsidian Foam Insulation',
    emoji: '🌋',
    era: 'optics',
    prerequisites: ['furnace'],
    description: 'Foamed volcanic glass packed around a furnace to keep its heat from escaping.',
    science:
      'Heating obsidian or perlite flashes the water trapped inside into steam, puffing the softened glass into a light froth of sealed bubbles. The gas pockets conduct heat poorly, so the foam insulates at furnace temperatures.',
    cost: { stone: 4, clay: 2, charcoal: 1 },
    boost: { charcoal: 1 },
  },
  {
    id: 'leather_coveralls',
    name: 'Heat-Proof Leather Coveralls',
    emoji: '🦺',
    era: 'metallurgy',
    prerequisites: ['leather_hide'],
    description:
      'A thick full-body leather suit that shields a worker from furnace heat and sparks.',
    science:
      'Thick leather conducts heat poorly and chars rather than melting, so it blocks radiant heat and stray sparks. Layers with trapped air between them slow heat transfer further.',
    cost: { wood: 4, shells: 2 },
  },
  {
    id: 'glassblowing_tools',
    name: 'Glassblowing Tools',
    emoji: '🔧',
    era: 'optics',
    prerequisites: ['iron', 'glass'],
    description:
      'An iron blowpipe, shaping tongs and an annealing oven for forming hot glass into vessels.',
    science:
      'Molten glass is extremely viscous, so blowing through an iron pipe inflates a bubble that holds its shape as it cools. Pieces are annealed near 500 °C and cooled slowly so internal stresses relax instead of cracking them.',
    cost: { iron_ore: 5, charcoal: 2, wood: 1 },
    boost: { glass: 1 },
  },
  {
    id: 'glass_furnace',
    name: 'Glass Furnace',
    emoji: '♨️',
    era: 'optics',
    prerequisites: ['glass', 'obsidian_insulation'],
    description: 'A heavily insulated furnace hot enough to melt and keep glass soft for working.',
    science:
      'Soda-lime glass becomes workable around 1,000–1,200 °C. A well-insulated firebox fed with forced air reaches these temperatures, and refractory clay crucibles hold the melt without dissolving into it.',
    cost: { clay: 5, stone: 3, charcoal: 3 },
    boost: { glass: 3 },
  },
  {
    id: 'lab_glassware',
    name: 'Laboratory Glassware',
    emoji: '⚗️',
    era: 'chemistry',
    prerequisites: ['glassblowing_tools', 'glass_furnace', 'leather_coveralls'],
    description:
      'Beakers, flasks and tubes of clear glass for mixing, heating and storing chemicals.',
    science:
      'Glass resists nearly all acids and bases and is transparent, so reactions can be watched. Ordinary soda-lime glass cracks under sudden heating; borosilicate glass expands about a third as much, so it survives flames.',
    cost: { glass: 4, charcoal: 2 },
  },
  {
    id: 'native_silver',
    name: 'Native Silver',
    emoji: '🥈',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'Silver found as pure metal in rock, useful for its conductivity and its sensitivity to sulfur.',
    science:
      'Silver sometimes occurs as wiry native metal in veins where mineral-rich fluids cooled. It conducts electricity and heat better than any other element and reacts readily with sulfur compounds to tarnish.',
    cost: { stone: 4, clay: 2 },
  },
  {
    id: 'silver_spear',
    name: 'Silver Spear (H₂S Detector)',
    emoji: '🔱',
    era: 'chemistry',
    prerequisites: ['native_silver'],
    description:
      'A spear with a silver head that blackens in the presence of toxic hydrogen sulfide gas.',
    science:
      'Silver reacts with hydrogen sulfide to form black silver sulfide: 4 Ag + 2 H₂S + O₂ → 2 Ag₂S + 2 H₂O. High H₂S levels numb the sense of smell, so a visible tarnish is a more reliable warning than the rotten-egg odour.',
    cost: { wood: 3, stone: 2 },
    boost: { stone: 1 },
  },
  {
    id: 'activated_charcoal',
    name: 'Activated Charcoal',
    emoji: '⬛',
    era: 'chemistry',
    prerequisites: ['charcoal'],
    description:
      'Highly porous charcoal that traps gases and impurities, used in filters and gas masks.',
    science:
      'Heating charcoal with steam or chemicals etches out a maze of tiny pores. One gram can have over 500 m² of internal surface, where gas and dissolved molecules stick by adsorption.',
    cost: { charcoal: 4, clay: 1 },
  },
  {
    id: 'fire_lens',
    name: 'Burning Glass',
    emoji: '🔆',
    era: 'optics',
    prerequisites: ['lens'],
    description:
      'A convex lens that focuses sunlight onto tinder to start a fire without flint or friction.',
    science:
      'A convex lens bends parallel sunlight to a focal point, concentrating energy from its whole area onto a tiny spot. The temperature there easily exceeds 300 °C, enough to ignite dry tinder.',
    cost: { glass: 5, wood: 1 },
  },
  {
    id: 'gas_mask',
    name: 'Gas Mask',
    emoji: '😷',
    era: 'medicine',
    prerequisites: ['activated_charcoal', 'leather_hide'],
    description:
      'A sealed face covering with a charcoal filter that lets the wearer breathe in toxic air.',
    science:
      'Air drawn through activated charcoal loses toxic gases, which adsorb onto its pores. Treating the carbon with an alkali helps capture acidic gases like hydrogen sulfide by reacting with them chemically.',
    cost: { charcoal: 4, clay: 1 },
  },
  {
    id: 'water_condenser',
    name: 'Water Condenser',
    emoji: '💧',
    era: 'chemistry',
    prerequisites: ['lab_glassware'],
    description:
      'Glass apparatus that chills vapours back into liquid and drips them into a collecting flask.',
    science:
      'A vapour gives up its latent heat on a cold surface and condenses. Coolant flowing around the tube carries that heat away, so distilled liquid can be collected continuously.',
    cost: { glass: 4, iron_ore: 1 },
  },
  {
    id: 'hydrochloric_acid',
    name: 'Hydrochloric Acid',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['salt', 'sulfuric_acid'],
    description:
      'A strong, fuming acid made from salt, used to dissolve metals and in drug synthesis.',
    science:
      'Heating salt with concentrated sulfuric acid releases hydrogen chloride gas: NaCl + H₂SO₄ → NaHSO₄ + HCl. Bubbling the gas into water gives hydrochloric acid – the same acid found in the stomach.',
    cost: { salt: 4, sulfur: 3 },
  },
  {
    id: 'flowers_of_sulfur',
    name: 'Flowers of Sulfur',
    emoji: '🌼',
    era: 'chemistry',
    prerequisites: ['sulfur'],
    description: 'A fine yellow sulfur powder purified by vaporising and re-depositing it.',
    science:
      'Heated sulfur turns to vapour, which cools on a cold surface straight into fine powder by deposition, skipping the liquid stage. This leaves non-volatile impurities behind. Hot springs build similar crusts where volcanic gases cool.',
    cost: { sulfur: 4, clay: 1 },
    boost: { sulfur: 1 },
  },
  {
    id: 'condensing_column',
    name: 'Condensing Column',
    emoji: '🧊',
    era: 'chemistry',
    prerequisites: ['lab_glassware'],
    description:
      'A tall cooled glass column for separating and condensing mixed vapours during distillation.',
    science:
      'Vapour rising up a column repeatedly condenses and re-evaporates on cooler surfaces. Each cycle enriches the lower-boiling component, so a tall column can separate liquids whose boiling points differ by only a few degrees.',
    cost: { glass: 4, iron_ore: 2, charcoal: 1 },
    boost: { charcoal: 1 },
  },
  {
    id: 'chlorosulfuric_acid',
    name: 'Chlorosulfuric Acid',
    emoji: '☣️',
    era: 'chemistry',
    prerequisites: ['sulfuric_acid', 'hydrochloric_acid'],
    description:
      'A fiercely reactive liquid acid used to attach sulfur groups to molecules in drug synthesis.',
    science:
      'Chlorosulfuric acid, HSO₃Cl, forms from sulfur trioxide and hydrogen chloride: SO₃ + HCl → HSO₃Cl. It adds –SO₂Cl groups to benzene rings, a key step toward sulfonamide drugs, and reacts violently with water.',
    cost: { sulfur: 4, salt: 3 },
  },
  {
    id: 'ammonia',
    name: 'Ammonia',
    emoji: '💨',
    era: 'chemistry',
    prerequisites: ['distillation', 'lime'],
    description:
      'A pungent, alkaline gas of nitrogen and hydrogen, needed as a building block for medicines.',
    science:
      'Bacteria break down urea in stale urine into ammonium compounds. Heating these with lime drives off ammonia gas, NH₃, which dissolves readily in water. Its nitrogen becomes the amide group in sulfonamide drugs.',
    cost: { clay: 3, shells: 2 },
    boost: { wood: 1 },
  },
  {
    id: 'science_drink',
    name: 'Power-Up Science Drink',
    emoji: '🥤',
    era: 'medicine',
    prerequisites: ['pottery'],
    description:
      'An energy tonic of honey and plant extracts meant to boost stamina and alertness.',
    science:
      'Honey is mostly glucose and fructose, which are absorbed quickly as fuel. Tea-plant (camellia) leaves contain caffeine, which blocks adenosine receptors in the brain and dulls the feeling of tiredness.',
    cost: { clay: 3, wood: 2 },
    boost: { stone: 1 },
  },
  {
    id: 'acetic_acid',
    name: 'Acetic Acid (Vinegar)',
    emoji: '🍶',
    era: 'chemistry',
    prerequisites: ['wine', 'distillation'],
    description:
      'The sour acid in vinegar; concentrated, it is a key reagent in organic chemistry.',
    science:
      "Acetic acid bacteria oxidise ethanol in air: C₂H₅OH + O₂ → CH₃COOH + H₂O. Vinegar is 4–8% acid; removing the water gives 'glacial' acetic acid, named because it freezes into ice-like crystals below 16.6 °C.",
    cost: { wood: 4, clay: 2 },
  },
  {
    id: 'water_carbonator',
    name: 'Water Carbonator',
    emoji: '🫧',
    era: 'chemistry',
    prerequisites: ['wine', 'lab_glassware'],
    description:
      'A device that dissolves carbon dioxide from fermentation vats into water to make it fizzy.',
    science:
      "Gas solubility rises with pressure and falls with temperature (Henry's law). Forcing CO₂ through cold water dissolves it, partly as carbonic acid; when pressure drops, the gas escapes as bubbles.",
    cost: { glass: 3, iron_ore: 2 },
  },
  {
    id: 'tar',
    name: 'Tar',
    emoji: '🛢️',
    era: 'chemistry',
    prerequisites: ['charcoal'],
    description:
      'A sticky black liquid from heated wood, used to waterproof and preserve ropes, boats and timber.',
    science:
      'Heating resinous wood without air (dry distillation) breaks down its resins and lignin into a dark, viscous liquid. Rich in phenols and resin acids, tar repels water and resists rot and insects.',
    cost: { wood: 4, clay: 2 },
    boost: { shells: 1 },
  },
  {
    id: 'ethyl_acetate',
    name: 'Ethyl Acetate',
    emoji: '🍐',
    era: 'chemistry',
    prerequisites: ['acetic_acid', 'sulfuric_acid'],
    description:
      'A sweet-smelling, fast-evaporating solvent used to dissolve and extract other chemicals.',
    science:
      'Heating acetic acid and ethanol with a little sulfuric acid as catalyst forms the ester: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. Like many esters it smells fruity, and it boils at just 77 °C.',
    cost: { wood: 3, sulfur: 2 },
  },
  {
    id: 'aniline',
    name: 'Aniline',
    emoji: '☠️',
    era: 'chemistry',
    prerequisites: ['tar', 'nitric_acid', 'iron'],
    description:
      'An oily, toxic aromatic amine that serves as the starting point for synthetic dyes and sulfa drugs.',
    science:
      'Benzene from coal tar is nitrated with nitric and sulfuric acids to give nitrobenzene, which is then reduced with iron filings and hydrochloric acid to aniline, C₆H₅NH₂.',
    cost: { charcoal: 3, iron_ore: 2, sulfur: 2 },
  },
  {
    id: 'carbonated_water',
    name: 'Carbonated Water',
    emoji: '🥤',
    era: 'chemistry',
    prerequisites: ['water_carbonator'],
    description:
      'Water with carbon dioxide forced into it under pressure, giving fizz and a slightly sour tang.',
    science:
      "CO₂ dissolves better at high pressure and low temperature (Henry's law). A small share reacts with water to form carbonic acid, H₂CO₃, dropping the pH to about 4; releasing the pressure lets the gas escape as bubbles.",
    cost: { glass: 3, shells: 2 },
  },
  {
    id: 'acetic_anhydride',
    name: 'Acetic Anhydride',
    emoji: '⚗️',
    era: 'chemistry',
    prerequisites: ['acetic_acid', 'iron'],
    description:
      'A sharp-smelling, highly reactive liquid used to attach acetyl groups to other molecules.',
    science:
      'It is two acetic acid molecules joined with loss of water, (CH₃CO)₂O. One route cracks acetic acid at about 700 °C to ketene gas, which then reacts with more acetic acid; it reacts violently with water.',
    cost: { wood: 3, charcoal: 2 },
  },
  {
    id: 'acetanilide',
    name: 'Acetanilide',
    emoji: '🧫',
    era: 'medicine',
    prerequisites: ['aniline', 'acetic_anhydride'],
    description:
      'A white crystalline solid made from aniline; an early fever reducer and a key step towards sulfa drugs.',
    science:
      'Aniline reacts with acetic anhydride to form an amide, C₆H₅NHCOCH₃, releasing acetic acid. The acetyl group shields the nitrogen so that later reactions on the benzene ring go cleanly to the opposite (para) position.',
    cost: { sulfur: 4, iron_ore: 3, charcoal: 2 },
  },
  {
    id: 'sulfonyl_chloride',
    name: 'Acetamidobenzenesulfonyl Chloride',
    emoji: '🧫',
    era: 'medicine',
    prerequisites: ['acetanilide', 'chlorosulfuric_acid'],
    description: 'A reactive intermediate from which sulfa antibiotics are assembled.',
    science:
      'Acetanilide is treated with excess chlorosulfonic acid, ClSO₃H, which adds an –SO₂Cl group opposite the amide on the ring. Reacting this with ammonia and then hydrolysing off the acetyl group yields sulfanilamide.',
    cost: { sulfur: 4, salt: 3, charcoal: 1 },
  },
  {
    id: 'sodium_bicarbonate',
    name: 'Baking Soda (Sodium Bicarbonate)',
    emoji: '🧁',
    era: 'chemistry',
    prerequisites: ['sodium_carbonate', 'carbonated_water'],
    description:
      'A white, mildly alkaline salt used to raise dough, settle upset stomachs and smother small fires.',
    science:
      'Bubbling CO₂ through sodium carbonate solution gives it: Na₂CO₃ + CO₂ + H₂O → 2 NaHCO₃. Mixed with acid or heated above about 80 °C it releases CO₂ gas, whose bubbles make batter rise.',
    cost: { shells: 4, charcoal: 2 },
  },
  {
    id: 'cola',
    name: 'Cola',
    emoji: '🥤',
    era: 'agriculture',
    prerequisites: ['carbonated_water'],
    description: 'A sweet, fizzy, caramel-brown drink flavoured with spices and citrus.',
    science:
      'Its bite comes from dissolved carbonic acid plus citric or phosphoric acid, balanced by sugar. Heating sugar above about 160 °C caramelises it, breaking it into brown, toasty-tasting compounds that colour the drink.',
    cost: { glass: 3, shells: 2 },
  },
  {
    id: 'wire_glasses',
    name: 'Wire-Frame Glasses',
    emoji: '👓',
    era: 'optics',
    prerequisites: ['melon_glasses', 'wire'],
    description:
      'Spectacles with slim metal-wire frames that hold corrective lenses in front of the eyes.',
    science:
      'Lenses bend light by refraction: converging lenses help long-sighted eyes, diverging ones short-sighted eyes. Wire drawn through ever smaller holes becomes springy enough to grip lenses and rest lightly on the face.',
    cost: { copper_ore: 4, glass: 3 },
  },
  {
    id: 'katana',
    name: 'Katana',
    emoji: '🗡️',
    era: 'metallurgy',
    prerequisites: ['steel'],
    description:
      'A curved, single-edged sword with a hard, keen edge and a tougher, springier back.',
    science:
      'Repeated folding and forge-welding spreads out slag and evens the carbon. Before quenching, clay is laid thick on the spine and thin on the edge, so the edge cools fast into hard martensite while the spine stays softer; the uneven shrinkage bends the blade.',
    cost: { steel: 5, charcoal: 2, clay: 2 },
  },
  {
    id: 'small_knife',
    name: 'Small Knife',
    emoji: '🔪',
    era: 'metallurgy',
    prerequisites: ['steel'],
    description: 'A short, razor-sharp steel blade small enough to hide in the palm.',
    science:
      'Steel with roughly 0.6–1% carbon is quenched to hard martensite, then tempered at about 200 °C to reduce brittleness. Honing on progressively finer stones refines the edge to well under a micrometre wide.',
    cost: { steel: 5, wood: 1 },
  },
  {
    id: 'instant_ramen',
    name: 'Instant Ramen',
    emoji: '🍜',
    era: 'agriculture',
    prerequisites: ['ramen'],
    description:
      'Pre-cooked, dried noodles that rehydrate in minutes with hot water – light, long-lasting travel food.',
    science:
      "Steaming gelatinises the noodles' starch; they are then dried, for example by freezing and subliming the ice away under low pressure. With almost no water left, microbes cannot grow, and the porous structure soaks up hot water quickly.",
    cost: { salt: 3, clay: 2 },
  },
  {
    id: 'sound_bomb',
    name: 'Sound Bombs',
    emoji: '💥',
    era: 'electricity',
    prerequisites: ['electrolyzer', 'leather_hide'],
    description:
      'Gas-filled animal bladders that burst with a deafening bang to startle or scatter people.',
    science:
      'Electrolysing water yields hydrogen and oxygen in a 2:1 ratio. When ignited, the mixture recombines into steam almost instantly, releasing about 242 kJ per mole and launching a sharp pressure wave.',
    cost: { power: 4, wood: 2 },
  },
  {
    id: 'stenopeic_glasses',
    name: 'Pinhole Glasses',
    emoji: '🕶️',
    era: 'optics',
    prerequisites: ['melon_glasses'],
    description:
      'Opaque spectacles pierced with tiny holes that sharpen vision without any lenses.',
    science:
      "A pinhole admits only a narrow bundle of rays close to the eye's axis, increasing depth of field so even a poorly focusing eye sees a sharper image. The price is a dimmer, narrower view.",
    cost: { wood: 4, charcoal: 1 },
  },
  {
    id: 'magnesium',
    name: 'Magnesium',
    emoji: '✨',
    era: 'chemistry',
    prerequisites: ['electrolyzer', 'salt'],
    description: 'A light, reactive silvery metal that burns with a dazzling white flame.',
    science:
      'It is made by electrolysing molten magnesium chloride at around 700 °C, sourced from seawater or brine. Once lit it burns at roughly 3,100 °C, forming magnesium oxide and giving off intense white and ultraviolet light.',
    cost: { power: 4, salt: 3, copper_ore: 1 },
  },
  {
    id: 'flash_grenade',
    name: 'Flash Grenade',
    emoji: '📸',
    era: 'electricity',
    prerequisites: ['magnesium', 'light_bulb'],
    description:
      'A bulb packed with magnesium that ignites in a blinding burst of light to dazzle opponents.',
    science:
      'As in old photographic flashbulbs, current heats a filament that ignites fine magnesium in oxygen. It burns out in a split second, a flash bright enough to temporarily bleach the light-sensitive pigments in the eye.',
    cost: { salt: 4, power: 3, glass: 2 },
  },
  {
    id: 'black_light',
    name: "Black Light (Wood's Glass)",
    emoji: '🟣',
    era: 'optics',
    prerequisites: ['light_bulb', 'glass'],
    description:
      'A lamp whose deep violet glass blocks most visible light but lets ultraviolet through.',
    science:
      'Glass doped with nickel oxide absorbs most visible wavelengths while transmitting near-ultraviolet around 320–400 nm. Many minerals and dyes absorb that UV and re-emit visible light – fluorescence.',
    cost: { glass: 5, iron_ore: 2, copper_ore: 2 },
  },
  {
    id: 'copper_coil_spring',
    name: 'Copper Coil Spring',
    emoji: '🌀',
    era: 'metallurgy',
    prerequisites: ['copper'],
    description: 'A tightly wound copper strip that stores energy to drive a clockwork mechanism.',
    science:
      'Winding bends the metal elastically, storing energy as strain that is released as steady torque while it unwinds. Hammering work-hardens copper, raising its yield strength so it springs back rather than staying bent.',
    cost: { copper_ore: 5, charcoal: 1 },
  },
  {
    id: 'megaphone',
    name: 'Megaphone',
    emoji: '📣',
    era: 'communication',
    prerequisites: ['copper'],
    description: "A cone-shaped horn that projects a speaker's voice farther in one direction.",
    science:
      'The flaring cone gradually matches the small, high-pressure sound source at the mouth to the open air, transferring acoustic energy more efficiently and concentrating it forward instead of letting it spread in all directions.',
    cost: { copper_ore: 4, wood: 1 },
  },
  {
    id: 'sugar_crystals',
    name: 'Crystallised Sugar',
    emoji: '🍬',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description: 'Raw sugar crystals obtained by boiling down sweet plant liquids.',
    science:
      'Boiling evaporates water until the solution is supersaturated; on cooling, sucrose molecules lock into an ordered lattice and crystallise out. Adding a few seed crystals speeds the process.',
    cost: { wood: 3, clay: 2 },
  },
  {
    id: 'gear',
    name: 'Iron Gears',
    emoji: '⚙️',
    era: 'industry',
    prerequisites: ['iron'],
    description:
      'Toothed iron wheels that pass rotation between shafts while changing its speed or force.',
    science:
      'When a large gear drives a small one, the small gear turns faster by the ratio of their tooth counts while torque falls by the same factor. Well-shaped teeth roll against each other to keep that ratio smooth and constant.',
    cost: { iron_ore: 4, charcoal: 2 },
  },
  {
    id: 'wire_centrifuge',
    name: 'Spinning-Drum Centrifuge',
    emoji: '🌀',
    era: 'industry',
    prerequisites: ['iron', 'gear'],
    description:
      'A perforated drum that spins rapidly, flinging molten material out through tiny holes as fine threads.',
    science:
      'Material in a spinning drum is pushed outward with a force proportional to radius times the square of the spin rate. Forced through small holes, the jets stretch thin and cool in the air, setting into fibres.',
    cost: { iron_ore: 3, clay: 2 },
  },
  {
    id: 'cotton_candy_machine',
    name: 'Cotton Candy Machine',
    emoji: '🍭',
    era: 'industry',
    prerequisites: ['wire_centrifuge'],
    description:
      'A heated spinning head that turns melted sugar into fluffy threads – and can also spin fine metal wire.',
    science:
      'A heater melts sugar at around 160–185 °C inside the spinning head. The liquid is flung through fine holes and cools so fast that it sets into glassy strands before it has time to crystallise.',
    cost: { iron_ore: 3, charcoal: 2 },
  },
  {
    id: 'cotton_candy',
    name: 'Cotton Candy',
    emoji: '🍭',
    era: 'agriculture',
    prerequisites: ['cotton_candy_machine', 'sugar_crystals'],
    description: 'A cloud of wispy sugar threads that melts the moment it touches the tongue.',
    science:
      'It is amorphous sugar glass: the strands cooled too quickly for crystals to form. The fibres are so fine that a spoonful of sugar fills a whole cone, and they absorb moisture and collapse in humid air.',
    cost: { iron_ore: 3, charcoal: 2 },
  },
  {
    id: 'saw',
    name: 'Iron Saw',
    emoji: '🪚',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description: 'A toothed iron blade for cutting timber quickly and cleanly.',
    science:
      'Each tooth works like a tiny chisel, shaving off a sliver of wood. The teeth are set – bent alternately left and right – so the cut is wider than the blade and it does not jam; iron also keeps its edge far longer than stone.',
    cost: { iron_ore: 5, charcoal: 2 },
    boost: { wood: 2 },
  },
  {
    id: 'water_wheel',
    name: 'Water Wheel',
    emoji: '🎡',
    era: 'industry',
    prerequisites: ['gear', 'saw'],
    description: 'A large wheel turned by flowing water that delivers steady mechanical power.',
    science:
      "Water pushing on paddles or filling buckets hands its kinetic or gravitational energy to the wheel. Overshot wheels, fed from above, can turn over 60% of the water's energy into useful shaft work.",
    cost: { wood: 4, stone: 2, iron_ore: 1 },
    boost: { wood: 2, stone: 1 },
  },
  {
    id: 'hydro_plant',
    name: 'Hydroelectric Power Plant',
    emoji: '⚡',
    era: 'electricity',
    prerequisites: ['water_wheel', 'generator'],
    description:
      'A water wheel coupled to a generator, producing electricity continuously without muscle power.',
    science:
      "The wheel spins magnets past copper coils, and the changing magnetic flux induces a voltage (Faraday's law). Gearing steps up the wheel's slow turning to the faster speed a generator needs.",
    cost: { wood: 4, iron_ore: 3, copper_ore: 2 },
    boost: { power: 2, copper_ore: 1 },
  },
  {
    id: 'lead_acid_battery',
    name: 'Lead-Acid Battery',
    emoji: '🔋',
    era: 'electricity',
    prerequisites: ['battery', 'galena'],
    description:
      'A rechargeable battery of lead plates in sulfuric acid that stores electrical energy.',
    science:
      'During discharge, the lead and lead dioxide plates both react with sulfuric acid to form lead sulfate, giving about 2 V per cell. Applying a charging current reverses the reaction, restoring the plates.',
    cost: { sulfur: 4, stone: 3, power: 1 },
    boost: { power: 1 },
  },
  {
    id: 'rack_pinion',
    name: 'Reciprocating Rack & Pinion',
    emoji: '⚙️',
    era: 'industry',
    prerequisites: ['gear'],
    description:
      'A gear meshed with a toothed bar that turns rotation into straight back-and-forth motion.',
    science:
      'Each tooth of the turning pinion pushes the rack along by one tooth spacing. Reversing the rotation, or using a crank or part-toothed gear, makes the rack shuttle to and fro – ideal for driving pump pistons.',
    cost: { iron_ore: 4, charcoal: 1 },
  },
  {
    id: 'blast_furnace_3',
    name: 'Blast Furnace (Level 3)',
    emoji: '🏭',
    era: 'metallurgy',
    prerequisites: ['blast_furnace_2', 'water_wheel', 'rack_pinion'],
    description: 'A furnace blown by water-driven piston pumps for hotter, steadier iron smelting.',
    science:
      'A strong blast burns charcoal to carbon monoxide, which strips oxygen from iron oxide. A continuous, powerful air supply lets the hearth exceed about 1,500 °C, hot enough to melt iron and separate it from the slag.',
    cost: { iron_ore: 5, stone: 3, charcoal: 3 },
    boost: { iron_ore: 3, charcoal: 1 },
  },
  {
    id: 'pickling',
    name: 'Pickling',
    emoji: '🥒',
    era: 'agriculture',
    prerequisites: ['acetic_acid', 'glass'],
    description: 'Preserving food by sealing it in vinegar or brine inside airtight jars.',
    science:
      'Acetic acid drops the pH below about 4.6, where most spoilage and disease bacteria – including the botulism microbe – cannot grow. A sealed glass jar keeps out fresh microbes and oxygen.',
    cost: { glass: 4, clay: 2 },
  },
  {
    id: 'vacuum_pump',
    name: 'Mercury Vacuum Pump',
    emoji: '🫙',
    era: 'electricity',
    prerequisites: ['cinnabar', 'lab_glassware'],
    description: 'A pump that uses falling mercury drops to draw the air out of glass bulbs.',
    science:
      'Mercury droplets falling down a narrow tube trap small pockets of air between them and carry them downward. Running it repeatedly can lower the pressure in a bulb roughly a million-fold below atmospheric.',
    cost: { glass: 4, stone: 2, iron_ore: 1 },
  },
  {
    id: 'light_switch',
    name: 'Light Switch',
    emoji: '🔘',
    era: 'electricity',
    prerequisites: ['wire'],
    description:
      'A simple device that opens or closes an electrical circuit to turn a load on or off.',
    science:
      'Current flows only around a complete conducting loop. Pushing the switch presses two metal contacts together; pulling them apart leaves an air gap, which insulates, and the current stops.',
    cost: { copper_ore: 4, clay: 2 },
  },
  {
    id: 'head_lamp',
    name: 'Head Lamp',
    emoji: '🔦',
    era: 'electricity',
    prerequisites: ['light_bulb', 'lead_acid_battery'],
    description: 'A battery-powered lamp strapped to the head, leaving both hands free.',
    science:
      'Current from the battery heats a thin filament until it glows by incandescence. A curved reflector behind the bulb gathers the light into a forward beam.',
    cost: { power: 4, glass: 2, iron_ore: 1 },
    boost: { sulfur: 1 },
  },
  {
    id: 'copper_tube',
    name: 'Copper Tube',
    emoji: '🪈',
    era: 'metallurgy',
    prerequisites: ['copper'],
    description:
      'Thin-walled copper tubing used to make airtight metal-to-glass seals for bulbs and tubes.',
    science:
      'Copper expands far more than glass when heated, which would normally crack a seal. Tapering the copper to a knife-thin edge lets the soft metal stretch and yield as it cools, so stress never builds enough to shatter the glass.',
    cost: { copper_ore: 5, charcoal: 2 },
  },
  {
    id: 'scheelite',
    name: 'Scheelite (Tungsten Ore)',
    emoji: '💠',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description: 'A dense mineral of calcium tungstate, CaWO₄, the starting ore for tungsten.',
    science:
      'Scheelite is about six times denser than water. Under short-wave ultraviolet light it fluoresces bright bluish-white, which prospectors use to spot it in rock at night.',
    cost: { stone: 4, clay: 2 },
  },
  {
    id: 'mica',
    name: 'Mica',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description: 'A family of silicate minerals that peel into thin, flexible, see-through sheets.',
    science:
      "Mica's atoms form strong layers held together only weakly by potassium ions between them, so it splits cleanly along one plane. The sheets withstand heat and block electricity, making good insulators.",
    cost: { stone: 4, shells: 1 },
  },
  {
    id: 'siphon',
    name: 'Siphon',
    emoji: '💧',
    era: 'industry',
    prerequisites: ['pottery'],
    description:
      'A bent tube that moves liquid up over a rim and down to a lower level with no pump.',
    science:
      'Once primed, the liquid in the longer outlet leg outweighs that in the shorter leg, so flow continues. Atmospheric pressure keeps the column from breaking, which limits the rise for water to about 10 m.',
    cost: { clay: 3, wood: 1 },
  },
  {
    id: 'pickaxe',
    name: 'Iron Pickaxe',
    emoji: '⛏️',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description: 'A heavy iron pick for breaking rock and prising out ore.',
    science:
      "A swung pick focuses the head's momentum onto a tiny point, creating huge pressure that cracks brittle rock along its weaknesses. The long handle then acts as a lever to pry pieces loose.",
    cost: { iron_ore: 5, wood: 2 },
    boost: { stone: 2, iron_ore: 1 },
  },
  {
    id: 'manganese_dioxide',
    name: 'Manganese Dioxide',
    emoji: '⚫',
    era: 'chemistry',
    prerequisites: ['pickaxe'],
    description:
      'A black mineral, MnO₂, used as the positive electrode material in dry-cell batteries.',
    science:
      'MnO₂ readily accepts electrons, being reduced to Mn₂O₃. In a dry cell it acts as the cathode and also consumes hydrogen that would otherwise coat the electrode and stall the reaction.',
    cost: { stone: 4, iron_ore: 2 },
  },
  {
    id: 'chalcopyrite',
    name: 'Chalcopyrite & Sphalerite',
    emoji: '🟡',
    era: 'metallurgy',
    prerequisites: ['pickaxe'],
    description:
      'Copper iron sulfide and zinc sulfide minerals – the main ores of copper and zinc.',
    science:
      'Roasting sulfide ores in air drives off sulfur dioxide and leaves oxides that can be reduced to metal. Zinc shields steel from rust by corroding first, and zinc sulfide with a trace of copper glows green when struck by electrons.',
    cost: { stone: 4, charcoal: 2, iron_ore: 1 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'tungsten_paste',
    name: 'Tungsten Paste',
    emoji: '🧫',
    era: 'chemistry',
    prerequisites: ['scheelite', 'sodium_hydroxide', 'hydrochloric_acid', 'ammonia'],
    description: 'A paste of tungsten oxide powder ready to be shaped and baked into filament.',
    science:
      'Crushed scheelite is digested in alkali to make soluble sodium tungstate; acid precipitates tungstic acid, which ammonia purifies before roasting to yellow tungsten trioxide, WO₃. A sticky binder holds the powder for shaping.',
    cost: { stone: 4, salt: 2, sulfur: 1 },
  },
  {
    id: 'heating_set',
    name: 'All-in-One Heating Set',
    emoji: '🔥',
    era: 'industry',
    prerequisites: ['glass_furnace', 'hydro_plant'],
    description:
      'A combined furnace and electric heating rig that focuses every available heat source on one small target.',
    science:
      'Sintering metal powder needs sustained temperatures far above 1,000 °C. Insulating the chamber, preheating the air and adding electrical resistance heating cut losses, so the target gets hotter than any single source could make it.',
    cost: { copper_ore: 4, clay: 3, glass: 2 },
    boost: { glass: 1 },
  },
  {
    id: 'electrolyzer',
    name: 'Electrolyser',
    emoji: '⚡',
    era: 'electricity',
    prerequisites: ['lead_acid_battery'],
    description:
      'A cell that drives electric current through water to split it into hydrogen and oxygen.',
    science:
      'At the negative electrode water gains electrons and releases hydrogen; at the positive electrode it loses electrons and releases oxygen. An electrolyte such as sodium hydroxide lets current flow; at least 1.23 V is needed in theory.',
    cost: { power: 4, clay: 2, charcoal: 1 },
    boost: { copper_ore: 2 },
  },
  {
    id: 'tungsten_filament',
    name: 'Tungsten Filament',
    emoji: '💡',
    era: 'electricity',
    prerequisites: ['tungsten_paste', 'heating_set', 'electrolyzer'],
    description:
      'A fine tungsten wire that glows white-hot for hundreds of hours in bulbs and vacuum tubes.',
    science:
      'Tungsten melts at 3,422 °C, the highest of any metal. WO₃ is reduced to metal powder with hydrogen, pressed into a bar and sintered just below melting by a heavy current, then hammered and drawn into wire.',
    cost: { stone: 4, power: 2, glass: 1 },
  },
  {
    id: 'methanol',
    name: 'Methanol',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['charcoal', 'distillation'],
    description:
      'The simplest alcohol, CH₃OH – a toxic, flammable liquid also known as wood spirit.',
    science:
      'Heating wood in a sealed vessel without air releases vapours that condense into a watery liquor containing a few per cent methanol. Fractional distillation separates it, as it boils at 64.7 °C.',
    cost: { wood: 4, charcoal: 2 },
    boost: { charcoal: 1 },
  },
  {
    id: 'formalin',
    name: 'Formalin',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['methanol', 'copper'],
    description:
      'A water solution of formaldehyde used to preserve tissue and to make early plastics.',
    science:
      'Methanol vapour mixed with air is passed over hot copper at about 600 °C, which oxidises it to formaldehyde, HCHO. Dissolved in water at around 37%, it cross-links proteins, killing microbes and fixing tissue.',
    cost: { wood: 4, copper_ore: 2 },
  },
  {
    id: 'gold_wire',
    name: 'Gold Wire',
    emoji: '〰️',
    era: 'electricity',
    prerequisites: ['gold', 'cotton_candy_machine'],
    description:
      'Extremely thin, non-corroding gold threads for connecting delicate electronic parts.',
    science:
      'Gold is the most ductile metal – one gram can be drawn into more than 2 km of wire. It conducts well and does not tarnish, so its connections stay reliable.',
    cost: { gold: 4, iron_ore: 1 },
  },
  {
    id: 'stove',
    name: 'Iron Stove',
    emoji: '🔥',
    era: 'industry',
    prerequisites: ['iron'],
    description:
      'An enclosed iron firebox for cooking and heating that uses fuel far better than an open fire.',
    science:
      'Enclosing the fire controls the air supply so fuel burns more completely, while the iron walls absorb heat and radiate it into the room or onto pots. A chimney draught pulls fresh air through the grate.',
    cost: { iron_ore: 4, clay: 2 },
  },
  {
    id: 'zinc_manganese_battery',
    name: 'Zinc–Manganese Battery',
    emoji: '🔋',
    era: 'electricity',
    prerequisites: ['manganese_dioxide', 'chalcopyrite'],
    description:
      'A dry cell pairing a zinc anode with manganese dioxide to deliver a steady low current.',
    science:
      'Zinc oxidises to Zn²⁺, releasing electrons that flow through the circuit to a carbon rod packed in MnO₂, which takes them up. An ammonium chloride paste carries ions between the two, and each cell gives about 1.5 V.',
    cost: { stone: 4, charcoal: 2 },
  },
  {
    id: 'hickman_pump',
    name: 'Hickman Diffusion Pump',
    emoji: '🫙',
    era: 'electricity',
    prerequisites: ['vacuum_pump', 'stove'],
    description:
      'A diffusion pump that uses jets of hot oil vapour to reach the very high vacuum that valves require.',
    science:
      'Heated oil boils and its vapour rushes through nozzles at high speed; gas molecules that stray into the jet are knocked down toward a backing pump. The vapour condenses on cooled walls and drains back to the boiler.',
    cost: { iron_ore: 4, glass: 2 },
  },
  {
    id: 'phenolic_resin',
    name: 'Phenolic Resin (Bakelite)',
    emoji: '🟫',
    era: 'chemistry',
    prerequisites: ['formalin', 'tar'],
    description:
      'An early synthetic plastic: a hard, heat-resistant insulator moulded into casings and circuit boards.',
    science:
      'Phenol from coal tar reacts with formaldehyde to build a tightly cross-linked 3D network. Cured with heat and pressure it becomes thermosetting, so it chars rather than melts if reheated.',
    cost: { charcoal: 4, wood: 2 },
  },
  {
    id: 'rochelle_salt',
    name: 'Rochelle Salt',
    emoji: '💎',
    era: 'chemistry',
    prerequisites: ['wine', 'sodium_carbonate'],
    description:
      'Potassium sodium tartrate crystals that produce a voltage when squeezed – handy in sound devices.',
    science:
      "Tartar deposits from wine are neutralised with sodium carbonate and crystallised. The crystal's lopsided lattice is strongly piezoelectric: squeezing it shifts charges to make a voltage, and a voltage makes it flex.",
    cost: { wood: 3, shells: 2 },
  },
  {
    id: 'microphone',
    name: 'Piezo Microphone',
    emoji: '🎙️',
    era: 'communication',
    prerequisites: ['rochelle_salt', 'wire'],
    description:
      'A device that turns sound waves into an electrical signal using a piezoelectric crystal.',
    science:
      'Sound pressure flexes a diaphragm linked to a Rochelle salt crystal; the tiny strain makes the crystal produce a matching varying voltage that can be amplified or transmitted.',
    cost: { stone: 4, shells: 2, wood: 1 },
  },
  {
    id: 'speaker',
    name: 'Speaker',
    emoji: '🔊',
    era: 'communication',
    prerequisites: ['rochelle_salt', 'wire'],
    description: 'A device that turns an electrical signal back into audible sound.',
    science:
      'A varying voltage applied to a piezoelectric crystal makes it flex in step with the signal (the inverse piezoelectric effect). A diaphragm attached to the crystal pushes on the air, creating sound waves.',
    cost: { copper_ore: 4, wood: 2 },
  },
  {
    id: 'cell_phone',
    name: 'Hand-Built Cell Phone',
    emoji: '📱',
    era: 'communication',
    prerequisites: [
      'radio',
      'microphone',
      'speaker',
      'phenolic_resin',
      'zinc_manganese_battery',
      'tungsten_filament',
      'hickman_pump',
      'gold_wire',
    ],
    description:
      'A portable two-way radio telephone built from scratch, letting people talk across a distance.',
    science:
      "A vacuum-tube oscillator generates a radio-frequency carrier that the microphone's signal modulates, and an antenna radiates it as electromagnetic waves. The receiver tunes to that frequency, extracts the audio and drives the earpiece.",
    cost: { copper_ore: 4, gold: 3, power: 2, glass: 1 },
    boost: { gold: 1 },
    milestone: true,
    funFact:
      'The first public handheld mobile phone call was made on a New York street in 1973. The prototype weighed about 1.1 kg and gave roughly 30 minutes of talk after a 10-hour charge.',
  },
  {
    id: 'bone_needle',
    name: 'Bone Needle',
    emoji: '🪡',
    era: 'stone',
    prerequisites: ['stone_tools'],
    description:
      "A slender needle carved from bone for sewing hides – or for tracing a record's groove.",
    science:
      'Bone is a composite of collagen fibres and hydroxyapatite mineral, making it hard yet resistant to snapping. Grinding on abrasive stone shapes a fine point, and an eye can be drilled for thread.',
    cost: { stone: 3, shells: 1 },
  },
  {
    id: 'record_player',
    name: 'Record Player',
    emoji: '📀',
    era: 'communication',
    prerequisites: ['glass_record', 'bone_needle', 'gear', 'copper_coil_spring'],
    description: 'A machine that replays recorded sound by tracing a needle along a spiral groove.',
    science:
      "The groove's wiggles are a physical copy of the original sound wave. As the disc turns at steady speed, the needle vibrates and passes this to a diaphragm and horn, which recreate the pressure waves in air.",
    cost: { wood: 4, iron_ore: 2 },
  },
  {
    id: 'beeswax',
    name: 'Beeswax',
    emoji: '🐝',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description: 'Wax made by honeybees, soft enough to carve and melt into detailed patterns.',
    science:
      'Worker bees secrete it from glands on their abdomens; it is mostly long-chain esters of fatty acids and alcohols. It melts at about 62–64 °C, so it shapes easily and melts out cleanly.',
    cost: { wood: 3, clay: 1 },
  },
  {
    id: 'lathe',
    name: 'Lathe',
    emoji: '🛠️',
    era: 'industry',
    prerequisites: ['water_wheel', 'iron'],
    description:
      'A machine that spins a workpiece so a fixed cutting tool can shape it into precise round forms.',
    science:
      'Every point on the spinning workpiece passes the tool at the same radius, so the cut surface comes out truly circular. Feeding the tool steadily along the axis turns straight shafts, and a geared feed can cut screw threads.',
    cost: { iron_ore: 4, stone: 2 },
    boost: { wood: 1 },
  },
  {
    id: 'steam_furnace',
    name: 'Steam Boiler',
    emoji: '♨️',
    era: 'industry',
    prerequisites: ['iron', 'furnace'],
    description: 'A sealed iron boiler that heats water into pressurised steam to drive an engine.',
    science:
      'Water swells about 1,700 times in volume when it turns to steam at 100 °C. Confining it raises both pressure and boiling point, storing energy that a piston can turn into motion.',
    cost: { iron_ore: 4, stone: 2, charcoal: 1 },
  },
  {
    id: 'casting_molds',
    name: 'Lost-Wax Casting Molds',
    emoji: '🫕',
    era: 'metallurgy',
    prerequisites: ['beeswax', 'pottery', 'iron'],
    description:
      'Clay moulds formed around wax models, which are melted out to leave a cavity for molten metal.',
    science:
      'A wax pattern is coated in fine clay slurry, then heated so the wax runs out and the clay fires hard. Molten metal poured into the hollow captures every detail, and the mould is broken away once cool.',
    cost: { clay: 5, charcoal: 2 },
  },
  {
    id: 'casted_parts',
    name: 'Cast Engine Parts',
    emoji: '🔩',
    era: 'industry',
    prerequisites: ['casting_molds', 'lathe'],
    description:
      'Cast and machined cylinders, pistons and fittings ready to assemble into a steam engine.',
    science:
      'Cast iron, with 2–4% carbon, melts near 1,150 °C – far lower than pure iron – so it flows well into moulds. Rough castings are finished on a lathe so moving parts fit tightly enough to hold steam pressure.',
    cost: { iron_ore: 5, clay: 2, charcoal: 1 },
  },
  {
    id: 'soldering_iron',
    name: 'Soldering Iron',
    emoji: '🔥',
    era: 'metallurgy',
    prerequisites: ['iron', 'galena'],
    description: 'A heated, pointed metal tool for melting solder to join wires and metal parts.',
    science:
      "Tin–lead solder melts at about 183 °C, far below copper or iron, so it bonds them without melting them. The tool's heavy head stores heat and delivers it to the joint, while flux keeps the surfaces free of oxide.",
    cost: { iron_ore: 5, charcoal: 2, wood: 1 },
  },
  {
    id: 'bamboo_wheels',
    name: 'Woven Bamboo Wheels',
    emoji: '🛞',
    era: 'transport',
    prerequisites: ['rope'],
    description: 'Springy wheels woven from bamboo strips that soak up bumps on rough ground.',
    science:
      'Like modern airless tyres, the woven mesh flexes under load and springs back, spreading the weight over a larger contact patch and absorbing shocks. Bamboo fibres are strong in tension yet very light.',
    cost: { wood: 4, clay: 1 },
  },
  {
    id: 'paper',
    name: 'Paper',
    emoji: '📜',
    era: 'chemistry',
    prerequisites: ['sodium_hydroxide'],
    description: 'Thin sheets of matted plant fibre for writing and for layering into composites.',
    science:
      'Boiling plant matter in sodium hydroxide dissolves the lignin glue and frees cellulose fibres. Spread thin on a screen and dried, the fibres hydrogen-bond to each other, forming a sheet.',
    cost: { wood: 4, clay: 1 },
  },
  {
    id: 'carbon_fiber_shield',
    name: 'Carbon-Fibre Composite Shield',
    emoji: '🛡️',
    era: 'industry',
    prerequisites: ['paper', 'phenolic_resin'],
    description:
      'Layered armour of resin-soaked paper that is light yet tough, on the same principle as modern fibre composites.',
    science:
      'Fibres carry tension while the hardened resin holds them in place and shares loads between them; crossing the layers stops cracks spreading. True carbon fibre is made by charring polymer fibres above about 1,000 °C.',
    cost: { wood: 4, charcoal: 2 },
  },
  {
    id: 'armored_tank',
    name: 'Armoured Steam Car',
    emoji: '🚙',
    era: 'transport',
    prerequisites: ['car', 'carbon_fiber_shield'],
    description:
      'A steam-powered vehicle clad in composite armour, with twin engines and large wheels.',
    science:
      'A steam engine turns boiler pressure into piston strokes and then wheel rotation. Armour adds mass, so doubling the engines keeps the power-to-weight ratio workable, while bigger wheels roll more easily over rough ground.',
    cost: { steel: 4, iron_ore: 3, charcoal: 2 },
  },
  {
    id: 'sodium_hypochlorite',
    name: 'Bleach (Sodium Hypochlorite)',
    emoji: '🧴',
    era: 'chemistry',
    prerequisites: ['electrolyzer', 'salt', 'sodium_hydroxide'],
    description: 'A strongly oxidising solution used to bleach, deodorise and disinfect.',
    science:
      'Electrolysing brine makes chlorine at the anode and sodium hydroxide at the cathode; mixing them gives NaOCl: Cl₂ + 2 NaOH → NaOCl + NaCl + H₂O. Hypochlorite oxidises dyes and proteins, killing microbes and weakening natural fibres.',
    cost: { salt: 4, power: 3, copper_ore: 1 },
  },
  {
    id: 'glue',
    name: 'Hide Glue',
    emoji: '🧴',
    era: 'chemistry',
    prerequisites: ['leather_hide', 'fire'],
    description: 'A strong adhesive made by boiling animal skin and connective tissue.',
    science:
      "Long simmering unravels collagen's triple helix into gelatin. As the warm solution cools and dries, the protein chains tangle and grip porous surfaces, setting into a hard joint that heat and moisture can loosen again.",
    cost: { shells: 3, wood: 2 },
  },
  {
    id: 'rupture_disk_cannon',
    name: 'Rupture-Disk Cannon',
    emoji: '💥',
    era: 'industry',
    prerequisites: ['electrolyzer', 'steel'],
    description:
      'A gun that builds gas pressure behind a thin burst membrane, then releases it all at once to launch a projectile.',
    science:
      'Splitting water by electrolysis gives a 2:1 mix of H₂ and O₂. As gas accumulates, pressure rises until a calibrated rupture disk fails; the sudden release accelerates the shot, much like an industrial pressure-relief disk.',
    cost: { steel: 4, copper_ore: 2 },
  },
  {
    id: 'tank',
    name: 'Steam Tank',
    emoji: '🪖',
    era: 'transport',
    prerequisites: ['armored_tank', 'rupture_disk_cannon'],
    description:
      'An armoured steam vehicle carrying a pressure-burst gun – a mobile fortress for crossing hostile ground.',
    science:
      'Steam engines deliver high torque at low speed, ideal for heavy vehicles. Armour plate spreads and absorbs impact energy, while a low centre of gravity and wide wheels keep the heavy machine stable.',
    cost: { steel: 4, sulfur: 2, copper_ore: 2 },
  },
  {
    id: 'bluff_bullet',
    name: 'Bluff Shell',
    emoji: '💣',
    era: 'chemistry',
    prerequisites: ['sulfuric_acid', 'glass', 'iron'],
    description:
      'A hollow metal shell packed with a fuel mixture that bursts with a loud, bright flash – built to frighten rather than kill.',
    science:
      'Fine powders such as coal dust burn extremely fast because of their huge surface area. Confined in a thin can and ignited, the rapid gas expansion ruptures the casing with lots of flame and noise but little shrapnel.',
    cost: { iron_ore: 4, sulfur: 3, charcoal: 2 },
  },
  {
    id: 'shock_cannon',
    name: 'Parabolic Sound Cannon',
    emoji: '📢',
    era: 'communication',
    prerequisites: ['copper', 'megaphone'],
    description:
      'A large copper dish that beams sound in one direction, loud enough to disorient people at a distance.',
    science:
      'A paraboloid reflects waves arriving parallel to its axis onto a single focus – and in reverse turns a source at the focus into a narrow beam. Concentrating acoustic energy this way can raise sound pressure enough to cause pain.',
    cost: { copper_ore: 4, wood: 1 },
  },
  {
    id: 'nitroglycerin',
    name: 'Nitroglycerin',
    emoji: '💥',
    era: 'chemistry',
    prerequisites: ['nitric_acid', 'sulfuric_acid', 'soap'],
    description:
      'A shock-sensitive, oily explosive liquid – powerful enough to force a standoff, dangerous enough to frighten its makers.',
    science:
      'Glycerol is nitrated with a cold mix of concentrated nitric and sulfuric acids, kept below about 30 °C. The molecule carries its own oxygen, so a jolt makes it decompose almost instantly into N₂, CO₂, H₂O and O₂ gas.',
    cost: { sulfur: 4, wood: 2 },
  },
  {
    id: 'paper_airplane',
    name: 'Paper Airplane',
    emoji: '✈️',
    era: 'aerospace',
    prerequisites: ['paper'],
    description:
      'A folded-paper glider modelled on a long-distance record design, used to test ideas about flight.',
    science:
      'A glider trades height for distance. Lift comes from air deflected downward by the angled wings; a forward centre of mass keeps it stable, and a high lift-to-drag ratio stretches the glide.',
    cost: { wood: 3 },
  },
  {
    id: 'dynamite',
    name: 'Dynamite',
    emoji: '🧨',
    era: 'chemistry',
    prerequisites: ['nitroglycerin'],
    description:
      'A stabilised explosive that makes nitroglycerin safe enough to carry, used to blast through solid rock.',
    science:
      'Soaking nitroglycerin into a porous absorbent such as diatomaceous earth, clay or powdered shell makes it far less shock-sensitive. A blasting cap is then needed to set off the detonation wave that shatters rock.',
    cost: { sulfur: 4, clay: 3 },
    boost: { stone: 3 },
  },
  {
    id: 'stun_gun',
    name: 'Stun Gun',
    emoji: '⚡',
    era: 'electricity',
    prerequisites: ['lead_acid_battery', 'telephone'],
    description:
      'A hand-held device that delivers a brief high-voltage shock to make muscles seize up without lasting harm.',
    science:
      'An oscillator and step-up transformer turn battery power into thousands of volts at very low current. The pulses override nerve signals so muscles contract uncontrollably; the tiny current limits tissue damage.',
    cost: { power: 4, iron_ore: 2, sulfur: 1 },
  },
  {
    id: 'medical_adhesive',
    name: 'Medical Super Glue',
    emoji: '🩹',
    era: 'medicine',
    prerequisites: ['acetic_acid', 'sulfur', 'sodium_hydroxide', 'formalin'],
    description:
      'A fast-setting surgical glue for sealing wounds when stitching alone is not enough.',
    science:
      'Cyanoacrylate glues are made from cyanoacetate esters. The monomer polymerises within seconds when it meets trace water or hydroxide ions on tissue, forming long chains that bond the wound edges together.',
    cost: { sulfur: 4, copper_ore: 2, charcoal: 1 },
  },
  {
    id: 'medical_needle',
    name: 'Curved Surgical Needle',
    emoji: '🪡',
    era: 'medicine',
    prerequisites: ['steel'],
    description: 'A finely curved metal needle for stitching wounds closed.',
    science:
      'A curved needle can enter and exit tissue in a single wrist rotation, so a surgeon can close deep wounds without lifting tissue. It is drawn from wire, sharpened, then heat-treated for springiness.',
    cost: { steel: 4, charcoal: 1 },
  },
  {
    id: 'blood_bag',
    name: 'Blood Bag',
    emoji: '🩸',
    era: 'medicine',
    prerequisites: ['medical_needle', 'glass'],
    description:
      'A sealed container for collecting and transfusing blood to replace heavy blood loss.',
    science:
      'Donor blood needs a compatible ABO and Rh type to avoid a fatal immune reaction. Adding sodium citrate binds calcium ions and stops clotting, and a sterile, closed bag keeps bacteria out.',
    cost: { glass: 4, steel: 2 },
  },
  {
    id: 'refrigerator',
    name: 'Stirling Refrigerator',
    emoji: '🧊',
    era: 'industry',
    prerequisites: ['steam_engine', 'water_wheel'],
    description:
      'A machine that pumps heat out of a box by repeatedly squeezing and expanding air, driven by a water wheel.',
    science:
      'Run in reverse, a Stirling cycle moves heat instead of making work: gas compressed on one side warms and sheds heat, then expands on the other side and cools, drawing heat from the cold chamber.',
    cost: { clay: 2, steel: 4 },
  },
  {
    id: 'thermometer',
    name: 'Mercury Thermometer',
    emoji: '🌡️',
    era: 'chemistry',
    prerequisites: ['cinnabar', 'lab_glassware'],
    description:
      'A sealed glass tube of mercury marked with a scale to measure temperature precisely.',
    science:
      'Mercury expands steadily as it warms – about 0.018 % per °C. In a narrow bore that small volume change becomes a visible rise, calibrated against fixed points such as melting ice (0 °C) and boiling water (100 °C).',
    cost: { glass: 4, stone: 2 },
  },
  {
    id: 'printing_stamp',
    name: 'Currency Printing Stamp',
    emoji: '🖨️',
    era: 'industry',
    prerequisites: ['paper', 'iron'],
    description:
      'An engraved plate for printing banknotes with intricate patterns that are hard to forge.',
    science:
      'Fine relief or recessed lines hold ink in precise places; pressing paper against the plate transfers the design. Dense, detailed engraving makes counterfeiting by hand impractical.',
    cost: { iron_ore: 4, stone: 2 },
  },
  {
    id: 'paper_currency',
    name: 'Paper Currency',
    emoji: '💵',
    era: 'industry',
    prerequisites: ['printing_stamp'],
    description:
      'Printed paper money that replaces barter and makes trading and paying for work simple.',
    science:
      'Money works as a medium of exchange, unit of account and store of value. Paper notes have no intrinsic worth; their value rests on trust and on being difficult to copy.',
    cost: { wood: 4, charcoal: 2 },
  },
  {
    id: 'hemp',
    name: 'Hemp Fibre',
    emoji: '🌿',
    era: 'agriculture',
    prerequisites: ['stone_tools'],
    description:
      'Tough bast fibres stripped from hemp stalks, the raw material for rope, thread and cloth.',
    science:
      'Hemp stems are soaked or dew-retted so microbes break down the pectin binding the fibres. The long fibres are mostly cellulose, giving them high tensile strength and rot resistance.',
    cost: { wood: 3 },
  },
  {
    id: 'spindle',
    name: 'Drop Spindle',
    emoji: '🧵',
    era: 'stone',
    prerequisites: ['hemp'],
    description: 'A weighted stick that is spun to twist loose fibres into continuous yarn.',
    science:
      "The whorl's weight acts as a flywheel, storing angular momentum so the spindle keeps turning. Twist makes short fibres grip each other by friction, turning a fluffy mass into a strong strand.",
    cost: { wood: 3, clay: 2 },
  },
  {
    id: 'hemp_thread',
    name: 'Hemp Thread',
    emoji: '🧵',
    era: 'stone',
    prerequisites: ['spindle'],
    description: 'A fine, strong strand of spun hemp for sewing and weaving.',
    science:
      'Twisting fibres together creates friction that stops them slipping apart under load. Plying two twisted strands in the opposite direction balances the twist so the thread does not kink.',
    cost: { wood: 3, stone: 1 },
  },
  {
    id: 'loom',
    name: 'Loom',
    emoji: '🧶',
    era: 'industry',
    prerequisites: ['hemp_thread'],
    description:
      'A frame that holds threads taut so others can be woven across them to make cloth.',
    science:
      'The loom holds lengthwise warp threads under tension. A heddle lifts alternate threads to open a gap (the shed) through which the crosswise weft is passed, then beaten tight.',
    cost: { wood: 4, stone: 1 },
  },
  {
    id: 'woven_cloth',
    name: 'Woven Cloth',
    emoji: '🧶',
    era: 'industry',
    prerequisites: ['loom'],
    description:
      'A flexible sheet of interlaced threads, used for clothing, sails and balloon envelopes.',
    science:
      'In plain weave each weft thread passes over and under alternate warp threads. The interlacing spreads stress across many threads, giving a fabric strong in tension yet able to drape.',
    cost: { wood: 4, shells: 1 },
  },
  {
    id: 'woven_clothing',
    name: 'Woven Clothing',
    emoji: '👕',
    era: 'industry',
    prerequisites: ['woven_cloth', 'bone_needle'],
    description:
      'Garments cut and sewn from hemp cloth – lighter and more comfortable than animal hides.',
    science:
      'Woven fabric traps air between fibres, which insulates, while its open structure lets sweat vapour escape. Plant fibres such as hemp absorb moisture and dry faster than untreated leather.',
    cost: { wood: 4, shells: 1 },
  },
  {
    id: 'hot_air_balloon',
    name: 'Hot-Air Balloon',
    emoji: '🎈',
    era: 'aerospace',
    prerequisites: ['woven_cloth', 'lacquer'],
    description:
      'A large cloth envelope filled with heated air that lifts a basket of people into the sky.',
    science:
      "Hot air is less dense than cool air, so the envelope is pushed up by buoyancy (Archimedes' principle). Air at about 100 °C weighs roughly 20 % less, giving lift of around 0.25 kg per cubic metre.",
    cost: { wood: 4, clay: 2, stone: 1 },
    milestone: true,
    funFact:
      'The first passengers in a hot-air balloon, in 1783, were a sheep, a duck and a rooster, sent up to check that living things could survive the altitude.',
  },
  {
    id: 'weather_balloon',
    name: 'Weather Balloon',
    emoji: '🎈',
    era: 'aerospace',
    prerequisites: ['electrolyzer', 'leather_hide'],
    description:
      'A small hydrogen-filled balloon released to reveal wind direction and speed at altitude.',
    science:
      "Hydrogen is about 14 times lighter than air, so a small envelope gives strong lift. Tracking the balloon's drift shows how wind changes with height, vital for planning a flight.",
    cost: { power: 4, copper_ore: 2, shells: 1 },
  },
  {
    id: 'playing_cards',
    name: 'Playing Cards',
    emoji: '🃏',
    era: 'industry',
    prerequisites: ['paper'],
    description: 'A deck of printed cards for games and sleight-of-hand tricks.',
    science:
      'Card tricks exploit human perception: attention is drawn away by movement and speech while a key move happens. A standard deck holds 52! orderings – more than 8 × 10⁶⁷ possible arrangements.',
    cost: { wood: 4, clay: 1 },
  },
  {
    id: 'wheat',
    name: 'Wild Wheat',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['stone_tools'],
    description: 'Wild wheat grass gathered for its edible grains, the start of bread-making.',
    science:
      'Wheat seeds are packed with starch and gluten proteins. Wild varieties have brittle heads that shatter to scatter seed, whereas domesticated wheat keeps its grains for harvest.',
    cost: { wood: 3, stone: 1 },
    boost: { clay: 1 },
  },
  {
    id: 'thresher',
    name: 'Thresher',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['wheat', 'gear'],
    description:
      'A machine that knocks grain loose from stalks and husks far faster than beating by hand.',
    science:
      'A rotating drum with bars strikes the harvested stalks, shaking the kernels free. A fan or sieve then separates the heavy grain from the lighter chaff and straw.',
    cost: { iron_ore: 4, stone: 2 },
    boost: { wood: 1 },
  },
  {
    id: 'hoe',
    name: 'Iron Hoe',
    emoji: '⛏️',
    era: 'agriculture',
    prerequisites: ['iron'],
    description: 'An iron-bladed tool for breaking and loosening soil before sowing.',
    science:
      'Loosening soil lets air and water reach roots and cuts weeds that compete for nutrients. An iron blade keeps a sharp edge far longer than wood or stone.',
    cost: { iron_ore: 4, charcoal: 2 },
    boost: { clay: 2 },
  },
  {
    id: 'litmus_paper',
    name: 'Litmus Paper',
    emoji: '📄',
    era: 'chemistry',
    prerequisites: ['paper'],
    description:
      'Paper stained with flower pigment that changes colour to show whether a liquid is acidic or alkaline.',
    science:
      'Plant anthocyanin pigments change structure as they gain or lose H⁺ ions, shifting the light they absorb. They turn red in acid and blue or green in alkaline solutions.',
    cost: { wood: 4, shells: 1 },
  },
  {
    id: 'bread_fail',
    name: 'First Bread (Failed)',
    emoji: '🧱',
    era: 'agriculture',
    prerequisites: ['wheat', 'thresher'],
    description:
      'A first attempt at bread that came out as a hard, inedible brick – a lesson in how dough really works.',
    science:
      'Good bread needs yeast to make CO₂ and a gluten network to trap it. Without proper fermentation, kneading or controlled heat, dough stays dense and burns outside before cooking through.',
    cost: { charcoal: 3, clay: 1 },
  },
  {
    id: 'bola',
    name: 'Bola',
    emoji: '🪢',
    era: 'stone',
    prerequisites: ['rope'],
    description: "A throwing weapon of weighted cords that tangles around an animal's legs.",
    science:
      'When thrown spinning, the weights fly apart and rotate around their common centre of mass. On striking a leg, angular momentum makes the cords wrap tightly around it.',
    cost: { stone: 4 },
  },
  {
    id: 'goat_butter',
    name: 'Goat-Milk Butter',
    emoji: '🧈',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description: "Butter churned from goat's milk – rich fat for cooking and baking.",
    science:
      'Milk fat is held in droplets wrapped in thin membranes. Agitation breaks those membranes, so the fat globules clump into butter and leave watery buttermilk behind.',
    cost: { clay: 3, shells: 1 },
  },
  {
    id: 'bread_oven',
    name: 'Steam Bread Oven',
    emoji: '🔥',
    era: 'agriculture',
    prerequisites: ['bread_fail', 'stove'],
    description:
      'A sealed oven that injects steam to bake bread with a crisp crust and an airy crumb.',
    science:
      'Steam keeps the dough surface moist so it can rise fully before the crust sets. Then, at about 220–250 °C, the Maillard reaction and caramelisation brown the crust.',
    cost: { clay: 4, iron_ore: 2, charcoal: 2 },
  },
  {
    id: 'bread',
    name: 'Long-Lasting Bread',
    emoji: '🍞',
    era: 'agriculture',
    prerequisites: ['bread_oven', 'goat_butter', 'litmus_paper'],
    description: 'A properly risen, long-keeping wheat loaf – portable food for long journeys.',
    science:
      'Yeast ferments sugars into CO₂, which a gluten network traps as bubbles. Baking sets the structure; a dense, dry, well-baked loaf resists mould longer because microbes need water to grow.',
    cost: { wood: 3, charcoal: 2 },
    boost: { stone: 1, iron_ore: 1 },
  },
  {
    id: 'steam_car_2',
    name: 'Steam Car (Level 2)',
    emoji: '🚙',
    era: 'transport',
    prerequisites: ['car', 'casted_parts'],
    description: 'An upgraded steam vehicle with two pistons, giving enough power to climb hills.',
    science:
      'Two cylinders set out of phase keep the crank turning smoothly with no dead spot. More cylinders mean more torque, the turning force needed to lift a vehicle up a slope.',
    cost: { steel: 4, iron_ore: 3, charcoal: 2 },
    boost: { stone: 1 },
  },
  {
    id: 'mirror',
    name: 'Silvered Glass Mirror',
    emoji: '🪞',
    era: 'optics',
    prerequisites: ['native_silver', 'glass', 'ammonia', 'sodium_hydroxide', 'glucose'],
    description:
      'A glass sheet coated with a thin layer of silver to give a clear, bright reflection.',
    science:
      'In the silver mirror reaction, ammoniacal silver nitrate is reduced by a sugar such as glucose, depositing metallic silver on glass. Free electrons in the metal reflect nearly all visible light.',
    cost: { glass: 5, shells: 2 },
  },
  {
    id: 'daguerreotype_camera',
    name: 'Daguerreotype Camera',
    emoji: '📷',
    era: 'optics',
    prerequisites: ['mirror', 'lens'],
    description: 'An early camera that records images directly onto a polished silver plate.',
    science:
      'A lens focuses light onto a plate made light-sensitive with silver halide. Because the chemistry is slow, exposures take seconds to minutes, so subjects must hold still.',
    cost: { wood: 4, glass: 3 },
  },
  {
    id: 'photograph',
    name: 'Photograph',
    emoji: '🖼️',
    era: 'optics',
    prerequisites: ['daguerreotype_camera', 'cinnabar'],
    description: 'A permanent image captured on a silver plate – proof of what the camera saw.',
    science:
      'Light alters silver iodide to form a hidden latent image. Mercury vapour then amalgamates with the exposed silver to make it visible, and a salt solution removes the unexposed halide to fix it.',
    cost: { shells: 4, glass: 2, charcoal: 1 },
  },
  {
    id: 'aerial_photography',
    name: 'Aerial Photography',
    emoji: '🛩️',
    era: 'aerospace',
    prerequisites: ['photograph', 'hot_air_balloon'],
    description: 'Pictures taken from the air to survey and map land below.',
    science:
      'From a known height, a vertical photo shows ground at a fixed scale, so distances and areas can be measured. Overlapping shots give stereo pairs that reveal terrain height.',
    cost: { glass: 4, charcoal: 1 },
    boost: { stone: 1, clay: 1 },
  },
  {
    id: 'scythe',
    name: 'Scythe',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['steel'],
    description: 'A long curved blade on a pole for cutting grain crops quickly.',
    science:
      'The swinging motion uses the whole body rather than the arms, and the long handle adds leverage. The thin curved blade slices stalks at a shallow angle with little force.',
    cost: { steel: 4, charcoal: 1 },
    boost: { wood: 2 },
  },
  {
    id: 'crude_oil',
    name: 'Crude Oil',
    emoji: '🛢️',
    era: 'industry',
    prerequisites: ['aerial_photography'],
    description:
      'Thick, dark petroleum drawn from underground – the raw feedstock for fuels and plastics.',
    science:
      'Oil forms when marine plankton buried in sediment are slowly cooked at about 60–150 °C for millions of years. It is a mix of hydrocarbons of many chain lengths.',
    cost: { stone: 4, wood: 2, glass: 1 },
    boost: { oil: 2 },
  },
  {
    id: 'matches',
    name: 'Matches',
    emoji: '🔥',
    era: 'chemistry',
    prerequisites: ['sulfur', 'potassium_nitrate'],
    description:
      'Small sticks tipped with chemicals that burst into flame when struck – fire on demand.',
    science:
      'Friction heats the head; phosphorus compounds ignite at low temperature and set off an oxidiser such as potassium chlorate, which in turn lights sulfur and the wooden stick.',
    cost: { sulfur: 3, wood: 2 },
  },
  {
    id: 'oil_pump',
    name: 'Oil Pump',
    emoji: '🛢️',
    era: 'industry',
    prerequisites: ['crude_oil', 'steam_engine'],
    description: 'A mechanical pump that lifts crude oil from deep underground to the surface.',
    science:
      'A beam pump rocks a rod up and down inside the well; one-way valves let oil in on the downstroke and lift it on the upstroke, like a giant syringe.',
    cost: { steel: 4, iron_ore: 2, oil: 1 },
    boost: { oil: 3 },
  },
  {
    id: 'stirling_engine',
    name: 'Stirling Engine',
    emoji: '⚙️',
    era: 'industry',
    prerequisites: ['casted_parts'],
    description:
      'A sealed engine that turns a temperature difference into motion using trapped gas.',
    science:
      'Gas is heated and expands on the hot side, pushing a piston, then cools and contracts on the cold side. A regenerator stores heat between strokes, making it highly efficient in principle.',
    cost: { iron_ore: 4, charcoal: 2, clay: 1 },
  },
  {
    id: 'motorboat',
    name: 'Motorboat',
    emoji: '🚤',
    era: 'transport',
    prerequisites: ['stirling_engine', 'raft'],
    description: 'An engine-driven boat that moves with a propeller instead of relying on wind.',
    science:
      "A spinning propeller's blades act like rotating wings, throwing water backwards. By Newton's third law the boat is pushed forwards.",
    cost: { iron_ore: 4, wood: 3, charcoal: 2 },
    boost: { shells: 1 },
  },
  {
    id: 'gasoline',
    name: 'Gasoline',
    emoji: '⛽',
    era: 'industry',
    prerequisites: ['crude_oil', 'distillation'],
    description:
      'A light liquid fuel refined from oil – or even cracked from polyethylene plastic – for engines.',
    science:
      'Gasoline is a blend of hydrocarbons with roughly 4–12 carbons. Heating polyethylene to around 400–500 °C without air breaks its long chains into shorter ones in this range.',
    cost: { oil: 4, glass: 1 },
  },
  {
    id: 'signal_tower',
    name: 'Radio Signal Tower',
    emoji: '📡',
    era: 'communication',
    prerequisites: ['radio', 'hydro_plant'],
    description:
      'A tall radio mast, powered by a waterfall-driven generator, that broadcasts a beacon signal.',
    science:
      'Height lets radio waves clear the horizon and terrain. A strong, steady transmission from a known point serves as a reference so receivers can work out direction and distance.',
    cost: { iron_ore: 4, power: 3, wood: 2 },
    boost: { stone: 1 },
  },
  {
    id: 'gps',
    name: 'Radio Positioning (GPS)',
    emoji: '🛰️',
    era: 'transport',
    prerequisites: ['signal_tower'],
    description:
      'A radio navigation system that finds your position from signals sent by fixed transmitters.',
    science:
      'Measuring the time or direction of signals from several known stations allows triangulation or trilateration. Satellite systems use precise atomic clocks so that nanosecond timing gives metre accuracy.',
    cost: { power: 4, copper_ore: 3, glass: 2 },
    boost: { copper_ore: 1, iron_ore: 1 },
  },
  {
    id: 'braun_tube',
    name: 'Cathode-Ray (Braun) Tube',
    emoji: '📺',
    era: 'communication',
    prerequisites: ['vacuum_tube', 'chalcopyrite', 'lab_glassware'],
    description:
      'A vacuum tube that fires an electron beam at a glowing screen to display signals.',
    science:
      'A heated cathode emits electrons that are accelerated by high voltage. Electric fields from deflection plates steer the beam, and a phosphor coating glows where it strikes.',
    cost: { glass: 4, shells: 2, iron_ore: 1 },
  },
  {
    id: 'radar',
    name: 'Radar',
    emoji: '📡',
    era: 'communication',
    prerequisites: ['braun_tube', 'radio'],
    description:
      'A system that detects distant objects by bouncing radio waves off them and timing the echo.',
    science:
      'Radio pulses travel at about 300,000 km/s; the round-trip time gives range. Feeding the antenna into two pairs of deflection plates lets a cathode-ray screen show signal strength and direction.',
    cost: { power: 4, iron_ore: 3, glass: 2 },
  },
  {
    id: 'sonar',
    name: 'Sonar',
    emoji: '🔊',
    era: 'communication',
    prerequisites: ['radar', 'microphone'],
    description: 'An underwater detection system that uses sound echoes to locate objects.',
    science:
      'Sound travels about 1,500 m/s in seawater, over four times faster than in air. Timing the echo of a ping gives distance, while tuned receivers pick out specific frequencies.',
    cost: { iron_ore: 4, power: 3, stone: 1 },
    boost: { shells: 2 },
  },
  {
    id: 'metal_detector',
    name: 'Metal Detector',
    emoji: '🔎',
    era: 'electricity',
    prerequisites: ['radio', 'wire'],
    description: 'A device that beeps when it passes over buried metal objects.',
    science:
      "An alternating current in a coil creates a changing magnetic field. Metal nearby develops eddy currents with their own field, which alters the coil's signal and triggers an alert.",
    cost: { copper_ore: 4, power: 2, iron_ore: 1 },
    boost: { copper_ore: 2, iron_ore: 1 },
  },
  {
    id: 'digging_rig',
    name: 'Digging Rig',
    emoji: '⛏️',
    era: 'industry',
    prerequisites: ['steam_engine', 'pickaxe'],
    description:
      'A large machine for drilling or digging deep into the ground to reach ore deposits.',
    science:
      'Mechanical advantage from gears, pulleys and levers multiplies human or engine power. A rotating or hammering bit fractures rock, and the debris is hoisted out in buckets.',
    cost: { stone: 1, steel: 4, charcoal: 2 },
    boost: { iron_ore: 2, stone: 2 },
  },
  {
    id: 'hardhat',
    name: 'Hard Hat',
    emoji: '⛑️',
    era: 'industry',
    prerequisites: ['phenolic_resin'],
    description: 'A tough protective helmet for working safely underground.',
    science:
      'A rigid shell spreads an impact over a wide area, while an inner suspension leaves a gap so the shell flexes without hitting the skull. This cuts the peak force on the head.',
    cost: { copper_ore: 4, wood: 2 },
    boost: { copper_ore: 1 },
  },
  {
    id: 'rails',
    name: 'Iron Rails',
    emoji: '🛤️',
    era: 'transport',
    prerequisites: ['steel'],
    description: 'Iron tracks that guide carts smoothly through a mine.',
    science:
      'Steel wheels on steel rails have very low rolling resistance, so much less force is needed to move heavy loads. Rails also spread the weight and keep carts on a fixed path.',
    cost: { steel: 4, stone: 2 },
  },
  {
    id: 'mine_cart',
    name: 'Mine Cart',
    emoji: '🛒',
    era: 'transport',
    prerequisites: ['rails'],
    description: 'A wheeled wagon running on rails to haul ore and rock out of the mine.',
    science:
      'Flanged wheels keep the cart on the rails, and low rolling friction lets one person push loads many times their weight. Gentle downhill grades can even move carts by gravity.',
    cost: { iron_ore: 4, charcoal: 1 },
    boost: { iron_ore: 3, stone: 1 },
  },
  {
    id: 'distillation_tower',
    name: 'Oil Distillation Tower',
    emoji: '🏭',
    era: 'industry',
    prerequisites: ['steel', 'crude_oil', 'oil_pump'],
    description: 'A tall steel column that splits crude oil into fuels and other useful fractions.',
    science:
      'Crude oil is heated to about 350–400 °C and fed into the base. Vapours rise and cool, condensing on trays at different heights by boiling point – heavy oils low, gasoline and gases at the top.',
    cost: { steel: 5, oil: 3, glass: 1 },
    boost: { oil: 2 },
  },
  {
    id: 'asphalt',
    name: 'Asphalt',
    emoji: '🛣️',
    era: 'transport',
    prerequisites: ['distillation_tower'],
    description: 'A smooth, durable road surface made from gravel bound with heavy oil residue.',
    science:
      'Bitumen, the sticky leftover from oil distillation, coats gravel and binds it. Laid hot at about 150 °C and compacted, it cools into a flexible, waterproof surface.',
    cost: { oil: 5, stone: 4 },
    boost: { stone: 1 },
  },
  {
    id: 'model_ship',
    name: 'Scale Model Ship',
    emoji: '⛵',
    era: 'transport',
    prerequisites: ['saw'],
    description:
      'A small, precise scale model of a ship, used to plan and test the design before full-size building.',
    science:
      'At 1:48 scale every length shrinks 48 times, areas about 2,300 times and volumes over 110,000 times. Models reveal design problems cheaply before full-size construction.',
    cost: { wood: 4, iron_ore: 1 },
  },
  {
    id: 'pantograph',
    name: 'Pantograph',
    emoji: '📐',
    era: 'industry',
    prerequisites: ['lathe'],
    description:
      'A linked parallelogram device that copies drawings or shapes at a larger or smaller scale.',
    science:
      'The linkages form a parallelogram, so a tracing point and a drawing point always move in the same direction. The ratio of arm lengths sets the scale factor.',
    cost: { wood: 4, iron_ore: 2 },
  },
  {
    id: 'snowboard',
    name: 'Carbon Snowboard',
    emoji: '🏂',
    era: 'industry',
    prerequisites: ['carbon_fiber_shield'],
    description: 'A lightweight, stiff board made with carbon fibre for gliding over snow.',
    science:
      'Carbon fibres have high tensile strength and stiffness for their weight. Bound in resin, they make a board that flexes predictably and springs back.',
    cost: { charcoal: 4, wood: 3 },
  },
  {
    id: 'artificial_chocolate',
    name: 'Artificial Chocolate',
    emoji: '🍫',
    era: 'agriculture',
    prerequisites: ['sugar_crystals', 'goat_butter'],
    description:
      'A chocolate-like treat made without cacao beans, using chemistry to mimic the flavour.',
    science:
      'Chocolate flavour comes mostly from Maillard reactions and pyrazine compounds created when roasting. Roasting other seeds or grains with sugar can produce similar aromas.',
    cost: { shells: 3, clay: 1 },
  },
  {
    id: 'rotary_kiln',
    name: 'Oxygen Converter Kiln',
    emoji: '🏭',
    era: 'metallurgy',
    prerequisites: ['blast_furnace_3', 'electrolyzer'],
    description:
      'A furnace that blows pure oxygen through molten iron to burn out impurities and make steel.',
    science:
      'Oxygen reacts with excess carbon to form CO and CO₂, which escape as gas. The reaction releases heat, keeping the metal molten around 1,600 °C while lowering the carbon to steel levels.',
    cost: { iron_ore: 5, power: 3, clay: 2 },
    boost: { iron_ore: 2 },
  },
  {
    id: 'lathe_2',
    name: 'Lathe (Level 2)',
    emoji: '🛠️',
    era: 'industry',
    prerequisites: ['lathe'],
    description:
      'An improved lathe, rigid enough to machine the parts needed for a still stronger lathe.',
    science:
      'A lathe spins the workpiece while a fixed tool cuts it. Machine tools bootstrap themselves: each more accurate lathe can cut parts for an even more precise one.',
    cost: { iron_ore: 4, charcoal: 2 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'lathe_3',
    name: 'Lathe (Level 3)',
    emoji: '🛠️',
    era: 'industry',
    prerequisites: ['lathe_2', 'steel'],
    description: 'A heavy, precise lathe able to cut hard steel.',
    science:
      "Cutting steel needs high rigidity to prevent chatter, plus a hardened cutting tool. Slower speeds and lubricant limit heat that would soften the tool's edge.",
    cost: { steel: 5, iron_ore: 2 },
    boost: { steel: 1 },
  },
  {
    id: 'bug_net',
    name: 'Bug Net',
    emoji: '🦋',
    era: 'agriculture',
    prerequisites: ['hemp_thread'],
    description: 'A fine net for catching silk moths and other insects.',
    science:
      'A fine mesh lets air flow through while trapping insects. Domestic silk moths cannot fly, but their wild relatives must be caught to start a silk colony.',
    cost: { wood: 3 },
  },
  {
    id: 'silk_swimsuits',
    name: 'Silk Swimsuits',
    emoji: '👙',
    era: 'industry',
    prerequisites: ['bug_net', 'loom'],
    description: 'Lightweight swimwear made from silk threads.',
    science:
      'Silk is spun as a protein filament – mostly fibroin – by silkworm larvae. Its tightly packed β-sheet structure makes it strong, smooth and quick to dry.',
    cost: { wood: 4, shells: 1 },
  },
  {
    id: 'camera_timer',
    name: 'Water-Driven Camera Timer',
    emoji: '⏱️',
    era: 'optics',
    prerequisites: ['daguerreotype_camera'],
    description: 'A water-powered timer that triggers a camera automatically after a delay.',
    science:
      'Water flows into a container at a steady rate. When it is full, its weight tips it, striking a switch – a simple clepsydra principle that measures time by flow.',
    cost: { wood: 5, clay: 2, glass: 1 },
  },
  {
    id: 'perseus',
    name: 'Perseus Sailing Ship',
    emoji: '⛵',
    era: 'transport',
    prerequisites: ['model_ship', 'pantograph', 'lathe_3', 'woven_cloth', 'rotary_kiln'],
    description: 'A large ocean-going sailing ship built to cross the open sea.',
    science:
      'Sails act like wings: wind flowing over the curved cloth creates lift. The keel resists sideways drift so the ship can sail across or even into the wind.',
    cost: { wood: 5, steel: 3, copper_ore: 2 },
    boost: { shells: 2 },
    milestone: true,
    funFact:
      "A ship's keel works like an underwater wing: the same lift that drives sails lets a well-designed sailing ship sail within about 40° of the wind.",
  },
  {
    id: 'scopolamine',
    name: 'Scopolamine',
    emoji: '🌸',
    era: 'medicine',
    prerequisites: ['lab_glassware'],
    description:
      'A plant-derived drug that blocks parts of the nervous system, causing drowsiness and memory loss.',
    science:
      'Scopolamine is a tropane alkaloid that blocks muscarinic acetylcholine receptors. It can be extracted from nightshade plants such as Datura with acid–base extraction.',
    cost: { glass: 4, charcoal: 1 },
  },
  {
    id: 'magnifying_glass',
    name: 'Magnifying Glass',
    emoji: '🔍',
    era: 'optics',
    prerequisites: ['lens'],
    description:
      'A hand-held convex lens that makes small things look bigger – handy for inspecting ores, insects and fine work.',
    science:
      'A convex lens bends light rays towards each other. When an object sits inside the focal length, the eye sees an enlarged, upright virtual image; a 25 cm focal length gives about 2× magnification.',
    cost: { glass: 5, wood: 2 },
  },
  {
    id: 'chloroacetone',
    name: 'Chloroacetone (Tear Gas)',
    emoji: '😢',
    era: 'chemistry',
    prerequisites: ['acetic_acid', 'lime', 'electrolyzer'],
    description:
      'A choking, eye-stinging liquid that disperses as a vapour – a crude tear gas used to drive people back without lasting harm.',
    science:
      'Heating calcium acetate (from vinegar and lime) gives acetone by dry distillation. Chlorine gas from brine electrolysis then substitutes a hydrogen to form ClCH₂COCH₃, which attacks pain receptors in the eyes and airways.',
    cost: { charcoal: 3, power: 2, copper_ore: 1 },
  },
  {
    id: 'skatole',
    name: 'Skatole',
    emoji: '💩',
    era: 'chemistry',
    prerequisites: ['lab_glassware'],
    description:
      'An organic compound famous for its foul smell – yet in tiny traces it adds warm depth to floral perfumes.',
    science:
      'Skatole (3-methylindole) forms when gut bacteria break down the amino acid tryptophan. Odour is concentration-dependent: highly diluted, it smells sweet and is naturally present in jasmine and orange blossom.',
    cost: { charcoal: 3, glass: 2, clay: 1 },
  },
  {
    id: 'shampoo',
    name: 'Shampoo & Conditioner',
    emoji: '🧴',
    era: 'chemistry',
    prerequisites: ['soap', 'sodium_hydroxide', 'sulfuric_acid'],
    description:
      'A gentle lathering hair cleanser paired with a smoothing rinse that leaves hair soft and untangled.',
    science:
      'Shampoo uses surfactants such as sulfated fatty alcohols, made by reacting plant oils with sulfuric acid then neutralising with alkali; they trap grease in micelles. An acidic rinse closes the overlapping keratin scales of the hair shaft.',
    cost: { shells: 3, sulfur: 2 },
  },
  {
    id: 'foundation',
    name: 'Foundation Makeup',
    emoji: '💄',
    era: 'chemistry',
    prerequisites: ['lime'],
    description:
      'A tinted face powder that evens out skin tone, blended from white, yellow and red mineral pigments.',
    science:
      'White bases such as chalk or lime scatter light to hide blemishes, while iron oxides supply yellow and red tints. Fine grinding matters: smaller particles cover more evenly and adhere better to skin oils.',
    cost: { clay: 3, shells: 2 },
  },
  {
    id: 'perfume_lipstick',
    name: 'Perfume & Lipstick',
    emoji: '💋',
    era: 'chemistry',
    prerequisites: ['distillation', 'beeswax'],
    description:
      'Scented oils and a coloured wax stick for the lips – everyday cosmetics rebuilt from plant extracts and beeswax.',
    science:
      'Steam distillation carries volatile aromatic oils out of petals and peel, which are then dissolved in alcohol. Lipstick is a pigment dispersed in wax and oil; beeswax melts around 62–64 °C, so it stays firm yet glides on warm lips.',
    cost: { wood: 3, clay: 2 },
  },
  {
    id: 'crystal_radio',
    name: 'Crystal Radio Earpiece',
    emoji: '🎧',
    era: 'communication',
    prerequisites: ['galena', 'wire', 'rochelle_salt'],
    description:
      'A battery-free radio receiver small enough to tuck into an ear, powered only by the incoming radio waves.',
    science:
      "A coil and capacitor resonate at one station's frequency. A galena crystal touching a fine wire acts as a diode, rectifying the signal so the audio envelope remains; a piezoelectric Rochelle salt crystal turns that tiny current into sound.",
    cost: { stone: 4, copper_ore: 2 },
  },
  {
    id: 'motor',
    name: 'Electric Motor',
    emoji: '🔄',
    era: 'electricity',
    prerequisites: ['magnet', 'wire', 'battery'],
    description:
      'A device that turns electric current into spinning motion, enough to drive small wheeled toys and machines.',
    science:
      'A current-carrying coil in a magnetic field feels a force (the Lorentz force). A commutator flips the current every half-turn so the torque always pushes the same way, keeping the rotor spinning.',
    cost: { copper_ore: 4, iron_ore: 3, power: 2 },
    boost: { wood: 2, stone: 1 },
  },
  {
    id: 'plaster',
    name: 'Plaster of Paris',
    emoji: '🧱',
    era: 'chemistry',
    prerequisites: ['lime', 'sulfuric_acid'],
    description:
      'A white powder that sets rock-hard after mixing with water – useful for casts, moulds and, expanding as it sets, even splitting things apart.',
    science:
      'Lime and sulfuric acid produce gypsum, CaSO₄·2H₂O. Heating it to about 150 °C drives off most water to give the hemihydrate; adding water reforms interlocking gypsum crystals that harden in minutes and expand slightly.',
    cost: { stone: 3, sulfur: 2 },
  },
  {
    id: 'platinum',
    name: 'Platinum',
    emoji: '⚪',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'A rare, dense, silvery metal that resists corrosion and is a superb catalyst for chemical reactions.',
    science:
      'Platinum melts at 1768 °C and barely oxidises, so it is usually found as native grains in river sands. Its surface lets gas molecules adsorb and break bonds easily, speeding reactions without being used up.',
    cost: { clay: 4, stone: 2 },
  },
  {
    id: 'ostwald_plant',
    name: 'Ostwald Nitric Acid Setup',
    emoji: '🏭',
    era: 'chemistry',
    prerequisites: ['ammonia', 'platinum'],
    description:
      'An apparatus that converts ammonia into nitric acid – the gateway to fertilisers and explosives.',
    science:
      'In the Ostwald process, ammonia and air pass over hot platinum (about 850 °C) to form nitric oxide. This oxidises to NO₂, which dissolves in water to give HNO₃.',
    cost: { clay: 4, stone: 2, shells: 1 },
  },
  {
    id: 'air_pump',
    name: 'Air Pump',
    emoji: '💨',
    era: 'industry',
    prerequisites: ['steel'],
    description:
      'A hand-cranked piston pump that forces air into sealed metal tanks at high pressure.',
    science:
      'Each stroke draws air through an inlet valve, then compresses it and pushes it past a one-way outlet valve. Compression heats the gas, so multi-stage pumps cool air between stages to reach high pressures efficiently.',
    cost: { stone: 1, steel: 4 },
  },
  {
    id: 'oxygen_tank',
    name: 'Compressed-Air Tank',
    emoji: '🤿',
    era: 'industry',
    prerequisites: ['air_pump'],
    description:
      'A sealed steel cylinder of highly compressed air that lets a person breathe underwater or in smoke for several minutes.',
    science:
      "By Boyle's law, gas at 50 atm takes up 1/50 of its normal volume. A person breathes roughly 10–20 litres of air per minute, so the tank's wall strength sets how long the supply lasts.",
    cost: { steel: 4 },
    boost: { shells: 2 },
  },
  {
    id: 'propeller_blade',
    name: 'Propeller Blades',
    emoji: '🪶',
    era: 'aerospace',
    prerequisites: ['phenolic_resin'],
    description:
      'Light, stiff blades shaped to push air, made by coating natural feathers in a hard resin.',
    science:
      'A spinning blade is a rotating wing: its angled, curved profile accelerates air downwards, and the reaction force produces thrust. Resin coating adds stiffness so the blades keep their shape at high rotation speeds.',
    cost: { wood: 4, charcoal: 2 },
  },
  {
    id: 'ball_bearings',
    name: 'Ball Bearings',
    emoji: '⚪',
    era: 'industry',
    prerequisites: ['steel', 'lathe'],
    description:
      'Hard, perfectly round steel balls that let shafts and wheels spin with very little friction.',
    science:
      'Rolling contact wastes far less energy than sliding. Bearing balls are rough-formed, hardened by quenching, then ground and lapped against each other until their diameters match to within a few micrometres.',
    cost: { steel: 5, stone: 1 },
    boost: { stone: 1 },
  },
  {
    id: 'drone_1',
    name: 'Drone (Level 1)',
    emoji: '🚁',
    era: 'aerospace',
    prerequisites: ['motor', 'propeller_blade', 'ball_bearings'],
    description:
      'A small motor-driven flying machine – the first unstabilised attempt at remote aerial scouting.',
    science:
      "A rotor must produce thrust exceeding the craft's weight. With only one rotor, the motor's torque also spins the body the opposite way, so early designs are hard to keep steady without counter-rotation or control surfaces.",
    cost: { copper_ore: 4, power: 3, iron_ore: 2 },
  },
  {
    id: 'potentiometer',
    name: 'Potentiometer',
    emoji: '🎚️',
    era: 'electricity',
    prerequisites: ['wire'],
    description:
      'A variable resistor with a sliding contact, used to dial voltage up or down smoothly.',
    science:
      'Resistance rises with the length of wire the current must travel. Moving a wiper along a resistive coil taps off a chosen fraction of the total voltage – a simple voltage divider.',
    cost: { charcoal: 4, wood: 2, clay: 1 },
  },
  {
    id: 'drone_2',
    name: 'Drone (Level 2–3)',
    emoji: '🚁',
    era: 'aerospace',
    prerequisites: ['drone_1', 'potentiometer'],
    description:
      'An improved drone with extra rotors and individual speed controls, making flight steerable and stable.',
    science:
      'Multirotors pair clockwise and anticlockwise rotors so their torques cancel. Changing the relative speed of each rotor tilts the craft to move, or yaws it by unbalancing the torques.',
    cost: { power: 4, copper_ore: 3 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'folding_weapon',
    name: 'Folding Polearm',
    emoji: '🔱',
    era: 'metallurgy',
    prerequisites: ['steel'],
    description:
      'A hinged steel polearm that collapses into a short, concealable bundle and snaps out to full length.',
    science:
      'Folding designs rely on hinges and locking pins that carry bending loads. Hardened, tempered steel combines toughness at the joints with a sharp, hard edge.',
    cost: { steel: 5, wood: 2 },
  },
  {
    id: 'pistol',
    name: 'Revolver Pistol',
    emoji: '🔫',
    era: 'industry',
    prerequisites: ['steel', 'gunpowder'],
    description:
      'A hand-held firearm with a rotating cylinder that holds several rounds ready to fire.',
    science:
      "Burning gunpowder releases hot gas that drives the bullet down the barrel. A revolver's cylinder indexes each chamber in line with the barrel; spiral rifling spins the bullet for stable flight.",
    cost: { sulfur: 2, steel: 4 },
  },
  {
    id: 'carbon_wire',
    name: 'Carbon-Fibre Rope',
    emoji: '🪢',
    era: 'chemistry',
    prerequisites: ['tar'],
    description: 'Strong, heat-resistant fibres spun from coal-tar pitch and twisted into rope.',
    science:
      'Pitch is melt-spun into fibres, oxidised in air around 250–300 °C to stop them melting, then carbonised above 1000 °C. The carbon atoms align into graphite-like sheets along the fibre, giving great tensile strength.',
    cost: { charcoal: 4, wood: 1 },
  },
  {
    id: 'dry_lubricant',
    name: 'Graphite Dry Lubricant',
    emoji: '⬛',
    era: 'chemistry',
    prerequisites: ['charcoal', 'distillation'],
    description:
      'A graphite powder suspension that coats parts and lets them slide smoothly without oil or grease.',
    science:
      "Graphite's carbon atoms form flat hexagonal sheets held together only by weak van der Waals forces. The sheets slip easily over one another; alcohol simply carries the powder and then evaporates.",
    cost: { charcoal: 4, clay: 1 },
    boost: { stone: 1 },
  },
  {
    id: 'petrification_device',
    name: 'Petrification Device (Medusa)',
    emoji: '🪨',
    era: 'endgame',
    prerequisites: [],
    description:
      'A fictional device that turns living beings to stone – the mystery at the heart of the story. No real technology can do this.',
    science:
      'Fictional effect. Real biology has adjacent ideas: some animals survive in suspended states (e.g. tardigrade cryptobiosis), and natural fossilisation slowly replaces tissue with minerals like silica or calcite over thousands of years.',
    cost: { stone: 4, shells: 1 },
    fictional: true,
  },
  {
    id: 'parabolic_antenna',
    name: 'Parabolic Antenna',
    emoji: '📡',
    era: 'communication',
    prerequisites: ['radio', 'copper'],
    description:
      'A dish-shaped reflector that gathers faint radio waves and focuses them on a single receiver.',
    science:
      'A paraboloid reflects all waves arriving parallel to its axis to one focal point. Gain grows with dish diameter relative to wavelength, so bigger dishes pick up weaker, more distant signals.',
    cost: { iron_ore: 4, wood: 1 },
  },
  {
    id: 'construction_crane',
    name: 'Construction Crane',
    emoji: '🏗️',
    era: 'industry',
    prerequisites: ['pulley', 'steel'],
    description:
      'A tall boom crane using pulleys and counterweights to lift heavy building materials.',
    science:
      "Each extra rope strand in a pulley block shares the load, trading pulling distance for force. A counterweight balances the boom's turning moment so the crane does not tip over.",
    cost: { steel: 4, wood: 2, stone: 1 },
    boost: { stone: 2 },
  },
  {
    id: 'windmill',
    name: 'Windmill',
    emoji: '🌬️',
    era: 'industry',
    prerequisites: ['gear'],
    description:
      'A wind-powered machine that turns sails to grind grain, pump water or drive a generator.',
    science:
      'Sails act like angled wings, turning moving air into rotation. Power rises with the cube of wind speed; gears step the slow sail shaft up or redirect it to millstones or pumps.',
    cost: { wood: 4, stone: 2, iron_ore: 1 },
    boost: { clay: 2 },
  },
  {
    id: 'zeolite',
    name: 'Zeolite Desiccant',
    emoji: '🧂',
    era: 'chemistry',
    prerequisites: ['stone_tools'],
    description: 'A porous natural mineral that soaks up moisture, used to keep things dry.',
    science:
      'Zeolites are aluminosilicates riddled with molecular-sized channels. Water molecules are drawn into these cages and held by electrostatic forces; heating to about 200–300 °C drives the water out for reuse.',
    cost: { stone: 4, clay: 1 },
  },
  {
    id: 'hygrometer',
    name: 'Hygrometer',
    emoji: '💧',
    era: 'chemistry',
    prerequisites: ['lab_glassware'],
    description: 'An instrument that measures how much moisture is in the air.',
    science:
      'A wet-and-dry bulb hygrometer compares two thermometers: evaporation cools the wet one, and the drier the air, the bigger the gap. Hair hygrometers instead use hair that lengthens in humid air.',
    cost: { glass: 3, wood: 2 },
  },
  {
    id: 'fireworks',
    name: 'Fireworks',
    emoji: '🎆',
    era: 'chemistry',
    prerequisites: ['gunpowder', 'paper'],
    description:
      'Colourful aerial explosions for celebration and remembrance, packed in paper shells.',
    science:
      'A gunpowder charge lifts the shell, and a timed fuse ignites a burst charge that scatters pellets called stars. Metal salts colour the flames: strontium red, barium green, copper blue, sodium yellow.',
    cost: { sulfur: 3, charcoal: 2, clay: 1 },
  },
  {
    id: 'planetarium',
    name: 'Planetarium Globe Hut',
    emoji: '🌐',
    era: 'aerospace',
    prerequisites: ['telescope'],
    description: 'A small hut housing a hand-made globe, used to model the Earth and sky.',
    science:
      'Globes avoid the distortions of flat maps because they preserve both shape and area. Planetariums model the celestial sphere – the apparent dome on which stars rotate once a sidereal day (about 23 h 56 min).',
    cost: { clay: 4, wood: 2, glass: 1 },
  },
  {
    id: 'voice_recorder',
    name: 'Phonograph Cylinder Recorder',
    emoji: '📼',
    era: 'communication',
    prerequisites: ['record_player', 'beeswax'],
    description:
      'A sound recorder that scratches sound waves as a groove into a rotating wax cylinder.',
    science:
      'Sound vibrates a thin diaphragm attached to a stylus, which cuts a groove of varying depth into soft wax. On playback, the stylus follows the groove and shakes the diaphragm to recreate the sound.',
    cost: { wood: 4, glass: 2, iron_ore: 1 },
  },
  {
    id: 'witherite',
    name: 'Witherite (Barium Carbonate)',
    emoji: '🪨',
    era: 'chemistry',
    prerequisites: ['stone_tools'],
    description:
      'A heavy barium carbonate mineral, used to neutralise leftover acid in food chemistry.',
    science:
      'BaCO₃ reacts with sulfuric acid to form barium sulfate, which is so insoluble it settles out, plus water and CO₂. This removes the acid without leaving dissolved barium – though raw witherite itself is toxic.',
    cost: { stone: 4 },
  },
  {
    id: 'gum_syrup',
    name: 'Gum Syrup',
    emoji: '🍯',
    era: 'agriculture',
    prerequisites: ['wheat', 'sulfuric_acid', 'witherite'],
    description:
      'A sweet syrup made by breaking down wheat starch into sugar – the base for many drinks.',
    science:
      'Boiling starch with a little acid hydrolyses its long glucose chains into glucose. Adding barium carbonate neutralises the acid as insoluble barium sulfate, which is filtered off.',
    cost: { sulfur: 3, wood: 2, clay: 1 },
  },
  {
    id: 'yogurt',
    name: 'Yogurt',
    emoji: '🥛',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description: 'Thickened, tangy milk produced by friendly bacteria.',
    science:
      'Lactic-acid bacteria ferment lactose into lactic acid. As the pH falls to about 4.5, the milk proteins (casein) unfold and link into a soft gel; warmth around 40–45 °C speeds this up.',
    cost: { clay: 3 },
  },
  {
    id: 'calpico',
    name: 'Lactic Acid Soda',
    emoji: '🥛',
    era: 'agriculture',
    prerequisites: ['yogurt', 'gum_syrup'],
    description: 'A refreshing sweet-and-sour drink of strained yogurt, syrup and citrus.',
    science:
      'Lactic acid gives the tang, balanced by sugar. Because milk proteins clump in acid, the drink must be mixed carefully – stabilisers or straining keep it smooth rather than curdled.',
    cost: { clay: 3, sulfur: 1 },
  },
  {
    id: 'wort',
    name: 'Wort',
    emoji: '🍺',
    era: 'agriculture',
    prerequisites: ['wheat'],
    description: 'The sugary liquid extracted from malted grain, ready to be fermented into beer.',
    science:
      'Malting sprouts grain to activate amylase enzymes. In mashing, warm water around 62–72 °C lets the enzymes chop starch into fermentable sugars like maltose, which are then drained off.',
    cost: { wood: 3, stone: 2 },
  },
  {
    id: 'beer',
    name: 'Beer',
    emoji: '🍺',
    era: 'agriculture',
    prerequisites: ['wort'],
    description: 'A fizzy, mildly alcoholic drink brewed from wort, hops and yeast.',
    science:
      'Yeast converts sugars into ethanol and carbon dioxide. Hops add bitterness and act as a preservative because their acids inhibit many bacteria.',
    cost: { clay: 4, wood: 2 },
  },
  {
    id: 'matcha_beer',
    name: 'Matcha Beer',
    emoji: '🍵',
    era: 'agriculture',
    prerequisites: ['beer'],
    description:
      'Beer blended with finely ground green tea, giving it a vivid green colour and grassy flavour.',
    science:
      'Matcha is shade-grown tea leaf ground to a powder. Shading boosts chlorophyll and the amino acid L-theanine; the powder is suspended rather than dissolved, so it slowly settles.',
    cost: { stone: 3, clay: 2 },
  },
  {
    id: 'two_side_sunshine',
    name: 'Two-Side Sunshine',
    emoji: '🍹',
    era: 'agriculture',
    prerequisites: ['gum_syrup'],
    description: 'A layered, sunny-coloured mocktail served at a science-themed bar.',
    science:
      'Liquids with more dissolved sugar are denser, so pouring the sweetest layer first and the lightest last – slowly over a spoon – keeps the colours stacked rather than mixing.',
    cost: { clay: 3, sulfur: 1 },
  },
  {
    id: 'grenadine_tonic',
    name: 'Grenadine & Tonic',
    emoji: '🍹',
    era: 'agriculture',
    prerequisites: ['gum_syrup', 'carbonated_water'],
    description: 'A red pomegranate syrup topped with fizzy, bitter tonic water.',
    science:
      "Tonic's fizz is CO₂ dissolved under pressure, forming carbonic acid. Its bitterness traditionally comes from quinine, which glows blue under ultraviolet light.",
    cost: { glass: 3, shells: 2, sulfur: 1 },
  },
  {
    id: 'piquant_cinderella',
    name: 'Piquant Cinderella',
    emoji: '🍹',
    era: 'agriculture',
    prerequisites: ['gum_syrup'],
    description: 'A fruity mocktail with a peppery, spicy kick.',
    science:
      'Spicy heat comes from compounds such as capsaicin or piperine, which trigger the TRPV1 heat receptors on the tongue – the same ones that sense real burning heat.',
    cost: { wood: 3, shells: 1 },
  },
  {
    id: 'spicy_cola',
    name: 'Spicy Cola',
    emoji: '🥤',
    era: 'agriculture',
    prerequisites: ['cola'],
    description: 'Cola given an extra fiery kick of spice.',
    science:
      'Cola blends sugar, acid and spice oils such as cinnamon and citrus. Cinnamaldehyde and capsaicin activate nerve channels that sense heat, while carbonation adds a mild tingle through carbonic acid.',
    cost: { shells: 3, glass: 2, charcoal: 1 },
  },
  {
    id: 'tea_latte',
    name: 'Three-Layer Tea Latte',
    emoji: '🧋',
    era: 'agriculture',
    prerequisites: ['gum_syrup', 'goat_butter'],
    description: 'A drink of tea, milk and syrup stacked in three distinct layers.',
    science:
      'Layers form because each liquid has a different density: sugary syrup is heaviest, milk in the middle, and tea lightest. Fat and dissolved solids raise density, and pouring gently prevents mixing.',
    cost: { wood: 3, clay: 2 },
  },
  {
    id: 'calcite',
    name: 'Calcite Sunstone',
    emoji: '🔷',
    era: 'optics',
    prerequisites: ['stone_tools'],
    description:
      'A clear mineral crystal that shows a double image – reputed to help navigators find the sun on cloudy days.',
    science:
      'Calcite is birefringent: light splits into two rays polarised at right angles with different speeds. Rotating it reveals the polarisation pattern of skylight, which points towards the hidden sun.',
    cost: { stone: 4, shells: 2 },
  },
  {
    id: 'gator_burger',
    name: 'Gator Burger',
    emoji: '🍔',
    era: 'agriculture',
    prerequisites: ['bread'],
    description: 'A giant hamburger made with alligator meat patties.',
    science:
      'Searing meat above about 140 °C triggers the Maillard reaction between amino acids and sugars, creating browned flavour compounds. Alligator meat is lean and high in protein, similar to chicken.',
    cost: { charcoal: 3, iron_ore: 2, stone: 1 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'calcium_carbide',
    name: 'Calcium Carbide & Acetylene',
    emoji: '💨',
    era: 'chemistry',
    prerequisites: ['lime', 'charcoal', 'hydro_plant'],
    description:
      'A grey solid that releases flammable acetylene gas when wetted – a fuel for lamps and welding torches.',
    science:
      'Lime and carbon heated in an electric arc furnace near 2000 °C form CaC₂. With water it gives acetylene (C₂H₂) and slaked lime; burnt with oxygen, acetylene reaches about 3100 °C.',
    cost: { shells: 4, charcoal: 3, copper_ore: 1 },
    boost: { copper_ore: 1, iron_ore: 1 },
  },
  {
    id: 'war_table',
    name: 'War Table',
    emoji: '🗺️',
    era: 'communication',
    prerequisites: ['stone_tools'],
    description: 'A tabletop map with tiles and figures for planning strategy and troop movements.',
    science:
      'Physical models help people reason about space and time together – the basis of wargaming, used by military planners since the 19th century to test plans before committing to them.',
    cost: { wood: 4, clay: 2, stone: 1 },
  },
  {
    id: 'ice_cream',
    name: 'Ice Cream',
    emoji: '🍦',
    era: 'agriculture',
    prerequisites: ['sugar_crystals', 'salt', 'electrolyzer'],
    description:
      'A sweet frozen dessert flavoured with homemade vanilla, cooled using salt and ice.',
    science:
      'Salt lowers the freezing point of ice water to below −10 °C, chilling the cream fast. Stirring keeps ice crystals tiny. Vanillin can be made by oxidising plant compounds with ozone from an electrical discharge.',
    cost: { salt: 4, copper_ore: 2, power: 1 },
  },
  {
    id: 'dilatant_armor',
    name: 'Dilatant Body Armour',
    emoji: '🦺',
    era: 'industry',
    prerequisites: ['woven_cloth'],
    description:
      'Flexible body armour filled with a fluid that turns stiff the instant it is struck.',
    science:
      "A dense suspension like starch in water is a shear-thickening (dilatant) fluid. Under sudden force, particles jam together and can't flow past each other, so the mixture resists like a solid.",
    cost: { wood: 4, clay: 2 },
  },
  {
    id: 'drill',
    name: 'Tunnelling Drill',
    emoji: '🌀',
    era: 'industry',
    prerequisites: ['steel', 'steam_engine'],
    description: 'A steam-powered digging machine for boring tunnels quickly through earth.',
    science:
      'A rotating cutting head breaks up soil and rock while a screw or conveyor carries debris back. Steam power supplies torque continuously, and hardened steel teeth resist abrasion.',
    cost: { steel: 4, iron_ore: 2, charcoal: 1 },
    boost: { stone: 2, iron_ore: 1 },
  },
  {
    id: 'stethoscope',
    name: 'Stethoscope',
    emoji: '🩺',
    era: 'medicine',
    prerequisites: ['copper_tube'],
    description:
      "A listening tube that carries the sounds of the heart and lungs to a doctor's ears.",
    science:
      "A chest piece's thin diaphragm picks up vibrations, and the enclosed tube channels sound without spreading it out. The first stethoscope (1816) was just a rolled paper tube.",
    cost: { copper_ore: 4 },
  },
  {
    id: 'syringe',
    name: 'Syringe',
    emoji: '💉',
    era: 'medicine',
    prerequisites: ['glass', 'medical_needle'],
    description:
      'A glass barrel and plunger with a needle for injecting medicine or drawing fluid.',
    science:
      'Pulling the plunger lowers pressure in the barrel, so atmospheric pressure pushes fluid in; pushing it raises pressure to force fluid out. Glass is inert and can be sterilised by boiling.',
    cost: { glass: 4, steel: 2 },
  },
  {
    id: 'aircraft',
    name: 'Propeller Aircraft',
    emoji: '🛩️',
    era: 'aerospace',
    prerequisites: ['engine', 'propeller_blade', 'steel'],
    description:
      'A propeller-driven aeroplane, repaired and made flightworthy to scout from the sky.',
    science:
      'Wings are angled and curved so air moving over them is deflected downwards, producing lift. A piston engine turns the propeller for thrust; flight needs lift greater than weight and thrust greater than drag.',
    cost: { steel: 4, iron_ore: 2, copper_ore: 2 },
    boost: { copper_ore: 1, iron_ore: 1 },
    milestone: true,
    funFact:
      "The Wright brothers' first powered flight in 1903 lasted 12 seconds and covered 37 m – shorter than the wingspan of a modern jumbo jet.",
  },
  {
    id: 'aircraft_carrier',
    name: 'Aircraft Carrier',
    emoji: '🚢',
    era: 'transport',
    prerequisites: ['perseus', 'aircraft'],
    description:
      'A large ship refitted with a flat deck and catapult so planes can take off at sea.',
    science:
      "A catapult accelerates the plane to flying speed over a short deck. Heading into the wind adds the ship's speed and wind speed to the airflow over the wings, cutting the distance needed.",
    cost: { steel: 5, iron_ore: 3, power: 2 },
  },
  {
    id: 'wheelbarrow',
    name: 'Wheelbarrow',
    emoji: '🛒',
    era: 'stone',
    prerequisites: ['pulley'],
    description: 'A one-wheeled cart for carrying heavy loads with little effort.',
    science:
      'A wheelbarrow is a second-class lever: the wheel is the fulcrum, the load sits between it and the handles. The person lifts only part of the weight while the wheel carries the rest.',
    cost: { wood: 4, stone: 1 },
    boost: { stone: 2, clay: 1 },
  },
  {
    id: 'castor_oil',
    name: 'Castor Bean Oil Fuel',
    emoji: '🫘',
    era: 'industry',
    prerequisites: ['engine'],
    description: 'An engine fuel and lubricant pressed from castor beans.',
    science:
      'Castor oil is mostly ricinolein, a fatty acid with a hydroxyl group that makes it unusually sticky and stable at high temperature. It was used in early aero engines. The raw seeds contain the toxin ricin.',
    cost: { wood: 4, steel: 1 },
  },
  {
    id: 'rocket_sled',
    name: 'Rocket Sled',
    emoji: '🛷',
    era: 'aerospace',
    prerequisites: ['rails', 'dynamite'],
    description: 'A rail-guided sled shoved forward by an explosive burst for a rapid getaway.',
    science:
      "Newton's third law: hot gas expelled backwards pushes the sled forwards. Rails reduce friction and keep the sled on course, so the impulse goes into speed rather than tumbling.",
    cost: { sulfur: 4, steel: 3 },
  },
  {
    id: 'captured_steamship',
    name: 'Captured Steamship',
    emoji: '🚢',
    era: 'transport',
    prerequisites: ['motorboat'],
    description: 'A steam-powered vessel seized from an enemy riverside stronghold.',
    science:
      'A boiler turns water into steam, which drives pistons or a turbine connected to a paddle wheel or screw propeller. Coal or wood fires the boiler, producing pressures of several atmospheres.',
    cost: { iron_ore: 4, charcoal: 3 },
  },
  {
    id: 'super_bubbles',
    name: 'Giant Soap Bubbles',
    emoji: '🫧',
    era: 'chemistry',
    prerequisites: ['soap_bubbles'],
    description: 'Huge soap bubbles used to model how a spreading, spherical wave expands.',
    science:
      "Soap lowers water's surface tension, and additives such as glycerine or long polymers slow evaporation and thinning. Surface tension pulls each film into a sphere, the shape with the smallest surface for its volume.",
    cost: { shells: 3, wood: 1 },
  },
  {
    id: 'spinnaker',
    name: 'Spinnaker Sail',
    emoji: '⛵',
    era: 'transport',
    prerequisites: ['woven_cloth', 'perseus'],
    description:
      'A large, balloon-shaped triangular sail flown from the front of a ship for downwind speed.',
    science:
      "A spinnaker catches wind from behind, acting more like a parachute than a wing. Its broad, curved surface traps air and converts the wind's momentum into forward thrust.",
    cost: { wood: 4, iron_ore: 1 },
  },
  {
    id: 'decoy_ship',
    name: 'Radar Decoy Ship',
    emoji: '🚢',
    era: 'transport',
    prerequisites: ['radar', 'motorboat'],
    description:
      'A boat dressed up with reflectors so it looks like a much bigger target on enemy radar.',
    science:
      'Radar sees objects that reflect radio waves back to the source. Corner reflectors – three flat metal plates at right angles – bounce waves straight back, making a small craft appear huge.',
    cost: { copper_ore: 4, glass: 2, power: 1 },
  },
  {
    id: 'rubber',
    name: 'Vulcanised Rubber',
    emoji: '⚫',
    era: 'chemistry',
    prerequisites: ['sulfur', 'acetic_acid'],
    description:
      'Tough, elastic rubber made by cooking tree latex with sulfur – the basis for tyres, balls and boots.',
    science:
      'Acid coagulates latex into raw rubber. Heating it with sulfur at about 140–160 °C forms sulfur cross-links between the polymer chains, so it springs back instead of turning sticky or brittle.',
    cost: { wood: 4, sulfur: 2 },
    boost: { rubber: 2 },
  },
  {
    id: 'tires',
    name: 'Pneumatic Tyres',
    emoji: '🛞',
    era: 'transport',
    prerequisites: ['rubber', 'charcoal', 'woven_cloth'],
    description:
      'Air-filled rubber tyres reinforced with cloth and carbon, giving vehicles a smooth, grippy ride.',
    science:
      'Carbon black bonds to rubber chains, greatly increasing wear resistance. Cords of fabric or wire stiffen the casing, and pressurised air in the tube absorbs bumps.',
    cost: { rubber: 5, charcoal: 2, sulfur: 1 },
    boost: { wood: 1 },
  },
  {
    id: 'motorcycle',
    name: 'Motorcycle',
    emoji: '🏍️',
    era: 'transport',
    prerequisites: ['tires', 'engine'],
    description: 'A two-wheeled motor vehicle able to cross rough ground quickly.',
    science:
      'Spinning wheels act like gyroscopes and the steering geometry self-corrects, so the bike stays upright when moving. The engine drives the rear wheel via a chain.',
    cost: { steel: 4, rubber: 3 },
  },
  {
    id: 'fax_human',
    name: 'Human Fax Relay',
    emoji: '📠',
    era: 'communication',
    prerequisites: ['cell_phone'],
    description:
      'A system for sending a picture over the phone by reading it out as a grid of pixel values.',
    science:
      'Fax machines scan an image line by line, encoding each spot as dark or light, and send it as a signal. Reading coordinates aloud does the same: any picture can be rebuilt from a grid of pixels.',
    cost: { wood: 4, charcoal: 2, power: 1 },
  },
  {
    id: 'wristwatch',
    name: 'Radio Wristwatch',
    emoji: '⌚',
    era: 'communication',
    prerequisites: ['crystal_radio', 'copper_coil_spring'],
    description: 'A wrist-worn timepiece that also contains a tiny radio receiver.',
    science:
      'A wound spring stores energy that drives gears through an escapement, which releases it in regular ticks. A crystal radio detector inside could convert broadcast signals into sound.',
    cost: { copper_ore: 4, stone: 2 },
  },
  {
    id: 'watchmaker_loupe',
    name: "Watchmaker's Loupe",
    emoji: '🔍',
    era: 'optics',
    prerequisites: ['magnifying_glass'],
    description:
      'A small magnifier worn over one eye, used to see the tiny parts of watches and gems.',
    science:
      'A loupe is a short-focus convex lens. Magnification ≈ 25 cm ÷ focal length, so a 2.5 cm lens gives roughly 10×. It frees both hands for delicate work.',
    cost: { glass: 5, clay: 1 },
  },
  {
    id: 'ropeway',
    name: 'Ropeway',
    emoji: '🚡',
    era: 'transport',
    prerequisites: ['pulley', 'steel'],
    description:
      'A cable system on pulleys that carries people and cargo across valleys and rough terrain.',
    science:
      'A taut cable between towers supports loads, while pulleys reduce friction as carriers move. The cable sags under weight, forming a curve, so tension must be balanced to keep it safe.',
    cost: { steel: 4, stone: 2 },
    boost: { stone: 2, wood: 1 },
  },
  {
    id: 'tin_can_phone',
    name: 'Tin-Can Telephone',
    emoji: '🥫',
    era: 'communication',
    prerequisites: ['rope', 'pottery'],
    description: 'Two containers joined by a taut string so voices can be heard at the other end.',
    science:
      'Sound vibrates the base of one cup, and the vibrations travel along the tight string as longitudinal waves. The other cup acts as a sounding board, turning them back into sound in air.',
    cost: { clay: 4, wood: 2 },
  },
  {
    id: 'rubber_boots',
    name: 'Rubber Boots',
    emoji: '🥾',
    era: 'industry',
    prerequisites: ['rubber'],
    description:
      'Knee-high waterproof boots that keep feet dry and shield the legs from biting insects and leeches in wet jungle.',
    science:
      'Natural rubber is a polymer of isoprene tapped as latex. Vulcanising it by heating with a few per cent sulfur at around 140 °C cross-links the chains, so the boots stay flexible and watertight instead of turning sticky in the heat.',
    cost: { rubber: 4, sulfur: 1 },
    boost: { wood: 1 },
  },
  {
    id: 'animal_repellent',
    name: 'Animal Repellent',
    emoji: '🐜',
    era: 'medicine',
    prerequisites: ['distillation'],
    description:
      'A skin lotion whose sharp smell discourages insects and wild animals from coming close in dense rainforest.',
    science:
      'Many ants defend themselves with formic acid (HCOOH) and pungent alarm pheromones. Soaking them in ethanol extracts these volatile compounds; on the skin the evaporating mixture releases an odour that animals link with danger.',
    cost: { wood: 3, clay: 2 },
  },
  {
    id: 'brass_knuckles',
    name: 'Brass Knuckles',
    emoji: '👊',
    era: 'metallurgy',
    prerequisites: ['copper', 'chalcopyrite'],
    description:
      'A metal grip worn across the fingers that focuses a punch onto a small, hard striking point – in the story, aimed at cracking the fictional petrifying devices.',
    science:
      'Brass is a copper–zinc alloy, harder than pure copper because zinc atoms distort the crystal lattice and block dislocation slip. Concentrating force onto a tiny area raises the pressure enough to fracture brittle objects.',
    cost: { copper_ore: 5, charcoal: 2 },
  },
  {
    id: 'stealth_ship',
    name: 'Stealth Vessel',
    emoji: '🚢',
    era: 'transport',
    prerequisites: ['radar', 'steel'],
    description:
      'A vessel built from flat, sharply angled hull panels that deflect radar pulses so it barely shows up on screens.',
    science:
      "Radar sees echoes of radio waves. Tilted flat facets reflect them like mirrors away from the transmitter, shrinking the radar cross-section, and absorbent coatings turn leftover energy into heat. The story's extra cloaking from petrifying devices is fictional.",
    cost: { steel: 5, power: 2 },
  },
  {
    id: 'diamond',
    name: 'Synthetic Diamond',
    emoji: '💎',
    era: 'chemistry',
    prerequisites: ['methanol', 'tungsten_filament'],
    description:
      'Tiny laboratory-grown diamonds, hard enough to grind and shape gemstones and other tough materials.',
    science:
      'In chemical vapour deposition, a filament heated above about 2,000 °C cracks methanol or methane vapour at low pressure into carbon radicals and atomic hydrogen. Carbon builds up as diamond on a hot surface while the hydrogen etches away softer graphite.',
    cost: { charcoal: 4, power: 3, iron_ore: 2 },
    boost: { stone: 2, iron_ore: 1 },
  },
  {
    id: 'elevator',
    name: 'Elevator',
    emoji: '🛗',
    era: 'transport',
    prerequisites: ['ropeway'],
    description:
      'A cab hauled up and down a vertical shaft by cable, carrying people and cargo between levels.',
    science:
      'The cable runs over a pulley to a counterweight roughly equal to the cab plus half its load, so the motor only lifts the difference. A speed governor triggers brakes that clamp the guide rails if the cab ever falls too fast.',
    cost: { steel: 4, iron_ore: 2 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'tripwire_trap',
    name: 'Sound-Playback Tripwire',
    emoji: '🪤',
    era: 'communication',
    prerequisites: ['voice_recorder', 'vacuum_tube', 'speaker'],
    description:
      'A hidden wire that, when tugged, closes a circuit and plays a recorded voice through a loudspeaker to startle intruders.',
    science:
      'Closing the switch powers a motor that spins a recorded cylinder. A stylus tracing the groove moves a magnet near a coil, inducing a weak current; triode valves amplify it until a speaker cone can push air loudly enough to hear.',
    cost: { iron_ore: 4, glass: 2 },
  },
  {
    id: 'underwater_waterwheel',
    name: 'Submerged Water Wheel',
    emoji: '🎡',
    era: 'industry',
    prerequisites: ['water_wheel'],
    description:
      'A water wheel set entirely below the surface, turning a grindstone while staying hidden from view.',
    science:
      "The current's momentum pushes on the blades, so a submerged wheel behaves like a simple turbine. Power rises with the cube of flow speed, so a swift stream can drive a heavy grinding stone; sealed bearings keep the shaft turning freely.",
    cost: { wood: 4, stone: 2, iron_ore: 1 },
    boost: { stone: 1 },
  },
  {
    id: 'cart',
    name: 'Hand Cart',
    emoji: '🛒',
    era: 'transport',
    prerequisites: ['bamboo_wheels'],
    description: 'A two-wheeled hand cart for moving loads far too heavy to carry.',
    science:
      'Wheels swap sliding friction for much smaller rolling resistance, with the axle turning in a greased hub. With the load balanced over the axle, the handles act as a lever, so the pusher supports only a small share of the weight.',
    cost: { wood: 4, stone: 1 },
    boost: { stone: 2 },
  },
  {
    id: 'fish_trap',
    name: 'Woven Fish Trap',
    emoji: '🐟',
    era: 'stone',
    prerequisites: ['wicker_basket'],
    description:
      'A funnel-mouthed woven basket that lets fish swim in easily but makes it hard for them to get out.',
    science:
      'An inward-pointing funnel guides fish towards bait inside. Fish tend to follow walls rather than search for the narrow central opening, so they stay trapped. Springy plant fibres woven under tension hold the shape without snapping.',
    cost: { wood: 3 },
    boost: { shells: 2 },
  },
  {
    id: 'air_separation',
    name: 'Cryogenic Air Separation Unit',
    emoji: '❄️',
    era: 'chemistry',
    prerequisites: ['refrigerator', 'air_pump'],
    description:
      'A cryogenic plant that liquefies air and boils it apart into nitrogen, oxygen and argon.',
    science:
      'Compressed, pre-cooled air is expanded so it chills itself (the Joule–Thomson effect) until it liquefies. In a distillation column nitrogen (bp −196 °C) rises off first, argon (−186 °C) gathers mid-column and oxygen (−183 °C) collects at the bottom.',
    cost: { steel: 4, iron_ore: 2 },
    boost: { steel: 2 },
  },
  {
    id: 'argon',
    name: 'Argon',
    emoji: '🟪',
    era: 'chemistry',
    prerequisites: ['air_separation'],
    description:
      'A colourless, unreactive noble gas extracted from air, used to fill detectors and lamps and to shield hot metal.',
    science:
      'Argon makes up about 0.93% of air, nearly all of it produced by radioactive decay of potassium-40 in rocks. Its full outer electron shell means it almost never reacts, making it an ideal filling for tubes and welding shields.',
    cost: { steel: 3, iron_ore: 2 },
    boost: { steel: 1 },
  },
  {
    id: 'geiger_counter',
    name: 'Geiger Counter',
    emoji: '☢️',
    era: 'electricity',
    prerequisites: ['argon', 'vacuum_tube'],
    description:
      'A detector that clicks each time ionising radiation passes through it, handy for hunting radioactive minerals.',
    science:
      'A sealed tube of low-pressure argon has a thin central wire held several hundred volts above the outer wall. Radiation knocks an electron off a gas atom; it accelerates and frees others in an avalanche, giving a pulse that is amplified into a click.',
    cost: { glass: 4, steel: 2 },
    boost: { stone: 1 },
  },
  {
    id: 'ilmenite',
    name: 'Ilmenite (Titanium Ore)',
    emoji: '⚫',
    era: 'metallurgy',
    prerequisites: ['geiger_counter'],
    description:
      'A heavy black mineral, FeTiO₃, that is the chief ore of titanium for light, strong alloys.',
    science:
      'Ilmenite is iron titanium oxide. Titanium grips oxygen too tightly for ordinary smelting, so the oxide is turned into TiCl₄ with chlorine and carbon, then reduced by molten magnesium in the Kroll process.',
    cost: { stone: 4, steel: 2 },
    boost: { iron_ore: 1 },
  },
  {
    id: 'molybdenite',
    name: 'Molybdenite',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['geiger_counter'],
    description: 'A soft, lead-grey mineral, MoS₂, mined as the main source of molybdenum.',
    science:
      'Molybdenite is molybdenum disulfide, built of layers that slide like graphite. Roasting it in air gives MoO₃, which hydrogen reduces to the metal. Small amounts of molybdenum make steel tougher and more resistant to heat and corrosion.',
    cost: { stone: 4, copper_ore: 2 },
    boost: { copper_ore: 1 },
  },
  {
    id: 'chromite',
    name: 'Chromite',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['geiger_counter'],
    description: 'A dark, glossy oxide mineral, FeCr₂O₄, and the only commercial ore of chromium.',
    science:
      'Chromite is a spinel of iron(II) and chromium(III) oxides. Smelting it with carbon in an electric furnace produces ferrochrome, the iron–chromium alloy added to molten steel to make it stainless.',
    cost: { stone: 4, iron_ore: 2 },
  },
  {
    id: 'pyrochlore',
    name: 'Pyrochlore (Niobium Ore)',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['geiger_counter'],
    description:
      'A mineral rich in niobium, a metal prized for strengthening steels and superalloys.',
    science:
      'Pyrochlore is a complex niobium oxide that often hosts traces of uranium and thorium, so it can be mildly radioactive. In steel, niobium forms tiny carbide particles that pin grain boundaries, adding strength at well under 0.1%.',
    cost: { stone: 4, steel: 2 },
  },
  {
    id: 'nickel_ore',
    name: 'Nickel Ore',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['geiger_counter'],
    description:
      'Rock bearing nickel minerals, the starting point for alloys that resist heat and corrosion.',
    science:
      'Nickel occurs in sulfide ores such as pentlandite, (Fe,Ni)₉S₈, and in weathered laterite soils. The metal keeps a face-centred cubic crystal structure right up to its melting point of 1,455 °C, which makes its alloys tough when hot.',
    cost: { stone: 4, iron_ore: 2, copper_ore: 1 },
  },
  {
    id: 'stainless_steel',
    name: 'Stainless Steel',
    emoji: '🥄',
    era: 'metallurgy',
    prerequisites: ['steel', 'chromite'],
    description:
      'Steel containing at least about 11% chromium, so it resists rust and stays bright – ideal for tools and food cans.',
    science:
      'Chromium reacts with oxygen to form a film of Cr₂O₃ only a few nanometres thick. This passive layer seals the surface and re-forms if scratched, stopping the iron beneath from rusting. Nickel is often added for toughness.',
    cost: { steel: 5, iron_ore: 2, charcoal: 2 },
  },
  {
    id: 'mond_process',
    name: 'Mond Nickel Refinery',
    emoji: '🏭',
    era: 'metallurgy',
    prerequisites: ['nickel_ore', 'charcoal'],
    description:
      'A refinery that purifies nickel by turning it into a volatile gas and then back into metal.',
    science:
      'Carbon monoxide passed over impure nickel at about 50 °C forms gaseous nickel tetracarbonyl, Ni(CO)₄, leaving impurities behind. Heating the gas above roughly 200 °C splits it again, depositing very pure nickel and freeing CO for reuse.',
    cost: { steel: 4, charcoal: 3, copper_ore: 1 },
  },
  {
    id: 'gas_tank',
    name: 'Spherical Gas Tank',
    emoji: '🫧',
    era: 'industry',
    prerequisites: ['steel', 'dynamite'],
    description: 'A large spherical tank for storing fuel gas under pressure.',
    science:
      'A sphere encloses the most volume for its surface and spreads pressure evenly, so it needs the least metal. A rough welded polyhedron filled with water can be blown smooth by an internal blast, as the incompressible water pushes evenly on every wall.',
    cost: { stone: 1, steel: 4 },
  },
  {
    id: 'induction_furnace',
    name: 'Vacuum Induction Furnace',
    emoji: '♨️',
    era: 'metallurgy',
    prerequisites: ['hickman_pump', 'hydro_plant'],
    description:
      'An electric furnace that melts metals inside a vacuum chamber so they cannot pick up oxygen or nitrogen.',
    science:
      'Alternating current in a copper coil creates a fast-changing magnetic field that induces eddy currents in the metal, heating it from within. Pumping out the air stops reactive elements such as titanium and niobium forming oxides and nitrides.',
    cost: { copper_ore: 5, glass: 2, clay: 2 },
  },
  {
    id: 'fischer_tropsch',
    name: 'Fischer–Tropsch Reactor',
    emoji: '🏭',
    era: 'industry',
    prerequisites: ['gas_tank', 'distillation_tower'],
    description:
      'A catalytic reactor that converts a mix of carbon monoxide and hydrogen into liquid fuels such as kerosene.',
    science:
      'Syngas (CO + H₂) made by gasifying biomass flows over iron or cobalt catalysts at about 200–350 °C. Carbon chains grow on the metal surface into hydrocarbons of many lengths, which distillation splits into petrol, kerosene and diesel.',
    cost: { steel: 4, charcoal: 3, iron_ore: 1 },
    boost: { oil: 2 },
  },
  {
    id: 'inconel',
    name: 'Inconel Superalloy',
    emoji: '🔩',
    era: 'metallurgy',
    prerequisites: [
      'induction_furnace',
      'mond_process',
      'ilmenite',
      'molybdenite',
      'chromite',
      'pyrochlore',
    ],
    description:
      'A nickel–chromium superalloy that stays strong and resists corrosion in the searing heat of engines and rockets.',
    science:
      'Nickel gives a stable crystal lattice; chromium forms a protective oxide skin; molybdenum and niobium distort the lattice and form hard precipitates that resist deformation. The alloy keeps much of its strength above 700 °C, where ordinary steel softens.',
    cost: { steel: 5, iron_ore: 3, copper_ore: 2, charcoal: 2 },
    boost: { alloy: 2 },
    milestone: true,
    funFact:
      'The X-15 rocket plane of the 1960s, which flew at over six times the speed of sound, had a skin of a nickel superalloy so it could survive surface temperatures above 600 °C.',
  },
  {
    id: 'rocket_engine_1',
    name: 'Gas-Turbine Engine (Level 1)',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['inconel', 'fischer_tropsch'],
    description:
      'A first working gas-turbine engine, burning synthetic kerosene to deliver huge power from a compact machine.',
    science:
      'A compressor squeezes air, fuel burns in it at constant pressure, and the hot gas spins a turbine that drives both the compressor and an output shaft (the Brayton cycle). Turbine blades meet gas well above 1,000 °C, hence the superalloy.',
    cost: { alloy: 5, oil: 3, steel: 2 },
  },
  {
    id: 'new_perseus',
    name: 'New Perseus (Turbine Ship)',
    emoji: '🚢',
    era: 'transport',
    prerequisites: ['perseus', 'rocket_engine_1'],
    description:
      'The upgraded flagship, refitted with a turbine engine that makes it several times faster than before.',
    science:
      'A gas turbine has a far higher power-to-weight ratio than a piston steam engine. Geared to a propeller it can push a ship to around 20 knots, though hull drag climbs steeply with speed, so doubling speed takes far more than twice the power.',
    cost: { steel: 4, alloy: 3, oil: 2 },
    boost: { oil: 1, iron_ore: 1 },
  },
  {
    id: 'air_conditioner',
    name: 'Air Conditioner',
    emoji: '❄️',
    era: 'industry',
    prerequisites: ['refrigerator'],
    description: 'A machine that pumps heat out of a room to cool it and dry the air.',
    science:
      'A refrigerant evaporates in an indoor coil, soaking up heat; a compressor then raises its pressure and temperature so it can dump that heat outdoors as it condenses. Water vapour condenses on the cold coil, lowering humidity.',
    cost: { stone: 1, steel: 4 },
  },
  {
    id: 'freezer',
    name: 'Freezer',
    emoji: '🧊',
    era: 'industry',
    prerequisites: ['refrigerator'],
    description:
      'A colder cousin of the refrigerator that keeps food frozen solid, at about −18 °C, for long-term storage.',
    science:
      'It runs the same vapour-compression cycle with a colder evaporator and thicker insulation. At −18 °C microbes cannot multiply because the water they need is locked up as ice, although freezing does not kill most of them.',
    cost: { steel: 4, clay: 2 },
  },
  {
    id: 'millstone',
    name: 'Millstone',
    emoji: '🪨',
    era: 'agriculture',
    prerequisites: ['stone_tools'],
    description: 'A heavy stone wheel that crushes grain, seeds or olives into flour or paste.',
    science:
      'A heavy rotating stone applies high pressure across a small contact area, rupturing plant cell walls. Grooves cut into the grinding faces shear the material and steer it outwards. Hard, gritty rocks such as basalt resist wear.',
    cost: { stone: 4 },
    boost: { wood: 1 },
  },
  {
    id: 'centrifuge',
    name: 'Centrifuge',
    emoji: '🌀',
    era: 'industry',
    prerequisites: ['motor'],
    description:
      'A rapidly spinning machine that separates mixtures by density, such as oil from olive paste.',
    science:
      'Spinning produces a centripetal acceleration that can reach thousands of times gravity. Denser water and solids are flung outwards faster than lighter oil, so layers that would take hours to settle part in minutes.',
    cost: { iron_ore: 4, power: 3, copper_ore: 2 },
  },
  {
    id: 'olive_oil',
    name: 'Olive Oil',
    emoji: '🫒',
    era: 'agriculture',
    prerequisites: ['millstone', 'centrifuge'],
    description:
      'A fragrant cooking oil pressed from crushed olives, used for frying and flavouring.',
    science:
      'Olives store oil as droplets inside fruit cells. Grinding breaks the cells, slow mixing merges the droplets, and spinning separates oil from water and pulp. The oil is mostly oleic acid, a monounsaturated fat that resists going rancid.',
    cost: { iron_ore: 3, stone: 2, copper_ore: 1 },
  },
  {
    id: 'superalloy_coins',
    name: 'Superalloy Coins',
    emoji: '🪙',
    era: 'metallurgy',
    prerequisites: ['inconel', 'paper_currency'],
    description:
      'Hard-wearing metal coins struck from superalloy, used as money to pay newly recruited workers.',
    science:
      'Coin metals must resist wear and tarnish and be hard to counterfeit. A nickel–chromium superalloy barely corrodes, and striking a blank between engraved steel dies deforms the metal plastically so it copies the design.',
    cost: { alloy: 5, copper_ore: 2 },
  },
  {
    id: 'fluorite',
    name: 'Fluorite',
    emoji: '🔮',
    era: 'optics',
    prerequisites: ['stone_tools'],
    description:
      'A soft, often purple or green crystal of calcium fluoride, prized for lenses that bend all colours almost equally.',
    science:
      "Fluorite (CaF₂) has unusually low dispersion: its refractive index barely changes with wavelength. Many samples glow under ultraviolet light, and the word fluorescence was coined from the mineral's name.",
    cost: { stone: 4, shells: 1 },
  },
  {
    id: 'fluorite_telescope',
    name: 'Fluorite Telescope',
    emoji: '🔭',
    era: 'optics',
    prerequisites: ['fluorite', 'telescope', 'lens_polisher'],
    description:
      'A telescope with fluorite lens elements that sharpens images by removing coloured fringes.',
    science:
      'Ordinary glass bends blue light more than red, so colours focus at different points (chromatic aberration). Pairing a low-dispersion fluorite element with glass brings the colours to a shared focus, giving crisp, colour-true views.',
    cost: { glass: 4, stone: 3, wood: 1 },
  },
  {
    id: 'test_rocket',
    name: 'Test Rocket (Dr. 1)',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_engine_1', 'dynamite'],
    description:
      'An explosive-laden test vehicle that proved the new engine while blasting open a blocked canal.',
    science:
      "Whether pushed by a jet or a rocket, thrust comes from hurling exhaust backwards at high speed (Newton's third law). Delivering dynamite to a precise point lets its supersonic shockwave shatter rock far faster than digging.",
    cost: { sulfur: 4, alloy: 3, oil: 2 },
  },
  {
    id: 'trowel',
    name: 'Trowel',
    emoji: '🔧',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description: 'A small hand-held iron spade for digging, planting and scooping.',
    science:
      'The pointed blade concentrates force at the tip to cut into soil, while its slight curve stiffens the thin metal, like a gutter, so it does not bend. Hammering the iron work-hardens it by tangling defects in its crystals.',
    cost: { iron_ore: 5, wood: 2 },
    boost: { clay: 1 },
  },
  {
    id: 'parametron',
    name: 'Parametron',
    emoji: '🍩',
    era: 'computing',
    prerequisites: ['chalcopyrite', 'wire', 'furnace'],
    description:
      'A simple logic element made of a magnetic ring and wire coils, used in place of transistors to build a computer.',
    science:
      'A ferrite ring in a resonant circuit is pumped at twice its natural frequency, so it oscillates in one of two stable phases 180° apart. These represent 0 and 1, and a weak input signal decides which phase wins.',
    cost: { iron_ore: 4, copper_ore: 3, clay: 1 },
  },
  {
    id: 'adder',
    name: 'Adder Circuit',
    emoji: '➕',
    era: 'computing',
    prerequisites: ['parametron'],
    description: 'A logic circuit that adds binary numbers – the core of all computer arithmetic.',
    science:
      'A half adder combines two bits: XOR gives the sum and AND gives the carry. A full adder also takes a carry from the previous column, so chaining them adds numbers of any length bit by bit.',
    cost: { copper_ore: 4, iron_ore: 3 },
  },
  {
    id: 'fax_machine',
    name: 'Fax Machine',
    emoji: '📠',
    era: 'communication',
    prerequisites: ['fax_human', 'radio', 'paper'],
    description:
      'A device that scans a picture, sends it as a radio signal and prints a copy at the far end.',
    science:
      "The image is scanned line by line, with a light sensor turning each spot's brightness into a voltage. The receiver sweeps a print head in perfect step, marking paper darker where the signal is strong, so both ends must stay synchronised.",
    cost: { power: 4, glass: 2, gold: 2 },
  },
  {
    id: 'chessboard',
    name: 'Chessboard',
    emoji: '♟️',
    era: 'computing',
    prerequisites: ['saw'],
    description: 'A chequered wooden board with carved pieces for playing chess.',
    science:
      'Chess has an estimated 10¹²⁰ possible games, far more than the atoms in the observable universe. The board and pieces are sawn and carved from wood, whose aligned cellulose fibres make it strongest along the grain.',
    cost: { wood: 4, stone: 1 },
  },
  {
    id: 'magnetic_memory',
    name: 'Magnetic-Core Memory',
    emoji: '🧮',
    era: 'computing',
    prerequisites: ['parametron', 'magnet'],
    description:
      'A woven grid of tiny magnetic rings threaded with wires, storing each bit as a direction of magnetisation.',
    science:
      'Each ferrite core can be magnetised clockwise or anticlockwise. Sending half the switching current along one row and one column flips only the core where they cross. Reading erases the bit, so it must be rewritten, but data survives power loss.',
    cost: { iron_ore: 4, copper_ore: 3 },
  },
  {
    id: 'nixie_tubes',
    name: 'Nixie Tubes',
    emoji: '🔢',
    era: 'computing',
    prerequisites: ['vacuum_tube', 'air_separation'],
    description:
      'Glass tubes of neon containing stacked number-shaped wires that glow orange to display digits.',
    science:
      'Each digit is a wire cathode. About 170 V between it and the anode ionises the neon nearby in a glow discharge, wrapping that numeral in orange light while the other cathodes stay dark.',
    cost: { glass: 4, steel: 2 },
  },
  {
    id: 'calculator',
    name: 'Calculator (SI-1)',
    emoji: '🧮',
    era: 'computing',
    prerequisites: ['adder', 'magnetic_memory', 'nixie_tubes'],
    description:
      'An electronic machine that does arithmetic automatically and shows answers on glowing digit tubes.',
    science:
      "Numbers are held in binary in memory and fed through adder circuits; subtraction uses two's complement and multiplication repeats shift-and-add. A decoder converts the binary result to decimal to light the right digits.",
    cost: { copper_ore: 4, glass: 2, steel: 2 },
  },
  {
    id: 'bauxite',
    name: 'Bauxite (Aluminium Ore)',
    emoji: '🪨',
    era: 'metallurgy',
    prerequisites: ['stone_tools'],
    description:
      'A reddish, clay-like rock rich in aluminium oxides and the main source of aluminium.',
    science:
      'Bauxite forms when tropical rain leaches silica from rock, leaving aluminium hydroxides behind. The Bayer process dissolves the alumina in hot sodium hydroxide; the purified Al₂O₃ is then electrolysed in molten cryolite at about 950 °C.',
    cost: { clay: 4, stone: 2 },
  },
  {
    id: 'hardcover_book',
    name: 'Hardcover Book',
    emoji: '📕',
    era: 'communication',
    prerequisites: ['paper', 'glue'],
    description:
      'Printed pages sewn together and glued into a rigid board cover to protect them for many years.',
    science:
      'Paper is a mat of cellulose fibres held together by hydrogen bonds. Folded sections are stitched along the spine and glued to cloth and stiff boards; a flexible hinge lets the book open without the pages tearing out.',
    cost: { wood: 4, shells: 2 },
  },
  {
    id: 'theodolite',
    name: 'Theodolite',
    emoji: '📐',
    era: 'transport',
    prerequisites: ['telescope'],
    description:
      'A precision surveying instrument with a sighting telescope that measures horizontal and vertical angles.',
    science:
      'The telescope turns on two axes, each with a finely divided circle and a spirit level. Measuring angles to distant points from a baseline of known length lets surveyors compute distances and heights by triangulation.',
    cost: { glass: 4, stone: 2 },
  },
  {
    id: 'archimedes_screw',
    name: "Archimedes' Screw",
    emoji: '🌀',
    era: 'agriculture',
    prerequisites: ['iron'],
    description: 'A helical screw inside a tube that lifts water or grain uphill as it turns.',
    science:
      'Set at a shallow angle, each turn of the helix traps a pocket of water between blade and casing. As the screw rotates, the pockets travel up the axis, lifting the water without any valves.',
    cost: { iron_ore: 3, wood: 2 },
    boost: { clay: 2, stone: 1 },
  },
  {
    id: 'phosphorite',
    name: 'Phosphorite',
    emoji: '🪨',
    era: 'agriculture',
    prerequisites: ['stone_tools'],
    description: 'Phosphate-rich sedimentary rock mined to make fertiliser.',
    science:
      'Phosphorite is largely calcium phosphate (apatite), formed from ancient marine sediments or piles of seabird droppings. Treating it with sulfuric acid gives soluble superphosphate that plant roots can absorb.',
    cost: { stone: 3, shells: 2 },
    boost: { wood: 1 },
  },
  {
    id: 'rice_transplanter',
    name: 'Rice Transplanter',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['car'],
    description: 'A vehicle that plants neat rows of rice seedlings into flooded paddies.',
    science:
      'Seedlings are raised in mats; mechanical claws pick small clumps and push them into soft mud at even depth and spacing. Transplanting gives the rice a head start over weeds and uses less seed than sowing directly.',
    cost: { steel: 4, iron_ore: 2, charcoal: 1 },
    boost: { wood: 1 },
  },
  {
    id: 'rice_harvester',
    name: 'Rice Harvester',
    emoji: '🌾',
    era: 'agriculture',
    prerequisites: ['rice_transplanter', 'phosphorite'],
    description: 'A machine that cuts ripe rice, separates the grain and leaves the straw behind.',
    science:
      'Reciprocating blades cut the stalks, then a spinning drum threshes the grain loose. Fans blow away light chaff while the heavier grain drops into a hopper – the same principle as winnowing in the wind.',
    cost: { steel: 4, iron_ore: 3 },
    boost: { wood: 2 },
  },
  {
    id: 'dam',
    name: 'Hydroelectric Dam',
    emoji: '🏞️',
    era: 'industry',
    prerequisites: ['hydro_plant', 'mortar'],
    description:
      'A large concrete barrier that stores river water and drives turbines to generate electricity.',
    science:
      'Water held high stores potential energy; falling through pipes it spins turbines linked to generators. Power is roughly ρgQH – about 10 kW per cubic metre per second for each metre of drop. Embedded reinforcement carries tension that concrete cannot.',
    cost: { stone: 5, clay: 3, copper_ore: 2 },
    boost: { power: 3, copper_ore: 1 },
  },
  {
    id: 'launchpad',
    name: 'Rocket Launchpad',
    emoji: '🛫',
    era: 'aerospace',
    prerequisites: ['mortar', 'steel'],
    description:
      'A reinforced concrete and steel platform that holds a rocket upright and withstands its blast at lift-off.',
    science:
      'Exhaust at thousands of degrees is channelled away through a flame trench, and floods of water absorb heat and sound energy that could damage the rocket. Steel reinforcement lets the concrete handle tension as well as compression.',
    cost: { stone: 5, steel: 3 },
  },
  {
    id: 'marionette',
    name: 'Marionette',
    emoji: '🎭',
    era: 'communication',
    prerequisites: ['rope', 'saw'],
    description:
      'A string puppet used to bring newly awakened people up to date on what has happened.',
    science:
      'Each string links a body part to a wooden control bar; tilting the bar shifts the string tensions, and the jointed limbs swing under gravity like pendulums, producing lifelike movement.',
    cost: { wood: 4, iron_ore: 1 },
  },
  {
    id: 'television',
    name: 'Television',
    emoji: '📺',
    era: 'communication',
    prerequisites: ['braun_tube', 'radio'],
    description:
      'A screen that rebuilds moving pictures from a radio signal by sweeping an electron beam across a glowing face.',
    science:
      "In a cathode-ray tube, a heated cathode emits electrons that magnetic coils steer across a phosphor-coated screen line by line. The signal varies the beam's strength, so the phosphor glows brighter or dimmer to form the picture.",
    cost: { glass: 4, power: 3, iron_ore: 1 },
  },
  {
    id: 'computer',
    name: 'Computer (SAL 9000)',
    emoji: '🖥️',
    era: 'computing',
    prerequisites: ['calculator', 'magnetic_memory', 'television'],
    description:
      'A complete programmable computer that reads punched cards, stores data in magnetic cores and can run games and flight calculations.',
    science:
      'It uses the stored-program design: the processor fetches an instruction from memory, decodes it, performs arithmetic or logic with adder circuits and writes the result back. Punched cards supply input, each hole standing for one bit.',
    cost: { copper_ore: 4, steel: 3, glass: 2, power: 2 },
    boost: { steel: 1, power: 1 },
    milestone: true,
    funFact:
      "The guidance computer that landed astronauts on the Moon had only about 4 KB of rewritable core memory, and its fixed program memory was hand-woven, wire by wire, as 'core rope'.",
  },
  {
    id: 'coastal_ship',
    name: 'Hybrid Coastal Ship',
    emoji: '⛴️',
    era: 'transport',
    prerequisites: ['new_perseus'],
    description: 'A smaller hybrid-powered ship for short journeys along the coast.',
    science:
      'Hybrid ships combine power sources – for example batteries or electric drive for slow harbour work and an engine for cruising – so each runs where it is most efficient, saving fuel on short, stop-start trips.',
    cost: { steel: 4, oil: 3, power: 2 },
    boost: { shells: 1, oil: 1 },
  },
  {
    id: 'selenium',
    name: 'Selenium',
    emoji: '🪨',
    era: 'chemistry',
    prerequisites: ['pickaxe'],
    description:
      'A grey semiconducting element whose electrical resistance drops sharply when light falls on it.',
    science:
      'Selenium was the first known photoconductor: absorbed photons free electrons to carry current. Roasting silver selenide ore (Ag₂Se) drives selenium off as SeO₂ vapour, which is then reduced back to the element.',
    cost: { stone: 3, iron_ore: 2, charcoal: 1 },
  },
  {
    id: 'arsenic_tellurium',
    name: 'Arsenic & Tellurium',
    emoji: '☠️',
    era: 'chemistry',
    prerequisites: ['pickaxe'],
    description:
      "Two metalloid elements recovered from a skarn deposit and blended with selenium to tune a camera's light-sensitive layer.",
    science:
      'Skarns form where hot fluids from magma react with limestone, concentrating metals. A little arsenic stops amorphous selenium from crystallising, while tellurium extends its sensitivity towards red light.',
    cost: { stone: 4, charcoal: 2, iron_ore: 1 },
  },
  {
    id: 'tv_camera',
    name: 'Television Camera',
    emoji: '🎥',
    era: 'communication',
    prerequisites: ['selenium', 'arsenic_tellurium', 'braun_tube'],
    description:
      'A camera that turns a scene into an electrical signal so it can be shown live on a distant screen.',
    science:
      'A lens focuses the scene onto a photoconductive selenium layer; brighter spots leak away more charge. An electron beam scans the layer line by line, and the current needed to recharge each spot becomes the video signal.',
    cost: { glass: 4, stone: 2 },
  },
  {
    id: 'large_telescope',
    name: 'Large Telescope',
    emoji: '🔭',
    era: 'optics',
    prerequisites: ['fluorite_telescope'],
    description:
      'A large fluorite-lens telescope, the most powerful ground-based instrument for viewing distant objects.',
    science:
      'Light-gathering power grows with the area of the objective, so doubling the diameter collects four times the light. A wider aperture also resolves finer detail, although air turbulence ultimately limits sharpness from the ground.',
    cost: { glass: 5, stone: 3, wood: 2 },
  },
  {
    id: 'solar_panel',
    name: 'Selenium Solar Panel',
    emoji: '☀️',
    era: 'electricity',
    prerequisites: ['selenium', 'gold', 'magnesium'],
    description:
      'A panel that turns sunlight directly into electricity using a thin layer of selenium.',
    science:
      'Light absorbed at the junction between selenium and a thin gold film separates electrons from holes, driving a current. Early selenium cells were only about 1% efficient; a magnesium fluoride coating cuts reflection so more light gets in.',
    cost: { sulfur: 4, gold: 2, copper_ore: 1 },
    boost: { power: 3 },
  },
  {
    id: 'launch_site',
    name: 'Rocket Launch Site',
    emoji: '🏝️',
    era: 'aerospace',
    prerequisites: ['launchpad'],
    description: 'A complete waterside rocket base with assembly, fuelling and launch facilities.',
    science:
      "Sites near the equator get a boost from Earth's eastward spin of up to about 465 m/s. Launching over the sea keeps falling stages and failures away from people, and boats can deliver heavy parts directly.",
    cost: { steel: 4, stone: 3 },
  },
  {
    id: 'rocket_1',
    name: 'Unmanned Test Rocket 1',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['launch_site', 'test_rocket'],
    description:
      'The first unmanned test rocket, whose flight failed when hot gas burned through its nozzle.',
    science:
      'Nozzle walls face exhaust well above 2,000 °C, so their insulating liners must stay intact. Once gas eats a hole, the jet escapes sideways, creating off-axis thrust that tips the rocket over.',
    cost: { steel: 4, oil: 3, alloy: 1 },
  },
  {
    id: 'rocket_engine_99',
    name: 'Rocket Engine (Level 99)',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_engine_1', 'rocket_1'],
    description:
      'A highly refined liquid-fuel rocket engine, the product of many rounds of design and testing.',
    science:
      'Pumps feed fuel and oxidiser into a combustion chamber, and the hot gas accelerates through a converging–diverging nozzle to supersonic speed. Regenerative cooling runs cold propellant through channels in the walls before it is burned.',
    cost: { alloy: 5, copper_ore: 3, oil: 1 },
  },
  {
    id: 'rocket_2',
    name: 'Unmanned Test Rocket 2',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_1', 'rocket_engine_99'],
    description: 'The second test rocket, lost in an explosion caused by faulty wiring.',
    science:
      'Rockets rely on electrical signals to open valves, ignite engines and separate stages. A short circuit or broken connection can trigger a valve at the wrong moment, mixing propellants unpredictably and causing a blast.',
    cost: { alloy: 4, copper_ore: 3, oil: 2 },
  },
  {
    id: 'rocket_3',
    name: 'Unmanned Test Rocket 3',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_2'],
    description:
      'The third test rocket, which failed to launch when a gas bubble in the fuel turned to vapour.',
    science:
      'If propellant lines hold gas pockets or the pressure falls too low, liquid can boil (cavitation). Vapour reaching the pump starves it of liquid, so thrust collapses or the pump is damaged.',
    cost: { oil: 4, alloy: 3 },
  },
  {
    id: 'rocket_7',
    name: 'Unmanned Test Rocket 7',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_3', 'computer'],
    description: 'The seventh test rocket, the first to reach orbit and release a satellite.',
    science:
      'Low orbit needs a sideways speed of about 7.8 km/s, roughly 9.4 km/s once gravity and drag losses are added. Staging discards empty tanks so the remaining rocket is lighter, as the rocket equation demands.',
    cost: { alloy: 5, oil: 4, power: 2, steel: 2 },
    milestone: true,
    funFact:
      'The first artificial satellite, launched in 1957, was a polished metal sphere just 58 cm across that did little more than beep – yet radio amateurs around the world could tune in to it.',
  },
  {
    id: 'satellite',
    name: 'Reconnaissance Satellite',
    emoji: '🛰️',
    era: 'aerospace',
    prerequisites: ['rocket_7', 'tv_camera', 'solar_panel'],
    description:
      "An orbiting camera platform that photographs Earth's surface and beams the pictures down.",
    science:
      'At 25,000 km altitude one orbit takes about 15 hours. Solar panels power the camera and transmitter, which sends images as encoded radio signals to antennas on the ground.',
    cost: { alloy: 4, gold: 3, glass: 2 },
    boost: { gold: 2, copper_ore: 1 },
  },
  {
    id: 'space_telescope',
    name: 'Space Telescope',
    emoji: '🔭',
    era: 'aerospace',
    prerequisites: ['satellite', 'large_telescope'],
    description:
      "A telescope in orbit, above the blurring atmosphere, used to scan the Moon's surface in fine detail.",
    science:
      'Without air turbulence a telescope reaches its diffraction limit, θ ≈ 1.22λ/D. A 30 cm mirror could then pick out features about 1 km across on the Moon from near Earth.',
    cost: { glass: 5, alloy: 3, gold: 2 },
  },
  {
    id: 'voting_machine',
    name: 'Voting Machine',
    emoji: '🗳️',
    era: 'computing',
    prerequisites: ['computer'],
    description:
      'A panel of buttons wired to a computer so a group can cast and tally secret votes without anyone seeing each choice.',
    science:
      'Each button closes a switch that the computer reads as a binary input and adds to a counter in memory. Debouncing logic ignores the millisecond contact chatter of a mechanical switch so one press registers as exactly one vote.',
    cost: { steel: 4, copper_ore: 2, power: 1 },
  },
  {
    id: 'undersea_cables',
    name: 'Undersea Cables',
    emoji: '🌊',
    era: 'communication',
    prerequisites: ['wire', 'rubber', 'mond_process'],
    description:
      'Armoured, waterproof cables laid along the seabed to carry signals between continents.',
    science:
      'A conductive copper core is wrapped in insulating elastomer, metal tape and steel armour wires that resist crushing pressure, abrasion and seawater. Modern lines carry data as light in glass fibres, boosted by repeaters every 50–100 km.',
    cost: { copper_ore: 4, rubber: 3, steel: 2 },
  },
  {
    id: 'internet',
    name: 'Internet',
    emoji: '🌐',
    era: 'computing',
    prerequisites: ['undersea_cables', 'computer'],
    description:
      'A global web of linked computers that pass data to one another across cables and radio links.',
    science:
      'Messages are chopped into small packets, each labelled with a destination address. Routers forward packets hop by hop along whatever path is free, and the receiving computer reassembles them, requesting any lost pieces again.',
    cost: { glass: 4, copper_ore: 3, power: 2, rubber: 1 },
    boost: { glass: 1, rubber: 1 },
    milestone: true,
    funFact:
      'Over 95 % of intercontinental internet traffic travels through undersea cables, not satellites – and sharks have occasionally been filmed biting them.',
  },
  {
    id: 'e_paper',
    name: 'Light-Pen Tablet (E-Paper)',
    emoji: '📝',
    era: 'computing',
    prerequisites: ['internet', 'television'],
    description:
      'A screen that tracks a glowing pen tip, letting a user draw and point directly on the display from far away.',
    science:
      "In a light pen, a photodiode senses the instant the CRT's scanning electron beam passes beneath the tip. Comparing that moment with the known sweep timing tells the computer exactly which spot on the screen the pen is touching.",
    cost: { glass: 4, rubber: 2, power: 1 },
  },
  {
    id: 'silicone_rubber',
    name: 'Silicone Rubber',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['quartz_sand', 'methanol', 'electrolyzer'],
    description:
      'A soft, heat- and cold-resistant synthetic rubber built on a backbone of silicon and oxygen atoms.',
    science:
      'Silicon from reduced quartz reacts with chloromethane to give methylchlorosilanes; hydrolysis turns these into chains of –Si–O– units (polydimethylsiloxane). Cross-linking the chains yields a rubber that stays flexible from about –60 °C to 250 °C.',
    cost: { stone: 4, power: 2, copper_ore: 1 },
  },
  {
    id: 'rocket_seat',
    name: 'Rocket Seat',
    emoji: '💺',
    era: 'aerospace',
    prerequisites: ['silicone_rubber'],
    description:
      'A padded, body-shaped couch that holds a crew member firmly during launch and landing.',
    science:
      'Spreading load over the whole back lowers pressure on any one point, and lying reclined keeps blood from draining from the head. Humans tolerate far higher g-forces chest-to-back than head-to-foot, so seats face the direction of thrust.',
    cost: { stone: 4, charcoal: 2 },
  },
  {
    id: 'model_rocket',
    name: 'Model Rocket',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_7'],
    description:
      'A small-scale replica of a multi-stage rocket design, built to test the layout before committing to the real thing.',
    science:
      'Scale models let engineers check stability: a rocket flies straight only if its centre of pressure sits behind its centre of mass, so aerodynamic forces swing the nose back into the airflow like a weathervane.',
    cost: { wood: 4, sulfur: 2 },
  },
  {
    id: 'resurrection_watch',
    name: 'Revival Watch',
    emoji: '⌚',
    era: 'endgame',
    prerequisites: ['revival_fluid', 'wristwatch'],
    description:
      'A fictional wristwatch that sprays a single dose of revival fluid on its wearer after a preset delay.',
    science:
      'Reversing petrification is pure fiction. The real mechanism – a clockwork timer releasing a spring-loaded valve on a pressurised reservoir – is the same idea used in automatic air-freshener dispensers.',
    cost: { copper_ore: 4, sulfur: 2, shells: 1 },
    fictional: true,
  },
  {
    id: 'grenades',
    name: 'Grenades',
    emoji: '💣',
    era: 'industry',
    prerequisites: ['gunpowder', 'iron'],
    description:
      'Small hand-thrown explosive charges with a delay fuse, encased in a metal shell that breaks into fragments.',
    science:
      "A slow-burning fuse gives a few seconds' delay before igniting the main charge. The rapidly expanding hot gas from the explosive bursts the casing, and the fragments carry most of the energy outward.",
    cost: { sulfur: 4, iron_ore: 3, charcoal: 1 },
  },
  {
    id: 'net_launcher',
    name: 'Grenade-Net Launcher',
    emoji: '🎯',
    era: 'industry',
    prerequisites: ['grenades', 'hemp_thread'],
    description:
      'A tube launcher that fires a projectile which unfurls into a weighted net studded with small charges.',
    science:
      'A propellant charge throws the canister; once airborne, centrifugal spin or a small release charge spreads the folded net. Corner weights carry momentum outward, keeping the mesh open long enough to drape over a target.',
    cost: { iron_ore: 3, wood: 2, sulfur: 1 },
  },
  {
    id: 'target_range',
    name: 'Moving Target Range',
    emoji: '🎯',
    era: 'industry',
    prerequisites: ['motor', 'rails'],
    description:
      'A shooting range where motor-driven targets glide along rails to train aim against moving objects.',
    science:
      "Hitting a moving target means 'leading' it: aiming where it will be when the projectile arrives. The lead distance equals the target's speed multiplied by the projectile's flight time.",
    cost: { power: 4, wood: 3, copper_ore: 2 },
  },
  {
    id: 'lighter',
    name: 'Lighter',
    emoji: '🔥',
    era: 'chemistry',
    prerequisites: ['steel', 'gasoline'],
    description:
      'A compact pocket device that strikes a spark onto fuel-soaked wick to make an instant flame.',
    science:
      'Rolling a hardened steel wheel against a ferrocerium flint shaves off tiny metal particles that ignite in air at about 150–180 °C. These sparks light petrol vapour rising from a cotton wick fed by capillary action.',
    cost: { steel: 4, oil: 2, iron_ore: 1 },
  },
  {
    id: 'dress_forms',
    name: 'Dress Forms',
    emoji: '🧵',
    era: 'industry',
    prerequisites: ['plaster'],
    description:
      "Plaster casts of a person's torso used to tailor close-fitting garments without the wearer present.",
    science:
      'Plaster of Paris is calcium sulfate hemihydrate; mixed with water it recrystallises into interlocking gypsum needles (CaSO₄·2H₂O), setting hard within minutes while copying every contour of the mould.',
    cost: { shells: 4, sulfur: 2, wood: 1 },
  },
  {
    id: 'pvc',
    name: 'Polyvinyl Chloride (PVC)',
    emoji: '🧪',
    era: 'chemistry',
    prerequisites: ['calcium_carbide', 'hydrochloric_acid'],
    description:
      'A tough, versatile plastic made by linking vinyl chloride molecules into long chains.',
    science:
      'Calcium carbide and water give acetylene, which adds hydrogen chloride over a mercury catalyst to form vinyl chloride (CH₂=CHCl). Radical polymerisation strings thousands of these units into PVC; plasticisers make it soft and flexible.',
    cost: { salt: 4, charcoal: 3, shells: 1 },
    boost: { salt: 1 },
  },
  {
    id: 'microwave_oven',
    name: 'Microwave Oven',
    emoji: '📦',
    era: 'electricity',
    prerequisites: ['vacuum_tube', 'stainless_steel'],
    description:
      'A metal box that heats food rapidly by flooding it with microwave radiation from a magnetron tube.',
    science:
      'A cavity magnetron uses a magnetic field to whirl electrons past resonant cavities, emitting ~2.45 GHz microwaves. The oscillating field twists water molecules back and forth, and that molecular friction heats the food from within.',
    cost: { steel: 4, copper_ore: 2, glass: 1 },
  },
  {
    id: 'plastic_wrap',
    name: 'Plastic Wrap',
    emoji: '🎞️',
    era: 'chemistry',
    prerequisites: ['pvc'],
    description: 'A thin, clingy transparent film that seals food away from air and moisture.',
    science:
      'PVC is softened with plasticisers and blown or cast into film a few hundredths of a millimetre thick. It clings because its smooth, slightly charged surface sticks to itself and to glass through electrostatic and van der Waals attraction.',
    cost: { salt: 3, charcoal: 2 },
  },
  {
    id: 'washing_machine',
    name: 'Washing Machine',
    emoji: '🫧',
    era: 'electricity',
    prerequisites: ['motor', 'stainless_steel'],
    description:
      'A motor-driven rotating drum that tumbles clothes in soapy water to clean them with little effort.',
    science:
      'Tumbling lifts and drops the laundry, flexing fibres so water and detergent can carry off dirt. Detergent molecules have a water-loving head and grease-loving tail that wrap oily soil into tiny micelles which rinse away.',
    cost: { steel: 4, power: 2, wood: 1 },
  },
  {
    id: 'film_camera',
    name: '8 mm Film Camera',
    emoji: '🎥',
    era: 'optics',
    prerequisites: ['photograph', 'motor'],
    description:
      'A motorised movie camera that records moving pictures on narrow 8 mm photographic film.',
    science:
      'A claw pulls the film down one frame at a time while a rotating shutter blocks light, then holds it still for exposure – typically 16–24 frames per second. Projected at the same rate, persistence of vision blends stills into motion.',
    cost: { glass: 4, power: 3, copper_ore: 2 },
  },
  {
    id: 'mini_fridge',
    name: 'Mini Fridge',
    emoji: '🧊',
    era: 'electricity',
    prerequisites: ['freezer'],
    description:
      'A compact refrigerator that keeps food and drinks cool using a vapour-compression cycle.',
    science:
      'A compressor squeezes refrigerant gas so it condenses and sheds heat through rear coils. Passing through a narrow valve, the liquid drops in pressure and evaporates inside the cabinet, absorbing heat as it boils.',
    cost: { steel: 4, clay: 2 },
    boost: { shells: 1 },
  },
  {
    id: 'game_console',
    name: 'Game Console',
    emoji: '🎮',
    era: 'computing',
    prerequisites: ['computer', 'television'],
    description: 'A dedicated computer built for playing video games on a television screen.',
    science:
      'Inside, a processor runs game logic while a graphics chip calculates the colour of every pixel many times a second. Controller inputs are polled continuously so the picture reacts within a few milliseconds of a button press.',
    cost: { power: 4, steel: 2, glass: 1 },
  },
  {
    id: 'lcd',
    name: 'Liquid Crystal Display',
    emoji: '📟',
    era: 'computing',
    prerequisites: ['computer', 'glass'],
    description:
      'A flat screen that controls light by twisting liquid crystals between polarising filters.',
    science:
      'Rod-shaped liquid crystal molecules naturally twist the polarisation of light by 90°, letting it pass crossed polarisers. Applying a voltage straightens them so light is blocked; switching each tiny cell on or off forms the image.',
    cost: { glass: 4, stone: 2, power: 1 },
  },
  {
    id: 'smartphone',
    name: 'Proto-Smartphone',
    emoji: '📱',
    era: 'computing',
    prerequisites: ['lcd', 'internet', 'cell_phone'],
    description:
      'A bulky early pocket-computer prototype that combines a phone, a small screen and internet access.',
    science:
      'It merges a radio transceiver, a processor, memory and a display. Data is sent as modulated radio waves to a base station that relays it onto the wired network, linking the handset to email and other services.',
    cost: { gold: 4, glass: 3, rubber: 2 },
  },
  {
    id: 'moon_rocket',
    name: 'Moon Rocket',
    emoji: '🚀',
    era: 'aerospace',
    prerequisites: ['rocket_7', 'internet', 'e_paper'],
    description:
      'A multi-stage launch vehicle powerful enough to send a crewed spacecraft to the Moon.',
    science:
      "Rockets push by expelling hot exhaust at high speed (Newton's third law). Dropping empty stages sheds dead weight; reaching the Moon requires about 11 km/s of velocity change from the ground to escape Earth's gravity well.",
    cost: { alloy: 5, oil: 4, steel: 3, power: 2 },
    boost: { alloy: 3, oil: 2 },
    milestone: true,
    funFact:
      'The Apollo guidance computer had about 4 KB of RAM – far less than a modern greeting card that plays a tune.',
  },
  {
    id: 'space_suit',
    name: 'Pressure Space Suit',
    emoji: '👨‍🚀',
    era: 'aerospace',
    prerequisites: ['silicone_rubber', 'pvc', 'dress_forms'],
    description:
      'A pressurised, mostly rigid suit that keeps a person alive in the vacuum of space.',
    science:
      'In a vacuum, body fluids would begin to boil and lungs could not take in oxygen. The suit holds roughly 30 kPa of pure oxygen around the body, with an airtight bladder and a restraint layer that stops it ballooning.',
    cost: { salt: 4, charcoal: 2, stone: 1 },
  },
  {
    id: 'cigarette',
    name: 'Cigarette',
    emoji: '🚬',
    era: 'agriculture',
    prerequisites: ['paper'],
    description: 'Dried, shredded tobacco leaf rolled in thin paper to be lit and smoked.',
    science:
      'Burning tobacco at around 600–900 °C releases nicotine, a stimulant that reaches the brain within seconds, along with tar and carbon monoxide. Many of the combustion products are carcinogenic, making smoking a leading cause of preventable disease.',
    cost: { wood: 3 },
  },
  {
    id: 'chewable_cigarettes',
    name: 'Chewable Tobacco Sticks',
    emoji: '🚬',
    era: 'agriculture',
    prerequisites: ['cigarette'],
    description:
      'Cigarette-shaped tobacco sticks meant to be chewed rather than lit, for places where fire is too dangerous.',
    science:
      'Nicotine is absorbed through the lining of the mouth when tobacco is chewed, so no combustion is needed. That matters in a sealed spacecraft, where an open flame in an oxygen-rich cabin would be a serious fire hazard.',
    cost: { wood: 3, clay: 1 },
  },
  {
    id: 'space_ramen',
    name: 'Space Ramen',
    emoji: '🍜',
    era: 'aerospace',
    prerequisites: ['instant_ramen'],
    description:
      'Dehydrated noodle meals packaged so they can be rehydrated and eaten in weightlessness.',
    science:
      "Spray drying atomises soup into a hot chamber, flashing off water to leave a fine powder. Thick broth and sticky noodles cling to the fork through surface tension, so crumbs and droplets don't drift into the cabin.",
    cost: { salt: 4, shells: 2 },
  },
  {
    id: 'capacitors_transistors',
    name: 'Capacitors & Transistors',
    emoji: '🔌',
    era: 'computing',
    prerequisites: ['mica', 'quartz_sand', 'computer'],
    description:
      'Basic electronic components that store charge and switch or amplify current on circuit boards.',
    science:
      'A capacitor stores energy in the electric field between two plates separated by an insulator such as mica. A transistor uses a small current or voltage on one terminal to control a much larger flow through a doped semiconductor.',
    cost: { stone: 4, copper_ore: 2, power: 1 },
    boost: { power: 1 },
  },
  {
    id: 'eva_suit',
    name: 'EVA Space Suit',
    emoji: '🧑‍🚀',
    era: 'aerospace',
    prerequisites: ['space_suit'],
    description:
      'A flexible space suit with life support for working and walking outside a spacecraft or on the Moon.',
    science:
      "Bellows-style joints keep a constant internal volume as limbs bend, so the pressurised suit doesn't resist every movement. A backpack scrubs CO₂, supplies oxygen and circulates water through tubes to remove body heat.",
    cost: { power: 4, salt: 3, copper_ore: 2 },
  },
  {
    id: 'medusa_capsule',
    name: 'Medusa Capsule',
    emoji: '🪨',
    era: 'endgame',
    prerequisites: ['petrification_device', 'radio'],
    description:
      'An airtight capsule holding a radio receiver and speaker, designed to trigger a fictional petrification device even in a vacuum.',
    science:
      'Petrification is fictional, but the physics is real: sound needs a medium, so a speaker in a vacuum is silent. Sealing air inside the capsule lets sound travel, and radio waves, which need no medium, deliver the command.',
    cost: { copper_ore: 4, iron_ore: 3, power: 2 },
    fictional: true,
  },
  {
    id: 'lunar_rover',
    name: 'Lunar Rover',
    emoji: '🛞',
    era: 'aerospace',
    prerequisites: ['moon_rocket', 'motor'],
    description:
      "A battery-powered vehicle for driving crew and equipment across the Moon's surface.",
    science:
      "Electric motors in each wheel hub work without air for combustion. Wire-mesh tyres flex over rocks without risk of puncture, and with one-sixth Earth's gravity, wheels lose grip easily, so speeds are kept low.",
    cost: { power: 4, alloy: 3, rubber: 2 },
  },
  {
    id: 'passenger_plane',
    name: 'Passenger Airliner',
    emoji: '✈️',
    era: 'aerospace',
    prerequisites: ['aircraft', 'rocket_engine_99'],
    description: 'A large jet-powered aircraft that carries passengers and cargo across oceans.',
    science:
      "Wings are shaped and angled to deflect air downward, producing lift equal to the plane's weight. Jet engines compress air, burn fuel in it and blast the hot gas rearward for thrust; cruising at about 10 km altitude saves fuel in the thin air.",
    cost: { alloy: 4, steel: 3, glass: 1 },
  },
  {
    id: 'church_bell',
    name: 'Church Bell',
    emoji: '🔔',
    era: 'metallurgy',
    prerequisites: ['bronze'],
    description:
      'A large cast-bronze bell hung in a tower to ring out signals and time across a wide area.',
    science:
      'Bell metal is about 78 % copper and 22 % tin – harder and more resonant than ordinary bronze. The precise curve of the wall sets a series of overtones; struck, the bell vibrates in modes that ring for many seconds.',
    cost: { copper_ore: 5, clay: 3, charcoal: 2 },
  },
  {
    id: 'balloons',
    name: 'Party Balloons',
    emoji: '🎈',
    era: 'chemistry',
    prerequisites: ['rubber'],
    description: 'Thin rubber balloons filled with gas for decoration and celebration.',
    science:
      "Latex rubber's coiled polymer chains straighten when stretched, so a thin skin can expand many times its size. Filled with helium, which is about seven times less dense than air, a balloon floats by buoyancy.",
    cost: { rubber: 4, sulfur: 1 },
  },
  {
    id: 'time_machine',
    name: 'Time Machine Frame',
    emoji: '⏳',
    era: 'endgame',
    prerequisites: ['moon_rocket'],
    description:
      'A fictional, non-working frame built as the first step toward a machine for travelling back in time.',
    science:
      'Backward time travel is fiction. Real physics does allow time dilation: by relativity, fast-moving clocks and those deep in gravity wells tick slower, which GPS satellites must correct for every day.',
    cost: { alloy: 4, steel: 3, oil: 2 },
    fictional: true,
  },
  {
    id: 'haber_bosch',
    name: 'Haber–Bosch Ammonia Plant',
    emoji: '🏭',
    era: 'chemistry',
    prerequisites: ['platinum', 'air_pump', 'electrolyzer'],
    description:
      'A high-pressure chemical plant that turns nitrogen from air and hydrogen from water into ammonia.',
    science:
      'N₂ and H₂ are compressed to around 150–300 atm and passed over a catalyst at 400–500 °C, forming NH₃. Ammonia is the starting point for nitric acid, fertilisers and nitrate-based explosives.',
    cost: { steel: 4, power: 3, iron_ore: 2, charcoal: 1 },
    boost: { wood: 3 },
    milestone: true,
    funFact:
      'Roughly half the nitrogen atoms in your body passed through a Haber–Bosch reactor, via the fertiliser that grew your food.',
  },
  {
    id: 'machine_gun',
    name: 'Machine Gun',
    emoji: '🔫',
    era: 'industry',
    prerequisites: ['pistol'],
    description: 'An automatic firearm that keeps firing as long as the trigger is held.',
    science:
      "Each shot's energy – recoil or bled-off propellant gas – cycles the action: ejecting the spent case, loading the next round and re-cocking. This self-powered loop allows hundreds of rounds per minute.",
    cost: { sulfur: 2, steel: 5 },
  },
  {
    id: 'polygraph',
    name: 'Polygraph',
    emoji: '📈',
    era: 'medicine',
    prerequisites: ['salt', 'wire'],
    description:
      'An instrument that records bodily stress signals in an attempt to judge whether someone is lying.',
    science:
      'It tracks pulse, blood pressure, breathing and skin conductance, which rises as sweat glands release salty, conductive moisture. These track arousal, not lying itself, so results are scientifically unreliable.',
    cost: { copper_ore: 4, salt: 2, charcoal: 1 },
  },
  {
    id: 'tractor',
    name: 'Tractor',
    emoji: '🚜',
    era: 'agriculture',
    prerequisites: ['engine'],
    description:
      'A powerful, slow-moving farm vehicle that pulls ploughs and other heavy implements.',
    science:
      'Low gearing trades speed for torque, letting a modest engine pull great loads. Large ridged rear tyres spread weight and bite into soil for traction, and a power take-off shaft drives attached machinery.',
    cost: { steel: 4, iron_ore: 2, charcoal: 1 },
    boost: { wood: 3, stone: 1 },
  },
  {
    id: 'landing_strip',
    name: 'Landing Strip',
    emoji: '🛬',
    era: 'aerospace',
    prerequisites: ['asphalt'],
    description:
      'A long, smooth, hard-surfaced runway where aircraft can take off and land safely.',
    science:
      "Asphalt is crushed stone bound with bitumen, a sticky hydrocarbon from crude oil that softens when hot. Laid on a compacted base, it flexes slightly under load instead of cracking, spreading each wheel's weight.",
    cost: { stone: 4, oil: 3 },
  },
  {
    id: 'headset',
    name: 'Headset',
    emoji: '🎧',
    era: 'communication',
    prerequisites: ['microphone', 'speaker'],
    description:
      'Earphones combined with a small microphone, for hands-free talking and listening.',
    science:
      'In the earpiece, a current through a coil in a magnetic field pushes a diaphragm to make sound. The microphone runs this in reverse: sound waves move a diaphragm, inducing a matching electrical signal.',
    cost: { copper_ore: 4, shells: 1 },
  },
  {
    id: 'sniper_rifle',
    name: 'Sniper Rifle',
    emoji: '🎯',
    era: 'industry',
    prerequisites: ['pistol', 'telescope'],
    description:
      'A long-barrelled precision rifle fitted with a telescopic sight for accurate shots at long range.',
    science:
      'Spiral rifling spins the bullet, stabilising it gyroscopically. The scope magnifies the target and its reticle is adjusted for bullet drop due to gravity and wind drift over the flight path.',
    cost: { glass: 2, steel: 4 },
  },
  {
    id: 'binoculars',
    name: 'Binoculars',
    emoji: '🔭',
    era: 'optics',
    prerequisites: ['telescope'],
    description:
      'A pair of telescopes mounted side by side, giving magnified 3D views of distant objects.',
    science:
      'Each side has an objective lens and an eyepiece. Prisms between them fold the light path, making the device compact and flipping the upside-down image upright; using both eyes preserves depth perception.',
    cost: { glass: 5, wood: 2 },
  },
  {
    id: 'weather_vane',
    name: 'Weather Vane',
    emoji: '🌬️',
    era: 'transport',
    prerequisites: ['copper'],
    description: 'A pivoting pointer that swings to show the direction the wind is blowing from.',
    science:
      'The tail has far more surface area than the nose, so wind pushes it downstream until the arrow points into the wind. A cup anemometer added alongside spins at a rate proportional to wind speed.',
    cost: { copper_ore: 4, stone: 1 },
  },
  {
    id: 'yardstick_dress',
    name: 'Range-Finding Striped Dress',
    emoji: '👗',
    era: 'optics',
    prerequisites: ['woven_cloth'],
    description:
      'A dress with evenly spaced stripes that doubles as a reference scale for judging distance.',
    science:
      "If you know an object's real size, its apparent angular size reveals the distance: distance ≈ true width ÷ angle (in radians). Stripes of known width give a ready-made reference for this calculation.",
    cost: { wood: 4, shells: 2 },
  },
  {
    id: 'encryption_device',
    name: 'Rotor Encryption Device',
    emoji: '🔐',
    era: 'computing',
    prerequisites: ['gear'],
    description:
      'A machine with turning rotors that scrambles letters of a message so only a matching machine can unscramble it.',
    science:
      'Each rotor is wired to swap letters; after every keypress a rotor steps on, like an odometer, so the substitution changes letter by letter. Reversing the path with the same starting positions restores the original text.',
    cost: { iron_ore: 4, wood: 2 },
  },
  {
    id: 'disc_changer',
    name: 'Disc Changer',
    emoji: '💿',
    era: 'communication',
    prerequisites: ['record_player', 'motor'],
    description:
      'A motorised mechanism that automatically swaps records on a turntable, like a jukebox.',
    science:
      'Cams and levers driven by the motor lift the tone arm, move a stored disc onto the platter and return the needle. Gear ratios and timing cams ensure each step happens in the right order every cycle.',
    cost: { iron_ore: 4, power: 2, glass: 1 },
  },
  {
    id: 'oscilloscope',
    name: 'Oscilloscope',
    emoji: '📈',
    era: 'electricity',
    prerequisites: ['braun_tube'],
    description: 'A test instrument that draws a changing voltage as a live trace on a screen.',
    science:
      "A CRT's electron beam is swept steadily left to right while the input voltage deflects it up and down via charged plates. The glowing phosphor traces a graph of voltage against time – a sound wave from a microphone becomes visible.",
    cost: { glass: 4, iron_ore: 2 },
  },
  {
    id: 'submarine',
    name: 'Submarine',
    emoji: '🛥️',
    era: 'transport',
    prerequisites: ['steel', 'engine', 'air_pump'],
    description:
      'A sealed vessel that can dive, travel and surface under its own power beneath the sea.',
    science:
      'Ballast tanks flood with water to make the hull denser than seawater, and compressed air blows them out to rise. A strong cylindrical hull resists water pressure, which increases by about 1 atm every 10 m of depth.',
    cost: { steel: 5, iron_ore: 2, charcoal: 1 },
  },
  {
    id: 'ramming_bomb',
    name: 'Spar Torpedo',
    emoji: '💣',
    era: 'industry',
    prerequisites: ['submarine', 'dynamite'],
    description:
      "An explosive charge mounted on a long pole at a vessel's bow, detonated against an enemy hull.",
    science:
      'Exploding in contact with the hull, underwater, is far more damaging than in air: water is nearly incompressible, so it transmits the shock wave and gas bubble pulse directly into the target.',
    cost: { sulfur: 4, wood: 3, steel: 1 },
  },
  {
    id: 'grappling_hooks',
    name: 'Grappling Hooks',
    emoji: '🪝',
    era: 'metallurgy',
    prerequisites: ['steel', 'rope'],
    description:
      'Multi-pronged steel hooks on ropes, thrown to snag a ledge for climbing or hauling.',
    science:
      "Several curved prongs mean at least one catches whatever angle it lands. Hardened steel resists bending, and the rope's breaking strength must far exceed the climber's weight because sudden jerks multiply the load.",
    cost: { steel: 5, wood: 2 },
  },
  {
    id: 'turret',
    name: 'Deck Turret',
    emoji: '🔫',
    era: 'industry',
    prerequisites: ['machine_gun'],
    description:
      "A heavy mounted gun on a ship's deck that can rotate and elevate to aim in any direction.",
    science:
      'A turntable on large bearings lets the mount traverse smoothly despite the weight, while a fixed mounting absorbs recoil far better than a person can. Counterweights balance the barrel so it can be elevated easily.',
    cost: { steel: 5, sulfur: 2, charcoal: 1 },
  },
  {
    id: 'canoe',
    name: 'Canoe',
    emoji: '🛶',
    era: 'transport',
    prerequisites: ['raft'],
    description:
      'A narrow, lightweight boat paddled through rivers, here camouflaged with branches.',
    science:
      "A boat floats when it displaces water weighing as much as itself (Archimedes' principle). A slim hull cuts drag for speed, while a low centre of gravity from kneeling paddlers keeps it from tipping.",
    cost: { wood: 4 },
    boost: { shells: 1 },
  },
  {
    id: 'safe',
    name: 'Vault Safe',
    emoji: '🔒',
    era: 'metallurgy',
    prerequisites: ['steel', 'gear'],
    description:
      'A massive steel strongbox opened only by turning two keys and a handwheel together.',
    science:
      'Turning the handwheel drives gears that withdraw thick steel bolts from the frame. Key mechanisms with rotating discs only align when the right key is inserted, and requiring two keys stops any one person opening it.',
    cost: { steel: 5, stone: 2 },
  },
  {
    id: 'fake_blood',
    name: 'Stage Blood',
    emoji: '🩸',
    era: 'agriculture',
    prerequisites: ['pottery'],
    description: 'Packets of red liquid that mimic blood for staged injuries or theatre.',
    science:
      "Crushed grapes contain anthocyanins, pigments that look red in acidic juice. Real blood's colour comes from iron-containing haemoglobin, so a convincing fake must match both its hue and its slightly thick consistency.",
    cost: { clay: 3, shells: 1 },
  },
  {
    id: 'kudayari',
    name: 'Kudayari (Pipe Spear)',
    emoji: '🔱',
    era: 'metallurgy',
    prerequisites: ['iron'],
    description:
      'A spear whose shaft slides through a metal tube held in the front hand, allowing fast, straight thrusts.',
    science:
      "The hollow tube acts as a low-friction bearing: the front hand guides while the rear hand drives the shaft, which can twist freely. Less friction means more of the thrust's energy goes into the strike.",
    cost: { iron_ore: 5, wood: 3 },
  },
  {
    id: 'hanging_shelter',
    name: 'Hanging Gourd Shelter',
    emoji: '🎃',
    era: 'stone',
    prerequisites: ['rope'],
    description:
      'A hollowed giant gourd hung from a tree by ropes, forming a refuge out of reach of predators.',
    science:
      "A gourd's tough, lignified rind dries into a hard shell. Hanging it from a branch means the load is carried in tension by ropes, and height keeps ground-dwelling animals from reaching the occupant.",
    cost: { wood: 3 },
  },
  {
    id: 'phosphorescent_paint',
    name: 'Phosphorescent Paint',
    emoji: '🌟',
    era: 'chemistry',
    prerequisites: ['chalcopyrite'],
    description:
      'Glow-in-the-dark paint that keeps shining after the lights go out, used to make signs visible at night.',
    science:
      'Zinc sulfide doped with traces of copper absorbs light, trapping energised electrons in defects in the crystal. They slowly escape and fall back, releasing a greenish glow for minutes to hours.',
    cost: { shells: 3, charcoal: 1 },
  },
  {
    id: 'soyuz_capsule',
    name: 'Soyuz Capsule',
    emoji: '🛰️',
    era: 'aerospace',
    prerequisites: [],
    description:
      'A battered spacecraft descent module that survived re-entry and became a storehouse for precious objects.',
    science:
      "A descent capsule's blunt base pushes a shock wave ahead of it, keeping the hottest gas – thousands of degrees – off the hull. An ablative heat shield chars and erodes away, carrying heat off with it.",
    cost: { stone: 2, clay: 1 },
  },
  {
    id: 'soyuz_kit',
    name: 'Soyuz Survival Kit',
    emoji: '🧰',
    era: 'aerospace',
    prerequisites: ['soyuz_capsule'],
    description:
      'A spacecraft emergency pack with tools and supplies for surviving after an off-target landing.',
    science:
      'Capsules can land far from rescue, so kits carry a knife or machete, fire starters, signalling devices, first aid and water. Warm, reflective materials limit body heat loss by radiation.',
    cost: { shells: 2, stone: 1 },
  },
  {
    id: 'abandoned_lifeboat',
    name: 'Abandoned Lifeboat',
    emoji: '🚣',
    era: 'transport',
    prerequisites: [],
    description:
      'An old rowing boat left behind on an island, still usable for short sea crossings.',
    science:
      "Lifeboats are built with sealed air compartments or buoyant material so they stay afloat even when swamped. Oars act as levers, with the oarlock as the pivot, converting the rower's pull into thrust.",
    cost: { wood: 3 },
  },
  {
    id: 'kickball',
    name: 'Leather Kickball',
    emoji: '⚽',
    era: 'stone',
    prerequisites: ['leather_hide'],
    description: 'A ball sewn from leather panels and stuffed or inflated, for games and play.',
    science:
      'Tanning cross-links collagen fibres in hide so leather resists rot and stays flexible. Stitching curved panels approximates a sphere; an inflated bladder makes the ball bounce by storing and returning elastic energy.',
    cost: { shells: 3, stone: 1 },
  },
  {
    id: 'shaver_motor',
    name: 'Electric Shaver Motor',
    emoji: '🪒',
    era: 'electricity',
    prerequisites: ['soyuz_kit'],
    description: 'A tiny electric motor salvaged from a shaver to drive precision machinery.',
    science:
      "A DC motor spins because current in its coils, sitting in a permanent magnet's field, feels a sideways force. A commutator flips the current every half turn so the torque always pushes the same way.",
    cost: { stone: 4, wood: 2 },
  },
  {
    id: 'diamond_ring',
    name: 'Diamond Ring',
    emoji: '💍',
    era: 'aerospace',
    prerequisites: ['soyuz_capsule'],
    description: 'A ring set with a diamond, hard enough to scratch grooves into glass.',
    science:
      'Diamond is pure carbon in a rigid 3D network of covalent bonds, making it the hardest natural material – 10 on the Mohs scale. Glass is only about 5.5, so a diamond point easily cuts it.',
    cost: { stone: 3, shells: 1 },
  },
  {
    id: 'disc_cutting_lathe',
    name: 'Disc-Cutting Lathe',
    emoji: '💿',
    era: 'communication',
    prerequisites: ['shaver_motor', 'diamond_ring'],
    description:
      'A turntable and cutting stylus that carve sound waves as a spiral groove into a disc.',
    science:
      "Sound vibrates the cutting stylus side to side while the disc turns and the head slowly moves inward. The wavy groove is a physical copy of the sound's waveform, which a playback needle later traces.",
    cost: { wood: 4, stone: 2 },
  },
  {
    id: 'glass_record',
    name: 'Glass Record',
    emoji: '📀',
    era: 'communication',
    prerequisites: ['disc_cutting_lathe', 'glass'],
    description:
      'A durable glass disc etched with recorded voices and music, meant to last for ages.',
    science:
      "Glass is chemically inert and does not rot or warp like shellac or vinyl, so the groove survives for centuries. Playback converts the groove's wiggles back into vibrations that a horn or speaker amplifies.",
    cost: { glass: 4, stone: 1 },
  },
];

export const NODE_BY_ID: ReadonlyMap<string, TechNode> = new Map(TECH_TREE.map((n) => [n.id, n]));

/**
 * TidyHomeLab — Product Catalog & Guides Metadata
 *
 * HOW TO UPDATE WEEKLY (2 minutes):
 * 1. Find a great Kitchen or Home product on Amazon.com
 * 2. Copy your Amazon SiteStripe "Text" link (after your US account is approved)
 * 3. Paste it into the `amazonUrl` field below — or add a new object to PRODUCTS.
 *
 * NOTE: Do NOT hardcode exact dollar prices (e.g. "$24.99") so your site stays
 * compliant with Amazon Associates policies without daily price updates.
 */
window.PRODUCTS = [
  {
    id: "under-bed-storage-containers",
    title: "Low-Profile Under Bed Storage Containers (Clear Lid, Breathable)",
    category: "Home",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Off-season sweaters, spare bedding & small-apartment closets",
    whyPicked:
      "Turns dead clearance beneath platform and rail beds into calm, dust-free storage with clear vinyl viewing tops, two-way zippers, and reinforced stitched pull handles.",
    features: [
      "Low-profile ~6\" height · fits most rail & platform frames",
      "Clear top viewing window + breathable non-woven fabric",
      "Stitched front & side handles · folds flat when empty"
    ],
    image: "assets/prod-under-bed-storage.jpg",
    imageAlt: "Editorial illustration of a low-profile grey fabric under-bed storage container with clear window holding folded winter sweaters",
    amazonUrl: "https://www.amazon.com/s?k=under+bed+storage+containers+clear+lid+breathable",
    guides: ["under-bed-storage-containers-guide"]
  },
  {
    id: "electric-milk-frother",
    title: "Electric Milk Frother Handheld Wand (USB-C Rechargeable)",
    category: "Coffee Bar",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Winter lattes, iced cold foam, matcha & small coffee corners",
    whyPicked:
      "Drawer-sized 304 stainless steel whisk delivers creamy foam in 20 seconds right inside your mug — zero extra pitcher clutter and a 15-second warm rinse habit.",
    features: [
      "USB-C rechargeable multi-speed torque (low for matcha, high for foam)",
      "Food-grade 304 stainless steel shaft & whisk tip",
      "Compact slim footprint · rinses clean in 15 seconds"
    ],
    image: "assets/prod-milk-frother.jpg",
    imageAlt: "Editorial illustration of a matte black handheld electric milk frother swirling creamy latte foam in a glass mug",
    amazonUrl: "https://www.amazon.com/s?k=electric+milk+frother+handheld+usb+rechargeable",
    guides: ["electric-milk-frother-guide"]
  },
  {
    id: "lazy-susan-turntable-2pack",
    title: "Clear Lazy Susan Turntable Organizer (2-Pack, 10\"–12\")",
    category: "Pantry",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Deep pantry shelves, oils, vinegar & refrigerator condiments",
    whyPicked:
      "High-rim clear BPA-free turntables glide smoothly on stainless steel ball bearings so back-row jars stop expiring out of sight in deep cabinets and fridges.",
    features: [
      "Clear BPA-free PET/acrylic with 3\"+ tall tip-resistant rims",
      "Smooth stainless steel ball-bearing rotation track",
      "Fridge-safe & wipe-clean (hand wash recommended)"
    ],
    image: "assets/prod-lazy-susan.jpg",
    imageAlt: "Editorial illustration of a clear rotating lazy susan organizer holding olive oil, honey, and spice jars",
    amazonUrl: "https://www.amazon.com/s?k=clear+lazy+susan+turntable+organizer+pantry+fridge+2+pack",
    guides: ["lazy-susan-pantry-fridge-guide"]
  },
  {
    id: "waterproof-boot-tray",
    title: "Waterproof Raised-Rim Boot Tray (Entryway Snow & Salt Mat)",
    category: "Home",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Winter slush, road salt, wet boots & narrow apartment halls",
    whyPicked:
      "Seamless molded rubber or heavy plastic basin with a 1.25\"+ raised lip locks melting snow and gritty ice-melt off oak and laminate floors — dumps and rinses in seconds.",
    features: [
      "Raised 1.25\"–1.5\" spill-proof lip · zero leaking seams",
      "Interior drainage ribs lift wet soles above meltwater",
      "Salt- & rust-proof · doubles as plant or pet-bowl mat"
    ],
    image: "assets/prod-boot-tray.jpg",
    imageAlt: "Editorial illustration of two brown winter boots resting neatly on a matte charcoal raised-rim waterproof boot tray",
    amazonUrl: "https://www.amazon.com/s?k=waterproof+rubber+boot+tray+entryway+raised+lip",
    guides: ["waterproof-boot-tray-entryway"]
  },
  {
    id: "thermal-blackout-curtains",
    title: "Thermal Insulated Blackout Curtains (Triple-Weave Set)",
    category: "Home",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Drafty winter windows, bedrooms & living room glare control",
    whyPicked:
      "Dense multi-layer triple-weave panels trap a buffer of still air beside cold winter glass, soften street noise, and help hold daytime warmth inside after sunset.",
    features: [
      "Triple-weave or thermal-lined blackout light & chill barrier",
      "Standard grommet or back-tab headers for easy hanging",
      "Machine washable (check tag) · year-round summer/winter use"
    ],
    image: "assets/prod-thermal-curtains.jpg",
    imageAlt: "Editorial illustration of oat-beige thermal insulated blackout curtains framing a snowy winter apartment window",
    amazonUrl: "https://www.amazon.com/s?k=thermal+insulated+blackout+curtains+triple+weave",
    guides: ["thermal-insulated-blackout-curtains"]
  },
  {
    id: "bedsure-heated-throw-blanket",
    title: "Bedsure Heated Throw Blanket (50\"×60\", Grey, Flannel & Sherpa)",
    category: "Home",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Cozy sofa evenings, home office desks & 100W personal warmth",
    whyPicked:
      "Plush 220 GSM flannel top + 200 GSM sherpa backing delivers fast, soft warmth on just 100W — with 6 heat levels, 6 timers (1–10H), Preheat mode, 8-hour auto shut-off, and ETL/FCC certification.",
    features: [
      "50\" × 60\" throw (3.28 lbs) · machine washable with detachable cord",
      "6 heat levels, 1–10H timers, Preheat mode & 8H auto shut-off",
      "100W / 120V AC energy saver · ETL & FCC certified"
    ],
    image: "assets/prod-bedsure-heated-blanket.jpg",
    imageAlt: "Smiling woman in a cream cable-knit turtleneck wrapped in the grey flannel and white sherpa Bedsure 50x60 heated throw blanket holding its white digital controller",
    amazonUrl: "https://link.amazon/B0az773A6",
    guides: ["bedsure-heated-throw-blanket"]
  },
  {
    id: "cosori-electric-kettle",
    title: "Cosori 1.7L Glass Electric Kettle (No Plastic Contact, Black)",
    category: "Kitchen",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Daily tea, pour-over coffee & cozy winter mornings",
    whyPicked:
      "Clear borosilicate glass with a stainless steel inner lid and filter means zero plastic touches boiling water — 1500W element boils 2 cups under 3 minutes with Strix auto shut-off and boil-dry protection.",
    features: [
      "1.7L borosilicate glass + stainless steel inner lid & spout filter",
      "1500W rapid boil (0.5L / 2 cups in under 3 minutes)",
      "Strix thermostat auto shut-off (30 sec) + wide-mouth cleaning"
    ],
    image: "assets/prod-cosori-kettle.jpg",
    imageAlt: "Smiling woman in a sage knit cardigan pouring steaming hot water from the black and glass 1.7L Cosori electric kettle into a stoneware tea mug on a bright snowy morning",
    amazonUrl: "https://link.amazon/B08n6kiZ6",
    guides: ["cosori-electric-kettle"]
  },
  {
    id: "levoit-top-fill-humidifier",
    title: "Levoit Top-Fill Cool Mist Humidifier (Classic 160, 2.5L)",
    category: "Home",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Dry winter bedrooms, nurseries & quiet home offices (up to 219 sq. ft.)",
    whyPicked:
      "Wide top-fill 2.5L tank refills cleanly without flipping, runs up to 25 hours at a sleep-quiet 25 dB (lights off), and features an easy-clean detachable base with auto shut-off.",
    features: [
      "2.5L top-fill tank · up to 25 hours runtime (219 sq. ft. coverage)",
      "Whisper-quiet 25 dB ultrasonic cool mist + 360° rotating nozzle",
      "Simple knob control, BPA-free build & auto shut-off safety"
    ],
    image: "assets/prod-levoit-humidifier.jpg",
    imageAlt: "Smiling woman in oatmeal loungewear pouring clear water from a glass pitcher into the open top-fill 2.5L Levoit Classic 160 humidifier on a wooden winter nightstand",
    amazonUrl: "https://link.amazon/B0in3PK4i",
    guides: ["levoit-top-fill-humidifier"]
  },
  {
    id: "duck-window-insulation-kit",
    title: "Duck Brand Winter Window Insulation Kit (Clear, 10-Pack)",
    category: "Home",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Drafty single-pane apartment & home windows (up to 10 panes)",
    whyPicked:
      "Continuous 62\" × 210\" clear heat-shrink film rolls mean no pre-measuring — installs cleanly with scissors and a hair dryer for crystal-clear winter draft protection across 10 standard 3'×5' windows.",
    features: [
      "2 rolls of clear film (62\" × 210\" each / 180.83 sq. ft. total)",
      "4 rolls of double-sided window tape (0.5\" × 42 ft each)",
      "Fits clean, dry painted/finished wood, aluminum & vinyl trim"
    ],
    image: "assets/prod-window-insulation-kit.jpg",
    imageAlt: "Smiling woman in a cream cable-knit sweater using a white hair dryer to shrink crystal-clear winter insulation film over a snowy apartment window",
    amazonUrl: "https://link.amazon/B0cKwicVc",
    guides: ["window-insulation-kit"]
  },
  {
    id: "homeprotect-door-draft-stopper",
    title: "HomeProtect 36\" Single-Sided Door Draft Stopper (Black)",
    category: "Home",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Drafty front, bedroom & apartment doors (gaps up to 1.5\")",
    whyPicked:
      "Affordable no-drill peel-and-stick winter seal with abrasion-resistant black polyester fabric and trimmable 36\" × 1.8\" foam core — blocks cold drafts, hallway noise, light, dust, and cooking odors.",
    features: [
      "36\"L × 1.8\"W × 1.8\"Th (cut-to-fit doors up to 36\" wide, 1.5\" max gap)",
      "Single-sided abrasion-resistant polyester sleeve (lightweight 6 oz)",
      "Zero-drill adhesive install for interior & exterior doors"
    ],
    image: "assets/prod-door-draft-stopper.jpg",
    imageAlt: "Smiling woman in a sage knit sweater pressing a matte black 36-inch door draft stopper snugly along the bottom of a white paneled winter apartment door",
    amazonUrl: "https://link.amazon/B0enmTe3k",
    guides: ["door-draft-stopper"]
  },
  {
    id: "dreo-smart-wall-heater",
    title: "DREO Smart Wall Heater, 1500W (White, Standard)",
    category: "Home",
    budgetTier: "over-50",
    budgetLabel: "Check live price",
    bestFor: "Bedrooms, home offices & floor-free winter warmth",
    whyPicked:
      "Mounts flat off the floor with an included drilling guide while delivering 1500W PTC ceramic heat, 120° wide oscillation, a 41–95°F thermostat (1°F steps), 24H timer, and DREO app/Alexa control.",
    features: [
      "1500W / 120V (12.5A) forced-air PTC heater rated for 215 sq. ft.",
      "120° wide oscillation & auto-dimming LED panel for bedroom sleep",
      "Wi-Fi app scheduling, Alexa/Google Home voice & handheld remote"
    ],
    image: "assets/prod-dreo-wall-heater.jpg",
    imageAlt: "Woman adjusting the white wall-mounted DREO Smart Wall Heater with its remote in a sunlit winter home office",
    amazonUrl: "https://link.amazon/B02LEYXhE",
    guides: ["dreo-smart-wall-heater"]
  },
  {
    id: "gashell-wire-shelf-covers",
    title: "Gashell 4-Pack Bamboo Wire Shelf Covers (33\"W × 16\"D × 2.5\"H)",
    category: "Pantry",
    budgetTier: "over-50",
    budgetLabel: "Check live price",
    bestFor: "Wire pantry shelves, closets & small jars",
    whyPicked:
      "Turns cold, bumpy wire racks into warm, flat wood-toned shelving in seconds — hand-sanded waterproof bamboo snaps on with zero tools so spice jars and bags stop tipping.",
    features: [
      "4-pack natural bamboo covers (33\"W × 16\"D × 2.5\"H; other sizes on listing)",
      "Hand-sanded waterproof & scratch-resistant protective finish",
      "Tool-free snap-on connectors (detachable & wobble-free)"
    ],
    image: "assets/prod-gashell-wire-covers.jpg",
    imageAlt: "Natural honey-toned bamboo wire shelf covers snapped over white metal pantry shelves holding spice jars, glass pasta canisters, and canned tomatoes",
    amazonUrl: "https://link.amazon/B0eegycOx",
    guides: ["small-pantry-shelving-ideas"]
  },
  {
    id: "kitsure-dish-drying-rack",
    title: "Kitsure Compact Black Dish Drying Rack (12\"W × 15.5\"L × 5\"H)",
    category: "Kitchen",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Small apartment counters & undermount sinks",
    whyPicked:
      "Low-profile 12\" × 15.5\" × 5\" rust-proof black dish rack holds up to 10 plates plus bowls and glasses, with a rotatable removable drain spout and detachable 2-slot cutlery caddy.",
    features: [
      "Compact 12\"W × 15.5\"L × 5\"H footprint (lightweight 2.64 lbs)",
      "Rotatable & removable drain spout + plastic drainboard",
      "Detachable 2-compartment cutlery caddy & slip-resistant base"
    ],
    image: "assets/prod-kitsure-dish-rack.jpg",
    imageAlt: "Compact matte black Kitsure dish drying rack beside a white undermount kitchen sink holding ceramic plates, bowls, glasses, and detachable cutlery caddy",
    amazonUrl: "https://link.amazon/B01r0iDmD",
    guides: ["small-dish-drying-rack"]
  },
  {
    id: "seinloes-framed-cabinet-organizer",
    title: "Seinloes 2-Pack Expandable Pull Out Cabinet Organizer (Framed Cabinets)",
    category: "Kitchen",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Framed cabinets with lips up to 0.4\"",
    whyPicked:
      "Includes raising pads so drawers clear traditional face-frame cabinet edges up to 0.4\" tall, with 3-stage full-extension slides, adjustable 12.05\"–20.4\" width, and drill-free adhesive or optional screw mounting.",
    features: [
      "2-pack white drawers adjust 12.05\"–20.4\" wide × 20.75\" deep × 2.8\" high",
      "Raising pads included for framed & frameless cabinets (up to 0.4\" lip)",
      "3-stage full-extension slides with 3 reinforced rails (40,000+ cycles)"
    ],
    image: "assets/prod-seinloes-drawer.jpg",
    imageAlt: "Matte white expandable pull out cabinet organizer extended forward over raising pads clearing a cream framed Shaker cabinet lip",
    amazonUrl: "https://link.amazon/B0dLCMmGH",
    guides: ["pull-out-cabinet-organizer-framed-cabinets"]
  },
  {
    id: "paketa-pullout-organizer",
    title: "PAKETA 4-Pack Expandable Pull Out Cabinet Organizer (21\" Deep)",
    category: "Kitchen",
    budgetTier: "over-50",
    budgetLabel: "Check live price",
    bestFor: "Deep lower cabinets, cookware & pantry cans",
    whyPicked:
      "Expands 12\" to 20\" wide with upgraded 3 slide rails holding up to 65 lbs — turning dark, hard-to-reach base cabinets into smooth full-depth sliding drawers.",
    features: [
      "4-pack expandable drawers adjust from 12\" to 20\" wide",
      "Full 21\" depth with upgraded 3 steel slide rails",
      "Heavy-duty 65 lb load capacity for pots, dishes & cans"
    ],
    image: "assets/prod-pullout-drawer.jpg",
    imageAlt: "Matte white expandable pull out cabinet organizer inside a cream Shaker lower kitchen cabinet",
    amazonUrl: "https://link.amazon/B0htZbBWA",
    guides: ["pull-out-cabinet-organizer"]
  },
  {
    id: "ulg-door-organizer",
    title: "ULG 5-Shelf Over the Door Hanging Storage Organizer (Dark Grey)",
    category: "Pantry",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Pantry doors, closets, bathrooms & nurseries",
    whyPicked:
      "Turns one blank interior door into five deep shelves with clear front windows and 10 mesh side pockets — zero drilling, rated up to 44 lbs for everyday lightweight storage.",
    features: [
      "5 structured shelves with clear front viewing windows",
      "10 mesh side pockets for wraps, tools & small grabs",
      "No-drill over-the-door hooks in calm dark grey fabric"
    ],
    image: "assets/prod-door-organizer.jpg",
    imageAlt: "Dark grey 5-shelf over the door storage organizer with clear front windows and mesh side pockets",
    amazonUrl: "https://link.amazon/B07uRCtCg",
    guides: ["over-the-door-storage-organizer"]
  },
  {
    id: "bamboo-pantry-bins",
    title: "3-Tier Stackable Bamboo Pantry Storage Bins (Potato & Onion Baskets)",
    category: "Pantry",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Potatoes, onions, garlic & fruit",
    whyPicked:
      "Slatted natural bamboo walls keep produce ventilated longer, while cut-out handles and removable dividers turn one shelf into three clean, grab-and-go zones.",
    features: [
      "Breathable slatted bamboo sides reduce trapped moisture",
      "Removable divider separates onions, garlic, or snacks",
      "Stackable 3-tier design with integrated carry handles"
    ],
    image: "assets/prod-bamboo-pantry-bins.jpg",
    imageAlt: "3-tier stackable bamboo pantry storage bins holding apples, lemons, onions, garlic, and potatoes",
    amazonUrl: "https://link.amazon/B07u7Hu7x",
    guides: ["stackable-bamboo-pantry-bins"]
  },
  {
    id: "kitchenaid-flex-edge-beater",
    title: "Grey Silicone Flex Edge Beater (KitchenAid 4.5–5 Qt Tilt-Head)",
    category: "Kitchen",
    budgetTier: "under-25",
    budgetLabel: "Check live price",
    bestFor: "Cookies, cake batter & frosting",
    whyPicked:
      "Flexible silicone scraper edges sweep the sides of your 4.5–5 Qt KitchenAid tilt-head bowl while mixing so butter and sugar incorporate evenly without constant pauses.",
    features: [
      "Compatible with 4.5–5 Qt KitchenAid tilt-head bowls",
      "Soft grey silicone edges wipe bowl walls cleanly",
      "Cuts down on manual spatula scraping while baking"
    ],
    image: "assets/prod-flex-edge-beater.jpg",
    imageAlt: "Grey silicone flex edge beater resting beside stainless steel stand mixer bowl with creamy batter",
    amazonUrl: "https://link.amazon/B07K0u7Rv",
    guides: ["flex-edge-beater-review"]
  },
  {
    id: "kitchenaid-mixer-slider",
    title: "2-in-1 Pine Wood Mixer Slider with Storage (KitchenAid 4.5–5 Qt)",
    category: "Kitchen",
    budgetTier: "25-50",
    budgetLabel: "Check live price",
    bestFor: "Heavy stand mixers & baking corners",
    whyPicked:
      "Glides a heavy KitchenAid 4.5–5 Qt tilt-head mixer smoothly forward from beneath upper cabinets while keeping everyday attachments tucked neatly right underneath.",
    features: [
      "Sized for 4.5–5 Qt KitchenAid tilt-head stand mixers",
      "Smooth-gliding pine wood mat protects stone & wood counters",
      "Built-in storage keeps beater, whisk & dough hook together"
    ],
    image: "assets/prod-mixer-slider.jpg",
    imageAlt: "Cream stand mixer on a natural pine wood sliding caddy tray with pull-out attachment storage drawer",
    amazonUrl: "https://link.amazon/B02QEXz21",
    guides: ["kitchenaid-mixer-slider"]
  },
  {
    id: "bamboo-drawer-organizer",
    title: "Expandable Bamboo Cutlery & Utensil Drawer Organizer",
    category: "Kitchen",
    budgetTier: "under-25",
    budgetLabel: "Typically under $25",
    bestFor: "Shallow apartment drawers",
    whyPicked:
      "Adjustable side trays expand to lock tightly into awkward drawer widths so wooden spoons, measuring sets, and daily cutlery stop sliding around.",
    features: [
      "Natural bamboo finish wipes clean easily",
      "Expandable width fits narrow and wide drawers",
      "Deep compartments separate utensils by use"
    ],
    image: "assets/prod-drawer-bamboo.jpg",
    imageAlt: "Expandable natural bamboo drawer organizer holding cutlery and wooden utensils",
    // Replace with your exact SiteStripe link from Amazon.com Associates
    amazonUrl: "https://www.amazon.com/s?k=expandable+bamboo+kitchen+drawer+organizer",
    guides: ["tiny-kitchen-organizers"]
  },
  {
    id: "magnetic-spice-shelf",
    title: "Matte Black Magnetic Fridge Spice Rack (2-Pack)",
    category: "Kitchen",
    budgetTier: "under-25",
    budgetLabel: "Typically under $25",
    bestFor: "Zero-drill renter kitchens",
    whyPicked:
      "Strong rear magnets turn the unused side of your refrigerator into a calm, visible spice shelf — freeing up an entire cabinet without drilling holes.",
    features: [
      "No tools, screws, or damage to rentals",
      "Guard rails keep glass jars secure",
      "Holds spices, oil cruets, and tea tins"
    ],
    image: "assets/prod-spice-rack.jpg",
    imageAlt: "Matte black magnetic spice rack holding glass jars with bamboo lids",
    amazonUrl: "https://www.amazon.com/s?k=magnetic+spice+rack+refrigerator+2+pack",
    guides: ["tiny-kitchen-organizers"]
  },
  {
    id: "rollup-dish-rack",
    title: "Roll-Up Stainless Steel Over-Sink Drying Rack",
    category: "Kitchen",
    budgetTier: "under-25",
    budgetLabel: "Typically under $25",
    bestFor: "Tight counter space",
    whyPicked:
      "Replaces bulky countertop drainers completely. Use it to air-dry bowls or rinse produce straight over the sink, then roll it up into a slim drawer when done.",
    features: [
      "Non-slip silicone edges grip sink rims",
      "Doubles as a heat-safe trivet for hot pans",
      "Rolls flat for compact drawer storage"
    ],
    image: "assets/prod-dish-rack.jpg",
    imageAlt: "Foldable stainless steel and charcoal roll-up dish drying rack over a ceramic sink",
    amazonUrl: "https://www.amazon.com/s?k=roll+up+dish+drying+rack+over+sink+stainless+steel",
    guides: ["tiny-kitchen-organizers"]
  },
  {
    id: "adjustable-pan-organizer",
    title: "Adjustable Cabinet Pot Lid & Skillet Organizer",
    category: "Kitchen",
    budgetTier: "25-50",
    budgetLabel: "Typically $25–$50",
    bestFor: "Cluttered lower cabinets",
    whyPicked:
      "Storing skillets and lids vertically stops you from unstacking five heavy pans just to reach one frying pan — and protects non-stick ceramic finishes from scratches.",
    features: [
      "Moveable dividers fit slim lids or deep skillets",
      "Keeps heavy cookware easy to grab one-handed",
      "Works vertically or horizontally inside cabinets"
    ],
    image: "assets/prod-pot-lid-rack.jpg",
    imageAlt: "Adjustable matte cream and steel organizer holding skillets and lids vertically in cabinet",
    amazonUrl: "https://www.amazon.com/s?k=adjustable+pan+and+pot+lid+organizer+cabinet",
    guides: ["tiny-kitchen-organizers"]
  },
  {
    id: "under-sink-sliding-rack",
    title: "Two-Tier Sliding Under-Sink Cabinet Organizer",
    category: "Home",
    budgetTier: "25-50",
    budgetLabel: "Typically $25–$50",
    bestFor: "Deep under-sink plumbing",
    whyPicked:
      "Pull-out baskets turn the dark, messy space beneath your sink into two neat rows for dish soaps, cloths, and scrub brushes — with zero bottles lost at the back.",
    features: [
      "Smooth sliding lower tier for instant access",
      "Wire baskets drain moisture and wipe clean",
      "Narrow profile fits cleanly around drain pipes"
    ],
    image: "assets/prod-undersink.jpg",
    imageAlt: "Two-tier sliding white under-sink organizer holding amber soap bottles and cloths",
    amazonUrl: "https://www.amazon.com/s?k=two+tier+pull+out+under+sink+organizer",
    guides: ["tiny-kitchen-organizers"]
  },
  {
    id: "fridge-produce-bins",
    title: "Clear Stackable Fridge & Produce Storage Bins",
    category: "Pantry",
    budgetTier: "under-25",
    budgetLabel: "Typically under $25",
    bestFor: "Reducing forgotten produce",
    whyPicked:
      "Grouping berries, citrus, herbs, and snacks inside crystal-clear stackable bins makes every shelf scannable in one glance so groceries actually get eaten before spoiling.",
    features: [
      "Built-in handles pull out like drawers",
      "Lids allow vertical stacking to double shelf height",
      "BPA-free clear walls show contents immediately"
    ],
    image: "assets/prod-fridge-bins.jpg",
    imageAlt: "Clear stackable refrigerator bins holding limes, berries, carrots, and fresh herbs",
    amazonUrl: "https://www.amazon.com/s?k=clear+stackable+fridge+organizer+bins+with+lids",
    guides: ["pantry-under-25"]
  },
  {
    id: "glass-bamboo-containers",
    title: "Airtight Glass Storage Containers with Bamboo Lids",
    category: "Pantry",
    budgetTier: "25-50",
    budgetLabel: "Typically $25–$50",
    bestFor: "Prep, leftovers & open shelves",
    whyPicked:
      "Heavy borosilicate glass resists stains and odors far better than plastic, and uniform stackable shapes keep pantry shelves and fridge doors remarkably calm.",
    features: [
      "Silicone-sealed bamboo lids lock out moisture",
      "Oven and microwave safe glass bases (without lid)",
      "Replaces mismatched takeaway tubs"
    ],
    image: "assets/prod-glass-containers.jpg",
    imageAlt: "Stackable clear glass food storage containers with bamboo lids on marble counter",
    amazonUrl: "https://www.amazon.com/s?k=glass+food+storage+containers+with+bamboo+lids",
    guides: ["pantry-under-25"]
  },
  {
    id: "coffee-bean-canister",
    title: "Matte Ceramic-Style Airtight Coffee Canister & Scoop",
    category: "Coffee Bar",
    budgetTier: "25-50",
    budgetLabel: "Typically $25–$50",
    bestFor: "Morning pour-over routines",
    whyPicked:
      "Keeping whole beans or grounds away from light and kitchen humidity preserves aroma longer — while giving your counter one sculptural, clutter-free centerpiece.",
    features: [
      "Opaque matte body protects beans from sunlight",
      "Silicone gasket lid seals in freshness",
      "Pairs cleanly with glass pour-over carafes"
    ],
    image: "assets/prod-coffee-canister.jpg",
    imageAlt: "Matte cream airtight coffee bean canister with walnut lid and scoop beside glass carafe",
    amazonUrl: "https://www.amazon.com/s?k=airtight+coffee+bean+canister+matte+white+wood+lid",
    guides: ["coffee-corner-upgrades"]
  },
  {
    id: "entryway-woven-catchall",
    title: "Entryway Woven Rope Basket & Ceramic Catchall Set",
    category: "Home",
    budgetTier: "under-25",
    budgetLabel: "Typically under $25",
    bestFor: "Keys, mail & hallway clutter",
    whyPicked:
      "Small daily items spread across kitchen counters when there is no drop zone by the door. A shallow ceramic dish and soft rope basket stop clutter before it reaches your kitchen.",
    features: [
      "Soft woven cotton protects wood shelves",
      "Low-profile catchall corrals keys and daily essentials",
      "Warm neutral texture suits modern or cozy homes"
    ],
    image: "assets/prod-entryway-home.jpg",
    imageAlt: "Minimalist oak entryway shelf with ceramic catchall tray, rolled linen towels, and cotton rope basket",
    amazonUrl: "https://www.amazon.com/s?k=woven+cotton+rope+basket+ceramic+catchall+tray",
    guides: ["pantry-under-25"]
  }
];

window.GUIDES = [
  {
    slug: "guides/under-bed-storage-containers-guide",
    eyebrow: "New · Small Apartment Reset",
    title: "Under Bed Storage Containers Guide: Reclaim Small Apartment Closet Space",
    excerpt:
      "Turn dead clearance beneath your bed into calm, dust-free seasonal storage: fabric vs. hard plastic, height clearance math, clear lids, and EPA moisture-safe habits.",
    readTime: "8 min read",
    updated: "January 2, 2027",
    image: "assets/prod-under-bed-storage.jpg",
    imageAlt: "Editorial illustration of a low-profile grey fabric under-bed storage container with clear window holding folded winter sweaters"
  },
  {
    slug: "guides/electric-milk-frother-guide",
    eyebrow: "New · Home Coffee Corner",
    title: "Electric Milk Frother Guide: Handheld Wand vs. Countertop Steamer for Home Lattes",
    excerpt:
      "Compare drawer-sized handheld wands vs. countertop steamers, USB-C vs. AA power, whole vs. barista oat milk foam, and a 15-second electrical-safe rinse habit.",
    readTime: "7 min read",
    updated: "January 2, 2027",
    image: "assets/prod-milk-frother.jpg",
    imageAlt: "Editorial illustration of a matte black handheld electric milk frother swirling creamy latte foam in a glass mug"
  },
  {
    slug: "guides/lazy-susan-pantry-fridge-guide",
    eyebrow: "New · Pantry & Fridge Reset",
    title: "Lazy Susan Organizer Guide: How to Fix Deep Pantries & Fridges Fast",
    excerpt:
      "Master deep cabinets with the right rotating turntable: 9\" vs. 12\" sizing, clear acrylic vs. bamboo rims, wire-shelf liners, and FDA 40°F refrigerator airflow.",
    readTime: "8 min read",
    updated: "January 2, 2027",
    image: "assets/prod-lazy-susan.jpg",
    imageAlt: "Editorial illustration of a clear rotating lazy susan organizer holding olive oil, honey, and spice jars"
  },
  {
    slug: "guides/waterproof-boot-tray-entryway",
    eyebrow: "New · Winter Entryway",
    title: "Best Waterproof Boot Tray for Winter Entryways: Stop Snow, Mud & Road Salt",
    excerpt:
      "Protect hardwood and laminate apartment floors from winter slush and ice-melt salt: rubber vs. recycled plastic, 1.25\"+ rim height, hallway sizing & EPA drying habits.",
    readTime: "7 min read",
    updated: "January 2, 2027",
    image: "assets/prod-boot-tray.jpg",
    imageAlt: "Editorial illustration of two brown winter boots resting neatly on a matte charcoal raised-rim waterproof boot tray"
  },
  {
    slug: "guides/thermal-insulated-blackout-curtains",
    eyebrow: "New · Winter Home Guide",
    title: "Thermal Insulated Blackout Curtains: Do They Really Keep Winter Cold Out?",
    excerpt:
      "Honest guide to thermal drapes: U.S. DOE 30% window heat-loss facts, triple-weave vs. foam-backed layers, 1.5–2× width math, and radiator clearance safety.",
    readTime: "8 min read",
    updated: "January 2, 2027",
    image: "assets/prod-thermal-curtains.jpg",
    imageAlt: "Editorial illustration of oat-beige thermal insulated blackout curtains framing a snowy winter apartment window"
  },
  {
    slug: "guides/cozy-winter-apartment-checklist",
    eyebrow: "New · Winter Pillar Guide",
    title: "The Complete Cozy Winter Apartment Checklist: 6 Smart Fixes for Drafts, Dry Air & Cold Nights",
    excerpt:
      "Turn a chilly, dry rental into a calm winter sanctuary: under-door draft stoppers, clear window film, 1500W wall heating, quiet humidifiers, plastic-free kettles, and 100W heated throws.",
    readTime: "10 min read",
    updated: "January 1, 2027",
    image: "assets/prod-winter-apartment-pillar.jpg",
    imageAlt: "Smiling woman in cozy cream winter knitwear relaxing in a bright, warm apartment living room with sealed windows, warm throw blanket, humidifier, and hot tea"
  },
  {
    slug: "guides/heated-blanket-vs-space-heater",
    eyebrow: "New · Honest Comparison",
    title: "Heated Blanket vs. Space Heater (100W vs. 1500W): Which Saves More in Winter?",
    excerpt:
      "Honest side-by-side kWh math comparing a 100W heated throw blanket vs. a 1500W wall-mounted space heater — covering CPSC/NFPA safety, dry indoor air, and room-by-room picks.",
    readTime: "8 min read",
    updated: "January 1, 2027",
    image: "assets/prod-blanket-vs-heater.jpg",
    imageAlt: "Smiling woman holding a stoneware mug wrapped in a grey sherpa heated throw blanket in a sunlit winter apartment next to a white wall-mounted space heater"
  },
  {
    slug: "guides/how-to-keep-cold-apartment-warm",
    eyebrow: "New · Winter Problem Solver",
    title: "How to Keep a Cold Apartment Warm in Winter Without Raising Your Heat Bill",
    excerpt:
      "Freezing floors and drafty windows every January? Follow 7 renter-friendly fixes backed by U.S. DOE and EPA ENERGY STAR guidance — sealing doors, windows, sun habits, and 100W warmth.",
    readTime: "8 min read",
    updated: "January 1, 2027",
    image: "assets/prod-cold-apartment-warm.jpg",
    imageAlt: "Smiling woman in a warm knit sweater enjoying a cozy sunlit winter apartment with draft-sealed door, clear insulated windows, and a soft throw blanket"
  },
  {
    slug: "guides/bedsure-heated-throw-blanket",
    eyebrow: "New · Cozy Winter Throw",
    title: "Bedsure Heated Blanket Throw Review (50×60\"): Warm Couch Nights on 100 Watts",
    excerpt:
      "Plush grey flannel & white sherpa throw with Preheat mode, 6 heat levels, 1–10H timers, 8H default auto shut-off, and ETL/FCC safety — plus CPSC cord-safety habits.",
    readTime: "6 min read",
    updated: "December 31, 2026",
    image: "assets/prod-bedsure-heated-blanket.jpg",
    imageAlt: "Smiling woman in a cream cable-knit turtleneck wrapped in the grey flannel and white sherpa Bedsure 50x60 heated throw blanket holding its white digital controller"
  },
  {
    slug: "guides/cosori-electric-kettle",
    eyebrow: "New · Winter Tea & Coffee",
    title: "Cosori Electric Kettle Review (1.7L Glass): Fast, Plastic-Free Boiling",
    excerpt:
      "Borosilicate glass with stainless steel inner lid & filter (no plastic contact), 1500W fast boil under 3 minutes, Strix auto shut-off, cold-tap safety & easy vinegar descaling.",
    readTime: "6 min read",
    updated: "December 31, 2026",
    image: "assets/prod-cosori-kettle.jpg",
    imageAlt: "Smiling woman in a sage knit cardigan pouring steaming hot water from the black and glass 1.7L Cosori electric kettle into a stoneware tea mug on a bright snowy morning"
  },
  {
    slug: "guides/levoit-top-fill-humidifier",
    eyebrow: "New · Winter Bedroom Air",
    title: "Levoit Top-Fill Humidifier Review (2.5L Classic 160): Quiet, Easy-Clean Winter Comfort",
    excerpt:
      "Refill cleanly from the top with zero tank flipping — 25 dB sleep quiet, up to 25 hours runtime, auto shut-off, and official EPA 30–50% humidity care habits.",
    readTime: "7 min read",
    updated: "December 31, 2026",
    image: "assets/prod-levoit-humidifier.jpg",
    imageAlt: "Smiling woman in oatmeal loungewear pouring clear water from a glass pitcher into the open top-fill 2.5L Levoit Classic 160 humidifier on a wooden winter nightstand"
  },
  {
    slug: "guides/window-insulation-kit",
    eyebrow: "New · Winter Window Seal",
    title: "Duck Window Insulation Kit Review (10-Pack): Seal Drafty Winter Windows Clear & Tight",
    excerpt:
      "Stop icy drafts pouring off old windows with 2 rolls of 62×210 in. clear heat-shrink film + 4 tape rolls — installs with scissors & a hair dryer. Plus DOE heat-loss facts & paint-safe removal.",
    readTime: "7 min read",
    updated: "December 31, 2026",
    image: "assets/prod-window-insulation-kit.jpg",
    imageAlt: "Smiling woman in a cream cable-knit sweater using a white hair dryer to shrink crystal-clear winter insulation film over a snowy apartment window"
  },
  {
    slug: "guides/door-draft-stopper",
    eyebrow: "New · Winter Draft Fix",
    title: "Best Door Draft Stopper for Cold Apartments: Seal 1.5\" Gaps Without Drilling",
    excerpt:
      "Block icy winter drafts, hallway noise, and dust under doors with the HomeProtect 36-inch black single-sided seal — plus EPA ENERGY STAR facts & 5-point renter fit check.",
    readTime: "7 min read",
    updated: "December 31, 2026",
    image: "assets/prod-door-draft-stopper.jpg",
    imageAlt: "Smiling woman in a sage knit sweater pressing a matte black 36-inch door draft stopper snugly along the bottom of a white paneled winter apartment door"
  },
  {
    slug: "guides/dreo-smart-wall-heater",
    eyebrow: "New · Winter Comfort",
    title: "DREO Smart Wall Heater (1500W): Floor-Free Warmth for Chilly Bedrooms & Offices",
    excerpt:
      "Save floor space with 120° wide oscillation, 41–95°F thermostat (1°F steps), 24H timer, and DREO app/Alexa control — plus essential CPSC 3-foot wall-mount safety tips.",
    readTime: "7 min read",
    updated: "December 31, 2026",
    image: "assets/prod-dreo-wall-heater.jpg",
    imageAlt: "Woman adjusting the white wall-mounted DREO Smart Wall Heater with its remote in a sunlit winter home office"
  },
  {
    slug: "guides/how-to-cover-wire-pantry-shelves",
    eyebrow: "New · Wire Shelf Fix",
    title: "How to Cover Wire Pantry Shelves Without Replacing Them (3 Easy Renter Fixes)",
    excerpt:
      "Stop spice jars tipping through bare metal grids. Compare snap-on bamboo covers, thin plastic liners, and flat-bottom bins — plus wire shelf weight-limit safety.",
    readTime: "7 min read",
    updated: "December 30, 2026",
    image: "assets/prod-cover-wire-shelves.jpg",
    imageAlt: "Before and after apartment wire pantry shelves upgraded with bamboo snap-on shelf covers"
  },
  {
    slug: "guides/wood-vs-wire-pantry-shelving",
    eyebrow: "Shelving Comparison",
    title: "Wood Pantry Shelving vs. Wire Shelving: Which Holds Up Better in Real Kitchens?",
    excerpt:
      "Honest side-by-side look at airflow, humidity, sagging, and spills — plus the tool-free hybrid upgrade that gives renters warm wood grain over existing wire.",
    readTime: "7 min read",
    updated: "December 30, 2026",
    image: "assets/prod-wood-vs-wire.jpg",
    imageAlt: "Solid oak wood pantry shelves beside sage powder-coated wire shelving"
  },
  {
    slug: "guides/narrow-pantry-organization-ideas",
    eyebrow: "Narrow Closet Reset",
    title: "Narrow Pantry Organization Ideas: Smart Shelving for Skinny Closets & Tight Gaps",
    excerpt:
      "Maximize skinny 12-to-18-inch pantries using shallow shelf depth math, rectangular canisters, door pockets, and deep lower pull-out drawers.",
    readTime: "7 min read",
    updated: "December 30, 2026",
    image: "assets/prod-narrow-pantry.jpg",
    imageAlt: "Narrow 18-inch apartment pantry closet with hanging door organizer and slim canisters"
  },
  {
    slug: "guides/floating-shelves-small-kitchen",
    eyebrow: "Small Kitchen Wall",
    title: "Floating Shelves for Small Kitchens: Honest Renter-Safe Guide (What Actually Holds)",
    excerpt:
      "Stud vs. drywall anchor ratings, grease-zone warnings, 18-inch clearance rules, and zero-drill alternatives if your lease bans holes.",
    readTime: "7 min read",
    updated: "December 30, 2026",
    image: "assets/prod-floating-shelves.jpg",
    imageAlt: "Two natural white oak floating shelves above a calm small kitchen counter"
  },
  {
    slug: "guides/pull-out-pantry-shelves-vs-fixed",
    eyebrow: "Cabinet Layout Guide",
    title: "Pull-Out Pantry Shelves vs. Fixed Shelves: Which Layout Stops Clutter Faster?",
    excerpt:
      "Where full-extension drawers beat fixed shelves in 24-inch-deep cabinets, where fixed shelves still win, and how to pick a 2-pack vs. 4-pack.",
    readTime: "7 min read",
    updated: "December 30, 2026",
    image: "assets/prod-pullout-pantry.jpg",
    imageAlt: "Tall cream Shaker pantry cabinet with two smooth pull-out sliding drawers"
  },
  {
    slug: "guides/small-pantry-shelving-ideas",
    eyebrow: "Jan 2027 Pantry Reset",
    title: "Small Pantry Shelving Ideas: 7 Renter-Friendly Upgrades That Actually Stick",
    excerpt:
      "Fix wobbly wire pantry shelves, add warm wood-toned liners, reclaim your pantry door, and check real weight limits — with shelf-zone map, comparison table & 6-point checklist.",
    readTime: "9 min read",
    updated: "December 30, 2026",
    image: "assets/prod-small-pantry-shelving.jpg",
    imageAlt: "Small US apartment pantry closet with upgraded wire shelves, bamboo bins, over-the-door organizer, and bottom pull-out drawer"
  },
  {
    slug: "guides/small-dish-drying-rack",
    eyebrow: "Small Counter Fix",
    title: "Small Dish Drying Rack for Kitchen Counter: Keep Tiny Sinks Calm & Dry",
    excerpt:
      "A compact 12\" × 15.5\" × 5\" black dish rack holding 10 plates with a rotatable drain spout and detachable cutlery caddy — plus sink-lip tips, comparison table & FAQ.",
    readTime: "7 min read",
    updated: "December 29, 2026",
    image: "assets/prod-kitsure-dish-rack.jpg",
    imageAlt: "Compact matte black Kitsure dish drying rack beside a white undermount kitchen sink"
  },
  {
    slug: "guides/pull-out-cabinet-organizer-framed-cabinets",
    eyebrow: "Framed Cabinet Fix",
    title: "Pull Out Cabinet Organizer for Framed Cabinets: Clear the Lip Without Drilling",
    excerpt:
      "Tired of sliding drawers hitting your cabinet lip? See how the Seinloes 2-pack uses raising pads (up to 0.4\" lips) and 3-stage full-extension slides — with checklist, table & FAQ.",
    readTime: "8 min read",
    updated: "December 29, 2026",
    image: "assets/prod-seinloes-drawer.jpg",
    imageAlt: "Matte white expandable pull out cabinet organizer extended forward over raising pads clearing a cream framed Shaker cabinet lip"
  },
  {
    slug: "guides/pull-out-cabinet-organizer.html",
    eyebrow: "Lower Cabinet Reset",
    title: "Pull Out Cabinet Organizer: Turn Deep Lower Cabinets Into Smooth Sliding Drawers",
    excerpt:
      "A framed vs. frameless measuring guide for the PAKETA 4-pack expandable 21\" deep sliding drawers (3 rails, 65 lb capacity) — with comparison table, pros & cons, and checklist.",
    readTime: "8 min read",
    updated: "December 29, 2026",
    image: "assets/prod-pullout-drawer.jpg",
    imageAlt: "Matte white expandable pull out cabinet organizer slid open inside cream Shaker base cabinet"
  },
  {
    slug: "guides/over-the-door-storage-organizer.html",
    eyebrow: "Vertical Renter Storage",
    title: "Over the Door Storage Organizer: Turn One Blank Door Into 5 Shelves (Zero Drilling)",
    excerpt:
      "Unlock dead vertical space behind pantry, closet, bathroom, or nursery doors — with nickel-test door fit tips, comparison table, pros & cons, and 5-point checklist.",
    readTime: "7 min read",
    updated: "December 28, 2026",
    image: "assets/prod-door-organizer.jpg",
    imageAlt: "Dark grey 5-shelf over the door storage organizer with clear front windows and mesh side pockets"
  },
  {
    slug: "guides/stackable-bamboo-pantry-bins.html",
    eyebrow: "Pantry & Produce Guide",
    title: "Stackable Bamboo Pantry Storage Bins: Stop Tossing Sprouted Potatoes & Mushy Onions",
    excerpt:
      "A science-backed pantry reset using breathable 3-tier bamboo baskets — with comparison table, pros & cons, 5-point setup checklist, and FAQ.",
    readTime: "8 min read",
    updated: "December 28, 2026",
    image: "assets/prod-bamboo-pantry-bins.jpg",
    imageAlt: "3-tier stackable bamboo pantry storage bins holding apples, lemons, onions, garlic, and potatoes"
  },
  {
    slug: "guides/flex-edge-beater-review.html",
    eyebrow: "KitchenAid Upgrade",
    title: "Stop Stopping Your Mixer Every 30 Seconds to Scrape the Bowl",
    excerpt:
      "Tired of butter and sugar clinging to the sides of your KitchenAid bowl? This grey silicone flex-edge beater sweeps the walls clean while you mix.",
    readTime: "4 min read",
    updated: "December 28, 2026",
    image: "assets/prod-flex-edge-beater.jpg",
    imageAlt: "Grey silicone flex edge beater resting beside stainless steel stand mixer bowl with creamy batter"
  },
  {
    slug: "guides/kitchenaid-mixer-slider.html",
    eyebrow: "Baking & Counter Reset",
    title: "Stop Dragging Your Stand Mixer Across the Counter (The Simple Wood Tray Fix)",
    excerpt:
      "Tired of wrenching a heavy KitchenAid 4.5–5 Qt tilt-head mixer out from under upper cabinets? This pine wood slider glides smoothly and hides attachments underneath.",
    readTime: "4 min read",
    updated: "December 28, 2026",
    image: "assets/prod-mixer-slider.jpg",
    imageAlt: "Cream stand mixer on a natural pine wood sliding caddy tray with pull-out attachment storage drawer"
  },
  {
    slug: "guides/tiny-apartment-kitchen-fixes.html",
    eyebrow: "Real-Life Reset",
    title: "I Stopped Fighting My Tiny Apartment Kitchen (Here Are the 5 Cheap Fixes That Stuck)",
    excerpt:
      "No $200 matching bin haul, no drilling into landlord tile, and no boring routines. Five renter-friendly fixes that actually keep small counters clear.",
    readTime: "6 min read",
    updated: "December 27, 2026",
    image: "assets/hero-kitchen.jpg",
    imageAlt: "Calm sunlit small apartment kitchen countertop with wooden cutting boards and ceramic canisters"
  },
  {
    slug: "guides/tiny-kitchen-organizers.html",
    eyebrow: "Kitchen Organization",
    title: "5 Tiny Kitchen Organizers That Actually Free Up Counter Space",
    excerpt:
      "Skip the gimmicky gadgets. These renter-friendly organizers reclaim vertical space, calm messy drawers, and keep small counters clear.",
    readTime: "5 min read",
    updated: "December 2026",
    image: "assets/guide-tiny-kitchen.jpg",
    imageAlt: "Organized small kitchen counter with bamboo drawer tray, magnetic spice rack, and dish rack"
  },
  {
    slug: "guides/coffee-corner-upgrades.html",
    eyebrow: "Coffee Bar",
    title: "The Calm Coffee Corner: Practical Upgrades Under $40",
    excerpt:
      "How to turn a 16-inch strip of countertop into an inviting daily ritual using one wooden tray, airtight bean storage, and thoughtful clutter control.",
    readTime: "4 min read",
    updated: "December 2026",
    image: "assets/guide-coffee-corner.jpg",
    imageAlt: "Compact calm coffee bar nook on oak tray with pour-over dripper, glass jar, and stoneware mugs"
  },
  {
    slug: "guides/pantry-under-25.html",
    eyebrow: "Pantry & Fridge",
    title: "A calmer pantry on a budget: storage staples worth keeping",
    excerpt:
      "You don't need a custom built-in pantry to stay organized. Start with clear visibility, stackable silhouettes, and zones that fit real groceries.",
    readTime: "5 min read",
    updated: "December 2026",
    image: "assets/guide-pantry-jars.jpg",
    imageAlt: "Minimalist pantry shelves with clear airtight jars and woven baskets"
  }
];

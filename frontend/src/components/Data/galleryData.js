import Hero from '../../assets/hero.png';
import homeImg from '../../assets/Product/Home.jpeg';
import Handle1 from '../../assets/images/Handler/handler1.jpg';
import Handle2 from '../../assets/images/Handler/handler2.webp';

// Dynamically load all images from Doors & cabin folders (handles .jpg, .JPG, .png, .webp safely)
const doorModules = import.meta.glob('../../assets/images/Doors/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const cabinModules = import.meta.glob('../../assets/images/cabin/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const getImages = (modules, keywords) =>
  Object.entries(modules)
    .filter(([path]) => {
      const fileName = path.split('/').pop().toLowerCase();
      return keywords.some((kw) => fileName.includes(kw.toLowerCase()));
    })
    .map(([, src]) => src);

// Grouped Door Images
const fireRatedImages = getImages(doorModules, ['fire door']);
const smallVisionImages = getImages(doorModules, ['small vision']);
const largeVisionImages = getImages(doorModules, ['large vision']);
const halfVisionImages = getImages(doorModules, ['half vision']);
const bigVisionImages = getImages(doorModules, ['big vision', 'commercial lift', 'hyd home lift', 'passenger lift']);

// Grouped Cabin Images
const glassCabinImages = getImages(cabinModules, ['glass']);
const ssCabinImages = getImages(cabinModules, ['ss cabin', 'stainless']);
const msCabinImages = getImages(cabinModules, ['ms cabin']);

export { Hero };

// --- DOOR COLOR PALETTE DATA (14 SS & 14 MS SHADES) ---
export const doorColorPalettes = {
  ss: {
    label: 'SS (Stainless Steel)',
    colors: [
      { id: 'ss1', name: 'SS 304 Silver Hairline', hex: '#C0C4C8', gradient: 'linear-gradient(135deg, #d7dadd 0%, #aeb3b8 100%)' },
      { id: 'ss2', name: 'SS 304 Silver Mirror', hex: '#E5E7EB', gradient: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)' },
      { id: 'ss3', name: 'PVD Gold Hairline', hex: '#D4AF37', gradient: 'linear-gradient(135deg, #e6c65c 0%, #b59224 100%)' },
      { id: 'ss4', name: 'PVD Gold Mirror', hex: '#FACC15', gradient: 'linear-gradient(135deg, #fef08a 0%, #ca8a04 100%)' },
      { id: 'ss5', name: 'PVD Rose Gold Hairline', hex: '#B76E79', gradient: 'linear-gradient(135deg, #d48c97 0%, #96525c 100%)' },
      { id: 'ss6', name: 'PVD Rose Gold Mirror', hex: '#E0AC9A', gradient: 'linear-gradient(135deg, #f3cabd 0%, #c48b78 100%)' },
      { id: 'ss7', name: 'PVD Black Hairline', hex: '#2B2D2F', gradient: 'linear-gradient(135deg, #434649 0%, #18191a 100%)' },
      { id: 'ss8', name: 'PVD Black Mirror', hex: '#111827', gradient: 'linear-gradient(135deg, #374151 0%, #030712 100%)' },
      { id: 'ss9', name: 'PVD Bronze Hairline', hex: '#804A00', gradient: 'linear-gradient(135deg, #9e600b 0%, #5c3500 100%)' },
      { id: 'ss10', name: 'PVD Bronze Mirror', hex: '#5C3A21', gradient: 'linear-gradient(135deg, #7c5233 0%, #3b2312 100%)' },
      { id: 'ss11', name: 'PVD Champagne Gold', hex: '#DFC598', gradient: 'linear-gradient(135deg, #efe0c2 0%, #bfa273 100%)' },
      { id: 'ss12', name: 'PVD Antique Brass', hex: '#9A7B4F', gradient: 'linear-gradient(135deg, #b8986a 0%, #785d36 100%)' },
      { id: 'ss13', name: 'PVD Sapphire Blue', hex: '#1E3A8A', gradient: 'linear-gradient(135deg, #3b82f6 0%, #172554 100%)' },
      { id: 'ss14', name: 'SS Etched Linen Silver', hex: '#9CA3AF', gradient: 'linear-gradient(135deg, #d1d5db 0%, #6b7280 100%)' },
    ],
  },
  ms: {
    label: 'MS (Mild Steel Powder Coat)',
    colors: [
      { id: 'ms1', name: 'RAL 9010 Pure White', hex: '#F8FAFC' },
      { id: 'ms2', name: 'RAL 9001 Cream', hex: '#F1E9DB' },
      { id: 'ms3', name: 'RAL 7035 Light Grey', hex: '#CBD5E1' },
      { id: 'ms4', name: 'RAL 7032 Pebble Grey', hex: '#B8B9B4' },
      { id: 'ms5', name: 'RAL 7016 Anthracite Grey', hex: '#374151' },
      { id: 'ms6', name: 'RAL 9005 Jet Black', hex: '#18181B' },
      { id: 'ms7', name: 'RAL 1015 Light Ivory', hex: '#E6DEC8' },
      { id: 'ms8', name: 'RAL 8017 Chocolate Brown', hex: '#4A3525' },
      { id: 'ms9', name: 'RAL 5018 Turquoise Blue', hex: '#2B8485' },
      { id: 'ms10', name: 'RAL 5002 Ultramarine Blue', hex: '#1D4ED8' },
      { id: 'ms11', name: 'RAL 6021 Pale Green', hex: '#8FA893' },
      { id: 'ms12', name: 'RAL 3012 Beige Red', hex: '#D6A299' },
      { id: 'ms13', name: 'RAL 2004 Pure Orange', hex: '#EA580C' },
      { id: 'ms14', name: 'RAL 9006 White Aluminium', hex: '#A1A1AA' },
    ],
  },
};

// --- COMPREHENSIVE CATALOG & PRODUCT DATA ---
export const catalogData = {
  doors: {
    id: 'doors',
    title: "Types of Doors (SS & MS)",
    subtitle: "Our Elevator Doors are designed to provide maximum safety, smooth operation, and long-lasting performance while enhancing the overall appearance of the elevator system.",
    items: [
      {
        id: 'd1',
        category: 'doors',
        title: 'Steel Doors - Fire Rated Elevator Doors',
        desc: 'Maximum Fire Protection. Superior Safety. Reliable Performance. Engineered to help restrict the spread of fire and smoke between floors during emergencies.',
        image: fireRatedImages[0] || homeImg,
        images: fireRatedImages.length ? fireRatedImages : [homeImg],
        type: 'Fire Rated Door',
        specs: {
          operation: 'Automatic / Manual',
          fireRated: '2-Hour (120-Minute) Certified',
          finish: 'Heavy-Duty Steel / Powder Coated',
        },
        features: [
          'Fire Resistance: Designed to provide specified fire protection for a certified duration.',
          '2-Hour Fire Rating: Available in 120-minute fire-rated configurations.',
          'Heavy-Duty Construction: Strong and durable steel construction for enhanced safety.',
          'Heat Resistance: Designed to withstand high temperatures during fire emergencies.',
          'Reliable Operation: Smooth and dependable opening and closing mechanism.',
          'Safety Compliance: Meets applicable fire safety standards and certification requirements.',
          'Customised Design: Available in different sizes and configurations as per project requirements.',
        ]
      },
      {
        id: 'd2',
        category: 'doors',
        title: 'Full Vision Glass Doors',
        desc: "Experience modern elegance with LIFTON ELEVATORS' frameless glass doors, designed to deliver a seamless, transparent and luxurious appearance with minimal visible framing.",
        image: bigVisionImages[0] || homeImg,
        images: bigVisionImages.slice(0, 3).length ? bigVisionImages.slice(0, 3) : [homeImg],
        type: 'Frameless Glass System',
        specs: {
          operation: 'Automatic',
          framing: 'Minimal / Frameless Toughened Glass',
          application: 'Premium Residential & Commercial',
        },
        features: [
          'Seamless, transparent, and luxurious frameless aesthetic',
          'Sleek toughened glass panels with minimal visible framing',
          'Maximizes natural visibility and architectural elegance',
          'Smooth and silent automatic door operation',
          'Advanced safety locking and sensor protection',
        ]
      },
      {
        id: 'd3',
        category: 'doors',
        title: 'Big Vision Glass Doors',
        desc: 'Premium full-glass elevator doors designed to create a luxurious and spacious appearance. Ideal for modern buildings, hotels, shopping malls and premium commercial spaces.',
        image: bigVisionImages[1] || bigVisionImages[0] || homeImg,
        images: bigVisionImages.length ? bigVisionImages : [homeImg],
        type: 'Glass Door System',
        specs: {
          operation: 'Automatic',
          finish: 'Stainless Steel & Full Toughened Glass',
          application: 'Hotels, Malls & Commercial Lobbies',
        },
        features: [
          'Expansive full-glass vision panel for a spacious feel',
          'Smooth and silent door operation',
          'Strong and durable stainless steel framing',
          'Advanced safety locking system',
          'Low maintenance requirements',
        ]
      },
      {
        id: 'd4',
        category: 'doors',
        title: 'Half Vision Glass Doors',
        desc: 'A perfect combination of stainless steel and glass, featuring extended glass panels for improved visibility and a contemporary design.',
        image: halfVisionImages[0] || homeImg,
        images: halfVisionImages.length ? [...halfVisionImages, ...(bigVisionImages.slice(0, 1))] : [homeImg],
        type: 'Glass Door System',
        specs: {
          operation: 'Automatic',
          finish: 'Stainless Steel & Extended Glass',
          application: 'Residential & Commercial',
        },
        features: [
          'Balanced stainless steel and extended glass design',
          'Improved visibility and contemporary aesthetics',
          'Smooth and silent door operation',
          'Strong and durable construction',
          'Advanced safety locking system',
        ]
      },
      {
        id: 'd5',
        category: 'doors',
        title: 'Large Glass Doors',
        desc: 'Modern elevator doors with large glass panels that provide better visibility, a premium look and an attractive architectural finish.',
        image: largeVisionImages[0] || homeImg,
        images: largeVisionImages.length ? largeVisionImages : [homeImg],
        type: 'Glass Door System',
        specs: {
          operation: 'Automatic',
          finish: 'Stainless Steel / Powder Coated & Glass',
          application: 'Commercial & Residential',
        },
        features: [
          'Large glass vision panels for enhanced visibility',
          'Premium look and attractive architectural finish',
          'Smooth and silent door operation',
          'Strong and durable construction',
          'Corrosion-resistant materials',
        ]
      },
      {
        id: 'd6',
        category: 'doors',
        title: 'Small Vision Doors',
        desc: 'Elegant small vision glass doors featuring compact glass panels integrated into durable stainless steel frames for controlled visibility and reliable performance.',
        image: smallVisionImages[0] || homeImg,
        images: smallVisionImages.length ? smallVisionImages : [homeImg],
        type: 'Door System',
        specs: {
          operation: 'Automatic',
          finish: 'Durable Stainless Steel Frame',
          application: 'Residential, Commercial & Industrial',
        },
        features: [
          'Compact vision glass panels for controlled visibility',
          'Durable stainless steel frame construction',
          'Smooth and silent door operation',
          'Advanced safety locking system',
          'Corrosion-resistant materials and reliable performance',
        ]
      },
      {
        id: 'd7',
        category: 'doors',
        title: 'Vertical Sliding Doors for Car Lifts & Industrial Lifts',
        desc: 'Heavy-duty vertical sliding doors specially designed for car lifts and industrial lifts, providing reliable access, efficient space utilisation and enhanced safety.',
        image: fireRatedImages[1] || fireRatedImages[0] || homeImg,
        images: fireRatedImages.slice(0, 2).length ? fireRatedImages.slice(0, 2) : [homeImg],
        type: 'Heavy-Duty Industrial Door',
        specs: {
          operation: 'Vertical Sliding (Bi-Parting / Counterweighted)',
          application: 'Car Lifts, Goods Lifts & Industrial Lifts',
          finish: 'Heavy-Duty MS / Powder Coated',
        },
        features: [
          'Heavy-duty construction for industrial applications.',
          'Vertical sliding mechanism for space-saving operation.',
          'Suitable for car lifts, goods lifts and industrial lifts.',
          'Robust design for frequent usage.',
          'Smooth and reliable door operation.',
          'Customised dimensions as per site requirements.',
        ]
      },
    ]
  },
  cabins: {
    id: 'cabins',
    title: "Elevator Cabins & Enclosures",
    subtitle: "Aesthetic, comfortable, and sound-insulated cabin interiors engineered for durability, safety, and architectural elegance.",
    items: [
      {
        id: 'c1',
        category: 'cabins',
        title: 'Full Glass Cabin',
        desc: 'Experience luxury and elegance with full glass elevator cabins, offering panoramic visibility, a spacious feel and a modern architectural appearance.',
        image: glassCabinImages[0] || bigVisionImages[0] || homeImg,
        images: glassCabinImages.length ? glassCabinImages : [bigVisionImages[0] || homeImg, bigVisionImages[1] || homeImg],
        type: 'Panoramic Glass Cabin',
        specs: { glass: 'Multi-Layer Toughened Safety Glass', framing: 'SS 304 / 316 Structural Frame', application: 'Luxury Villas & Atriums' },
        features: [
          '360-degree unobstructed panoramic visibility with laminated safety glass',
          'Creates an open, airy, and spacious feel inside the elevator',
          'High-strength SS 304/316 structural framing for maximum rigidity',
          'UV-resistant and shatter-safe acoustic glass panels',
          'Customizable concealed LED accent lighting and designer handrails',
        ]
      },
      {
        id: 'c2',
        category: 'cabins',
        title: 'Two-Side Glass Cabin',
        desc: 'Designed with glass panels on two sides, providing enhanced visibility, natural light and a stylish contemporary look.',
        image: glassCabinImages[1] || bigVisionImages[1] || homeImg,
        images: glassCabinImages.length ? glassCabinImages : [bigVisionImages[1] || homeImg, bigVisionImages[2] || homeImg],
        type: 'Semi-Panoramic Cabin',
        specs: { configuration: '2-Side Glass + 2-Side SS Panels', lighting: 'Integrated False Ceiling LED', application: 'Duplex Homes & Showrooms' },
        features: [
          'Dual-side glass panels maximize natural daylight and outward views',
          'Combines open glass aesthetics with solid structural wall support',
          'Sound-insulated steel backing for quiet, vibration-free travel',
          'Customizable SS PVD trims, handrails, and anti-slip flooring',
        ]
      },
      {
        id: 'c3',
        category: 'cabins',
        title: 'One-Side Glass Cabin',
        desc: 'A perfect combination of elegance and functionality, featuring a glass panel on one side to create an open appearance.',
        image: glassCabinImages[2] || halfVisionImages[0] || homeImg,
        images: glassCabinImages.length ? glassCabinImages : [halfVisionImages[0] || homeImg, bigVisionImages[0] || homeImg],
        type: 'Observation Cabin',
        specs: { configuration: '1-Side Glass + 3-Side SS / MS Panels', glass: 'Toughened Safety Glass', application: 'Residential & Commercial' },
        features: [
          'Single-wall viewing panel eliminates claustrophobia while maintaining privacy',
          'Seamlessly integrates into partially open or courtyard elevator shafts',
          'Compatible with Stainless Steel or Powder Coated side walls',
          'Low maintenance and easy interior cleaning',
        ]
      },
      {
        id: 'c4',
        category: 'cabins',
        title: 'SS Rose Gold Finish',
        desc: 'Add a touch of luxury with premium rose gold stainless steel cabins, featuring an elegant metallic finish.',
        image: ssCabinImages[0] || msCabinImages[0] || homeImg,
        images: ssCabinImages.length ? ssCabinImages : msCabinImages.slice(0, 3),
        type: 'PVD Stainless Steel Cabin',
        specs: { finish: 'PVD Rose Gold (Hairline / Mirror)', grade: 'SS 304 Architectural Grade', application: 'Luxury Residences & Hotels' },
        features: [
          'Vacuum PVD-coated Rose Gold finish for long-lasting color brilliance',
          'Available in brushed hairline, mirror polish, and designer etched patterns',
          'Anti-fingerprint and scratch-resistant surface treatment',
          'Corrosion-resistant SS 304 construction for superior durability',
        ]
      },
      {
        id: 'c5',
        category: 'cabins',
        title: 'SS Black Finish',
        desc: 'Give your elevator a bold and modern appearance with premium black stainless steel cabins.',
        image: ssCabinImages[1] || msCabinImages[1] || homeImg,
        images: ssCabinImages.length ? ssCabinImages : msCabinImages.slice(1, 4),
        type: 'PVD Stainless Steel Cabin',
        specs: { finish: 'PVD Black Titanium (Hairline / Mirror)', grade: 'SS 304 Architectural Grade', application: 'Modern Offices & Penthouses' },
        features: [
          'Rich PVD Black Titanium finish for a bold, ultra-modern aesthetic',
          'Smudge-resistant hairline or high-gloss mirror surface options',
          'High resistance to wear, fading, and daily passenger contact',
          'Acoustic sound-deadening insulation for a quiet ride',
        ]
      },
      {
        id: 'c6',
        category: 'cabins',
        title: 'SS Bronze Finish',
        desc: 'Enhance your elevator interiors with a rich bronze stainless steel finish, offering timeless elegance.',
        image: ssCabinImages[2] || msCabinImages[2] || homeImg,
        images: ssCabinImages.length ? ssCabinImages : msCabinImages.slice(2, 5),
        type: 'PVD Stainless Steel Cabin',
        specs: { finish: 'PVD Antique / Hairline Bronze', grade: 'SS 304 Architectural Grade', application: 'Hospitality & Upscale Residential' },
        features: [
          'Warm, earthy PVD Bronze tone delivering timeless architectural appeal',
          'Masks minor scuffs and fingerprints effectively in high-traffic use',
          'Durable non-fading PVD layer bonded to SS 304 sheets',
          'Engineered with rigid vibration-dampened wall panels',
        ]
      },
      {
        id: 'c7',
        category: 'cabins',
        title: 'SS Silver Finish',
        desc: 'Enjoy a classic and sophisticated look with stainless steel silver finish cabins, combining durability and versatility.',
        image: ssCabinImages[3] || msCabinImages[3] || homeImg,
        images: ssCabinImages.length ? ssCabinImages : msCabinImages.slice(3, 6),
        type: 'Stainless Steel Cabin',
        specs: { finish: 'SS 304 / 316 Satin Hairline & Mirror', grade: 'Commercial & Hospital Grade', application: 'Apartments, Hospitals & IT Parks' },
        features: [
          'Timeless brushed silver hairline or bright mirror stainless steel finish',
          'Hygienic, easy-to-sanitize surface ideal for hospitals and public buildings',
          'Superior corrosion, rust, and impact resistance for heavy daily traffic',
          'Energy-efficient LED ceiling and integrated ventilation system',
        ]
      },
      {
        id: 'c8',
        category: 'cabins',
        title: 'MS Powder Coated Finish',
        desc: 'Durable and economical elevator cabins featuring high-quality powder-coated mild steel panels in customizable colours.',
        image: msCabinImages[0] || homeImg,
        images: msCabinImages.length ? msCabinImages : [homeImg],
        type: 'Powder Coated MS Cabin',
        specs: { finish: 'Oven-Baked RAL Powder Coating', material: 'Heavy-Gauge Mild Steel (MS)', application: 'Residential, Industrial & Goods Lifts' },
        features: [
          'Cost-effective and rugged heavy-gauge Mild Steel construction',
          'Wide palette of custom RAL colors and matte/gloss textures',
          'Chip-resistant, anti-corrosive oven-baked powder coat finish',
          'Sound-insulated panels for smooth and quiet passenger transit',
          'Suitable for residential apartments, warehouses, and freight elevators',
        ]
      }
    ]
  },
  control_panels: {
    id: 'control_panels',
    title: "LOP & COP Operating Panels",
    subtitle: "Responsive Landing and Car Operating Panels featuring touchless buttons, high-resolution displays, and bespoke floor branding.",
    items: [
      {
        id: 'cp1',
        category: 'control_panels',
        title: 'Car Operating Panel (COP)',
        desc: 'Stylish and user-friendly cabin control panels designed for smooth elevator operation in various materials and customised layouts.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Cabin Control Panel',
        specs: { mounting: 'Full-Height / Flush / Surface Mount', material: 'SS 304, PVD & Toughened Glass', integrations: 'Intercom, ARD Status & Access Reader' },
        features: [
          'Ergonomic layout with clear floor selection, door open/close, and emergency alarm buttons',
          'Available in brushed stainless steel, PVD finishes, and full-glass faceplates',
          'Integrated voice announcement system and overload audio-visual warning indicators',
          'Supports floor-wise RFID, biometric, or PIN access control integration',
        ]
      },
      {
        id: 'cp2',
        category: 'control_panels',
        title: 'Landing Operating Panel (LOP)',
        desc: 'Modern landing control panels featuring elegant designs, clear floor indicators and easy-to-use calling buttons on every floor.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Hall Call Station',
        specs: { mounting: 'Wall Flush / Architrave Frame Mount', material: 'Stainless Steel / Glass', indicators: 'Up/Down Arrows & Floor Position' },
        features: [
          'Slim, contemporary hall call stations that blend with lobby walls and door frames',
          'Bright, wide-angle floor position and directional arrow indicators',
          'Available in Simplex and Duplex/Group collective call configurations',
          'Optional fireman switch and VIP priority keylock integration',
        ]
      },
      {
        id: 'cp3',
        category: 'control_panels',
        title: 'Button Options (Touchless, Touch & Push)',
        desc: 'Choose from hygienic infrared touchless sensors, sleek capacitive touch buttons, or heavy-duty tactile mechanical push buttons.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Push & Sensor Fixtures',
        specs: { variants: 'Touchless IR / Capacitive Touch / Mechanical Push', illumination: 'LED Halo Backlighting', accessibility: 'Braille Embossing Available' },
        features: [
          'Touchless Buttons: Infrared sensor-based buttons for contactless elevator operation.',
          'Touch Buttons: Modern capacitive touch-sensitive buttons with a sleek flush appearance.',
          'Heavy-Duty Push Buttons: Strong, durable mechanical buttons built for frequent usage.',
          'Braille tactile markings available for accessible passenger operation',
        ]
      },
      {
        id: 'cp4',
        category: 'control_panels',
        title: 'Display Options (TFT, LCD & Dot Matrix)',
        desc: 'High-clarity elevator position and status displays engineered for effortless readability and real-time direction tracking.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Digital Indicator Modules',
        specs: { displayTypes: 'Full-Color TFT / LCD / LED Dot Matrix', orientation: 'Vertical & Horizontal', statusAlerts: 'Floor, Direction, Overload & ARD' },
        features: [
          'TFT Display: High-resolution colour displays with graphics and modern visual indicators.',
          'LCD Display: Clear digital displays providing floor numbers, arrows, and elevator status.',
          'Dot Matrix Display: Reliable LED dot matrix indicators for clear floor numbering.',
          'Real-time notifications for ARD rescue mode, fire emergency, and overload alerts',
        ]
      },
      {
        id: 'cp5',
        category: 'control_panels',
        title: 'Customised Floor Naming & Branding Options',
        desc: 'Personalise floor names with resident names, office names, company names, building names, builder logos and customised branding.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        images: [
          '
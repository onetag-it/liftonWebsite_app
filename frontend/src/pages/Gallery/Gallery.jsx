import { handleImageError, imageUrl, imagesIn } from "../../config/images";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, ArrowRight, CheckCircle2,
  Download, MessageCircle, ShieldCheck,
  LayoutGrid, DoorOpen, HandMetal,
  Lightbulb, Cpu, Layers, Grid3x3, Palette,
  ChevronLeft, ChevronRight, Lock
} from 'lucide-react';

const Hero = imageUrl("images/Cover_background/Cover_background1.jpg");
const homeImg = imageUrl("Product/Home.jpeg");

// 1. Fire Rated Doors
const FireDoor = imageUrl("images/Doors/Fire Door.png");
const FireDoor1 = imageUrl("images/Doors/Fire Door 1.png");
const FireDoor2 = imageUrl("images/Doors/Fire Door 2.png");
const FireDoor3 = imageUrl("images/Doors/Fire Door 3.jpg");
const FireDoor4 = imageUrl("images/Doors/Fire Door 4.jpg");
const FireDoor5 = imageUrl("images/Doors/Fire Door 5.png");

// 2. Small Vision Doors
const SmallVisionDoor = imageUrl("images/Doors/Small Vision Door.png");
const SmallVisionDoor1 = imageUrl("images/Doors/Small Vision Door 1.JPG");
const SmallVisionDoor2 = imageUrl("images/Doors/Small Vision Door 2.jpg");
const SmallVisionDoor4 = imageUrl("images/Doors/Small Vision Door 4.jpg");
const SmallVisionDoor6 = imageUrl("images/Doors/Small Vision Door 6.jpg");
const SmallVisionDoor7 = imageUrl("images/Doors/Small Vision Door 7.png");
const SmallVisionDoor8 = imageUrl("images/Doors/Small Vision Door 8.png");
const SmallVisionDoor9 = imageUrl("images/Doors/Small Vision Door 9.JPG");

// 3. Large Vision Doors
const LargeVisionDoor = imageUrl("images/Doors/SS  Large vision Door.jpg");
const LargeVisionDoor2 = imageUrl("images/Doors/SS  Large vision Door (2).jpg");
const LargeVisionDoor3 = imageUrl("images/Doors/SS  Large vision Door (3).jpg");
const LargeVisionDoor4 = imageUrl("images/Doors/SS  Large vision Door (4).JPG");

// 4. Half Vision Glass Door
const HalfVisionDoor = imageUrl("images/Doors/SS. Half Vision Glass Door.png");

// 5. Big Vision Glass Doors
const BigVisionDoor = imageUrl("images/Doors/SS Framed Big Vision Glass Door.png");
const BigVisionDoor1 = imageUrl("images/Doors/SS Framed Big Vision glass Door 1.png");
const BigVisionDoor2 = imageUrl("images/Doors/SS Framed Big vIsion Glass Doors 2.png");
const BigVisionDoorDot = imageUrl("images/Doors/SS. Framed Big Vision Glass Door.png");
const CommercialLiftDoor = imageUrl("images/Doors/COMMERCIAL LIFT.png");
const HydHomeLiftDoor = imageUrl("images/Doors/HYD HOME LIFT.png");
const HydHomeLiftDoor3 = imageUrl("images/Doors/HYD HOME LIFT 3.png");
const PassengerLiftDoor = imageUrl("images/Doors/PASSENGER LIFT.png");

// MS Cabins
const MSCabin1 = imageUrl("images/cabin/Ms cabin 1.png");
const MSCabin2 = imageUrl("images/cabin/Ms cabin 2.png");
const MSCabin3 = imageUrl("images/cabin/Ms cabin 3.png");
const MSCabin4 = imageUrl("images/cabin/Ms cabin 4.png");
const MSCabin5 = imageUrl("images/cabin/Ms cabin 5.png");
const MSCabin6 = imageUrl("images/cabin/Ms cabin 6.png");
const MSCabin7 = imageUrl("images/cabin/Ms cabin 7.png");
const MSCabin8 = imageUrl("images/cabin/Ms cabin 8.png");
const MSCabin9 = imageUrl("images/cabin/Ms cabin 9.png");

const cabinPaths = imagesIn('images/cabin');
const getCabinImages = (keywords) => cabinPaths
  .filter((path) => keywords.some((keyword) => path.split('/').at(-1).toLowerCase().includes(keyword)))
  .map(imageUrl);

const glassCabinImages = getCabinImages(['glass']);
const ssCabinImages = getCabinImages(['ss cabin', 'ss_cabin', 'stainless']);

// --- DOOR COLOR PALETTE DATA (14 SS & 14 MS DUMMY SHADES) ---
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
    subtitle: "Our Elevator Doors are designed to provide maximum safety, smooth operation, and long-lasting performance while enhancing the overall appearance of the elevator system. Manufactured using high-quality materials and advanced technology, these doors ensure reliable opening and closing with minimal noise and vibration. Available in a variety of finishes and designs, our elevator doors are suitable for residential, commercial, hospital, and industrial applications.",
    items: [
      {
        id: 'd1',
        category: 'doors',
        title: 'Steel Doors - Fire Rated Elevator Doors',
        desc: 'Maximum Fire Protection. Superior Safety. Reliable Performance. LIFTON ELEVATORS offers high-quality fire-rated elevator doors engineered to provide enhanced fire protection, safety and reliability. Specially designed for fire-fighting and emergency lift applications to help restrict the spread of fire and smoke between floors.',
        image: FireDoor,
        images: [
          FireDoor,
          FireDoor1,
          FireDoor2,
          FireDoor3,
          FireDoor4,
          FireDoor5,
        ],
        type: 'Fire Rated Door',
        specs: {
          operation: 'Automatic / Manual',
          fireRated: '2-Hour (120-Minute) Certified',
          finish: 'Heavy-Duty Steel / Powder Coated',
        },
        features: [
          'Fire Resistance: Designed to provide specified fire protection for a certified duration.',
          '2-Hour Fire Rating: Available in 120-minute fire-rated configurations, subject to applicable certification.',
          'Heavy-Duty Construction: Strong and durable steel construction for enhanced safety.',
          'Heat Resistance: Designed to withstand high temperatures during fire emergencies.',
          'Reliable Operation: Smooth and dependable opening and closing mechanism.',
          'Safety Compliance: Designed to meet applicable fire safety standards and certification requirements.',
          'Customised Design: Available in different sizes and configurations as per project requirements.',
          'Long Service Life: Robust construction for dependable long-term performance.',
        ]
      },
      {
        id: 'd2',
        category: 'doors',
        title: 'Full Vision Glass Doors',
        desc: "Experience modern elegance with LIFTON ELEVATORS' frameless glass doors, designed to deliver a seamless, transparent and luxurious appearance. Featuring sleek glass panels with minimal visible framing, they enhance natural visibility and create a sophisticated look for premium residential and commercial buildings.",
        image: BigVisionDoorDot,
        images: [
          BigVisionDoorDot,
          BigVisionDoor,
          CommercialLiftDoor,
        ],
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
        image: BigVisionDoor,
        images: [
          BigVisionDoor,
          BigVisionDoor1,
          BigVisionDoor2,
          CommercialLiftDoor,
          HydHomeLiftDoor,
          HydHomeLiftDoor3,
          PassengerLiftDoor,
        ],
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
        image: HalfVisionDoor,
        images: [
          HalfVisionDoor,
          BigVisionDoor,
        ],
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
        image: LargeVisionDoor,
        images: [
          LargeVisionDoor,
          LargeVisionDoor2,
          LargeVisionDoor3,
          LargeVisionDoor4,
        ],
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
        desc: 'LIFTON ELEVATORS offers elegant small vision glass doors featuring compact glass panels integrated into durable stainless steel frames. Designed to provide limited visibility, enhanced aesthetics and reliable performance, these doors are ideal for residential, commercial and industrial elevators.',
        image: SmallVisionDoor,
        images: [
          SmallVisionDoor,
          SmallVisionDoor1,
          SmallVisionDoor2,
          SmallVisionDoor4,
          SmallVisionDoor6,
          SmallVisionDoor7,
          SmallVisionDoor8,
          SmallVisionDoor9,
        ],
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
        desc: 'LIFTON ELEVATORS offers heavy-duty vertical sliding doors specially designed for car lifts and industrial lifts. Engineered for strength, durability and smooth operation, these doors provide reliable access, efficient space utilisation and enhanced safety for demanding applications.',
        image: 'https://placehold.co/800x600/334155/ffffff?text=Vertical+Sliding+Door',
        images: [
          'https://placehold.co/800x600/334155/ffffff?text=Vertical+Sliding+Door+1',
          'https://placehold.co/800x600/475569/ffffff?text=Vertical+Sliding+Door+2',
        ],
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
          'Durable finish with low maintenance requirements.',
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
        desc: 'Experience luxury and elegance with full glass elevator cabins, offering panoramic visibility, a spacious feel and a modern architectural appearance. Ideal for premium residential and commercial buildings.',
        image: glassCabinImages[0] || 'https://placehold.co/800x600/0f172a/38bdf8?text=Full+Glass+Cabin',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://placehold.co/800x600/0f172a/38bdf8?text=Full+Glass+Cabin+1',
              'https://placehold.co/800x600/1e293b/38bdf8?text=Full+Glass+Cabin+2',
            ],
        type: 'Panoramic Glass Cabin',
        specs: {
          glass: 'Multi-Layer Toughened / Laminated Safety Glass',
          framing: 'SS 304 / 316 Structural Spider or Slim Frame',
          application: 'Luxury Villas, Atriums & Scenic Shafts',
        },
        features: [
          '360-degree unobstructed panoramic visibility with laminated safety glass',
          'Creates an open, airy, and spacious feel inside the elevator',
          'High-strength SS 304/316 structural framing for maximum rigidity',
          'UV-resistant and shatter-safe acoustic glass panels',
          'Customizable concealed LED accent lighting and designer handrails',
          'Ideal for scenic outdoor shafts, luxury residences, and commercial lobbies',
        ]
      },
      {
        id: 'c2',
        category: 'cabins',
        title: 'Two-Side Glass Cabin',
        desc: 'Designed with glass panels on two sides, these cabins provide enhanced visibility, natural light and a stylish contemporary look while maintaining a premium interior finish.',
        image: glassCabinImages[1] || 'https://placehold.co/800x600/1e293b/7dd3fc?text=Two-Side+Glass+Cabin',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://placehold.co/800x600/1e293b/7dd3fc?text=Two-Side+Glass+Cabin+1',
              'https://placehold.co/800x600/334155/7dd3fc?text=Two-Side+Glass+Cabin+2',
            ],
        type: 'Semi-Panoramic Cabin',
        specs: {
          configuration: '2-Side Toughened Glass + 2-Side SS / Designer Panels',
          lighting: 'Integrated False Ceiling LED',
          application: 'Duplex Homes, Showrooms & Boutique Hotels',
        },
        features: [
          'Dual-side glass panels maximize natural daylight and outward views',
          'Combines open glass aesthetics with solid structural wall support',
          'Available in adjacent (corner) or opposite-wall glass layouts',
          'Sound-insulated steel backing for quiet, vibration-free travel',
          'Customizable SS PVD trims, handrails, and anti-slip flooring',
        ]
      },
      {
        id: 'c3',
        category: 'cabins',
        title: 'One-Side Glass Cabin',
        desc: "A perfect combination of elegance and functionality, featuring a glass panel on one side to create an open appearance and enhance the cabin's visual appeal.",
        image: glassCabinImages[2] || 'https://placehold.co/800x600/334155/bae6fd?text=One-Side+Glass+Cabin',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://placehold.co/800x600/334155/bae6fd?text=One-Side+Glass+Cabin+1',
              'https://placehold.co/800x600/475569/bae6fd?text=One-Side+Glass+Cabin+2',
            ],
        type: 'Observation Cabin',
        specs: {
          configuration: '1-Side Full/Half Glass + 3-Side SS / MS Panels',
          glass: 'Toughened Safety Glass (Clear / Tinted)',
          application: 'Residential & Commercial Observation Shafts',
        },
        features: [
          'Single-wall viewing panel eliminates claustrophobia while maintaining privacy',
          'Seamlessly integrates into partially open or courtyard elevator shafts',
          'Compatible with Stainless Steel or Powder Coated side walls',
          'Heavy-duty toughened safety glass with precision steel gaskets',
          'Low maintenance and easy interior cleaning',
        ]
      },
      {
        id: 'c4',
        category: 'cabins',
        title: 'SS Rose Gold Finish',
        desc: 'Add a touch of luxury with premium rose gold stainless steel cabins, featuring an elegant metallic finish that creates a sophisticated and stylish interior.',
        image: ssCabinImages[0] || 'https://placehold.co/800x600/96525c/ffffff?text=SS+Rose+Gold+Cabin',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://placehold.co/800x600/96525c/ffffff?text=SS+Rose+Gold+Cabin+1',
              'https://placehold.co/800x600/b76e79/ffffff?text=SS+Rose+Gold+Cabin+2',
            ],
        type: 'PVD Stainless Steel Cabin',
        specs: {
          finish: 'PVD Rose Gold (Hairline / Mirror / Etched)',
          grade: 'SS 304 Architectural Grade',
          application: 'Luxury Residences, Hotels & Corporate Towers',
        },
        features: [
          'Vacuum PVD-coated Rose Gold finish for long-lasting color brilliance',
          'Available in brushed hairline, mirror polish, and designer etched patterns',
          'Anti-fingerprint and scratch-resistant surface treatment',
          'Pairs seamlessly with warm LED false ceilings and matching handrails',
          'Corrosion-resistant SS 304 construction for superior durability',
        ]
      },
      {
        id: 'c5',
        category: 'cabins',
        title: 'SS Black Finish',
        desc: 'Give your elevator a bold and modern appearance with premium black stainless steel cabins, designed for a sleek, luxurious and contemporary look.',
        image: ssCabinImages[1] || 'https://placehold.co/800x600/18181b/e2e8f0?text=SS+Black+Finish+Cabin',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://placehold.co/800x600/18181b/e2e8f0?text=SS+Black+Finish+Cabin+1',
              'https://placehold.co/800x600/27272a/e2e8f0?text=SS+Black+Finish+Cabin+2',
            ],
        type: 'PVD Stainless Steel Cabin',
        specs: {
          finish: 'PVD Black Titanium (Hairline / Mirror)',
          grade: 'SS 304 Architectural Grade',
          application: 'Modern Offices, Penthouses & Commercial Spaces',
        },
        features: [
          'Rich PVD Black Titanium finish for a bold, ultra-modern aesthetic',
          'Smudge-resistant hairline or high-gloss mirror surface options',
          'High resistance to wear, fading, and daily passenger contact',
          'Acoustic sound-deadening insulation for a quiet ride',
          'Ideal for pairing with warm cove lighting and contrasting gold/silver trims',
        ]
      },
      {
        id: 'c6',
        category: 'cabins',
        title: 'SS Bronze Finish',
        desc: 'Enhance your elevator interiors with a rich bronze stainless steel finish, offering timeless elegance and a distinctive premium appearance.',
        image: ssCabinImages[2] || 'https://placehold.co/800x600/5c3a21/fef3c7?text=SS+Bronze+Finish+Cabin',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://placehold.co/800x600/5c3a21/fef3c7?text=SS+Bronze+Finish+Cabin+1',
              'https://placehold.co/800x600/78492a/fef3c7?text=SS+Bronze+Finish+Cabin+2',
            ],
        type: 'PVD Stainless Steel Cabin',
        specs: {
          finish: 'PVD Antique / Hairline / Mirror Bronze',
          grade: 'SS 304 Architectural Grade',
          application: 'Hospitality, Heritage & Upscale Residential',
        },
        features: [
          'Warm, earthy PVD Bronze tone delivering timeless architectural appeal',
          'Masks minor scuffs and fingerprints effectively in high-traffic use',
          'Durable non-fading PVD layer bonded to SS 304 sheets',
          'Complements wooden flooring, marble tiles, and warm cabin lighting',
          'Engineered with rigid vibration-dampened wall panels',
        ]
      },
      {
        id: 'c7',
        category: 'cabins',
        title: 'SS Silver Finish',
        desc: 'Enjoy a classic and sophisticated look with stainless steel silver finish cabins, combining durability, versatility and elegant aesthetics.',
        image: ssCabinImages[3] || 'https://placehold.co/800x600/64748b/ffffff?text=SS+Silver+Finish+Cabin',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://placehold.co/800x600/64748b/ffffff?text=SS+Silver+Finish+Cabin+1',
              'https://placehold.co/800x600/94a3b8/ffffff?text=SS+Silver+Finish+Cabin+2',
            ],
        type: 'Stainless Steel Cabin',
        specs: {
          finish: 'SS 304 / 316 Satin Hairline & Mirror',
          grade: 'Heavy-Duty Commercial & Hospital Grade',
          application: 'Apartments, Hospitals, IT Parks & Malls',
        },
        features: [
          'Timeless brushed silver hairline or bright mirror stainless steel finish',
          'Hygienic, easy-to-sanitize surface ideal for hospitals and public buildings',
          'Superior corrosion, rust, and impact resistance for heavy daily traffic',
          'Customizable with decorative etched center panels and full-height mirrors',
          'Energy-efficient LED ceiling and integrated ventilation system',
        ]
      },
      {
        id: 'c8',
        category: 'cabins',
        title: 'MS Powder Coated Finish',
        desc: 'Durable and economical elevator cabins featuring high-quality powder-coated mild steel panels. Available in different colours and finishes to suit residential, commercial and industrial requirements.',
        image: MSCabin1,
        images: [
          MSCabin1,
          MSCabin2,
          MSCabin3,
          MSCabin4,
          MSCabin5,
          MSCabin6,
          MSCabin7,
          MSCabin8,
          MSCabin9,
        ],
        type: 'Powder Coated MS Cabin',
        specs: {
          finish: 'Oven-Baked RAL Powder Coating',
          material: 'Heavy-Gauge Mild Steel (MS)',
          application: 'Residential Societies, Industrial & Goods Lifts',
        },
        features: [
          'Cost-effective and rugged heavy-gauge Mild Steel construction',
          'Wide palette of custom RAL colors and matte/gloss textures',
          'Chip-resistant, anti-corrosive oven-baked powder coat finish',
          'Sound-insulated panels for smooth and quiet passenger transit',
          'Optional SS trims, handrails, and anti-skid PVC/chequered flooring',
          'Suitable for residential apartments, warehouses, and freight elevators',
        ]
      }
    ]
  },
  control_panels: {
    id: 'control_panels',
    title: "LOP & COP Operating Panels",
    subtitle: "Our LOP (Landing Operating Panel) and COP (Car Operating Panel) are designed to provide smooth, safe, and user-friendly elevator control operations. Manufactured with premium-quality materials and advanced technology, these panels ensure reliable performance, modern aesthetics, and easy accessibility for passengers. With elegant designs and durable construction, our LOP & COP panels are suitable for residential, commercial, hospital, and industrial elevator applications.",
    items: [
      {
        id: 'cp1',
        category: 'control_panels',
        title: 'TFT Touch LOP & COP Panels',
        desc: 'Sleek, full-glass capacitive touch operating panels featuring high-resolution color TFT displays, custom floor naming, builder logos, and responsive touch registration for luxury residential and corporate buildings.',
        image: 'https://placehold.co/800x600/0f172a/60a5fa?text=TFT+Touch+LOP+%26+COP',
        images: [
          'https://placehold.co/800x600/0f172a/60a5fa?text=TFT+Touch+COP+Panel',
          'https://placehold.co/800x600/1e293b/60a5fa?text=TFT+Touch+LOP+Panel',
        ],
        type: 'TFT Touch Panel',
        specs: {
          interface: 'Capacitive Touch + Full-Color TFT Display',
          surface: 'Toughened Anti-Scratch Glass & SS Frame',
          customization: 'Custom Floor Names, Logos & Welcome Themes',
        },
        features: [
          'Elegant and modern panel designs',
          'Smooth and responsive touch button operation',
          'High-resolution TFT display with custom floor naming & branding',
          'Scratch and corrosion-resistant toughened glass surface',
          'Energy-efficient performance',
          'User-friendly interface',
          'Advanced safety and control features',
          'Customizable layouts and finishes',
          'Suitable for luxury residential, hotel, and corporate elevators',
        ]
      },
      {
        id: 'cp2',
        category: 'control_panels',
        title: 'Push Button LOP & COP Panels',
        desc: 'Heavy-duty stainless steel landing and car operating panels equipped with tactile illuminated mechanical push buttons, Braille markings, and crisp LED/LCD floor indicators built for high-traffic durability.',
        image: 'https://placehold.co/800x600/334155/f8fafc?text=Push+Button+LOP+%26+COP',
        images: [
          'https://placehold.co/800x600/334155/f8fafc?text=Push+Button+COP+Panel',
          'https://placehold.co/800x600/475569/f8fafc?text=Push+Button+LOP+Panel',
        ],
        type: 'Mechanical Push Panel',
        specs: {
          interface: 'Heavy-Duty Illuminated Push Buttons (Braille Ready)',
          material: 'SS 304 Hairline / PVD Stainless Steel',
          display: 'LED Dot Matrix / High-Contrast LCD Indicator',
        },
        features: [
          'Durable stainless steel construction',
          'Smooth and responsive tactile button operation',
          'LED display and directional indicator options',
          'Scratch and corrosion-resistant surface',
          'Energy-efficient performance',
          'User-friendly interface with accessible Braille support',
          'Advanced safety and control features',
          'Customizable layouts and finishes',
          'Suitable for residential, commercial, hospital, and industrial elevators',
        ]
      },
      {
        id: 'cp3',
        category: 'control_panels',
        title: 'Tablet COP & Smart Operating Panels',
        desc: 'Next-generation wide-format smart tablet control panels combining interactive touch floor selection, multimedia building announcements, access control integration, and modern architectural styling.',
        image: 'https://placehold.co/800x600/1e1b4b/a5b4fc?text=Smart+Tablet+COP+Panel',
        images: [
          'https://placehold.co/800x600/1e1b4b/a5b4fc?text=Smart+Tablet+COP+1',
          'https://placehold.co/800x600/312e81/a5b4fc?text=Smart+Tablet+COP+2',
        ],
        type: 'Smart Tablet Panel',
        specs: {
          interface: 'Interactive Wide-Screen Smart Tablet Display',
          material: 'Flush Tempered Glass & Anodized / SS Bezel',
          features: 'Floor Directory, Access Control & Custom Branding',
        },
        features: [
          'Elegant and modern wide-screen tablet panel designs',
          'Smooth and responsive touch interface with company/floor directory',
          'Customisable welcome screens, building logos, and date/time widgets',
          'Integrated RFID, PIN, and floor-wise access security support',
          'Scratch and corrosion-resistant surface',
          'Energy-efficient performance',
          'Advanced safety and control features',
          'Suitable for IT parks, commercial complexes, and premium residences',
        ]
      }
    ]
  },
  handrails: {
    id: 'handrails',
    title: "Cabin Handrails",
    subtitle: "Ergonomic, corrosion-resistant stainless steel support rails engineered for passenger safety, comfort, and modern cabin aesthetics.",
    items: [
      {
        id: 'hr1',
        category: 'handrails',
        title: 'Curved-End Tubular SS Handrail (Safety Return)',
        desc: 'Ergonomic round stainless steel handrail featuring smooth 90-degree wall-return curved ends that prevent clothing snags and enhance passenger safety in residential, hospital, and commercial elevators.',
        image: 'https://placehold.co/800x600/334155/ffffff?text=Curved-End+Tubular+Handrail',
        images: [
          'https://placehold.co/800x600/334155/ffffff?text=Curved-End+Tubular+Handrail',
        ],
        type: 'Safety Return Handrail',
        specs: {
          profile: 'Round Tubular with 90° Curved Wall Returns',
          material: 'SS 304 / 316 (Hairline, Mirror & PVD Finishes)',
          mounting: 'Concealed Heavy-Duty Standoff Brackets',
        },
        features: [
          'Anti-snag 90-degree curved return ends compliant with hospital & accessibility safety norms',
          'Smooth, continuous ergonomic grip for elderly and differently-abled passengers',
          'Available in brushed hairline, mirror silver, PVD black, gold, and rose gold finishes',
          'Corrosion- and rust-resistant SS 304 construction',
          'Custom lengths tailored to rear and side cabin walls',
        ]
      },
      {
        id: 'hr2',
        category: 'handrails',
        title: 'Straight Round Tubular SS Handrail',
        desc: 'Classic straight cylindrical stainless steel handrail mounted on precision cylindrical standoffs with sealed end caps, delivering timeless durability and a firm, comfortable grip.',
        image: 'https://placehold.co/800x600/64748b/ffffff?text=Straight+Round+SS+Handrail',
        images: [
          'https://placehold.co/800x600/64748b/ffffff?text=Straight+Round+SS+Handrail',
        ],
        type: 'Tubular Handrail',
        specs: {
          profile: 'Straight Cylindrical Tube with Flush End Caps',
          material: 'SS 304 Brushed Hairline / Mirror Polish',
          mounting: 'Dual / Triple Cylindrical Wall Standoffs',
        },
        features: [
          'Strong and durable heavy-gauge tubular stainless steel construction',
          'Precision-welded flush end caps for a clean, seamless finish',
          'Comfortable and secure grip for daily passenger support',
          'Scratch-, corrosion-, and rust-resistant surface',
          'Easy installation and low maintenance across all cabin types',
        ]
      },
      {
        id: 'hr3',
        category: 'handrails',
        title: 'Flat Bar SS Handrail',
        desc: 'Sleek, architectural rectangular flat-profile stainless steel handrail designed for contemporary luxury cabins, offering a bold minimalist aesthetic and sturdy passenger support.',
        image: 'https://placehold.co/800x600/475569/ffffff?text=Flat+Bar+SS+Handrail',
        images: [
          'https://placehold.co/800x600/475569/ffffff?text=Flat+Bar+SS+Handrail',
        ],
        type: 'Architectural Flat Handrail',
        specs: {
          profile: 'Slim Rectangular Flat Bar Profile',
          material: 'SS 304 Brushed Satin / PVD Coated',
          mounting: 'Rear-Mounted Cylindrical Standoff Studs',
        },
        features: [
          'Ultra-modern slim rectangular flat profile for contemporary cabins',
          'Smooth bevelled edges ensure a comfortable, safe, and firm grip',
          'Pairs seamlessly with glass cabins, mirror panels, and PVD finishes',
          'Corrosion- and rust-resistant stainless steel construction',
          'Customisable dimensions for single-wall or three-wall wrap-around layouts',
        ]
      }
    ]
  },
  ceilings: {
    id: 'ceilings',
    title: "Elevator Ceilings & Lighting",
    subtitle: "Custom stainless steel false ceiling panels with laser-cut patterns, acrylic diffusers, and energy-efficient integrated LED spotlights.",
    items: [
      {
        id: 'ceil1',
        category: 'ceilings',
        title: 'Floral Mandala Backlit Ceiling (Silver & Black)',
        desc: 'Laser-cut circular floral mandala diffuser framed in dark mirror stainless steel with four corner warm-white LED spotlights.',
        image: 'https://placehold.co/800x600/1e293b/ffffff?text=Floral+Mandala+Ceiling',
        images: [
          'https://placehold.co/800x600/1e293b/ffffff?text=Floral+Mandala+Ceiling',
        ],
        type: 'Designer LED Ceiling',
        specs: {
          lighting: 'Central Backlit Mandala + 4 Corner LED Spots',
          finish: 'Black Mirror & Hairline SS with Acrylic Diffuser',
          application: 'Luxury Residential & Commercial Cabins',
        },
        features: [
          'Precision laser-cut floral mandala center diffuser',
          'Four high-lumen corner LED downlights for uniform cabin brightness',
          'Anti-glare frosted acrylic light panel',
          'Easy hinged access for hassle-free LED maintenance',
        ]
      },
      {
        id: 'ceil2',
        category: 'ceilings',
        title: 'Geometric Clover Cutout Ceiling (Bronze PVD)',
        desc: 'Contemporary four-petal geometric backlit panel finished in rich PVD bronze stainless steel with integrated side ventilation slots and corner spotlights.',
        image: 'https://placehold.co/800x600/5c3a21/ffffff?text=Geometric+Clover+Bronze',
        images: [
          'https://placehold.co/800x600/5c3a21/ffffff?text=Geometric+Clover+Bronze',
        ],
        type: 'Designer LED Ceiling',
        specs: {
          lighting: 'Backlit Clover Diffuser + 4 Corner Spotlights',
          finish: 'PVD Bronze Hairline Stainless Steel',
          ventilation: 'Integrated Dual Side Airflow Louvers',
        },
        features: [
          'Modern clover-leaf backlit acrylic centerpiece',
          'Rich PVD bronze finish that pairs seamlessly with bronze/gold cabins',
          'Built-in slotted air ventilation vents on both sides',
          'Energy-efficient low-heat LED illumination',
        ]
      },
      {
        id: 'ceil3',
        category: 'ceilings',
        title: 'Concentric Ring Motif Ceiling (Satin Silver)',
        desc: 'Sleek satin silver stainless steel ceiling featuring an intricate concentric circular laser-cut pattern and perimeter LED downlights.',
        image: 'https://placehold.co/800x600/64748b/ffffff?text=Concentric+Ring+Silver',
        images: [
          'https://placehold.co/800x600/64748b/ffffff?text=Concentric+Ring+Silver',
        ],
        type: 'Designer LED Ceiling',
        specs: {
          lighting: 'Concentric Backlit Ring + 4 Corner LEDs',
          finish: 'SS 304 Satin Hairline',
          application: 'Corporate Offices, Apartments & Hotels',
        },
        features: [
          'Elegant concentric ring motif with soft diffused glow',
          'Brushed SS 304 satin finish resists smudges and corrosion',
          'Balanced ambient and directional cabin illumination',
          'Customizable dimensions for passenger and hospital lifts',
        ]
      },
      {
        id: 'ceil4',
        category: 'ceilings',
        title: 'Royal Chandelier Mandala Ceiling (Gold Mirror)',
        desc: 'Opulent gold mirror stainless steel ceiling adorned with an intricate royal chandelier-style backlit motif and multi-point warm LED spotlights.',
        image: 'https://placehold.co/800x600/b48a28/ffffff?text=Royal+Chandelier+Gold',
        images: [
          'https://placehold.co/800x600/b48a28/ffffff?text=Royal+Chandelier+Gold',
        ],
        type: 'Luxury Gold Ceiling',
        specs: {
          lighting: 'Ornate Backlit Mandala + 8 Perimeter LED Spots',
          finish: 'PVD Gold Mirror Stainless Steel',
          application: 'Hotels, Banquet Halls & Luxury Villas',
        },
        features: [
          'Intricate chandelier-inspired laser-cut central motif',
          'High-reflection PVD Gold Mirror finish enhances cabin height feel',
          'Warm perimeter LED spotlights for a grand hospitality ambiance',
          'Durable non-fading PVD coating',
        ]
      },
      {
        id: 'ceil5',
        category: 'ceilings',
        title: 'Four-Corner Floral Frame Ceiling (Hairline SS)',
        desc: 'Minimalist brushed stainless steel false ceiling featuring symmetrical corner floral acrylic light cutouts and four recessed LED spotlights.',
        image: 'https://placehold.co/800x600/475569/ffffff?text=Four-Corner+Floral+SS',
        images: [
          'https://placehold.co/800x600/475569/ffffff?text=Four-Corner+Floral+SS',
        ],
        type: 'Designer LED Ceiling',
        specs: {
          lighting: '4 Symmetrical Corner Motifs + 4 LED Downlights',
          finish: 'SS 304 Hairline Finish',
          application: 'Residential & Commercial Passenger Lifts',
        },
        features: [
          'Clean architectural grid layout with corner floral light accents',
          'Soft diffused illumination paired with bright recessed downlights',
          'Corrosion-resistant SS 304 construction',
          'Lightweight modular panel for quick installation and servicing',
        ]
      },
      {
        id: 'ceil6',
        category: 'ceilings',
        title: 'Spiral Sunburst Laser-Cut Ceiling (Gold Finish)',
        desc: 'Dynamic spiral sunburst laser-cut ceiling finished in warm PVD gold with a central circular medallion and four corner LED spotlights.',
        image: 'https://placehold.co/800x600/9a701e/ffffff?text=Spiral+Sunburst+Gold',
        images: [
          'https://placehold.co/800x600/9a701e/ffffff?text=Spiral+Sunburst+Gold',
        ],
        type: 'Luxury Gold Ceiling',
        specs: {
          lighting: 'Backlit Spiral Sunburst + 4 Corner Spotlights',
          finish: 'PVD Gold Hairline & Mirror Accents',
          application: 'Premium Residential, Showrooms & Hotels',
        },
        features: [
          'Eye-catching spiral sunburst laser-cut light pattern',
          'Warm PVD gold stainless steel finish for a striking cabin centerpiece',
          'Energy-saving LED array with long operational lifespan',
          'Integrated ventilation and easy top-access maintenance',
        ]
      },
    ]
  },
  mattings: {
    id: 'mattings',
    title: "Flooring & Mattings",
    subtitle: "Anti-slip, noise-dampening flooring solutions for heavy foot traffic.",
    items: [
      {
        id: 107,
        category: 'mattings',
        title: 'Elevator Cabin Mattings',
        desc: 'Our Elevator Mattings enhance safety, comfort, and the overall appearance of elevator cabins. Made from high-quality, durable materials that protect flooring.',
        image: 'https://placehold.co/800x600/374151/f8fafc?text=Elevator+Cabin+Matting',
        images: [
          'https://placehold.co/800x600/374151/f8fafc?text=Anti-Slip+PVC+Matting',
          'https://placehold.co/800x600/1f2937/f8fafc?text=Granite+%26+Vinyl+Flooring',
        ],
        type: 'Cabin Flooring',
        specs: { material: 'Durable Rubber / PVC', finish: 'Multiple Colors & Patterns' },
        features: [
          'Anti-slip and safety-enhancing surface',
          'Durable and long-lasting materials',
          'Elegant and modern designs',
          'Noise and vibration reduction',
          'Easy to clean and maintain',
          'Protects cabin flooring from damage',
          'Suitable for heavy passenger traffic'
        ]
      }
    ]
  },
  controllers: {
    id: 'controllers',
    title: "Controllers & ARD Systems",
    subtitle: "Microprocessor-based dispatch systems and emergency rescue units.",
    items: [
      {
        id: 104,
        category: 'controllers',
        title: 'Controllers & ARD Systems',
        desc: 'Our Elevator Controllers and ARD (Automatic Rescue Device) systems ensure smooth elevator operation, maximum safety, and reliable automatic floor rescue during power cuts.',
        image: 'https://placehold.co/800x600/0f172a/34d399?text=Controller+%26+ARD+System',
        images: [
          'https://placehold.co/800x600/0f172a/34d399?text=Microprocessor+Controller',
          'https://placehold.co/800x600/064e3b/34d399?text=Automatic+Rescue+Device',
        ],
        type: 'Electronics',
        specs: { system: 'Microprocessor Based', backup: 'Automatic Rescue Device (ARD)' },
        features: [
          'Advanced microprocessor-based control system',
          'Smooth floor leveling and speed ramping',
          'Automatic Rescue Device for power failures',
          'Energy-efficient drive management',
          'Fast diagnostic and fault logging',
          'Low-maintenance, robust hardware'
        ]
      }
    ]
  },
  security: {
    id: 'security',
    title: "Access Control & Security Systems",
    subtitle: "Restricted floor access, biometric readers, facial recognition, and smart card authentication.",
    items: [
      {
        id: 108,
        category: 'security',
        title: 'Biometric Access Control',
        desc: 'Keyless, secure floor access using rapid fingerprint identification.',
        image: 'https://placehold.co/800x600/1e293b/38bdf8?text=Biometric+Access+Control',
        images: [
          'https://placehold.co/800x600/1e293b/38bdf8?text=Biometric+Reader+1',
          'https://placehold.co/800x600/0f172a/38bdf8?text=Biometric+Reader+2',
        ],
        type: 'Access Control',
        specs: { authentication: 'Fingerprint', access: 'Floor-Wise' },
        features: ['Fingerprint Authentication', 'Floor-Wise Access Control', 'Keyless Operation', 'Rapid Identification', 'Easy User Management']
      },
      {
        id: 109,
        category: 'security',
        title: 'Password & PIN Access Control',
        desc: 'Restrict elevator access using customizable numerical keypad codes.',
        image: 'https://placehold.co/800x600/1e293b/60a5fa?text=Password+%26+PIN+Access',
        images: [
          'https://placehold.co/800x600/1e293b/60a5fa?text=PIN+Keypad+1',
          'https://placehold.co/800x600/0f172a/60a5fa?text=PIN+Keypad+2',
        ],
        type: 'Access Control',
        specs: { authentication: 'PIN / Password', access: 'Floor-Wise' },
        features: ['PIN-Based Authentication', 'Floor-Wise Restriction', 'Quick Keypad Entry', 'Modern Flush Design']
      },
      {
        id: 110,
        category: 'security',
        title: 'Face Recognition Security System',
        desc: 'Zero-touch facial identification for contactless, premium elevator access.',
        image: 'https://placehold.co/800x600/1e293b/818cf8?text=Face+Recognition+System',
        images: [
          'https://placehold.co/800x600/1e293b/818cf8?text=Face+Recognition+1',
          'https://placehold.co/800x600/0f172a/818cf8?text=Face+Recognition+2',
        ],
        type: 'Access Control',
        specs: { authentication: 'Facial Recognition', access: 'Contactless' },
        features: ['100% Touchless Operation', 'Fast Facial Recognition', 'Floor-Level Permissions', 'Hygienic and Modern']
      },
      {
        id: 111,
        category: 'security',
        title: 'CCTV Camera Surveillance',
        desc: 'Continuous high-definition visual monitoring inside the elevator cabin.',
        image: 'https://placehold.co/800x600/1e293b/f43f5e?text=CCTV+Camera+Surveillance',
        images: [
          'https://placehold.co/800x600/1e293b/f43f5e?text=HD+Dome+CCTV+1',
          'https://placehold.co/800x600/0f172a/f43f5e?text=HD+Dome+CCTV+2',
        ],
        type: 'Security',
        specs: { monitoring: '24/7 HD', recording: 'Supported' },
        features: ['HD Video Surveillance', '24/7 Continuous Recording', 'Wide-Angle Dome Design', 'Low-Light Clarity']
      },
      {
        id: 112,
        category: 'security',
        title: 'RFID & Smart Card Access',
        desc: 'Tap-and-go contactless card access for residential societies and offices.',
        image: 'https://placehold.co/800x600/1e293b/2dd4bf?text=RFID+%26+Smart+Card+Access',
        images: [
          'https://placehold.co/800x600/1e293b/2dd4bf?text=RFID+Card+Reader+1',
          'https://placehold.co/800x600/0f172a/2dd4bf?text=RFID+Card+Reader+2',
        ],
        type: 'Access Control',
        specs: { authentication: 'RFID / Smart Card', access: 'Floor-Wise' },
        features: ['RFID & Smart Card Support', 'Contactless Tap Operation', 'Multi-Floor Permissions', 'Scalable System']
      },
    ]
  },
  security1: {
    id: 'security1',
    title: "Elevator Safety & Mechanical Protection",
    subtitle: "Emergency communication, overspeed governors, progressive safety brakes, and mechanical shaft protection.",
    items: [
      {
        id: 208,
        category: 'security1',
        title: 'Emergency Alarm',
        desc: 'High-decibel battery-backed cabin alarm system allowing trapped passengers to immediately alert building security and maintenance staff.',
        image: 'https://placehold.co/800x600/7f1d1d/fca5a5?text=Emergency+Cabin+Alarm',
        images: [
          'https://placehold.co/800x600/7f1d1d/fca5a5?text=Emergency+Alarm+1',
          'https://placehold.co/800x600/991b1b/fca5a5?text=Emergency+Alarm+2',
        ],
        type: 'Emergency Alert',
        specs: { power: 'Battery-Backed 12V/24V DC', trigger: 'COP Dedicated Alarm Button' },
        features: [
          'Instant audible alert during power outages or elevator stoppages',
          'Dedicated rechargeable battery backup for uninterrupted operation',
          'Integrated directly into the Car Operating Panel (COP)',
          'Compliant with IS 17900 safety regulations',
        ]
      },
      {
        id: 209,
        category: 'security1',
        title: 'Emergency / Fireman Switch',
        desc: 'Dedicated key-operated fireman and emergency override switch that recalls the elevator immediately to the ground floor during fire emergencies.',
        image: 'https://placehold.co/800x600/991b1b/fde047?text=Fireman+Emergency+Switch',
        images: [
          'https://placehold.co/800x600/991b1b/fde047?text=Fireman+Switch+1',
          'https://placehold.co/800x600/7f1d1d/fde047?text=Fireman+Switch+2',
        ],
        type: 'Emergency Override',
        specs: { operation: 'Key-Operated Break-Glass / Flush Box', priority: 'Immediate Ground Recall' },
        features: [
          'Cancels all hall and car calls to bring the cabin directly to the main exit floor',
          'Enables authorized fire personnel to operate the lift manually during emergencies',
          'Tamper-resistant stainless steel enclosure',
          'Essential safety fixture for commercial and high-rise buildings',
        ]
      },
      {
        id: 210,
        category: 'security1',
        title: 'Intercom & Emergency Communication',
        desc: 'Two-way hands-free voice communication connecting the elevator cabin directly with the machine room, security desk, and lobby.',
        image: 'https://placehold.co/800x600/1e3a8a/93c5fd?text=Elevator+Intercom+System',
        images: [
          'https://placehold.co/800x600/1e3a8a/93c5fd?text=Intercom+System+1',
          'https://placehold.co/800x600/172554/93c5fd?text=Intercom+System+2',
        ],
        type: 'Voice Communication',
        specs: { channels: '3-Way (Cabin, Security Desk & Machine Room)', audio: 'Noise-Canceling Hands-Free' },
        features: [
          'One-touch hands-free call connection from inside the cabin',
          'Clear noise-filtered two-way audio for passenger reassurance',
          'Battery-backed communication during main power cuts',
          'Seamless flush integration inside COP panels',
        ]
      },
      {
        id: 211,
        category: 'security1',
        title: 'Wireless GSM System',
        desc: 'SIM-based wireless emergency auto-dialer that calls pre-programmed rescue numbers and maintenance engineers automatically when triggered.',
        image: 'https://placehold.co/800x600/065f46/6ee7b7?text=Wireless+GSM+Auto-Dialer',
        images: [
          'https://placehold.co/800x600/065f46/6ee7b7?text=Wireless+GSM+1',
          'https://placehold.co/800x600/064e3b/6ee7b7?text=Wireless+GSM+2',
        ],
        type: 'Remote Rescue Dialer',
        specs: { network: '4G / GSM SIM Auto-Dialer', contacts: 'Up to 5 Sequential Rescue Numbers' },
        features: [
          'Eliminates the need for physical landline wiring in the hoistway',
          'Automatically dials sequential emergency contacts until answered',
          'Enables instant two-way voice support from remote service teams',
          'Includes internal rechargeable backup battery',
        ]
      },
      {
        id: 213,
        category: 'security1',
        title: 'OSG (Over Speed Governor) & Safety Brakes',
        desc: 'Precision centrifugal overspeed governor and electromechanical safety brakes engineered to detect excessive speed and halt the elevator safely.',
        image: 'https://placehold.co/800x600/334155/fbbf24?text=Overspeed+Governor+(OSG)',
        images: [
          'https://placehold.co/800x600/334155/fbbf24?text=OSG+%26+Safety+Brakes+1',
          'https://placehold.co/800x600/1e293b/fbbf24?text=OSG+%26+Safety+Brakes+2',
        ],
        type: 'Mechanical Safety',
        specs: { trigger: 'Bidirectional Centrifugal Tripping', compliance: 'IS 17900 / EN 81 Certified' },
        features: [
          'Continuously monitors cabin travel speed in both upward and downward directions',
          'Cuts power to the traction motor and trips mechanical safety gears on overspeed',
          'High-precision calibrated springs for reliable, repeatable tripping',
          'Maintenance-friendly sealed bearings for long service life',
        ]
      },
      {
        id: 214,
        category: 'security1',
        title: 'Progressive Safety Gears',
        desc: 'Heavy-duty wedge-clamping progressive safety gears mounted beneath the car frame to bring the cabin to a smooth, controlled stop on the guide rails.',
        image: 'https://placehold.co/800x600/3f3f46/fde047?text=Progressive+Safety+Gears',
        images: [
          'https://placehold.co/800x600/3f3f46/fde047?text=Progressive+Safety+Gear+1',
          'https://placehold.co/800x600/27272a/fde047?text=Progressive+Safety+Gear+2',
        ],
        type: 'Car Braking Assembly',
        specs: { action: 'Progressive Friction Clamping', compatibility: 'T-Section Machined Guide Rails' },
        features: [
          'Gradual, shock-free deceleration protecting passengers from sudden jolts',
          'Hardened alloy steel braking wedges engineered for high-load capacities',
          'Synchronized dual-rail clamping for balanced car leveling during arrest',
          'Built-in electrical safety switch to isolate drive power upon engagement',
        ]
      },
      {
        id: 215,
        category: 'security1',
        title: 'Rope Guard',
        desc: 'Protective steel rope retainers installed around traction sheaves and diverter pulleys to prevent hoisting cables from jumping or derailing.',
        image: 'https://placehold.co/800x600/475569/e2e8f0?text=Traction+Sheave+Rope+Guard',
        images: [
          'https://placehold.co/800x600/475569/e2e8f0?text=Rope+Guard+1',
          'https://placehold.co/800x600/334155/e2e8f0?text=Rope+Guard+2',
        ],
        type: 'Hoistway Protection',
        specs: { material: 'Powder-Coated / Galvanized Heavy Steel', placement: 'Traction Sheave & Diverter Pulleys' },
        features: [
          'Prevents wire ropes from slipping out of sheave grooves during slack-rope conditions',
          'Protects technicians during routine machine room and car-top inspections',
          'Precision-fitted brackets for zero friction during normal travel',
          'Corrosion-resistant finish for long-term shaft reliability',
        ]
      },
    ]
  },
  stainless_steel_shades: {
    id: 'stainless_steel_shades',
    title: "Stainless Steel Color Shades",
    subtitle: "PVD coated, hairline, and mirror finishes for bespoke cabins and door frames.",
    items: [
      { id: 'bh', category: 'stainless_steel_shades', title: 'Black Hairline', hex: '#333333', desc: 'Sleek dark brushed finish', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Dark' }, features: ['Fingerprint Resistant', 'Modern Look', 'Durable Texture'] },
      { id: 'bm', category: 'stainless_steel_shades', title: 'Black Mirror', hex: '#1a1a1a', desc: 'Deep reflective black', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Dark' }, features: ['High Reflection', 'Luxurious Feel', 'Premium Grade'] },
      { id: 'sh', category: 'stainless_steel_shades', title: 'SS Hairline', hex: '#c0c0c0', desc: 'Standard silver brushed', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Silver' }, features: ['Classic Look', 'Scratch Masking', 'Industrial Standard'] },
      { id: 'sm', category: 'stainless_steel_shades', title: 'SS Mirror', hex: '#e5e5e5', desc: 'High-polish silver reflection', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Silver' }, features: ['Expands Space Feel', 'Brilliant Shine', 'Easy Clean'] },
      { id: 'rg', category: 'stainless_steel_shades', title: 'SS Rose Gold', hex: '#b76e79', desc: 'Classic rose gold tint', type: 'SS Finish', specs: { texture: 'PVD Coated', tone: 'Rose Gold' }, features: ['Trendy Aesthetic', 'Fade Resistant', 'Boutique Appeal'] },
      { id: 'gh', category: 'stainless_steel_shades', title: 'Gold Hairline', hex: '#d4af37', desc: 'Brushed gold texture', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Gold' }, features: ['Opulent Finish', 'Textured Gold', 'Hotel Grade'] },
      { id: 'gm', category: 'stainless_steel_shades', title: 'Gold Mirror', hex: '#ffd700', desc: 'Polished brilliant gold', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Gold' }, features: ['Maximum Luster', 'Royal Interior', 'Reflective Gold'] },
      { id: 'brh', category: 'stainless_steel_shades', title: 'Bronze Hairline', hex: '#804a00', desc: 'Warm brown brushed finish', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Bronze' }, features: ['Warm Tone', 'Sophisticated Hue', 'Earth Palette'] },
      { id: 'brm', category: 'stainless_steel_shades', title: 'Bronze Mirror', hex: '#4e2c00', desc: 'Reflective bronze depth', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Bronze' }, features: ['Deep Reflection', 'Unique Tone', 'Premium Finish'] },
      { id: 'rmg', category: 'stainless_steel_shades', title: 'SS Rose Mirror Gold', hex: '#e0ac9a', desc: 'Mirror finish rose gold', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Rose Gold' }, features: ['Hybrid Hue', 'Mirror Gloss', 'Designer Choice'] },
    ]
  },
  powder_coated_shades: {
    id: 'powder_coated_shades',
    title: "Powder Coated Color Shades",
    subtitle: "Corrosion-resistant RAL standard coatings for cabins and entrance frames.",
    items: [
      { id: 'ral_631_lg', category: 'powder_coated_shades', title: 'RAL 631 LG Light Gray', hex: '#D1D1D1', image: homeImg, desc: 'Clean and professional light gray finish.', type: 'Powder Coat', specs: { finish: 'Matte/Gloss', grade: 'RAL Standard' }, features: ['Clean Look', 'Corrosion Resistant', 'Uniform Coating'] },
      { id: 'ral_7035', category: 'powder_coated_shades', title: 'RAL 7035 Dark Gray', hex: '#8E9499', image: homeImg, desc: 'Solid industrial dark gray for a modern look.', type: 'Powder Coat', specs: { finish: 'Textured', grade: 'RAL Standard' }, features: ['Industrial Strength', 'Low Maintenance', 'Sleek Tone'] },
      { id: 'ral_9001', category: 'powder_coated_shades', title: 'RAL 9001 Cream', hex: '#F1E9DB', image: homeImg, desc: 'Classic off-white cream finish for elegant interiors.', type: 'Powder Coat', specs: { finish: 'Smooth', grade: 'RAL Standard' }, features: ['Soft Warmth', 'Classic Appeal', 'Easy to Match'] },
      { id: 'ral_7032', category: 'powder_coated_shades', title: 'RAL 7032 Pebble Gray', hex: '#C5C7C4', image: homeImg, desc: 'Soft, stone-like gray with a neutral tone.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'RAL Standard' }, features: ['Neutral Palette', 'Subtle Aesthetic', 'Durable Shield'] },
      { id: 'ral_3012', category: 'powder_coated_shades', title: 'RAL 3012 Light Pink', hex: '#E5BDB5', image: homeImg, desc: 'Soft beige-pink tone for a subtle aesthetic.', type: 'Powder Coat', specs: { finish: 'Smooth', grade: 'RAL Standard' }, features: ['Subtle Warmth', 'Boutique Vibe', 'Smooth Touch'] },
      { id: 'ral_77_gs', category: 'powder_coated_shades', title: '77 GS Light Ocean Green', hex: '#D1F2EB', image: homeImg, desc: 'Fresh and calming pale mint green finish.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'Special' }, features: ['Calming Tone', 'Fresh Look', 'Unique Palette'] },
      { id: 'ral_9010', category: 'powder_coated_shades', title: 'RAL 9010 Pure White', hex: '#FFFFFF', image: homeImg, desc: 'Crisp, high-brightness pure white finish.', type: 'Powder Coat', specs: { finish: 'High Gloss', grade: 'RAL Standard' }, features: ['Maximum Brightness', 'Clean Aesthetic', 'Spacious Feel'] },
      { id: 'ral_5018', category: 'powder_coated_shades', title: 'RAL 5018 Turquoise Blue', hex: '#2B8485', image: homeImg, desc: 'Vibrant and bold deep sea turquoise.', type: 'Powder Coat', specs: { finish: 'Gloss', grade: 'RAL Standard' }, features: ['Bold Accent', 'Vibrant Hue', 'Weather Resistant'] },
      { id: 'ral_orange', category: 'powder_coated_shades', title: 'RAL Orange', hex: '#F38A2E', image: homeImg, desc: 'Bright, energetic orange for high visibility and style.', type: 'Powder Coat', specs: { finish: 'Gloss', grade: 'RAL Standard' }, features: ['High Visibility', 'Energetic Tone', 'Durable Coat'] },
      { id: 'ral_114_pbs', category: 'powder_coated_shades', title: '114 PBS Rose Blue', hex: '#B9CAD8', image: homeImg, desc: 'Cool, muted powder blue with a soft finish.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'Special' }, features: ['Cool Muted Tone', 'Relaxed Finish', 'Modern Touch'] }
    ]
  }
};

const filterTabs = [
  { id: 'all', label: 'All Components', icon: LayoutGrid },
  { id: 'doors', label: 'Doors', icon: DoorOpen },
  { id: 'cabins', label: 'Cabins', icon: Layers },
  { id: 'control_panels', label: 'LOP & COP Panels', icon: Cpu },
  { id: 'handrails', label: 'Handrails', icon: HandMetal },
  { id: 'ceilings', label: 'Ceilings', icon: Lightbulb },
  { id: 'mattings', label: 'Mattings', icon: Grid3x3 },
  { id: 'controllers', label: 'Controllers & ARD', icon: Cpu },
  { id: 'security', label: 'Access Control', icon: Lock },
  { id: 'security1', label: 'Safety & Protection', icon: ShieldCheck },
  { id: 'stainless_steel_shades', label: 'SS Shades', icon: Palette },
  { id: 'powder_coated_shades', label: 'Powder Coat Shades', icon: Palette },
];

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2";
  const variants = {
    primary: "bg-[#0040c1] text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50",
    outline: "border-2 border-white text-white hover:bg-white hover:text-gray-900"
  };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

// Reusable Product Card with Hover Auto-Slideshow for Multiple Images
const ProductCard = ({ product, onOpen }) => {
  const [cardImageIndex, setCardImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const cardImages = product.images?.length
    ? product.images
    : product.image
    ? [product.image]
    : [];

  useEffect(() => {
    if (!isHovered || cardImages.length <= 1 || product.hex) return;

    const interval = setInterval(() => {
      setCardImageIndex((prev) => (prev === cardImages.length - 1 ? 0 : prev + 1));
    }, 1500);

    return () => clearInterval(interval);
  }, [isHovered, cardImages.length, product.hex]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCardImageIndex(0);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer flex flex-col justify-between"
      onClick={() => onOpen(product)}
    >
      <div>
        <div className="relative h-56 overflow-hidden bg-gray-100 flex items-center justify-center">
          {product.hex ? (
            <div className="w-full h-full flex flex-col items-center justify-center" style={{ backgroundColor: product.hex }}>
              <span className="text-xs font-mono px-3 py-1 bg-black/40 text-white rounded backdrop-blur">
                {product.hex}
              </span>
            </div>
          ) : (
            <img
              onError={handleImageError}
              loading="lazy"
              src={cardImages[cardImageIndex]}
              alt={product.title}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            />
          )}

          {/* Photo Count Badge */}
          {!product.hex && cardImages.length > 1 && (
            <div className="absolute bottom-3 left-3 z-10 bg-black/70 backdrop-blur text-white px-2.5 py-1 rounded-full text-[11px] font-semibold">
              {isHovered ? `${cardImageIndex + 1} / ${cardImages.length}` : `${cardImages.length} Photos`}
            </div>
          )}

          {/* Hover Dot Indicators */}
          {!product.hex && cardImages.length > 1 && (
            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 bg-black/50 backdrop-blur px-2 py-1 rounded-full">
              {cardImages.slice(0, 6).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    cardImageIndex === idx ? 'w-3 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-5 py-2 rounded-full font-semibold text-xs transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
              Quick View
            </span>
          </div>

          {product.type && (
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide text-gray-800">
              {product.type}
            </div>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-1">{product.title}</h3>
          <p className="text-xs text-gray-600 mb-4 line-clamp-2">{product.desc}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-0">
        <div className="flex items-center text-[#0040c1] font-semibold text-xs group-hover:gap-2 transition-all">
          View Details & Specs <ArrowRight size={14} className="ml-1" />
        </div>
      </div>
    </motion.div>
  );
};

export default function LiftGallery() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Color Palette states (SS & MS) inside Quick View Modal
  const [paletteTab, setPaletteTab] = useState('ss');
  const [selectedSwatch, setSelectedSwatch] = useState(doorColorPalettes.ss.colors[0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenProduct = (product) => {
    setSelectedProduct(product);
    setActiveImageIndex(0);
    setIsPaused(false);
    setPaletteTab('ss');
    setSelectedSwatch(doorColorPalettes.ss.colors[0]);
  };

  const modalImages = selectedProduct?.images?.length
    ? selectedProduct.images
    : selectedProduct?.image
    ? [selectedProduct.image]
    : [];

  // Automatic image slideshow inside Quick View modal (pauses on hover)
  useEffect(() => {
    if (!selectedProduct || modalImages.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [selectedProduct, modalImages.length, isPaused]);

  const getVisibleSections = () => {
    const sections = Object.values(catalogData).filter(section => {
      return activeTab === 'all' || section.id === activeTab;
    });

    return sections.map(section => {
      const filteredItems = section.items.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesType = item.type && item.type.toLowerCase().includes(query);
        const matchesFeatures = item.features && item.features.some(f => f.toLowerCase().includes(query));
        return matchesTitle || matchesType || matchesFeatures;
      });

      return {
        ...section,
        items: filteredItems
      };
    }).filter(section => section.items.length > 0);
  };

  const visibleSections = getVisibleSections();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[520px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            onError={handleImageError}
            loading="eager"
            fetchPriority="high"
            src={Hero}
            alt="Luxury Elevator Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-20 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <span className="text-blue-400 font-bold uppercase tracking-wider text-xs mb-3 block">
              Architectural Components & Finishes
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Elevator Parts, Fixtures & <br />
              <span className="text-blue-400">Design Finishes</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Explore doors, cabins, control panels, safety hardware, stainless steel textures, and RAL powder shades engineered to IS 17900 standards.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Explore Catalog</Button>
              <Button variant="outline">Download Specs <Download size={18} /></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STICKY FILTER BAR */}
      <section className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 w-full md:w-auto" style={{ scrollbarWidth: 'none' }}>
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id ? 'bg-[#0040c1] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[260px] w-full md:w-auto">
              <input
                type="text"
                placeholder="Search shades, doors, panels..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY SECTIONS WITH HEADINGS */}
      <section className="py-16 container mx-auto px-6 lg:px-20 space-y-20">
        {visibleSections.length > 0 ? (
          visibleSections.map((section) => (
            <div key={section.id} className="scroll-mt-28">
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-4 mb-8 gap-4">
                <div className="max-w-4xl">
                  <span className="text-[#0040c1] text-xs font-bold uppercase tracking-wider">Catalog Section</span>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">{section.title}</h2>
                  {section.subtitle && (
                    <p className="text-sm md:text-base text-gray-500 mt-1.5 leading-relaxed">{section.subtitle}</p>
                  )}
                </div>
                <span className="text-xs font-semibold text-gray-400 shrink-0">
                  {section.items.length} {section.items.length === 1 ? 'Item' : 'Items'} Available
                </span>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {section.items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={handleOpenProduct}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No components found matching "{searchQuery}".</p>
            <button
              onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
              className="mt-4 text-[#0040c1] font-medium hover:underline text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 bg-[#0040c1] relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need Custom Finishes or Component Sizing?</h2>
          <p className="text-blue-100 text-sm md:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
            Our engineering team will help you configure the right doors, security systems, and SS/RAL shades matching your building architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" className="justify-center text-sm">Request Technical Consultation</Button>
            <Button variant="outline" className="justify-center border-blue-200 text-blue-50 hover:bg-blue-700 hover:text-white text-sm">
              <MessageCircle size={18} /> WhatsApp Inquiry
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-10 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center text-xs">
          <p>&copy; 2026 Lifton Elevators & Components. All rights reserved.</p>
        </div>
      </footer>

      {/* 5. PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl relative flex flex-col md:grid md:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-gray-100 text-gray-800 rounded-full transition-colors shadow-md border border-gray-200/60"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Left Column: Auto-Scrolling Image Showcase */}
              <div
                className="md:col-span-6 bg-slate-100 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200 overflow-hidden"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {selectedProduct.hex ? (
                  <div
                    className="w-full h-72 md:h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-white"
                    style={{ backgroundColor: selectedProduct.hex }}
                  >
                    <span className="text-2xl font-bold mb-2 drop-shadow">{selectedProduct.title}</span>
                    <span className="bg-black/40 px-4 py-1.5 rounded-full font-mono text-sm backdrop-blur-sm">
                      {selectedProduct.hex}
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Fixed-Height Image Frame */}
                    <div className="relative h-[300px] sm:h-[360px] md:h-[420px] w-full flex items-center justify-center p-4 bg-gradient-to-b from-slate-100 to-slate-200/70 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          onError={handleImageError}
                          loading="eager"
                          key={activeImageIndex}
                          src={modalImages[activeImageIndex]}
                          alt={`${selectedProduct.title} ${activeImageIndex + 1}`}
                          initial={{ opacity: 0.4, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.4 }}
                          transition={{ duration: 0.35 }}
                          className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl shadow-sm"
                        />
                      </AnimatePresence>

                      {modalImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveImageIndex((prev) => (prev === 0 ? modalImages.length - 1 : prev - 1))
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow-md transition hover:scale-105"
                            aria-label="Previous image"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveImageIndex((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1))
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow-md transition hover:scale-105"
                            aria-label="Next image"
                          >
                            <ChevronRight size={18} />
                          </button>

                          <span className="absolute bottom-3 right-3 bg-gray-900/75 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                            {activeImageIndex + 1} / {modalImages.length}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Scrollable Thumbnail Strip */}
                    {modalImages.length > 1 && (
                      <div className="flex items-center gap-2.5 p-3 bg-white border-t border-gray-200 overflow-x-auto max-w-full">
                        {modalImages.map((imgSrc, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all bg-slate-50 ${
                              activeImageIndex === idx
                                ? 'border-[#0040c1] ring-2 ring-blue-100 scale-105 opacity-100'
                                : 'border-gray-200 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              onError={handleImageError}
                              loading="lazy"
                              src={imgSrc}
                              alt={`Thumbnail ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Right Column: Details, Color Palette & Specs */}
              <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[55vh] md:max-h-[90vh]">
                <div>
                  <span className="text-[#0040c1] font-bold text-xs uppercase tracking-wider">
                    {selectedProduct.type || 'Elevator Component'}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1 pr-6">{selectedProduct.title}</h2>
                  <p className="text-gray-600 mt-3 mb-6 text-sm leading-relaxed">
                    {selectedProduct.desc}
                  </p>

                  {selectedProduct.specs && (
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {Object.entries(selectedProduct.specs).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <span className="text-[11px] text-gray-500 block capitalize">{key}</span>
                          <span className="font-semibold text-gray-900 text-xs">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Interactive 2-Category Color Palette (SS & MS) for Doors */}
                  {selectedProduct.category === 'doors' && (
                    <div className="mb-6 bg-slate-50/80 p-4 rounded-2xl border border-gray-200/80">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                          <Palette size={14} className="text-[#0040c1]" />
                          Available Color Finishes
                        </h4>

                        <div className="inline-flex bg-gray-200/80 p-0.5 rounded-lg">
                          <button
                            type="button"
                            onClick={() => {
                              setPaletteTab('ss');
                              setSelectedSwatch(doorColorPalettes.ss.colors[0]);
                            }}
                            className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all ${
                              paletteTab === 'ss'
                                ? 'bg-[#0040c1] text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            SS Finishes (14)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPaletteTab('ms');
                              setSelectedSwatch(doorColorPalettes.ms.colors[0]);
                            }}
                            className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all ${
                              paletteTab === 'ms'
                                ? 'bg-[#0040c1] text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            MS Powder Coat (14)
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-2 mb-3">
                        {doorColorPalettes[paletteTab].colors.map((swatch) => {
                          const isSelected = selectedSwatch?.id === swatch.id;
                          return (
                            <button
                              key={swatch.id}
                              type="button"
                              onClick={() => setSelectedSwatch(swatch)}
                              title={`${swatch.name} (${swatch.hex})`}
                              className={`h-8 w-full rounded-lg border transition-all ${
                                isSelected
                                  ? 'ring-2 ring-[#0040c1] ring-offset-1 scale-105 border-white shadow-sm'
                                  : 'border-gray-300 hover:scale-105'
                              }`}
                              style={{ background: swatch.gradient || swatch.hex }}
                              aria-label={swatch.name}
                            />
                          );
                        })}
                      </div>

                      {selectedSwatch && (
                        <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-gray-200/70 text-xs">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-5 h-5 rounded-md border border-gray-300 shrink-0 shadow-inner"
                              style={{ background: selectedSwatch.gradient || selectedSwatch.hex }}
                            />
                            <div>
                              <span className="font-semibold text-gray-900 block leading-tight">
                                {selectedSwatch.name}
                              </span>
                              <span className="text-[10px] text-gray-500 uppercase">
                                {doorColorPalettes[paletteTab].label}
                              </span>
                            </div>
                          </div>
                          <span className="font-mono text-[11px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {selectedSwatch.hex}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedProduct.features && (
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3">
                        Key Highlights:
                      </h4>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-600 text-xs leading-snug">
                            <CheckCircle2 size={15} className="text-blue-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100 shrink-0">
                  <Button className="flex-1 justify-center text-xs py-2.5">Inquire Details</Button>
                  <Button
                    variant="secondary"
                    className="flex-1 justify-center text-xs py-2.5"
                    onClick={() => setSelectedProduct(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
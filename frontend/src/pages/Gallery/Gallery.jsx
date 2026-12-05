import React, { useState, useEffect } from 'react';
import Hero from '../../assets/hero.png';
import homeImg from '../../assets/Product/Home.jpeg';

// 1. Fire Rated Doors
import FireDoor from '../../assets/images/Doors/Fire Door.png';
import FireDoor1 from '../../assets/images/Doors/Fire Door 1.png';
import FireDoor2 from '../../assets/images/Doors/Fire Door 2.png';
import FireDoor3 from '../../assets/images/Doors/Fire Door 3.jpg';
import FireDoor4 from '../../assets/images/Doors/Fire Door 4.jpg';
import FireDoor5 from '../../assets/images/Doors/Fire Door 5.png';

// 2. Small Vision Doors (exact case-sensitive extensions from directory tree)
import SmallVisionDoor from '../../assets/images/Doors/Small Vision Door.png';
import SmallVisionDoor1 from '../../assets/images/Doors/Small Vision Door 1.JPG';
import SmallVisionDoor2 from '../../assets/images/Doors/Small Vision Door 2.jpg';
import SmallVisionDoor4 from '../../assets/images/Doors/Small Vision Door 4.jpg';
import SmallVisionDoor6 from '../../assets/images/Doors/Small Vision Door 6.jpg';
import SmallVisionDoor7 from '../../assets/images/Doors/Small Vision Door 7.png';
import SmallVisionDoor8 from '../../assets/images/Doors/Small Vision Door 8.png';
import SmallVisionDoor9 from '../../assets/images/Doors/Small Vision Door 9.JPG';

// 3. Large Vision Doors
import LargeVisionDoor from '../../assets/images/Doors/SS  Large vision Door.jpg';
import LargeVisionDoor2 from '../../assets/images/Doors/SS  Large vision Door (2).jpg';
import LargeVisionDoor3 from '../../assets/images/Doors/SS  Large vision Door (3).jpg';
import LargeVisionDoor4 from '../../assets/images/Doors/SS  Large vision Door (4).JPG';

// 4. Half Vision Glass Door
import HalfVisionDoor from '../../assets/images/Doors/SS. Half Vision Glass Door.png';

// 5. Big Vision Glass Doors
import BigVisionDoor from '../../assets/images/Doors/SS Framed Big Vision Glass Door.png';
import BigVisionDoor1 from '../../assets/images/Doors/SS Framed Big Vision glass Door 1.png';
import BigVisionDoor2 from '../../assets/images/Doors/SS Framed Big vIsion Glass Doors 2.png';
import BigVisionDoorDot from '../../assets/images/Doors/SS. Framed Big Vision Glass Door.png';
import CommercialLiftDoor from '../../assets/images/Doors/COMMERCIAL LIFT.png';
import HydHomeLiftDoor from '../../assets/images/Doors/HYD HOME LIFT.png';
import HydHomeLiftDoor3 from '../../assets/images/Doors/HYD HOME LIFT 3.png';
import PassengerLiftDoor from '../../assets/images/Doors/PASSENGER LIFT.png';

// MS Cabins
import MSCabin1 from '../../assets/images/cabin/Ms cabin 1.png';
import MSCabin2 from '../../assets/images/cabin/Ms cabin 2.png';
import MSCabin3 from '../../assets/images/cabin/Ms cabin 3.png';
import MSCabin4 from '../../assets/images/cabin/Ms cabin 4.png';
import MSCabin5 from '../../assets/images/cabin/Ms cabin 5.png';
import MSCabin6 from '../../assets/images/cabin/Ms cabin 6.png';
import MSCabin7 from '../../assets/images/cabin/Ms Cabin 7.png';
import MSCabin8 from '../../assets/images/cabin/Ms Cabin 8.png';
import MSCabin9 from '../../assets/images/cabin/Ms Cabin 9.png';

// Auto-load any Glass or SS Cabin images added to src/assets/images/cabin/
const cabinModules = import.meta.glob('../../assets/images/cabin/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const getCabinImages = (keywords) =>
  Object.entries(cabinModules)
    .filter(([path]) => {
      const fileName = path.split('/').pop().toLowerCase();
      return keywords.some((kw) => fileName.includes(kw.toLowerCase()));
    })
    .map(([, src]) => src);

const glassCabinImages = getCabinImages(['glass']);
const ssCabinImages = getCabinImages(['ss cabin', 'ss_cabin', 'stainless']);

// Handrails
import Handle1 from '../../assets/images/Handler/handler1.jpg';
import Handle2 from '../../assets/images/Handler/handler2.webp';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, ArrowRight, CheckCircle2,
  Download, MessageCircle, ShieldCheck,
  LayoutGrid, DoorOpen, HandMetal,
  Lightbulb, Cpu, Layers, Grid3x3, Palette,
  ChevronLeft, ChevronRight
} from 'lucide-react';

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
        image: FireDoor1,
        images: [
          FireDoor1,
          FireDoor2,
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
        image: glassCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              BigVisionDoor,
              CommercialLiftDoor,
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
        image: glassCabinImages[1] || glassCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              BigVisionDoor1,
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
        image: glassCabinImages[2] || glassCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: glassCabinImages.length
          ? glassCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              HydHomeLiftDoor,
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
        image: ssCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              PassengerLiftDoor,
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
        image: ssCabinImages[1] || ssCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              CommercialLiftDoor,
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
        image: ssCabinImages[2] || ssCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              HydHomeLiftDoor3,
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
        image: ssCabinImages[3] || ssCabinImages[0] || 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        images: ssCabinImages.length
          ? ssCabinImages
          : [
              'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
              PassengerLiftDoor,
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
    subtitle: "Responsive Landing and Car Operating Panels featuring touchless buttons, high-resolution displays, and bespoke floor branding.",
    items: [
      {
        id: 'cp1',
        category: 'control_panels',
        title: 'Car Operating Panel (COP)',
        desc: 'Stylish and user-friendly cabin control panels designed for smooth elevator operation. Available in various designs, materials and customised layouts to suit customer requirements.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Cabin Control Panel',
        specs: {
          mounting: 'Full-Height / Flush / Surface Mount',
          material: 'SS 304 Hairline, PVD Finishes & Toughened Glass',
          integrations: 'Intercom, ARD Status, Key Switch & Access Reader',
        },
        features: [
          'Ergonomic layout with clear floor selection, door open/close, and emergency alarm buttons',
          'Available in brushed stainless steel, PVD gold/black/rose gold, and full-glass faceplates',
          'Integrated voice announcement system and overload audio-visual warning indicators',
          'Supports floor-wise RFID, biometric, or PIN access control integration',
          'Customisable dimensions and layouts to match residential, hospital, or commercial cabins',
        ]
      },
      {
        id: 'cp2',
        category: 'control_panels',
        title: 'Landing Operating Panel (LOP)',
        desc: 'Modern landing control panels featuring elegant designs, clear floor indicators and easy-to-use calling buttons, providing convenient elevator access on every floor.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Hall Call Station',
        specs: {
          mounting: 'Wall Flush / Architrave Frame Mount',
          material: 'Stainless Steel / Scratch-Resistant Glass',
          indicators: 'Up/Down Direction Arrows & Floor Position',
        },
        features: [
          'Slim, contemporary hall call stations that blend seamlessly with lobby walls and door frames',
          'Bright, wide-angle floor position and directional arrow indicators',
          'Available in Simplex (single lift) and Duplex/Group collective call configurations',
          'Optional fireman switch and VIP priority keylock integration on ground landings',
          'Durable, scratch- and corrosion-resistant finish engineered for high-traffic lobbies',
        ]
      },
      {
        id: 'cp3',
        category: 'control_panels',
        title: 'Button Options (Touchless, Touch & Push)',
        desc: 'Choose from hygienic infrared touchless sensors, sleek capacitive touch buttons, or heavy-duty tactile mechanical push buttons tailored to your building traffic.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Push & Sensor Fixtures',
        specs: {
          variants: 'Touchless IR / Capacitive Touch / Mechanical Push',
          illumination: 'LED Halo Backlighting (Blue / Red / White)',
          accessibility: 'Braille Embossing Available',
        },
        features: [
          'Touchless Buttons: Advanced infrared sensor-based buttons that allow users to operate the elevator without physical contact.',
          'Touch Buttons: Modern capacitive touch-sensitive buttons offering a sleek flush glass appearance and comfortable operation.',
          'Heavy-Duty Push Buttons: Strong, durable, and reliable mechanical micro-switch buttons designed for frequent usage and long-lasting performance.',
          'Crisp LED halo illumination for instant call registration feedback',
          'Braille tactile markings available for inclusive, accessible passenger operation',
        ]
      },
      {
        id: 'cp4',
        category: 'control_panels',
        title: 'Display Options (TFT, LCD & Dot Matrix)',
        desc: 'High-clarity elevator position and status displays engineered for effortless readability, real-time direction tracking, and modern cabin aesthetics.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Digital Indicator Modules',
        specs: {
          displayTypes: 'Full-Color TFT / High-Contrast LCD / LED Dot Matrix',
          orientation: 'Vertical & Horizontal Formats',
          statusAlerts: 'Floor, Direction, Overload, ARD & Maintenance',
        },
        features: [
          'TFT Display: High-resolution colour displays with attractive graphics, floor information, date/time, and modern visual indicators.',
          'LCD Display: Clear and easy-to-read digital displays providing crisp floor numbers, direction arrows, and elevator status.',
          'Dot Matrix Display: Reliable high-brightness LED dot matrix indicators for clear floor numbering and scrolling directional information.',
          'Real-time status notifications for ARD rescue mode, fire emergency, and overload alerts',
          'Wide viewing angles and energy-efficient low-power operation',
        ]
      },
      {
        id: 'cp5',
        category: 'control_panels',
        title: 'Customised Floor Naming & Branding Options',
        desc: 'LIFTON ELEVATORS offers customised floor naming and display programming to give every elevator a unique identity. Personalise floor names with resident names, office names, company names, building names, builder logos and customised branding.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Custom TFT Programming',
        specs: {
          supportedDisplay: 'Programmable Color TFT Panels',
          branding: 'Logos, Floor Labels, Themes & Welcome Screens',
          application: 'Apartments, Corporate Offices, Showrooms & Hotels',
        },
        features: [
          'Personalised Floor Names: Display customised names such as resident or family names on private floors.',
          'Building Name Display: Showcase your building, apartment, commercial complex, or project name on the elevator display.',
          'Builder & Developer Logo: Add your builder, developer, or company logo directly to the TFT display.',
          'Company & Office Names: Display individual company, office, showroom, or corporate names floor-wise.',
          'Customised Welcome Screen: Display personalised welcome messages with building names and logos.',
          'Floor-Wise Branding: Assign unique names, labels, and identification to each floor.',
          'Custom Graphics & Backgrounds: Select customised colours, wallpapers, themes, and visual designs.',
        ]
      }
    ]
  },
  handrails: {
    id: 'handrails',
    title: "Cabin Handrails",
    subtitle: "Ergonomic, corrosion-resistant support rails for passenger comfort.",
    items: [
      {
        id: 105,
        category: 'handrails',
        title: 'Round Tubular SS Handrail',
        desc: 'Designed to provide enhanced safety, comfort, and support for passengers while adding a modern touch to elevator interiors.',
        image: Handle1,
        images: [
          Handle1,
          Handle2,
        ],
        type: 'Interior Accessory',
        specs: { material: 'Stainless Steel', finish: 'Polished / Matte' },
        features: [
          'Strong and durable construction',
          'Premium stainless steel finishes',
          'Comfortable and secure grip',
          'Elegant and modern designs',
          'Corrosion and rust-resistant',
          'Easy installation and maintenance',
          'Smooth and polished surface',
          'Customizable sizes and styles',
          'Enhances passenger safety and comfort'
        ]
      },
      {
        id: 114,
        category: 'handrails',
        title: 'Flat SS Handrail',
        desc: 'Modern sleek flat design providing a firm and secure grip for all passengers.',
        image: Handle2,
        images: [
          Handle2,
          Handle1,
        ],
        type: 'Interior Accessory',
        specs: { material: 'Stainless Steel', finish: 'Brushed' },
        features: [
          'Strong and durable construction',
          'Comfortable and secure grip',
          'Elegant and modern designs',
          'Corrosion and rust-resistant',
          'Enhances passenger safety and comfort'
        ]
      }
    ]
  },
  ceilings: {
    id: 'ceilings',
    title: "Elevator Ceilings & Lighting",
    subtitle: "Custom ceiling panels with energy-efficient integrated LED lighting.",
    items: [
      {
        id: 106,
        category: 'ceilings',
        title: 'Elevator Ceiling System',
        desc: 'Lifton Elevators offers a wide range of stylish and durable ceiling designs, carefully engineered to enhance cabin aesthetics while providing efficient illumination.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
          MSCabin2,
        ],
        type: 'Interior Finish',
        specs: { lighting: 'Integrated LED', finish: 'Mirror / Hairline SS' },
        features: [
          'Modern & Premium Designs – Contemporary ceiling patterns',
          'Customized Options – Multiple shapes, layouts, and finishes',
          'LED Lighting – Energy-efficient illumination',
          'Stainless Steel Finishes – Mirror, hairline, and decorative options',
          'Durable Construction – Engineered for elevator environments',
          'Easy Maintenance – Straightforward cleaning and bulb replacement',
          'Ventilation Options – Integrated airflow vents'
        ]
      }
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
        image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800',
          MSCabin3,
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
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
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
    title: "Safety, Security & Access Control",
    subtitle: "Restricted floor access, biometric readers, surveillance, and mechanical brakes.",
    items: [
      {
        id: 108,
        category: 'security',
        title: 'Biometric Access Control',
        desc: 'Keyless, secure floor access using rapid fingerprint identification.',
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800',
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
        image: 'https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Access Control',
        specs: { authentication: 'RFID / Smart Card', access: 'Floor-Wise' },
        features: ['RFID & Smart Card Support', 'Contactless Tap Operation', 'Multi-Floor Permissions', 'Scalable System']
      },
      {
        id: 113,
        category: 'security',
        title: 'Elevator Mechanical Safety Hardware',
        desc: 'Engineered safety gears, overspeed governors, and impact buffer springs.',
        image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        ],
        type: 'Mechanical Safety',
        specs: { communication: 'Alarm, Intercom, GSM', mechanical: 'OSG, Buffer Springs, Safety Gear' },
        features: [
          'Emergency Cabin Alarm & Intercom',
          'Wireless GSM System for remote rescue',
          'Buffer Springs to absorb impact at pit level',
          'OSG (Overspeed Governor) automated triggers',
          'Progressive Safety Braking Gear',
          'Rope Guards to prevent derailment'
        ]
      }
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
  { id: 'security', label: 'Safety & Security', icon: ShieldCheck },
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
          <img src={Hero} alt="Luxury Elevator Interior" className="w-full h-full object-cover" />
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
import React, { useState, useEffect } from 'react';
import Hero from '../../assets/hero.png';
import HomeElevator from '../../assets/Product/Home Lift.png';
import MRL from '../../assets/Product/MRL_LIFT.png';
import MR from '../../assets/Product/machine_room.png';
import Panoramic from '../../assets/Product/PANOROMIC.png';
import Hospital from '../../assets/Product/hospital lift 1.png';
import Car from '../../assets/Product/Car Lift 2.png';
import Escalator from '../../assets/Product/Escalator.png';
import homeImg from '../../assets/Product/Home.jpeg';
import passengerImg from '../../assets/Product/passenger.jpeg';
import Door1 from '../../assets/images/Doors/door1.jpg';
import Door2 from '../../assets/images/Doors/door2.png';
import Door3 from '../../assets/images/Doors/door3.png';
import Door4 from '../../assets/images/Doors/door4.png';
import Handle1 from '../../assets/images/Handler/handler1.jpg';
import Handle2 from '../../assets/images/Handler/handler2.webp';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, ArrowRight, CheckCircle2, 
  Download, Phone, MessageCircle, ShieldCheck, 
  Zap, LayoutGrid, Building2, Home, Factory, 
  Users, Truck, Activity, DoorOpen, HandMetal, 
  Lightbulb, Cpu, Layers, Palette, Pin, ChevronDown, Grid3x3
} from 'lucide-react';

const BRAND = '#0040c1';

// --- COMPREHENSIVE CATALOG & PRODUCT DATA ---
export const catalogData = {
  doors: {
    title: "Types of Doors (MS & SS)",
    items: [
      { 
        id: 'd1', category: 'parts', title: 'Centre Opening Door', 
        desc: 'Our Elevator Doors are designed to provide maximum safety, smooth operation, and long-lasting performance while enhancing the overall appearance of the elevator system.', 
        image: Door1, type: 'Door System', 
        specs: { operation: 'Automatic / Manual', fireRated: '2 Hr Fire Rated Available', finish: 'Stainless Steel / MS' }, 
        features: ['Smooth and silent door operation', 'Strong and durable construction', 'Advanced safety locking system', 'Premium stainless steel finishes', 'Automatic and manual door options', 'Corrosion-resistant materials', 'Elegant and modern designs', 'Low maintenance requirements', 'Energy-efficient performance', 'Customizable sizes and finishes', '2 Hr Fire Rated Doors (plain Door)'] 
      },
      { 
        id: 'd2', category: 'parts', title: 'Small Vision Door 02', 
        desc: 'Manufactured using high-quality materials and advanced technology, these doors ensure reliable opening and closing with minimal noise and vibration.', 
        image: Door2, type: 'Door System', 
        specs: { operation: 'Automatic', fireRated: 'Available upon request', finish: 'Stainless Steel' }, 
        features: ['Smooth and silent door operation', 'Strong and durable construction', 'Advanced safety locking system', 'Premium stainless steel finishes', 'Corrosion-resistant materials', 'Elegant and modern designs'] 
      },
      { 
        id: 'd3', category: 'parts', title: 'Small Vision Door 03', 
        desc: 'Available in a variety of finishes and designs, our elevator doors are suitable for residential, commercial, hospital, and industrial applications.', 
        image: Door3, type: 'Door System', 
        specs: { operation: 'Automatic', fireRated: 'Available upon request', finish: 'Stainless Steel' }, 
        features: ['Smooth and silent door operation', 'Strong and durable construction', 'Advanced safety locking system', 'Premium stainless steel finishes', 'Corrosion-resistant materials'] 
      },
      { 
        id: 'd4', category: 'parts', title: 'Small Vision Door 04', 
        desc: 'Engineered for smooth glide, reliable sealing, and long-term durability in high-traffic elevators.', 
        image: Door4, type: 'Door System', 
        specs: { operation: 'Automatic', fireRated: 'Available upon request', finish: 'Stainless Steel' }, 
        features: ['Smooth and silent door operation', 'Strong and durable construction', 'Advanced safety locking system', 'Low maintenance requirements'] 
      },
    ]
  },
  cabins: {
    title: "Elevator Cabins",
    items: [
      {
        id: 101, category: 'cabins', title: 'Elevator Cabins',
        desc: 'Our Elevator Cabins are designed to combine safety, comfort, and modern aesthetics, delivering a smooth and pleasant travel experience. Crafted with high-quality materials and premium finishes, the cabins can be customized to match the interior style of residential, commercial, and industrial buildings.',
        image: 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
        type: 'Interior Cabin',
        specs: { finish: 'SS 304/316, Glass, Wood', application: 'Passenger & Freight' },
        features: ['Elegant and modern cabin designs', 'Premium quality stainless steel finishes', 'Smooth and comfortable ride experience', 'Durable and long-lasting construction', 'Customizable interiors and lighting', 'Advanced safety features', 'Noise and vibration reduction', 'Energy-efficient cabin lighting', 'Easy maintenance and cleaning', 'Suitable for passenger and freight elevators']
      }
    ]
  },
  control_panels: {
    title: "LOP & COP Panels",
    items: [
      {
        id: 103, category: 'parts', title: 'LOP & COP Panels',
        desc: 'Our LOP (Landing Operating Panel) and COP (Car Operating Panel) are designed to provide smooth, safe, and user-friendly elevator control operations. Manufactured with premium-quality materials and advanced technology.',
        image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
        type: 'Control Panel',
        specs: { display: 'LCD / Dot Matrix / Touch', material: 'Stainless Steel / Glass' },
        features: ['Elegant and modern panel designs', 'Smooth and responsive button operation', 'Durable stainless steel construction', 'LED display and indicator options', 'Energy-efficient performance', 'User-friendly interface', 'Advanced safety and control features', 'Customizable layouts and finishes', 'Scratch and corrosion-resistant surface', 'Suitable for all types of elevators']
      }
    ]
  },
  handrails: {
    title: "Handrails",
    items: [
      {
        id: 105, category: 'handrails', title: 'Elevator Handrails',
        desc: 'Our Elevator Handrails are designed to provide enhanced safety, comfort, and support for passengers while adding a modern and elegant touch to elevator interiors.',
        image: Handle1,
        type: 'Interior Accessory',
        specs: { material: 'Stainless Steel', finish: 'Polished / Matte' },
        features: ['Strong and durable construction', 'Premium stainless steel finishes', 'Comfortable and secure grip', 'Elegant and modern designs', 'Corrosion and rust-resistant', 'Easy installation and maintenance', 'Smooth and polished surface', 'Customizable sizes and styles', 'Enhances passenger safety and comfort', 'Suitable for all elevator cabin types']
      },
      {
        id: 114, category: 'handrails', title: 'Flat SS Handrail',
        desc: 'Modern sleek flat design providing a firm and secure grip for all passengers.',
        image: Handle2,
        type: 'Interior Accessory',
        specs: { material: 'Stainless Steel', finish: 'Brushed' },
        features: ['Strong and durable construction', 'Comfortable and secure grip', 'Elegant and modern designs', 'Corrosion and rust-resistant', 'Enhances passenger safety and comfort']
      }
    ]
  },
  ceilings: {
    title: "Ceilings",
    items: [
      {
        id: 106, category: 'ceiling', title: 'Elevator Ceiling System',
        desc: 'Lifton Elevators offers a wide range of stylish and durable ceiling designs, carefully engineered to enhance cabin aesthetics while providing efficient illumination and a comfortable passenger experience.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
        type: 'Interior Finish',
        specs: { lighting: 'Integrated LED', finish: 'Mirror / Hairline SS' },
        features: [
          'Modern & Premium Designs – Contemporary ceiling patterns to enhance cabin appearance.',
          'Customized Options – Multiple shapes, layouts, finishes and designs available.',
          'LED Lighting – Energy-efficient LED illumination for bright and comfortable interiors.',
          'Stainless Steel Finishes – Premium finishes including mirror, hairline and other decorative options.',
          'Durable Construction – Designed for long-term performance in elevator environments.',
          'Easy Maintenance – Practical designs that make cleaning and maintenance convenient.',
          'Energy Efficient – Efficient lighting solutions help reduce power consumption.',
          'Uniform Illumination – Carefully positioned lights for balanced cabin lighting.',
          'Ventilation Options – Ceiling designs can accommodate suitable ventilation arrangements.',
          'Compatible with Various Cabins – Suitable for residential, commercial, hospital, hotel and other elevator applications.'
        ]
      }
    ]
  },
  mattings: {
    title: "Mattings",
    items: [
      {
        id: 107, category: 'mattings', title: 'Elevator Mattings',
        desc: 'Our Elevator Mattings are designed to enhance safety, comfort, and the overall appearance of elevator cabins. Made from high-quality, durable materials, these mattings provide excellent grip, reduce noise, and protect cabin flooring.',
        image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800',
        type: 'Cabin Flooring',
        specs: { material: 'Durable Rubber / PVC', finish: 'Multiple Colors & Patterns' },
        features: ['Anti-slip and safety-enhancing surface', 'Durable and long-lasting materials', 'Elegant and modern designs', 'Noise and vibration reduction', 'Easy to clean and maintain', 'Protects cabin flooring from damage', 'Available in various colors and patterns', 'Customizable sizes and finishes', 'Suitable for heavy passenger traffic', 'Ideal for all types of elevator cabins']
      }
    ]
  },
  controllers: {
    title: "Controllers & ARD",
    items: [
      {
        id: 104, category: 'parts', title: 'Controllers & ARD Systems',
        desc: 'Our Elevator Controllers and ARD (Automatic Rescue Device) systems are designed to ensure smooth elevator operation, maximum safety, and reliable emergency performance during power failures.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
        type: 'Electronics',
        specs: { system: 'Microprocessor Based', backup: 'Automatic Rescue Device' },
        features: ['Advanced microprocessor-based control system', 'Smooth and efficient elevator operation', 'Automatic Rescue Device for power failure emergencies', 'Reliable and safe performance', 'Energy-efficient technology', 'Fast response and accurate control', 'User-friendly monitoring system', 'Durable and low-maintenance design', 'Enhanced passenger safety features', 'Suitable for all types of elevators']
      }
    ]
  },
  security: {
    title: "Security & Access Control",
    items: [
      {
        id: 108, category: 'security', title: 'Biometric Access Control',
        desc: 'Secure every journey with smart, keyless elevator access using fingerprint or biometric identification methods.',
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
        type: 'Access Control',
        specs: { authentication: 'Fingerprint', access: 'Floor-Wise' },
        features: ['Fingerprint Authentication – Quick and secure access without keys or cards.', 'Floor-Wise Access Control – Allow authorized users to access selected floors.', 'Keyless Operation – Convenient access without carrying access cards.', 'User Management – Easily add, modify or remove authorized users.', 'Fast Identification – Quick authentication for smooth elevator operation.', 'Enhanced Security – Restricts unauthorized access to protected floors.', 'Multiple User Support – Suitable for buildings with multiple residents or employees.', 'Easy Integration – Can be integrated with the elevator control system.', 'Modern & Compact Design – Sleek biometric reader suitable for premium cabin interiors.', 'Reliable Performance – Designed for frequent daily use.']
      },
      {
        id: 109, category: 'security', title: 'Password & PIN Access Control',
        desc: 'Smart, Simple & Secure Access at Your Fingertips. Restrict elevator access using a unique PIN code.',
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
        type: 'Access Control',
        specs: { authentication: 'PIN / Password', access: 'Floor-Wise' },
        features: ['PIN-Based Authentication – Secure elevator access using a unique password or PIN.', 'Floor-Wise Access – Restrict access to selected floors for authorized users.', 'Keyless Security – No physical keys or access cards required.', 'Easy User Management – Add, change or remove PINs as required.', 'Multiple User Support – Create separate access codes for different users.', 'Quick & Convenient Operation – Simple PIN entry for everyday use.', 'Enhanced Privacy – Helps prevent unauthorized access to restricted floors.', 'Modern Keypad Design – Sleek and compact keypad suitable for elevator cabins.', 'Reliable Performance – Designed for regular and frequent operation.', 'Ideal for Multiple Applications – Suitable for homes, apartments, offices, hotels and commercial buildings.']
      },
      {
        id: 110, category: 'security', title: 'Face Recognition Security System',
        desc: 'Smarter Recognition. Seamless Access. Enhanced Security. Contactless elevator access by identifying authorized users through facial recognition.',
        image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=800',
        type: 'Access Control',
        specs: { authentication: 'Facial Recognition', access: 'Contactless' },
        features: ['Face-Based Authentication – Access the elevator using registered facial identification.', 'Contactless Access – No keys, cards or physical touch required.', 'Floor-Wise Access Control – Allow users to access only their authorized floors.', 'Fast Recognition – Designed for quick identification and smooth elevator operation.', 'User Management – Easily register, update or remove authorized users.', 'Enhanced Security – Helps prevent unauthorized access to restricted areas.', 'Modern & Premium Design – Sleek facial recognition terminal for contemporary elevator cabins.', 'Smart Integration – Can be integrated with the elevator control and access-control system.', 'Convenient for Daily Use – Ideal for residential and commercial environments.', 'Hygienic Solution – Contactless operation helps reduce physical touchpoints.']
      },
      {
        id: 111, category: 'security', title: 'CCTV Camera Surveillance',
        desc: 'Stay Secure. Ride with Confidence. Integrated cameras provide continuous visual monitoring inside the elevator cabin.',
        image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
        type: 'Security',
        specs: { monitoring: '24/7 HD', recording: 'Supported' },
        features: ['HD Video Surveillance – Clear monitoring of the elevator cabin.', '24/7 Monitoring – Continuous surveillance for enhanced security.', 'Real-Time Viewing – Monitor elevator activity when connected to a compatible system.', 'Video Recording – Recorded footage can assist in reviewing incidents.', 'Compact Camera Design – Designed to blend neatly into modern elevator interiors.', 'Enhanced Passenger Safety – Helps deter unauthorized or inappropriate activity.', 'Remote Monitoring Options – Supports monitoring through compatible systems.', 'Easy Integration – Can be integrated with existing CCTV and building security systems.', 'Low-Light Monitoring – Suitable camera options are available for reduced-light conditions.', 'Suitable for Multiple Applications – Ideal for residential, commercial, office, hotel, hospital and public buildings.']
      },
      {
        id: 112, category: 'security', title: 'RFID & Smart Card Access Control',
        desc: 'Tap. Access. Elevate — Smart Security for Every Journey. Secure and convenient elevator access using RFID cards or key fobs.',
        image: 'https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?auto=format&fit=crop&q=80&w=800',
        type: 'Access Control',
        specs: { authentication: 'RFID / Smart Card', access: 'Floor-Wise' },
        features: ['RFID & Smart Card Authentication – Secure access using authorized cards or key fobs.', 'Contactless Operation – Simply tap the card on the reader.', 'Floor-Wise Access Control – Restrict access to specific floors.', 'Individual User Access – Assign cards to residents, employees or authorized users.', 'Easy Card Management – Add, deactivate or replace cards as required.', 'Fast & Convenient – Quick authentication for smooth elevator operation.', 'Enhanced Building Security – Helps prevent unauthorized floor access.', 'Compact & Modern Reader – Designed to complement premium elevator interiors.', 'Scalable System – Suitable for buildings with multiple users and access levels.', 'Easy Integration – Can be integrated with elevator controllers and building security systems.', 'Multiple Applications – Ideal for apartments, offices, hotels, hospitals and commercial buildings.']
      },
      {
        id: 113, category: 'security', title: 'Comprehensive Elevator Safety Systems',
        desc: 'Safety When It Matters Most. Reliable Communication in Every Situation. Engineered Safety, Controlled Performance, and Complete Confidence.',
        image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800',
        type: 'Emergency & Mechanical Safety',
        specs: { communication: 'Alarm, Intercom, GSM', mechanical: 'OSG, Buffer Springs, Safety Gear' },
        features: [
          'Emergency Alarm – Audible alarm with easy-to-operate button for passenger entrapment or other emergencies.',
          'Emergency / Man Switch – Manual emergency control for authorized personnel during emergency conditions.',
          'Intercom System – Two-way voice communication between the elevator cabin and designated security point.',
          'Wireless GSM System – Emergency communication through mobile network without traditional cabling.',
          'Buffer Springs – Installed at the bottom of the shaft to absorb impact energy and provide controlled deceleration.',
          'OSG (Overspeed Governor) – Monitors elevator speed continuously and activates safety gear upon overspeed.',
          'Progressive Safety Gear – Provides controlled, smooth braking action to protect passengers.',
          'Rope Guard – Prevents unintended displacement or derailment of ropes from their intended path.'
        ]
      }
    ]
  },
  stainless_steel_shades: {
    title: "Stainless Steel Color Shades",
    items: [
      { id: 'bh', category: 'cabins', title: 'Black Hairline', hex: '#333333', desc: 'Sleek dark brushed finish', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Dark' }, features: ['Fingerprint Resistant', 'Modern Look', 'Durable Texture'] },
      { id: 'bm', category: 'cabins', title: 'Black Mirror', hex: '#1a1a1a', desc: 'Deep reflective black', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Dark' }, features: ['High Reflection', 'Luxurious Feel', 'Premium Grade'] },
      { id: 'sh', category: 'cabins', title: 'SS Hairline', hex: '#c0c0c0', desc: 'Standard silver brushed', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Silver' }, features: ['Classic Look', 'Scratch Masking', 'Industrial Standard'] },
      { id: 'sm', category: 'cabins', title: 'SS Mirror', hex: '#e5e5e5', desc: 'High-polish silver reflection', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Silver' }, features: ['Expands Space Feel', 'Brilliant Shine', 'Easy Clean'] },
      { id: 'rg', category: 'cabins', title: 'SS Rose Gold', hex: '#b76e79', desc: 'Classic rose gold tint', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'PVD Coated', tone: 'Rose Gold' }, features: ['Trendy Aesthetic', 'Fade Resistant', 'Boutique Appeal'] },
      { id: 'gh', category: 'cabins', title: 'Gold Hairline', hex: '#d4af37', desc: 'Brushed gold texture', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Gold' }, features: ['Opulent Finish', 'Textured Gold', 'Hotel Grade'] },
      { id: 'gm', category: 'cabins', title: 'Gold Mirror', hex: '#ffd700', desc: 'Polished brilliant gold', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Gold' }, features: ['Maximum Luster', 'Royal Interior', 'Reflective Gold'] },
      { id: 'brh', category: 'cabins', title: 'Bronze Hairline', hex: '#804a00', desc: 'Warm brown brushed finish', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Brushed', tone: 'Bronze' }, features: ['Warm Tone', 'Sophisticated Hue', 'Earth Palette'] },
      { id: 'brm', category: 'cabins', title: 'Bronze Mirror', hex: '#4e2c00', desc: 'Reflective bronze depth', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Bronze' }, features: ['Deep Reflection', 'Unique Tone', 'Premium Finish'] },
      { id: 'rmg', category: 'cabins', title: 'SS Rose Mirror Gold', hex: '#e0ac9a', desc: 'Mirror finish rose gold', image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800', type: 'SS Finish', specs: { texture: 'Mirror Polish', tone: 'Rose Gold' }, features: ['Hybrid Hue', 'Mirror Gloss', 'Designer Choice'] },
    ]
  },
  powder_coated_shades: {
    title: "Powder Coated Color Shades",
    items: [
      { id: 'ral_631_lg', category: 'cabins', title: 'RAL 631 LG Light Gray', hex: '#D1D1D1', image: homeImg, desc: 'Clean and professional light gray finish.', type: 'Powder Coat', specs: { finish: 'Matte/Gloss', grade: 'RAL Standard' }, features: ['Clean Look', 'Corrosion Resistant', 'Uniform Coating'] },
      { id: 'ral_7035', category: 'cabins', title: 'RAL 7035 Dark Gray', hex: '#8E9499', image: homeImg, desc: 'Solid industrial dark gray for a modern look.', type: 'Powder Coat', specs: { finish: 'Textured', grade: 'RAL Standard' }, features: ['Industrial Strength', 'Low Maintenance', 'Sleek Tone'] },
      { id: 'ral_9001', category: 'cabins', title: 'RAL 9001 Cream', hex: '#F1E9DB', image: homeImg, desc: 'Classic off-white cream finish for elegant interiors.', type: 'Powder Coat', specs: { finish: 'Smooth', grade: 'RAL Standard' }, features: ['Soft Warmth', 'Classic Appeal', 'Easy to Match'] },
      { id: 'ral_7032', category: 'cabins', title: 'RAL 7032 Pebble Gray', hex: '#C5C7C4', image: homeImg, desc: 'Soft, stone-like gray with a neutral tone.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'RAL Standard' }, features: ['Neutral Palette', 'Subtle Aesthetic', 'Durable Shield'] },
      { id: 'ral_3012', category: 'cabins', title: 'RAL 3012 Light Pink', hex: '#E5BDB5', image: homeImg, desc: 'Soft beige-pink tone for a subtle aesthetic.', type: 'Powder Coat', specs: { finish: 'Smooth', grade: 'RAL Standard' }, features: ['Subtle Warmth', 'Boutique Vibe', 'Smooth Touch'] },
      { id: 'ral_77_gs', category: 'cabins', title: '77 GS Light Ocean Green', hex: '#D1F2EB', image: homeImg, desc: 'Fresh and calming pale mint green finish.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'Special' }, features: ['Calming Tone', 'Fresh Look', 'Unique Palette'] },
      { id: 'ral_9010', category: 'cabins', title: 'RAL 9010 Pure White', hex: '#FFFFFF', image: homeImg, desc: 'Crisp, high-brightness pure white finish.', type: 'Powder Coat', specs: { finish: 'High Gloss', grade: 'RAL Standard' }, features: ['Maximum Brightness', 'Clean Aesthetic', 'Spacious Feel'] },
      { id: 'ral_5018', category: 'cabins', title: 'RAL 5018 Turquoise Blue', hex: '#2B8485', image: homeImg, desc: 'Vibrant and bold deep sea turquoise.', type: 'Powder Coat', specs: { finish: 'Gloss', grade: 'RAL Standard' }, features: ['Bold Accent', 'Vibrant Hue', 'Weather Resistant'] },
      { id: 'ral_orange', category: 'cabins', title: 'RAL Orange', hex: '#F38A2E', image: homeImg, desc: 'Bright, energetic orange for high visibility and style.', type: 'Powder Coat', specs: { finish: 'Gloss', grade: 'RAL Standard' }, features: ['High Visibility', 'Energetic Tone', 'Durable Coat'] },
      { id: 'ral_114_pbs', category: 'cabins', title: '114 PBS Rose Blue', hex: '#B9CAD8', image: homeImg, desc: 'Cool, muted powder blue with a soft finish.', type: 'Powder Coat', specs: { finish: 'Matte', grade: 'Special' }, features: ['Cool Muted Tone', 'Relaxed Finish', 'Modern Touch'] }
    ]
  }
};

const categories = [
  { id: 'all', label: 'All Products', icon: LayoutGrid },
  { id: 'residential', label: 'Home & Residential', icon: Home },
  { id: 'commercial', label: 'Commercial & Office', icon: Building2 },
  { id: 'industrial', label: 'Industrial & Cargo', icon: Factory },
  { id: 'hospital', label: 'Hospital Lifts', icon: Activity },
  { id: 'cabins', label: 'Elevator Cabins & Finishes', icon: Layers },
  { id: 'handrails', label: 'Handrails', icon: HandMetal },
  { id: 'ceiling', label: 'Ceilings', icon: Lightbulb },
  { id: 'mattings', label: 'Mattings', icon: Grid3x3 },
  { id: 'parts', label: 'Doors, Panels & Tech', icon: Cpu },
  { id: 'security', label: 'Safety & Access Control', icon: ShieldCheck },
];

const products = [
  // Elevator Systems
  {
    id: 1, category: 'residential', title: 'Home Elevator', type: 'Home Lift',
    image: HomeElevator, specs: { capacity: '4-8 Passengers', speed: '0.30 - 1.5 m/s' },
    features: ['Compact Design', 'Low Power Consumption', 'Silent Operation', 'Advanced Safety'],
    description: 'A stylish and compact residential elevator designed for comfort and accessibility.'
  },
  {
    id: 2, category: 'residential', title: 'Hydraulic Elevator', type: 'Hydraulic System',
    image: homeImg, specs: { capacity: 'High Load', speed: 'Standard' },
    features: ['Smooth & Quiet', 'High Load Capacity', 'Minimal Modification', 'Cost-Effective'],
    description: 'A powerful lifting solution using a hydraulic system for low-to-mid-rise buildings.'
  },
  {
    id: 3, category: 'residential', title: 'MRL Cantilever Elevator', type: 'MRL',
    image: MRL, specs: { capacity: '4-10 Passengers', speed: 'Up to 1.0 m/s' },
    features: ['No Machine Room', 'Space-Saving', 'Elegant Aesthetics', 'Energy Efficient'],
    description: 'An advanced space-saving solution with Machine Room Less technology.'
  },
  {
    id: 4, category: 'commercial', title: 'MRL Passenger Elevator', type: 'Machine Room Less',
    image: passengerImg, specs: { capacity: '4-26 Passengers', speed: '1.0 - 3.0 m/s' },
    features: ['Max Space Utilization', 'Energy Efficient', 'Smooth Performance', 'Low Maintenance'],
    description: 'A space-saving and energy-efficient elevator solution without a separate machine room.'
  },
  {
    id: 5, category: 'commercial', title: 'Machine Room (MR) Elevator', type: 'Traditional MR',
    image: MR, specs: { capacity: '4-26+ Passengers', speed: '1.0 - 3.0 m/s' },
    features: ['Dedicated Machine Room', 'High Durability', 'Heavy Load Handling', 'Easy Access'],
    description: 'A traditional system with a dedicated machine room ideal for high-rise buildings.'
  },
  {
    id: 6, category: 'commercial', title: 'Panoramic Glass Elevator', type: 'Panoramic',
    image: Panoramic, specs: { capacity: '8-26 Passengers', speed: '1.0 - 1.5 m/s' },
    features: ['360° View', 'Architectural Beauty', 'Silent Ride', 'Custom Interiors'],
    description: 'An elegant glass elevator providing a luxurious panoramic view.'
  },
  {
    id: 7, category: 'hospital', title: 'Hospital Patient Elevator', type: 'Bed Lift',
    image: Hospital, specs: { capacity: '13-26 Passengers / Stretcher', speed: '0.65 - 1.5 m/s' },
    features: ['Spacious Cabin', 'Vibration-Free', 'Emergency Power', 'Wide Doors'],
    description: 'Specially designed for safe transportation of patients, stretchers, and medical equipment.'
  },
  {
    id: 8, category: 'industrial', title: 'Heavy Duty Car Elevator', type: 'Vehicle Lift',
    image: Car, specs: { capacity: '1 Ton - 10 Tons', speed: '0.65 - 1.5 m/s' },
    features: ['High Load Capacity', 'Vehicle Safety Sensors', 'Robust Construction', 'Custom Sizes'],
    description: 'A heavy-duty system for safe and efficient vehicle transportation between floors.'
  },
  {
    id: 9, category: 'industrial', title: 'Service Dumbwaiter', type: 'Goods Lift',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '50kg - 500kg', speed: '0.65 - 1.0 m/s' },
    features: ['Compact Size', 'Fast Service', 'Hygienic Design', 'Easy to Clean'],
    description: 'A compact lifting system for transporting food, documents, and lightweight goods.'
  },
  {
    id: 10, category: 'commercial', title: 'Commercial Escalator', type: 'Moving Staircase',
    image: Escalator, specs: { capacity: 'Continuous Flow', speed: '0.5 - 0.75 m/s' },
    features: ['High Traffic Handling', 'Energy Saving Mode', 'Safety Sensors', 'Durable Steps'],
    description: 'A modern moving staircase system for continuous passenger movement.'
  },
  // Flattening catalog items into main product pool for unified searching/filtering
  ...Object.values(catalogData).flatMap(section => section.items)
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

const SectionTitle = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
    {subtitle && <p className="text-gray-600 max-w-2xl mx-auto text-lg">{subtitle}</p>}
    <div className={`h-1 w-20 bg-[#0040c1] mt-4 rounded-full ${centered ? 'mx-auto' : ''}`} />
  </div>
);

export default function LiftGallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (product.type && product.type.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (product.features && product.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={Hero} alt="Luxury Elevator Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-20 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Lift Gallery & <br/>
              <span className="text-blue-400">Product Showcase</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Explore Premium Elevator Cabin Designs, Stainless Steel Shades, Powder Coatings, Safety Hardware & Lift Solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">View Designs</Button>
              <Button variant="outline">Download Catalogue <Download size={18} /></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STICKY FILTER BAR */}
      <section className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 mask-linear-fade w-full md:w-auto no-scrollbar" style={{ scrollbarWidth: 'none' }}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.id ? 'bg-[#0040c1] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <cat.icon size={16} />
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative min-w-[250px] w-full md:w-auto">
              <input
                type="text"
                placeholder="Search catalog shades, doors, lifts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN GALLERY GRID */}
      <section className="py-16 container mx-auto px-6 lg:px-20">
        <SectionTitle 
          title={activeCategory === 'all' ? "Featured Products & Components" : `${categories.find(c => c.id === activeCategory)?.label}`} 
          subtitle="Browse our collection of high-quality elevator components, cabin finishes, and systems."
        />

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer flex flex-col justify-between"
                onClick={() => setSelectedProduct(product)}
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-gray-100 flex items-center justify-center">
                    {product.hex ? (
                      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: product.hex }}>
                        <span className="text-xs font-mono px-3 py-1 bg-black/40 text-white rounded backdrop-blur">
                          {product.hex}
                        </span>
                      </div>
                    ) : (
                      <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Quick View
                      </span>
                    </div>
                    {product.type && (
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-gray-800">
                        {product.type}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{product.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.desc || product.description}</p>
                  <div className="flex items-center text-[#0040c1] font-medium text-sm group-hover:gap-2 transition-all">
                    View Specifications <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button onClick={() => {setActiveCategory('all'); setSearchQuery('')}} className="mt-4 text-[#0040c1] font-medium hover:underline">
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 bg-[#0040c1] relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Need a Custom Lift Design or Shade Sample?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Get a free consultation with our design experts. We help you pick the exact stainless steel shades, doors, and hardware for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" className="justify-center">Get Free Consultation</Button>
            <Button variant="outline" className="justify-center border-blue-200 text-blue-50 hover:bg-blue-700 hover:text-white">
              <MessageCircle size={18} /> WhatsApp Inquiry
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2026 Lift Gallery & Showcase. All rights reserved.</p>
        </div>
      </footer>

      {/* 5. PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors">
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto bg-gray-100 relative flex items-center justify-center">
                  {selectedProduct.hex ? (
                    <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-white" style={{ backgroundColor: selectedProduct.hex }}>
                      <span className="text-xl font-bold mb-2">{selectedProduct.title}</span>
                      <span className="bg-black/40 px-4 py-2 rounded font-mono">{selectedProduct.hex}</span>
                    </div>
                  ) : (
                    <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
                  )}
                </div>
                
                <div className="p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-[#0040c1] font-bold text-sm uppercase tracking-wider">
                      {selectedProduct.type || 'Catalog Component'}
                    </span>
                    <h2 className="text-3xl font-bold text-gray-900 mt-2">{selectedProduct.title}</h2>
                    <p className="text-gray-600 mt-4 mb-6 leading-relaxed">
                      {selectedProduct.description || selectedProduct.desc}
                    </p>

                    {selectedProduct.specs && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {Object.entries(selectedProduct.specs).map(([key, value]) => (
                          <div key={key} className="bg-gray-50 p-3 rounded-lg">
                            <span className="text-xs text-gray-500 block capitalize">{key}</span>
                            <span className="font-semibold text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedProduct.features && (
                      <div className="mb-6">
                        <h4 className="font-bold text-gray-900 mb-2">Key Features & Highlights:</h4>
                        <ul className="space-y-2">
                          {selectedProduct.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                              <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button className="flex-1 justify-center">Request Quote</Button>
                    <Button variant="secondary" className="flex-1 justify-center">Contact Us</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
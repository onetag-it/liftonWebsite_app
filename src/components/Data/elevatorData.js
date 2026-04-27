// src/components/Data/elevatorData.js
import { ShieldCheck, Palette, HandMetal } from 'lucide-react';
import door1 from '../../assets/images/Doors/door1.jpg';
import door2 from '../../assets/images/Doors/door2.png';
import door3 from '../../assets/images/Doors/door3.png';
import door4 from '../../assets/images/Doors/door4.png';
import handrail1 from '../../assets/images/Handler/handler1.jpg';
import handrail2 from '../../assets/images/Handler/handler2.webp';
import blackfinsish from '../../assets/images/ColorShades/Black_Hairline_FINISH.jpg'
import goldfinsish from '../../assets/images/ColorShades/Gold_Hairline_FINISH.jpg'

export const BRAND_COLORS = {
  primary: '#155dfc', 
  light: '#e8effe',
  dark: '#0f46c7',
  gold: '#d4af37',
  charcoal: '#2d3748'
};

export const catalogData = {
  doors: {
    title: "Types of Doors (MS & SS)",
    items: [
      { id: 'd1', title: 'Centre Opening Door', desc: 'Sleek synchronized operation.', image: door1 },
      { id: 'd2', title: 'Small Vision Door', desc: 'SS finish with viewing window.', image: door2 },
       { id: 'd3', title: 'Small Vision Door', desc: 'SS finish with viewing window.', image: door3 },
        { id: 'd4', title: 'Small Vision Door', desc: 'SS finish with viewing window.', image: door4 },
    ]
  },
  handrails: {
    title: "Hand Rails",
    items: [
      { id: 'h1', title: 'Round SS Rail', desc: 'Classic ergonomic grip.', image: 
handrail1 },
      { id: 'h2', title: 'Flat SS Rail', desc: 'Modern sleek design.', image: handrail2
       },
    ]
  },
stainless_steel_shades: {
    title: "Stainless Steel Color Shades", // Navin heading set kelay
    items: [
      { id: 'bh_finish', title: 'Black Hairline Finish', image: blackfinsish, desc: 'Sleek, directional texture in a dark shade.' },
      { id: 'bm_finish', title: 'Black Mirror Finish', image: blackfinsish, desc: 'Highly polished, reflective black surface.' },
      { id: 'ss_h_finish', title: 'SS Hairline Finish', image: 'https://via.placeholder.com/400x600?text=SS+Hairline', desc: 'Standard brushed finish on silver stainless steel.' },
      { id: 'ss_m_finish', title: 'SS Mirror Finish', image: 'https://via.placeholder.com/400x600?text=SS+Mirror', desc: 'Polished silver surface with a clean reflection.' },
      { id: 'ss_rg', title: 'SS Rose Gold', image: 'https://via.placeholder.com/400x600?text=SS+Rose+Gold', desc: 'Sophisticated pink-tinted gold with a classic finish.' },
      { id: 'gh_finish', title: 'Gold Hairline Finish', image: goldfinsish, desc: 'Brushed directional texture on a gold surface.' },
      { id: 'gm_finish', title: 'Gold Mirror Finish', image: goldfinsish, desc: 'Glossy, mirror-like finish in a brilliant gold.' },
      { id: 'bh_finish', title: 'Bronze Hairline Finish', image: 'https://via.placeholder.com/400x600?text=Bronze+Hairline', desc: 'Brushed texture with a warm, dark brown tint.' },
      { id: 'bm_finish', title: 'Bronze Mirror Finish', image: 'https://via.placeholder.com/400x600?text=Bronze+Mirror', desc: 'Reflective bronze with a rich depth of color.' },
      { id: 'ss_rmg', title: 'SS Rose Mirror Gold', image: 'https://via.placeholder.com/400x600?text=SS+Rose+Mirror+Gold', desc: 'Mirror finish combined with rose gold tones.' },
    ]
  },
  // >>> ADD THIS IN YOUR catalogData OBJECT <<<
powder_coated_shades: {
  title: "Powder Coated Color Shades",
  items: [
    { 
      id: 'ral_631_lg', 
      title: 'RAL 631 LG Light Gray', 
      hex: '#D1D1D1', 
      image: 'https://via.placeholder.com/400x400/D1D1D1/ffffff?text=Light+Gray',
      desc: 'Clean and professional light gray finish.' 
    },
    { 
      id: 'ral_7035', 
      title: 'RAL 7035 Dark Gray', 
      hex: '#8E9499', 
      image: 'https://via.placeholder.com/400x400/8E9499/ffffff?text=Dark+Gray',
      desc: 'Solid industrial dark gray for a modern look.' 
    },
    { 
      id: 'ral_9001', 
      title: 'RAL 9001 Cream', 
      hex: '#F1E9DB', 
      image: 'https://via.placeholder.com/400x400/F1E9DB/000000?text=Cream',
      desc: 'Classic off-white cream finish for elegant interiors.' 
    },
    { 
      id: 'ral_7032', 
      title: 'RAL 7032 Pebble Gray', 
      hex: '#C5C7C4', 
      image: 'https://via.placeholder.com/400x400/C5C7C4/000000?text=Pebble+Gray',
      desc: 'Soft, stone-like gray with a neutral tone.' 
    },
    { 
      id: 'ral_3012', 
      title: 'RAL 3012 Light Pink', 
      hex: '#E5BDB5', 
      image: 'https://via.placeholder.com/400x400/E5BDB5/000000?text=Light+Pink',
      desc: 'Soft beige-pink tone for a subtle aesthetic.' 
    },
    { 
      id: 'ral_77_gs', 
      title: '77 GS Light Ocean Green', 
      hex: '#D1F2EB', 
      image: 'https://via.placeholder.com/400x400/D1F2EB/000000?text=Ocean+Green',
      desc: 'Fresh and calming pale mint green finish.' 
    },
    { 
      id: 'ral_9010', 
      title: 'RAL 9010 Pure White', 
      hex: '#FFFFFF', 
      image: 'https://via.placeholder.com/400x400/FFFFFF/000000?text=Pure+White',
      desc: 'Crisp, high-brightness pure white finish.' 
    },
    { 
      id: 'ral_5018', 
      title: 'RAL 5018 Turquoise Blue', 
      hex: '#2B8485', 
      image: 'https://via.placeholder.com/400x400/2B8485/ffffff?text=Turquoise+Blue',
      desc: 'Vibrant and bold deep sea turquoise.' 
    },
    { 
      id: 'ral_orange', 
      title: 'RAL Orange', 
      hex: '#F38A2E', 
      image: 'https://via.placeholder.com/400x400/F38A2E/ffffff?text=RAL+Orange',
      desc: 'Bright, energetic orange for high visibility and style.' 
    },
    { 
      id: 'ral_114_pbs', 
      title: '114 PBS Rose Blue', 
      hex: '#B9CAD8', 
      image: 'https://via.placeholder.com/400x400/B9CAD8/000000?text=Rose+Blue',
      desc: 'Cool, muted powder blue with a soft finish.' 
    }
  ]
},
stainless_steel_shades: {
    title: "Stainless Steel Color Shades",
    items: [
      { id: 'bh', title: 'Black Hairline', hex: '#333333', desc: 'Sleek dark brushed finish' },
      { id: 'bm', title: 'Black Mirror', hex: '#1a1a1a', desc: 'Deep reflective black' },
      { id: 'sh', title: 'SS Hairline', hex: '#c0c0c0', desc: 'Standard silver brushed' },
      { id: 'sm', title: 'SS Mirror', hex: '#e5e5e5', desc: 'High-polish silver reflection' },

      { id: 'rg', title: 'SS Rose Gold', hex: '#b76e79', desc: 'Classic rose gold tint' },
      { id: 'gh', title: 'Gold Hairline', hex: '#d4af37', desc: 'Brushed gold texture' },
      { id: 'gm', title: 'Gold Mirror', hex: '#ffd700', desc: 'Polished brilliant gold' },
      { id: 'brh', title: 'Bronze Hairline', hex: '#804a00', desc: 'Warm brown brushed finish' },
      { id: 'brm', title: 'Bronze Mirror', hex: '#4e2c00', desc: 'Reflective bronze depth' },
      { id: 'rmg', title: 'SS Rose Mirror Gold', hex: '#e0ac9a', desc: 'Mirror finish rose gold' },
    ]
  },
  ss_finishes: {
    title: "SS Etching Panel Finishes",
    items: [
      { id: 'ss1', title: 'Hexagon Etching', desc: 'Textured SS panel.', image: '/images/finishes/hex.jpg' },
      { id: 'ss2', title: 'Numeric Lock SS', desc: 'Functional secure finish.', image: '/images/finishes/lock.jpg' },
    ]
  },

control_panels: {
  title: "LOP / COP Displays",
  items: [
    { 
      id: 'cp1', 
      title: 'TFT Touch Panel', 
      desc: 'High-definition interactive touch interface with customizable themes (Gold/Rose Gold/Black frames).', 
      image: '/images/controls/tft-touch.jpg' 
    },
    { 
      id: 'cp2', 
      title: 'Glass COP (Black)', 
      desc: 'Car Operating Panel with sleek black finish and illuminated premium push buttons.', 
      image: '/images/controls/cop-black.jpg' 
    },
    { 
      id: 'cp3', 
      title: 'Slim LOP (White)', 
      desc: 'Landing Operating Panel in pure white with digital floor indicator and soft-touch buttons.', 
      image: '/images/controls/lop-white.jpg' 
    },
    { 
      id: 'cp4', 
      title: 'Classic MS Panel', 
      desc: 'Durable Mild Steel panel with robust push-button design for high-traffic use.', 
      image: '/images/controls/cop-classic.jpg' 
    },
  ]
},
security: {
  title: "RFID - Security System",
  items: [
    { 
      id: 's1', 
      title: 'Thumb Lock / Unlock', 
      desc: 'Biometric fingerprint scanner integrated with a numeric keypad for dual-layer security.', 
      image: '/images/security/thumb-lock.jpg' 
    },
    { 
      id: 's2', 
      title: 'Numeric Lock / Unlock', 
      desc: 'Sleek, touch-sensitive numeric keypad for secure code-based entry.', 
      image: '/images/security/numeric-lock.jpg' 
    },
    { 
      id: 's3', 
      title: 'RFID Card Lock', 
      desc: 'High-frequency RFID card reader for fast and secure "tap-and-go" access.', 
      image: '/images/security/rfid-card.jpg' 
    },
    { 
      id: 's4', 
      title: 'Face Lock / Unlock', 
      desc: 'Next-gen facial recognition system for completely touchless vertical mobility.', 
      image: '/images/security/face-lock.jpg' 
    },
    { 
      id: 's5', 
      title: 'Emergency Alarm', 
      desc: 'Dedicated emergency alarm systems with high-decibel output and visual indicators.', 
      image: '/images/security/emergency-alarm.jpg' 
    },
    { 
      id: 's6', 
      title: 'GSM Intercom System', 
      desc: 'Wireless GSM-based intercom for direct two-way communication with rescue teams.', 
      image: '/images/security/gsm-intercom.jpg' 
    },
  ]
},

};

// CRITICAL: Ensure 'export' is here
export const featureHighlights = [
  { id: 'f1', label: 'RFID & Biometric Security', Icon: ShieldCheck },
  { id: 'f2', label: '10+ Powder Coated Shades', Icon: Palette },
  { id: 'f3', label: 'Ergonomic SS Handrails', Icon: HandMetal }
];
import HomeElevator from '../../assets/Product/Home Lift.png';
import MRL from '../../assets/Product/MRL_LIFT.png';
import MR from '../../assets/Product/machine_room.png';
import Panoramic from '../../assets/Product/PANOROMIC.png';
import Hospital from '../../assets/Product/hospital lift 1.png';
import Car from '../../assets/Product/Car Lift 2.png';
import Escalator from '../../assets/Product/Escalator.png';
import homeImg from '../../assets/Product/Home.jpeg';
import passengerImg from '../../assets/Product/passenger.jpeg'

const productsData = [
    {

    
    n: "01",
    name: "Home Elevator",
    line: "Residential / Home",
    desc: "Stylish and compact residential elevator designed for comfort, accessibility, and convenience, providing safe and smooth movement between floors in modern homes.",
    cap: "4 Passenger To 8 passenger ",
    spd: "0.30 m/s to 1.5 m/s ",
    feats: [
      "Dedicated Machine Room",
      "High Load Capacity",
      "Smooth & Comfortable Ride",
      "Proven Reliability"
    ],
    ac: "#00a86b",
    tag: "Residential",
    cat: "Home",
    img: HomeElevator        
  },
  {


    n: "02",
    name: "Machine Room Less (MRL) Elevator",
    line: "Gearless / MRL Elevators",
    desc: "Space-saving and energy-efficient elevator solution without a separate machine room, offering modern design, smooth performance, and maximum building space utilization.",
    cap: "4 Passenger To 26 passenger ",
    spd: "1.00 m/s to 3.0 m/s ",
    feats: [
      "Space-saving design with no separate machine room",
      "Energy-efficient operation",
      "Smooth and quiet ride quality",
      "Lower construction and maintenance costs"
    ],
     ac: "#008080",
    tag: "Modern",
    cat: "MRL",
    img: MRL
       
  },
  {
    n: "03",
    name: "Machine Room Elevator",
     line: "Machine Room / Traction Lifts",
    desc: "Reliable and high-performance elevator system with a dedicated machine room, ideal for smooth operation, easy maintenance, and heavy-duty usage in residential and commercial buildings.",
    cap: "4 Passenger To 26 passenger ",
    spd: "0.65 m/s to 3.0 m/s",
    feats: [
       "Dedicated machine room for easy maintenance",
      "High performance and durability",
      "Suitable for high-rise buildings",
      "Smooth and stable operation",
      "Handles heavy passenger and cargo loads",
      "Advanced safety and control systems"
     
    ],
    ac: "#0040c1",
    tag: "Commercial",
    cat: "Passenger",

    img: MR
  },
  {
    n: "04",
    name: "Panoramic Elevator",
     line: "Signature / Observation",
  
    desc: "Elegant glass elevator designed to provide a luxurious panoramic view with smooth, quiet, and stylish vertical transportation for modern buildings.",
    cap: "8 Passenger To 26 passenger ",
    spd: "1.00 m/s to 1.5 m/s",
    feats: [
      "Elegant glass cabin design",
      "Panoramic viewing experience",
      "Smooth and quiet operation",
      "Advanced safety and control systems",
      "Energy-efficient performance",
      "Customizable interiors and finishes",
      "Enhances building aesthetics"
    ],
    ac: "#ffd700",
    tag: "Luxury",
    cat: "Observation",
    img: Panoramic        
  },
    {
    n: "05",
    name: "Hospital Elevators",
    line: "Medical / Healthcare",
    desc: "Specially designed elevator for safe and smooth transportation of patients, stretchers, wheelchairs, and medical equipment in healthcare facilities.",
    cap: "13 Passenger To 26 passenger ",
    spd: "0.65 m/s to 1.5 m/s",
    feats: [
      "Spacious cabin for stretchers and medical equipment",
      "Smooth and vibration-free operation",
      "Advanced safety and emergency features",
      "Quiet and reliable performance",
      "Easy accessibility for patients and staff",
      "Durable and hygienic cabin design",
      "Energy-efficient operation"
    ],
    ac: "#dc143c",
    tag: "Medical",
    cat: "Healthcare",
    img: Hospital        
  },
  {
    n: "06",
    name: "Car Elevator",
    line: "Hydraulic / Retrofit",
    desc: "Heavy-duty elevator system designed for safe and efficient transportation of vehicles between different floors in parking and commercial buildings.",
    cap: "1 Ton To 10 Ton",
    spd: "0.65 m/s to 1.5 m/s",
    feats: [
      "High load-carrying capacity",
      "Smooth and safe vehicle transportation",
      "Space-saving parking solution",
      "Advanced safety and control systems",
      "Durable and heavy-duty construction",
      "Easy operation and maintenance",
      "Customizable platform sizes"
    ],
    ac: "#e67e22",
    tag: "Industrial",
    cat: "Hydraulic",
    img: Car        
  },
   {
    n: "07",
    name: "Dumbwaiter Elevators",
    line: "Utility / Service Lifts",
    desc: "Compact elevator used for transporting food, documents, medicines, and lightweight goods quickly and efficiently between floors.",
    cap: "50 kg To 500 kg ",
    spd: "0.65 m/s to 1.0 m/s ",
    feats: [
      "Compact and space-saving design",
      "Smooth and quiet operation",
      "Safe and efficient material transportation",
      "Durable and easy-to-maintain structure",
      "Energy-efficient performance",
      "User-friendly controls",
      "Customizable size and capacity options"
    ],
    ac: "#7f8c8d",
    tag: "Utility",
    cat: "Service",
    img: homeImg        
  },
  
  {
    n: "8",
    name: "Escalator",
    line: "Commercial / Moving Staircase",
    desc: "Modern moving staircase system designed for continuous and efficient passenger movement in shopping malls, airports, stations, and commercial spaces.",
    cap: "Up to 9000 persons/hr",
    spd: "0.5 m/s",
    feats: [
      "Smooth and continuous passenger movement",
      "Durable and reliable construction",
      "Advanced safety features",
      "Energy-efficient operation",
      "Low maintenance requirements",
      "Modern and stylish design",
      "Suitable for high-traffic"
    ],
    ac: "#2c3e50",
    tag: "Commercial",
    cat: "Escalator",
    img: Escalator
  },
  // {
  //   n: "07",
  //   name: "MRL Cantilever",
  //   line: "MRL / Cantilever",
  //   desc: "Specially designed for compact spaces combining modern MRL technology with a flexible cantilever design.",
  //   cap: "Up to 600 kg",
  //   spd: "0.5 – 1.0 m/s",
  //   feats: [
  //     "Cantilever Design",
  //     "Space-Saving Solution",
  //     "Gearless Traction",
  //     "Minimal Structural Changes"
  //   ],
  //   ac: "#8e44ad",
  //   tag: "Versatile",
  //   cat: "Cantilever",
  //   img: passengerImg
  // },
  // {
  //   n: "06",
  //   name: "Mini Machine Room",
  //   line: "Compact MR / Home Lifts",
  //   desc: "High performance with a dedicated machine room that saves over 50% of normal space for easy maintenance.",
  //   cap: "Up to 800 kg",
  //   spd: "0.6 – 1.5 m/s",
  //   feats: [
  //     "Space & Cost Efficiency",
  //     "High Load Capacity",
  //     "Easy Maintenance",
  //     "Robust Machinery"
  //   ],
  //   ac: "#16a085",
  //   tag: "Compact",
  //   cat: "Mini MR",
  //   img: homeImg        
  // },

  // {
  //   n: "08",
  //   name: "Panoramic Elevators",
  //   line: "Signature / Observation",
  //   desc: "A statement of prestige turning every ride into an experience with breathtaking 360° transparent glass views.",
  //   cap: "Up to 1600 kg",
  //   spd: "1.0 – 2.0 m/s",
  //   feats: [
  //     "Transparent Glass Design",
  //     "Customizable Shapes",
  //     "Architectural Elegance",
  //     "Luxury Experience"
  //   ],
  //   ac: "#ffd700",
  //   tag: "Luxury",
  //   cat: "Observation",
  //   img: passengerImg
  // },
];

export default productsData;
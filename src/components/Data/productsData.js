
import homeImg from '../../assets/Product/Home.jpeg';
import passengerImg from '../../assets/Product/passenger.jpeg'

const productsData = [
  {
    n: "01",
    name: "Machine Room Elevators",
    line: "Machine Room / Traction Lifts",
    desc: "Best suited for mid-rise to high-rise commercial and residential buildings with smooth, space-saving movement.",
    cap: "Up to 1600 kg",
    spd: "1.0 – 2.5 m/s",
    feats: [
      "Dedicated Machine Room",
      "High Load Capacity",
      "Smooth & Comfortable Ride",
      "Proven Reliability"
    ],
    ac: "#0040c1",
    tag: "Commercial",
    cat: "Passenger",
    img: homeImg        
  },
  {
    n: "02",
    name: "Machine Room-Less",
    line: "Gearless / MRL Elevators",
    desc: "Designed for modern buildings where space is limited. Requires no machine room, offering incredible flexibility.",
    cap: "Up to 1600 kg",
    spd: "1.0 – 2.0 m/s",
    feats: [
      "Space-Saving Design",
      "Energy Efficient",
      "Smooth & Silent Operation",
      "Advanced Braking Systems"
    ],
    ac: "#008080",
    tag: "Modern",
    cat: "MRL",
    img: passengerImg
  },
  {
    n: "03",
    name: "Home Elevators",
    line: "Residential / Home",
    desc: "Designed to transform the way you live, blending comfort, safety, and style for effortless movement between floors.",
    cap: "Up to 400 kg",
    spd: "0.3 – 0.5 m/s",
    feats: [
      "Smart Controls",
      "Compact Footprint",
      "Customizable Interiors",
      "Advanced Safety Systems"
    ],
    ac: "#00a86b",
    tag: "Residential",
    cat: "Home",
    img: homeImg        
  },
  {
    n: "04",
    name: "Hydraulic Elevators",
    line: "Hydraulic / Retrofit",
    desc: "Perfect for buildings with structural limitations, offering a powerful, vibration-free ride with low pit requirements.",
    cap: "Up to 1000 kg",
    spd: "0.3 – 0.6 m/s",
    feats: [
      "Low Pit Requirement",
      "No Counterweight",
      "Cost-Effective Solution",
      "Emergency Rescue Device"
    ],
    ac: "#e67e22",
    tag: "Industrial",
    cat: "Hydraulic",
    img: homeImg        
  },
  {
    n: "05",
    name: "MRL Cantilever",
    line: "MRL / Cantilever",
    desc: "Specially designed for compact spaces combining modern MRL technology with a flexible cantilever design.",
    cap: "Up to 600 kg",
    spd: "0.5 – 1.0 m/s",
    feats: [
      "Cantilever Design",
      "Space-Saving Solution",
      "Gearless Traction",
      "Minimal Structural Changes"
    ],
    ac: "#8e44ad",
    tag: "Versatile",
    cat: "Cantilever",
    img: passengerImg
  },
  {
    n: "06",
    name: "Mini Machine Room",
    line: "Compact MR / Home Lifts",
    desc: "High performance with a dedicated machine room that saves over 50% of normal space for easy maintenance.",
    cap: "Up to 800 kg",
    spd: "0.6 – 1.5 m/s",
    feats: [
      "Space & Cost Efficiency",
      "High Load Capacity",
      "Easy Maintenance",
      "Robust Machinery"
    ],
    ac: "#16a085",
    tag: "Compact",
    cat: "Mini MR",
    img: homeImg        
  },
  {
    n: "07",
    name: "Hospital Elevators",
    line: "Medical / Healthcare",
    desc: "Specially designed for safe, efficient transportation of stretchers, patients, and medical equipment.",
    cap: "Up to 2500 kg",
    spd: "1.0 – 2.0 m/s",
    feats: [
      "Spacious Cabins",
      "Hygienic Stainless Steel",
      "Automatic Rescue Devices",
      "Smooth & Silent Ride"
    ],
    ac: "#dc143c",
    tag: "Medical",
    cat: "Healthcare",
    img: homeImg        
  },
  {
    n: "08",
    name: "Panoramic Elevators",
    line: "Signature / Observation",
    desc: "A statement of prestige turning every ride into an experience with breathtaking 360° transparent glass views.",
    cap: "Up to 1600 kg",
    spd: "1.0 – 2.0 m/s",
    feats: [
      "Transparent Glass Design",
      "Customizable Shapes",
      "Architectural Elegance",
      "Luxury Experience"
    ],
    ac: "#ffd700",
    tag: "Luxury",
    cat: "Observation",
    img: passengerImg
  },
  {
    n: "09",
    name: "Dumbwaiter Elevators",
    line: "Utility / Service Lifts",
    desc: "Small-sized service lifts perfectly designed to transport meals, medicines, and laundry between floors.",
    cap: "50 kg – 300 kg",
    spd: "0.2 – 0.5 m/s",
    feats: [
      "Compact & Space Saving",
      "Hygienic Design",
      "Interlock Safety",
      "Versatile Applications"
    ],
    ac: "#7f8c8d",
    tag: "Utility",
    cat: "Service",
    img: homeImg        
  },
  {
    n: "10",
    name: "Escalator",
    line: "Commercial / Moving Staircase",
    desc: "Continuously moving staircase designed to transport people efficiently and comfortably in high-traffic areas.",
    cap: "Up to 9000 persons/hr",
    spd: "0.5 m/s",
    feats: [
      "Smooth & Silent Operation",
      "Smart Sensors",
      "Modern Aesthetics",
      "High Safety Standards"
    ],
    ac: "#2c3e50",
    tag: "Commercial",
    cat: "Escalator",
    img: passengerImg
  }
];

export default productsData;
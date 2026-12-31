import { imageUrl } from "../../config/images";
const HomeElevator = imageUrl("Product/Home Lift.webp");
const MRL = imageUrl("Product/MRL_LIFT.webp");
const MR = imageUrl("Product/machine_room.webp");
const Panoramic = imageUrl("Product/PANOROMIC.webp");
const Panoramic2 = imageUrl("Product/Panoramic 2.webp");
const Hospital = imageUrl("Product/hospital lift 1.webp");
const Hospital2 = imageUrl("Product/hospital lift 2.webp");
const Car = imageUrl("Product/Car Lift 2.webp");
const Car2 = imageUrl("Product/Car Lift 3.webp");
const Car3 = imageUrl("Product/Car Lift 4.webp");
const Car4 = imageUrl("Product/Car Lift 5.webp");
const Dumbwaiter1 = imageUrl("Product/Dumbwaiter 1.webp");
const Dumbwaiter2 = imageUrl("Product/Dumbwaiter 2.webp");
const Escalator = imageUrl("Product/Escalator.webp");
const homeImg = imageUrl("Product/Home.jpeg");
const passengerImg = imageUrl("Product/passenger.jpeg");

const productsData = [
  {
    n: "01",
    name: "Home Elevator",
    line: "Residential / Home",
    desc: "A Home Elevator is a compact, stylish, and convenient vertical transportation solution designed to improve comfort, accessibility, and mobility within residential spaces. Home elevators provide safe and smooth movement between floors, making daily living easier for elderly family members, children, and individuals with mobility challenges.\n\nModern home elevators are designed with elegant interiors, space-efficient structures, and advanced safety features to seamlessly blend with contemporary home architecture. They operate quietly, consume minimal power, and require low maintenance, making them a practical and luxurious addition to villas, duplex homes, bungalows, and private residences.",
    cap: "4 to 8 Passengers (272 kg to 544 kg)",
    spd: "0.30 m/s to 1.0 m/s",
    feats: [
      "Compact & space-efficient structure",
      "Whisper-quiet operation",
      "Low power consumption",
      "Advanced passenger safety & ARD",
      "Customizable aesthetic cabin interiors",
      "Low maintenance requirements"
    ],
    ac: "#00a86b",
    tag: "Residential",
    cat: "Home",
    img: HomeElevator,
    images: [
      HomeElevator,
      homeImg,
      passengerImg,
      MRL
    ],
    subCategories: [
      {
        name: "Hydraulic Elevator",
        cap: "4 to 8 Passengers (272 kg to 544 kg)",
        spd: "0.30 m/s to 0.60 m/s",
        desc: "A Hydraulic Elevator is a powerful and reliable lifting solution that operates using a hydraulic system to move the elevator cab smoothly and efficiently. Known for their durability and strong load-carrying capacity, hydraulic elevators are ideal for low- to mid-rise buildings, residential complexes, commercial spaces, hospitals, warehouses, and industrial applications.\n\nThese elevators provide smooth and quiet operation, require minimal structural modifications, and offer excellent performance for heavy-duty usage. Hydraulic elevators are also valued for their safety, cost-effectiveness, and easy maintenance, making them a practical choice for both passenger and freight transportation.",
        feats: [
          "Smooth and quiet operation",
          "High load-carrying capacity",
          "Reliable hydraulic lifting system",
          "Ideal for low- and mid-rise buildings",
          "Safe and energy-efficient performance",
          "Easy installation and maintenance"
        ],
        images: [
          HomeElevator,
          homeImg,
          // MR,
          // passengerImg
        ]
      },
      {
        name: "MRL Cantilever Elevator",
        cap: "4 to 8 Passengers (272 kg to 544 kg)",
        spd: "0.40 m/s to 1.0 m/s",
        desc: "An MRL Cantilever Elevator is an advanced space-saving elevator solution designed with a cantilever structure and Machine Room Less (MRL) technology. These elevators operate without a separate machine room, making them ideal for buildings with limited space or architectural constraints. The cantilever design allows installation without conventional support walls on all sides, offering greater flexibility and modern aesthetics.\n\nMRL cantilever elevators provide smooth, quiet, and energy-efficient performance while maintaining high safety and reliability standards. They are commonly used in residential buildings, villas, commercial spaces, showrooms, and luxury properties where both functionality and elegant design are important.",
        feats: [
          "Machine Room Less (MRL) design",
          "Space-saving cantilever structure",
          "Smooth and silent operation",
          "Energy-efficient performance",
          "Modern and elegant appearance",
          "Advanced safety systems",
          "Flexible installation options"
        ],
        images: [
          MRL,
          HomeElevator,
          homeImg,
          passengerImg
        ]
      },
      {
        name: "Mini Machine Room Elevator",
        cap: "4 to 8 Passengers (272 kg to 544 kg)",
        spd: "0.50 m/s to 1.5 m/s",
        desc: "A Mini Machine Room Elevator is a modern elevator solution designed with a compact machine room that requires significantly less space compared to conventional elevator systems. Combining the benefits of traditional machine room elevators with space-efficient technology, these elevators offer reliable performance, easy maintenance access, and optimized building space utilization.\n\nMini machine room elevators are ideal for residential, commercial, and mid-rise buildings where space efficiency, smooth operation, and cost-effective installation are essential. They deliver quiet performance, energy efficiency, and advanced safety features while maintaining high operational reliability.",
        feats: [
          "Compact machine room design",
          "Space-saving and efficient installation",
          "Smooth and quiet ride quality",
          "Energy-efficient operation",
          "Easy maintenance access",
          "Advanced safety and control systems",
          "Reliable and durable performance"
        ],
        images: [
          MR,
          homeImg,
          HomeElevator,
          passengerImg
        ]
      }
    ]
  },
  {
    n: "02",
    name: "Machine Room Less (MRL) Elevator",
    line: "Gearless / MRL Elevators",
    desc: "Space-saving and energy-efficient elevator solution without a separate machine room, offering modern design, smooth performance, and maximum building space utilization.",
    cap: "4 Passengers to 26 Passengers",
    spd: "1.00 m/s to 3.0 m/s",
    feats: [
      "Space-saving design with no separate machine room",
      "Energy-efficient operation",
      "Smooth and quiet ride quality",
      "Lower construction and maintenance costs"
    ],
    ac: "#008080",
    tag: "Modern",
    cat: "MRL",
    img: MRL,
    images: [
      MRL,
      passengerImg,
      HomeElevator
    ]
  },
  {
    n: "03",
    name: "Machine Room Elevator",
    line: "Machine Room / Traction Lifts",
    desc: "Reliable and high-performance elevator system with a dedicated machine room, ideal for smooth operation, easy maintenance, and heavy-duty usage in residential and commercial buildings.",
    cap: "4 Passengers to 26 Passengers",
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
    img: MR,
    images: [
      MR,
      // passengerImg,
      // MRL,
      // HomeElevator
    ]
  },
  {
    n: "04",
    name: "Panoramic Elevator",
    line: "Signature / Observation",
    desc: "An elegant glass elevator designed to provide a luxurious panoramic view with smooth, quiet, and stylish vertical transportation for modern buildings. Featuring transparent laminated safety glass panels, panoramic elevators turn every trip into an aesthetic journey while elevating the architectural value of hotels, shopping complexes, corporate headquarters, and high-end residences.",
    cap: "8 Passengers to 26 Passengers (544 kg to 1768 kg)",
    spd: "1.00 m/s to 1.75 m/s",
    feats: [
      "Full laminated safety glass observation panels",
      "Architectural customization (Square, Semi-circular, Circular)",
      "Vibration-free VVVF smooth ride technology",
      "Interior ambient LED mood illumination",
      "Emergency rescue ARD and overspeed protection",
      "High weather and heat-resistant glass construction"
    ],
    ac: "#ffd700",
    tag: "Luxury",
    cat: "Observation",
    img: Panoramic,
    images: [
      Panoramic,
      Panoramic2
      // passengerImg,
      // HomeElevator,
      // MRL
    ],
    subCategories: [
      {
        name: "Machine Room Less (MRL) Elevator",
        cap: "8 Passengers to 20 Passengers (544 kg to 1360 kg)",
        spd: "1.00 m/s to 1.75 m/s",
        desc: "The Panoramic MRL Elevator integrates breathtaking scenic aesthetics with gearless, machine-room-less engineering. Because no dedicated rooftop penthouse or machine room is required, it preserves pure rooflines and glass architectural skylights while providing quiet, energy-efficient panoramic vertical mobility.",
        feats: [
          "No overhead machine room required",
          "PMSM gearless drive inside the hoistway",
          "Seamless 180° to 360° transparent views",
          "Up to 40% energy savings over geared units",
          "Low noise and zero vibration travel",
          "Ideal for modern atrium and external facade mounts"
        ],
        images: [
          Panoramic,
          MRL,
          passengerImg,
          homeImg
        ]
      },
      {
        name: "Machine Room Elevator",
        cap: "10 Passengers to 26 Passengers (680 kg to 1768 kg)",
        spd: "1.00 m/s to 2.50 m/s",
        desc: "The Panoramic Machine Room Elevator couples scenic glass cabin luxury with heavy-duty traction power housed in a dedicated machine room. Specially designed for high-traffic hotels, commercial centers, and multi-level malls demanding fast dispatch, easy technical maintenance access, and sustained performance.",
        feats: [
          "Dedicated machine room for convenient maintenance",
          "Higher speed and high-rise capacity support",
          "Reinforced structural frame for heavy scenic cabins",
          "Smooth acceleration and precision floor levelling",
          "Emergency power backup & interlocked safety circuits",
          "Durable continuous duty cycles"
        ],
        images: [
          Panoramic,
          MR,
          passengerImg,
          HomeElevator
        ]
      }
    ]
  },
  {
    n: "05",
    name: "Hospital Elevators",
    line: "Medical / Healthcare",
    desc: "Specially designed bed and stretcher elevators engineered for the rapid, safe, and jerk-free transportation of patients, stretchers, wheelchairs, and critical medical equipment in healthcare institutions, nursing homes, and multi-specialty hospitals.",
    cap: "13 Passengers to 26 Passengers (884 kg  to 1768 kg )",
    spd: "0.65 m/s to 1.75 m/s",
    feats: [
      "Deep cabin dimensions accommodating ICU beds & stretchers",
      "Precision millimeter floor-leveling for roll-in equipment",
      "Hygienic hairline stainless steel and antimicrobial interiors",
      "Priority medical emergency override switch",
      "Gentle acceleration and decelerated braking profiles",
      "Infrared door safety curtains and battery-powered ARD"
    ],
    ac: "#dc143c",
    tag: "Medical",
    cat: "Healthcare",
    img: Hospital,
    images: [
      Hospital,
      Hospital2
    ],
    subCategories: [
      {
        name: "Machine Room Less (MRL) Elevator",
        cap: "13 Passengers to 20 Passengers (1000 kg to 1500 kg)",
        spd: "0.65 m/s to 1.50 m/s",
        desc: "The Hospital MRL Elevator is an energy-efficient medical lift designed without a machine room, saving precious space on top hospital floors and helipads. Driven by quiet permanent magnet synchronous motors, it delivers silent, vibration-free stretcher transportation crucial for patient stability.",
        feats: [
          "Space-saving design with no machine room",
          "Quiet and jerk-free patient ride comfort",
          "Low energy draw and heat output",
          "Wide telescopic automatic doors",
          "Antimicrobial handrails and stainless wall panels",
          "ARD automatic rescue during power interruptions"
        ],
        images: [
          Hospital,
          MRL,
          passengerImg,
          homeImg
        ]
      },
      {
        name: "Machine Room Elevator",
        cap: "15 Passengers to 26 Passengers (1020 kg to 2000 kg)",
        spd: "0.75 m/s to 2.00 m/s",
        desc: "The Hospital Machine Room Elevator is a robust, heavy-duty stretcher transport system with a dedicated machine room for critical hospital infrastructure. Engineered for uninterrupted 24/7 service, high passenger-freight loads, rapid floor-to-floor response times, and straightforward maintenance outside the patient zone.",
        feats: [
          "Dedicated machine room for rapid servicing",
          "Built for high-volume 24/7 intensive healthcare duty",
          "Superior payload rating for heavy bariatric beds and equipment",
          "Emergency medical dispatch & Code Blue integration",
          "Rugged bumper rails along interior walls",
          "Dual door control with extended hold-open times"
        ],
        images: [
          Hospital,
          MR,
          passengerImg,
          HomeElevator
        ]
      }
    ]
  },
  {
    n: "06",
    name: "Car Elevator",
    line: "Hydraulic / Retrofit",
    desc: "Heavy-duty elevator system designed for safe and efficient transportation of vehicles between different floors in parking and commercial buildings.",
    cap: "1 Ton to 10 Tons",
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
    img: Car,
    images: [
      Car,
      Car2,
      Car3,
      Car4
    ]
  },
  {
    n: "07",
    name: "Dumbwaiter Elevators",
    line: "Utility / Service Lifts",
    desc: "Compact elevator used for transporting food, documents, medicines, and lightweight goods quickly and efficiently between floors.",
    cap: "50 kg to 500 kg",
    spd: "0.65 m/s to 1.0 m/s",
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
    img: Dumbwaiter1,
    images: [
      Dumbwaiter1,
      Dumbwaiter2
    ]
  },
  {
    n: "08",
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
      "Suitable for high-traffic environments"
    ],
    ac: "#2c3e50",
    tag: "Commercial",
    cat: "Escalator",
    img: Escalator,
    images: [
      Escalator
    ]
  }
];

export default productsData;
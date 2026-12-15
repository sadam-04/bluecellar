export type List = { title: string; items: string[] };

export const sanitaryBasics = [
  { name: "Adaptors", image: "sanitary/adaptors.png" },
  { name: "Elbows", image: "sanitary/elbows.png" },
  { name: "End Caps", image: "sanitary/end-caps.png" },
  { name: "Gaskets", image: "sanitary/gaskets.png" },
  { name: "Hangers", image: "sanitary/hangers.png" },
  { name: "Tri-Clamps", image: "sanitary/tri-clamps.png" },
  { name: "Reducers", image: "sanitary/reducers.png" },
  { name: "Tees", image: "sanitary/tees.png" },
  { name: "Spools", image: "sanitary/spools.png" },
  { name: "Tubing", image: "sanitary/tubing.png" },
  { name: "Weld Ferrules", image: "sanitary/weld-ferrules.png" },
];

// Each category has columns; each column is a photo plus one or more lists.
export const categories: { title: string; columns: { image: string; lists: List[] }[] }[] = [
  {
    title: "Pipe",
    columns: [
      {
        image: "bronze.png",
        lists: [
          {
            title: "Bronze Fittings",
            items: [
              "Sch 40 Seamless Nipples",
              "Chrome Plated Nipples",
              "Extra Heavy Nipples",
              "Lead Free Bronze Fittings",
              "C/P Bronze Fittings",
              "USA Bronze Fittings",
              "Extra Heavy USA Bronze Fittings",
              "Cleanout Plugs",
              "L/F Bronze Sweat Fittings",
              "L/F Bronze Insert Fittings",
            ],
          },
        ],
      },
      {
        image: "stainless-pipe.png",
        lists: [
          {
            title: "Stainless Steel",
            items: [
              "Sch 40 304 Nipples",
              "Sch 40 316 Nipples",
              "Sch 80 304 Nipples",
              "Sch 80 316 Nipples",
              "304 Fittings",
              "316 Fittings",
              "304 Hose Nipples",
              "316 Hose Nipples",
            ],
          },
        ],
      },
      {
        image: "black-galvanized.png",
        lists: [
          {
            title: "Black and Galvanized",
            items: [
              "Sch 40 Nipples",
              "Sch 80 Seamless Nipples",
              "XXS Seamless Nipples",
              "Groove Nipples",
              "Nipples Runs, Trays and Assortments Merchant Couplings",
              "Api Line Couplings",
              "150# Malleable Fittings",
              "300# Malleable Fittings",
              "Steel Plugs and Bushings",
              "Bull Plugs and Swages",
              "Flanges",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Valves",
    columns: [
      {
        image: "brass-valves.png",
        lists: [
          {
            title: "L/F Brass and Brass Valves",
            items: [
              "Full Port Ball Valves",
              "Gate Valves",
              "Check Valves",
              "Pex Ball Valves",
              "Push-Fit Valves",
              "Press Ball Valves",
              "Supply Stops and Connectors N/P",
              "Ball Valves",
              "M/F Ball Valves",
              "Gas Ball Valves",
              "Exhaust Valves",
              "Mini Ball Valves",
              "Strainers",
              "Plumbing Valves",
              "3 Way Valves",
            ],
          },
        ],
      },
      {
        image: "specialty-valves.png",
        lists: [
          {
            title: "Ductile Iron",
            items: [
              "Butterfly Wafer",
              "Butterfly Lug",
              "Check Valves-Double",
              "Door Check Valves-AWWA",
              "Gate Valves-OS&Y",
              "Gate Valves-NRS Resilient",
              "Gate Valves-AWWA",
            ],
          },
          {
            title: "Specialty Valves",
            items: [
              "Drain Cocks",
              "Shut-Off Cocks",
              "Needle Valves",
              "Truck Valves",
              "Marine Valves",
              "Check Valves",
              "3 Way Fuel Valves",
              "4 Way Fuel Valves",
            ],
          },
        ],
      },
      {
        image: "stainless-carbon-valves.jpg",
        lists: [
          {
            title: "Stainless Steel",
            items: [
              "2000# Ball Valves",
              "1000# Ball Valves",
              "Mini Ball Valves",
              "Check Valves",
              "Strainers",
              "Gate and Globe Valves",
            ],
          },
          {
            title: "Carbon Steel",
            items: ["2000# Ball Valves", "High Pressure Ball Valves", "High Pressure Check Valves"],
          },
          {
            title: "PVC Valves",
            items: ["Sch 40 and 80 Ball Valves", "Check Valves", "Sch 80 PVC Valves"],
          },
        ],
      },
    ],
  },
  {
    title: "Pneumatics",
    columns: [
      {
        image: "quick-disconnects.png",
        lists: [
          {
            title: "Quick Disconnects",
            items: [
              "Industrial Interchange",
              "Universal",
              "Aro 210",
              "Automotive/Parker",
              "Lincoln",
              "High Flow",
              "Mold Coolant",
            ],
          },
        ],
      },
      {
        image: "pneumatic-tubing.png",
        lists: [
          {
            title: "Tubing",
            items: ["Polyethylene", "Polyurethane Nylon", "PVC", "Copper Aluminum"],
          },
          {
            title: "Miscellaneous",
            items: [
              "Mufflers/Vents",
              "Filters",
              "Speed Control",
              "Safety Valves",
              "Tank and Vent Valves",
              "Blow Guns/Nozzles",
              "Tire Gauges",
              "Foot Chucks",
              "Gauges",
            ],
          },
        ],
      },
      {
        image: "truck-trailer.png",
        lists: [
          {
            title: "Truck and Trailer",
            items: [
              "Hose Support",
              "Gladhands",
              "Garden Hose",
              "Coiled Cable",
              "Electrical Accessories",
              "Air Cylinder",
              "Dot Tubing",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Hydraulics",
    columns: [
      {
        image: "steel-adapters.png",
        lists: [
          {
            title: "Steel Adapters",
            items: [
              "Pipe Swivels",
              "37 Jic Fittings",
              "Bulkhead Adapters",
              "Pipe Fittings",
              "O-Ring Adapters",
              "Jic Swivels",
              "O-Ring Face Seals",
              "Bspt/Bspp",
              "Metric",
              "Flange Adapters/Kits",
            ],
          },
        ],
      },
      {
        image: "hydraulic-quick-disconnects.jpg",
        lists: [
          {
            title: "Hydraulic Quick Disconnects",
            items: [
              "Thread To Connect-Wing",
              "Iso A Interchange",
              "Iso B Interchange",
              "Flush Face Iso",
              "Vep Series",
              "Ag Interchange",
              "Hydraulic Jack Q/D",
            ],
          },
          {
            title: "Hydraulic Valves",
            items: [
              "Steel Ball Valves",
              "High Pressure 2-Way",
              "High Pressure 3-Way",
              "Check Valves",
              "Flow Control",
              "Needle Valves",
              "Breathers",
            ],
          },
        ],
      },
      {
        image: "stainless-adapters.png",
        lists: [
          {
            title: "Stainless Steel Adapters",
            items: [
              "Pipe Swivels",
              "Jic Flare",
              "Bulkhead Fittings",
              "Pipe Fittings",
              "SAE O-Ring Boss",
              "Jic Swivels",
              "Crimp Hose Fittings",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Plastic",
    columns: [
      {
        image: "plastic-fittings.png",
        lists: [
          {
            title: "Plastic Fittings",
            items: [
              "Pipe Fittings",
              "Bulkhead Fittings",
              "Hose Barb Fittings",
              "Garden Hose Fittings",
              "Compression Fittings",
              "NSF Push-In Fittings",
            ],
          },
        ],
      },
      {
        image: "plumbing-specialties.png",
        lists: [
          {
            title: "Plumbing Specialties",
            items: [
              "CPVC Transition Fittings",
              "Flexible Rubber Couplings",
              "L/F Water Meter Flanges",
              "Ice Maker",
              "Dielectric Unions",
              "Cleanout Plugs",
              "SS Supply Connectors",
              "Supply Stops",
              "Companion Flanges",
              "Insert Fittings",
              "Well Couplings",
              "Copper Sweat Fittings",
            ],
          },
        ],
      },
    ],
  },
];

export const pumpsAndValves: { title: string; images: { image: string; caption?: string }[]; specs: List[] }[] = [
  {
    title: "Centrifugal Pumps",
    images: [
      { image: "bc-bp-series.png", caption: "BC/BP-Series" },
      { image: "mb100-series.png", caption: "MB100-Series" },
      { image: "exd-series.png", caption: "ExD-Series" },
    ],
    specs: [
      { title: "Applications", items: ["Unloading", "Transfer", "CIP Supply"] },
      { title: "Material", items: ["316L", "Buna-N, EPDM, silicone, and FKM elastomers"] },
      { title: "Features", items: ["Wet ends, motor pump, units, and carts", "3A certified for CIP"] },
      { title: "Sizes", items: ["316L", "Inlet 1″ to 6″", "Outlet 1-1/2″ to 4″"] },
    ],
  },
  {
    title: "RZL-Series Positive Displacement Pumps",
    images: [{ image: "rzl-series.png" }],
    specs: [
      { title: "Applications", items: ["Unloading", "Fluid transfer", "Metering", "CIP supply"] },
      { title: "Material", items: ["316L"] },
      {
        title: "Features",
        items: [
          "Front loading seals",
          "Various rotor options",
          "100 to 300 models stainless steel gear box standard",
          "3A and EHEDG certified",
          "CIP certified",
        ],
      },
      { title: "Sizes", items: ["1″ to 10″"] },
    ],
  },
  {
    title: "SSV-Series Seat Valves",
    images: [{ image: "ssv-series.png" }],
    specs: [
      { title: "Applications", items: ["Isolation", "Diversion"] },
      { title: "Material", items: ["316L"] },
      {
        title: "Features",
        items: [
          "Body machined from solid bar",
          "Field serviceable",
          "Various control top options",
          "3A certified for CIP",
        ],
      },
      { title: "Sizes", items: ["1″ to 4″"] },
    ],
  },
  {
    title: "Mix Proof Valves",
    images: [{ image: "mix-proof.png" }],
    specs: [
      {
        title: "Applications",
        items: ["Separation of product and cleaning agent", "Manifolds", "Diversion"],
      },
      { title: "Material", items: ["316L"] },
      {
        title: "Features",
        items: [
          "Body machined from solid bar",
          "Standard O-rings",
          "Service possible without compressed air",
          "3A certified for CIP",
        ],
      },
      { title: "Sizes", items: ["1″ to 6″"] },
    ],
  },
];

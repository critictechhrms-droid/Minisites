// Add a mode here to create another shareable projection.
window.CardCatalog = {
  themes: [
    ["gold","Obsidian Gold"], ["cyber","Cyber Kinetic"], ["nordic","Nordic Editorial"],
    ["ocean","Ocean Current"], ["forest","Botanical Forest"], ["rose","Rose Atelier"],
    ["solar","Solar Signal"], ["violet","Violet Spectrum"], ["paper","Ink & Paper"],
    ["ice","Glacier Blue"], ["copper","Copper Archive"], ["noir","Mono Noir"]
  ],
  originals: [
    { id:"exec", label:"Executive", title:"Corporate Briefing", theme:"gold" },
    { id:"studio", label:"Creative", title:"Studio Showcase", theme:"cyber" },
    { id:"nfc", label:"Quick connect", title:"Instant Contact", theme:"nordic" }
  ],
  modes: [
    { id:"investor", label:"Investor", title:"Investor Brief", kicker:"Business overview", intro:"Company information and direct business enquiries.", layout:"brief", motion:"weighted", theme:"gold" },
    { id:"magazine", label:"Magazine", title:"The Company Journal", kicker:"Editorial edition", intro:"An editorial introduction to the company and its story.", layout:"journal", motion:"ink", theme:"paper" },
    { id:"botanical", label:"Botanical", title:"Botanical Studio", kicker:"Botanical collection", intro:"An organic presentation of your professional identity.", layout:"botanical", motion:"sway", theme:"forest" },
    { id:"gallery", label:"Gallery", title:"Digital Gallery", kicker:"Selected highlights", intro:"Browse the company highlights and digital links.", layout:"gallery", motion:"spring", theme:"rose" },
    { id:"terminal", label:"Terminal", title:"Studio Console", kicker:"Digital interface", intro:"A compact interface for company information and actions.", layout:"console", motion:"step", theme:"cyber" },
    { id:"ocean", label:"Ocean", title:"Export Navigator", kicker:"Trade connections", intro:"Navigate company details and export contact options.", layout:"route", motion:"flow", theme:"ocean" },
    { id:"solar", label:"Solar", title:"Solar Bulletin", kicker:"Business bulletin", intro:"A bold presentation of the company and its contact channels.", layout:"bulletin", motion:"snap", theme:"solar" },
    { id:"lab", label:"Lab", title:"Innovation Lab", kicker:"Studio workspace", intro:"Explore the digital profile through interactive highlights.", layout:"lab", motion:"spring", theme:"violet" },
    { id:"archive", label:"Archive", title:"Company Archive", kicker:"Reference collection", intro:"A structured reference for company information.", layout:"archive", motion:"ink", theme:"copper" },
    { id:"glacier", label:"Glacier", title:"Global Exchange", kicker:"Trade profile", intro:"A clear view of the company and its export contact details.", layout:"split", motion:"weighted", theme:"ice" },
    { id:"mono", label:"Monochrome", title:"Monochrome Card", kicker:"Essential details", intro:"A pared back company profile.", layout:"mono", motion:"snap", theme:"noir" },
    { id:"festival", label:"Festival", title:"Color Assembly", kicker:"Feature edition", intro:"A lively collection of company highlights and contact links.", layout:"mosaic", motion:"spring", theme:"violet" },
    { id:"ledger", label:"Ledger", title:"Trade Ledger", kicker:"Business directory", intro:"Company details arranged for quick reference.", layout:"ledger", motion:"step", theme:"copper" },
    { id:"postcard", label:"Postcard", title:"The Company Postcard", kicker:"Postcard edition", intro:"A postcard style introduction to the company.", layout:"postcard", motion:"sway", theme:"rose" },
    { id:"focus", label:"Focus", title:"Contact Focus", kicker:"Direct connection", intro:"The essential ways to reach the company.", layout:"focus", motion:"snap", theme:"nordic" }
  ]
};

export const user = {
  id: "user_001",
  name: "Suresh Reddy",
  city: "Nizamabad",
  state: "Telangana",
  location: { lat: 18.6731, lon: 78.1002 }
};

export const decomposers = [
  {
    id: "dec_001",
    name: "Nizamabad Green Recyclers",
    type: "formal",
    lat: 18.6755,
    lon: 78.1028,
    rating: 4.7
  },
  {
    id: "dec_002",
    name: "Telangana Scrap Collectors",
    type: "informal",
    lat: 18.6702,
    lon: 78.0951,
    rating: 4.1
  },
  {
    id: "dec_003",
    name: "EcoCycle Telangana",
    type: "formal",
    lat: 18.6789,
    lon: 78.1086,
    rating: 4.8
  }
];

export const facilities = [
  {
    id: "fac_001",
    name: "Green Recyclers Processing Unit",
    decomposerId: "dec_001",
    address: "Industrial Area, Nizamabad",
    capacityKgPerDay: 450,
    verified: true
  },
  {
    id: "fac_002",
    name: "Scrap Sorting Hub",
    decomposerId: "dec_002",
    address: "Dichpally Road, Nizamabad",
    capacityKgPerDay: 180,
    verified: false
  },
  {
    id: "fac_003",
    name: "EcoCycle Central Facility",
    decomposerId: "dec_003",
    address: "Vinayak Nagar, Nizamabad",
    capacityKgPerDay: 650,
    verified: true
  }
];

export const appointments = [
  {
    id: "appt_001",
    decomposerId: "dec_001",
    facilityId: "fac_001",
    type: "formal",
    date: "2026-01-08",
    wasteCategory: "Mobile Phones",
    status: "Scheduled"
  },
  {
    id: "appt_002",
    decomposerId: "dec_002",
    facilityId: "fac_002",
    type: "informal",
    date: "08/01/2026",
    wasteCategory: "Cables & Chargers",
    status: "Completed"
  },
  {
    id: "appt_003",
    decomposerId: "dec_003",
    facilityId: "fac_003",
    type: "formal",
    date: "2026-01-12T11:00:00",
    wasteCategory: "Laptops",
    status: "Pending"
  }
];

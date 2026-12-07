// Central asset manifest mapping internal semantic keys to organized /public/assets/<group>/<file> paths.
// Internal keys and paths must never be rendered as visible UI text or captions.

const ASSETS = {
  // Personal portraits: studio cut-out (transparent PNG, 1088×1446) and the desk shot (1448×1086).
  profile_cutout: { path: "/assets/profile-cutout.png", ratio: "1088 / 1446" },
  profile_desk: { path: "/assets/profile-desk.jpg", ratio: "1448 / 1086" },

  // StayEase — diverse hospitality & property ecosystem
  se_hotel: { path: "/assets/stayease/courtyard-hotel.jpg", ratio: "2 / 3" },
  se_pg: { path: "/assets/stayease/cozy-hostel-pg.jpg", ratio: "3 / 2" },
  se_apartment: { path: "/assets/stayease/contemporary-apartment.jpg", ratio: "3 / 2" },
  se_homestay: { path: "/assets/stayease/mountain-lodge.jpg", ratio: "3 / 2" },
  se_villa: { path: "/assets/stayease/coastal-villa.jpg", ratio: "3 / 2" },
  se_townhouse: { path: "/assets/stayease/city-townhouse.jpg", ratio: "2 / 3" },
  se_studio: { path: "/assets/stayease/studio-interior.jpg", ratio: "3 / 2" },
  se_twin: { path: "/assets/stayease/twin-room.jpg", ratio: "3 / 2" },
};

export const A = (id) => {
  const item = ASSETS[id];
  if (!item) return "";
  return item.path;
};

export const ratio = (id) => ASSETS[id]?.ratio || "3 / 2";

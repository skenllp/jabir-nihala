/* The invitation's details. Edit here; the page fills itself in from this file. */
window.INVITE = {
  groom: "Jabir",
  bride: "Fathima Nihala",
  groomFull: "Jabir",
  brideFull: "Fathima Nihala",
  monogram: "JN",

  /* Event date. No event time has been announced, so the countdown runs to the start of the day (IST)
     and the calendar link is an all-day event. Format: "YYYY-MM-DDT00:00:00+05:30". */
  dateTime: "2026-12-27T00:00:00+05:30",

  eventName: "Reception",
  venue: "Mannathottathil House",
  venueShort: "Mannathottathil House, Kuttiady",
  place: "Kuttiady",
  mapUrl: "https://maps.app.goo.gl/3EaFj1DnrQdE9oLW8",

  groomParents: "Son of Bushara & Kunjammad",
  groomHome: ["Mannathottathil (H)", "Kuttiady"],
  brideParents: "Daughter of Abdul Nisar & Safiya",
  brideHome: ["Vadakumkara (H)", "Parakkadavu"],

  /* Arch portrait, then the gallery (each entry: file, width, height so space is reserved while loading).
     Gallery renders in two staggered columns: items 0, 2, 4 on the left and 1, 3, 5 on the right. */
  portrait: "assets/portrait.jpg",
  gallery: [
    { src: "assets/g1.jpg", w: 738,  h: 1304 },
    { src: "assets/g4.jpg", w: 811,  h: 1280 },
    { src: "assets/g2.jpg", w: 1125, h: 1500 },
    { src: "assets/g5.jpg", w: 884,  h: 1500 },
    { src: "assets/g3.jpg", w: 1028, h: 1464 },
    { src: "assets/g6.jpg", w: 1125, h: 1500 }
  ]
};

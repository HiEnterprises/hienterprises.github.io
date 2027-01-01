// Links to pages inside HiOSMobile. Anyone who isn't logged in there is asked
// to log in or sign up first, then taken to the page.
const page = (address) => `https://hiosmobile.github.io/app/#${address}`;

export const appLinks = {
  home: page("/"),
  menu: page("/restaurant/hicafe?tab=menu"),
  bookTable: page("/restaurant/hicafe?tab=book"),
  cafefiesta: page("/restaurant/cafefiesta"),
  bookRoom: page("/hotelactivities?tab=book"),
  checkIn: page("/hotelactivities?tab=checkin"),
  rewards: page("/hirewards"),
  offers: page("/hirewards?tab=offers"),
  memberPass: page("/pass"),
  bookings: page("/calendar"),
  weather: page("/weather"),
  easeOfAccess: page("/settings/accessibility"),
  themes: page("/settings/appearance"),
  sync: page("/settings/sync"),
  profile: page("/profile"),
  help: page("/help"),
};

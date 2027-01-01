// All the words on the weB&B pages
import { appLinks } from "../hiosmobile/appLinks";

const pic = (name) => `/assets/pics/worsteastern/${name}`;

export const home = {
  title: "weB&B",
  intro: "Welcome to our hotel experience. Welcome to weB&B.",
  image: pic("backdrop.avif"),

  about: {
    title: "By The Highland Cafe™",
    text: "Our hotels give the quality stay any average member of the general public and business man/woman communities who wants to stay with us.",
    video: "7By-gcfB_iY",
  },

  items: [
    { image: pic("home/1.avif"), name: "Okay-ish rooms" },
    { image: pic("home/2.avif"), name: "Average bathrooms" },
    { image: pic("home/3.avif"), name: "Fantastic food, by The Highland Cafe™" },
  ],

  attire: {
    title: "Recommended attire",
    text: "We're recommending semi-formal attire. Since you're arriving directly from our car park, plan on bringing your party clothes and changing before we leave.",
  },
};

export const rooms = {
  title: "Rooms",
  intro: "Our rooms are lovely. Wow yourself below.",
  image: pic("rooms/hotelroom.avif"),

  types: {
    title: "Room types",
    items: [
      {
        name: "Economy",
        text: "This is like a motel room, but with our twist! With lots of extra cheeky perks like cleanliness, you're sure to love it!",
        image: pic("rooms/economy.png"),
      },
      {
        name: "Standard",
        text: "This is the standard, classic weB&B experience! You'll get the same wonderful rooms, for a great price too!",
        image: pic("rooms/standard.png"),
      },
      {
        name: "Premium",
        text: "Luxury. At its peak. With massive suites, minifridges, and WiFi included, you will get to stay with us in style.",
        image: pic("rooms/premium.png"),
      },
    ],
  },

  details: [
    {
      title: "Economy",
      text: ["Formerly SnugMotels/SleepyNightz."],
      pictures: [
        { image: pic("rooms/economy-room.avif"), name: "Rooms" },
        { image: pic("rooms/economy-bathroom.avif"), name: "Bathrooms" },
      ],
    },
    {
      title: "Standard",
      text: [
        "The rooms are as average as it gets. With plain white bed sheets, no decorations, and a carpet that is the same as everywhere else, you are all set.",
      ],
      pictures: [
        {
          image: pic("rooms/standard-bathroom.avif"),
          name: "The bathrooms are cool",
          text: "The bathrooms are proper generic hotel bathrooms so you can enjoy them. They are white clean and shiny just what you would expect from a professional hotel.",
        },
      ],
    },
    {
      title: "Premium",
      text: ["Formerly HotelComfy."],
      pictures: [
        { image: pic("rooms/premium1.avif"), name: "Bedrooms" },
        { image: pic("rooms/premium2.avif"), name: "Bathrooms" },
      ],
    },
  ],
};

export const staying = {
  title: "How to travel to weB&B",
  intro: "Room booked? Check. Transport? Easy.",
  image: pic("staying-with-us/car.avif"),

  about: {
    title: "About weB&B",
    text: [
      "weB&B is the hotel brand by The Highland Cafe™. Whatever your budget, we've got a room that will most definitely suit you!",
      "We'll be partying down at the swanky weB&B hotel. We've reserved the Penthouse Ballroom from 6 p.m.",
      "When you arrive, please make sure you tell the receptionist you are staying here and they will direct you to your room. They will show you to a lift that will take you directly to the room.",
    ],
    image: pic("staying-with-us/cars.avif"),
  },

  visit: {
    title: "Wanting to visit?",
    text: 'Visit us by searching weB&B on Google Maps and finding the location. Then start the directions by clicking the "start" button (see detailed diagrams please).',
    first: pic("staying-with-us/1.avif"),
    second: pic("staying-with-us/2.avif"),
    arrow: pic("staying-with-us/arrow.png"),
    arrowLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
};

export const reserve = {
  title: "How to Reserve a Room",
  intro: "Want to book a room? Simples. Use our app.",
  image: pic("how-to-reserve-room/backdrop.avif"),

  app: {
    title: "Book it in HiOSMobile",
    text: "To reserve a room, use the HiOSMobile app. It works on Android, iPhone, iPad and computers, and you can use it in your browser without installing it.",
    button: "Book a room",
    link: appLinks.bookRoom,
  },
  install: {
    title: "Want to keep it?",
    text: "You can add HiOSMobile to your phone or computer.",
    button: "How to install",
  },
  bed: pic("how-to-reserve-room/bed.avif"),
};

export const app = {
  title: "WorstEastern App",
  text: "To do everything that the old WorstEastern app could do, use HiOSMobile! 😀",
  button: "Get HiOSMobile",
};

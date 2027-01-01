// All the words on the HiOSMobile pages. HiMaterial's are in versions.js
import { appLinks } from "./appLinks";

const screen = (name) => `/assets/pics/hiosmobile/himaterial/${name}.avif`;

export const home = {
  title: "HiOSMobile",
  intro:
    "Welcome to the greatest digital experience from The Highland Cafe™. HiOSMobile is the app for The Highland Cafe™ Enterprises.",

  open: {
    title: "One app for all of it",
    text: "Order food, book a table, plan a stay and collect points. HiOSMobile runs in your browser, and you can install it on Android, iPhone, iPad and computers.",
    image: screen("9-wide"),
    alt: "The HiOSMobile home page on a computer",
    button: "Open HiOSMobile",
    link: appLinks.home,
  },
  install: "How to install",

  screens: {
    title: "Take a look",
    items: [
      { image: screen("9-1"), name: "Your home page" },
      { image: screen("9-3"), name: "Eat" },
      { image: screen("9-5"), name: "Rewards" },
      { image: screen("9-7"), name: "Your profile" },
    ],
  },

  features: {
    title: "What you can do",
    button: "See every feature",
    items: [
      {
        icon: "restaurant",
        name: "Order food",
        text: "Order to your table at HiCafe™, visit CafeFiesta, and check in for Breakfast.",
        link: appLinks.menu,
      },
      {
        icon: "calendar_month",
        name: "Book a table",
        text: "Pick a branch, a day and a time. We'll confirm by email.",
        link: appLinks.bookTable,
      },
      {
        icon: "hotel",
        name: "Stay at weB&B",
        text: "Book a room, then check in and out from your phone.",
        link: appLinks.bookRoom,
      },
      {
        icon: "award_star",
        name: "Use HiRewards",
        text: "Collect points, redeem offers, and show your member pass.",
        link: appLinks.rewards,
      },
      {
        icon: "partly_cloudy_day",
        name: "Check the weather",
        text: "See the next 24 hours and the week ahead.",
        link: appLinks.weather,
      },
      {
        icon: "palette",
        name: "Make it yours",
        text: "Arrange your home page with live tiles, and change the wallpaper and colours.",
        link: appLinks.themes,
      },
    ],
  },

  latest: {
    title: "New: the weather page",
    text: "Version 2.3.0 has a proper weather page, more choice over what syncs between your devices, and settings that make the app easier to see and use.",
    image: screen("9-2"),
    alt: "The weather page in HiOSMobile",
    button: "See what's new",
    link: "/hiosmobile/whats-new",
  },

  source: {
    title: "Our apps are open source",
    text: "You can look at the code for our apps on GitHub.",
    items: [
      {
        name: "HiOSMobile",
        text: "The app we make now.",
        image: "/assets/pics/brands/hiosmobile.png",
        link: "https://github.com/hiosmobile/app",
      },
      {
        name: "HiOSMobile for Android",
        text: "Our first app, written in Java. Discontinued in May 2026.",
        icon: "android",
        link: "https://github.com/aarjay123/harmony",
      },
      {
        name: "HiOSMobile Web",
        text: "The older web version. Discontinued in May 2026.",
        image: "/assets/pics/hiosmobile/web-logo.png",
        link: "https://github.com/thehighlandcafe/hiosmobileweb",
      },
      {
        name: "Harmony",
        text: "Our Flutter app. Discontinued in April 2026.",
        image: "/assets/pics/nuggetdev/harmony.png",
        link: "https://github.com/thehighlandcafe/harmony",
      },
      {
        name: "HiOSCore",
        text: "The software that used to power all our apps.",
        image: "/assets/pics/brands/hioswebcore.png",
        link: "https://github.com/thehighlandcafe/hioswebcore",
      },
      {
        name: "HiOSDesktop",
        text: "Development ceased.",
        icon: "laptop_mac",
        link: "https://github.com/aarjay123/hiosdesktop",
      },
    ],
  },
};

// The steps and points match the app's help centre, in its articles.js file
export const features = {
  title: "Features",
  intro: "Everything you can do in HiOSMobile.",
  jump: "Jump to",
  button: "Open HiOSMobile",
  link: appLinks.home,

  // points: a list of short facts    facts: pairs of words in two columns
  // inApp: buttons that open that part of HiOSMobile
  items: [
    {
      id: "home-page",
      title: "Your home page",
      text: "Live tiles turn over to show your points, bookings, offers and the weather. Tap one and it grows into its page.",
      points: [
        "Hold a tile to move it, resize it or unpin it.",
        "Tap Add to pin something new.",
        "Prefer bigger cards? Switch from tiles to the Comfortable layout.",
      ],
      image: screen("9-1"),
      alt: "The home page with live tiles",
      inApp: [
        { name: "Open your home page", link: appLinks.home },
      ],
    },
    {
      id: "eating",
      title: "Eating",
      text: "Sit down, pick your food and send the order from your phone. We'll bring it over.",
      points: [
        "Search every menu, including the Barista drinks and cakes.",
        "Tell us about any allergies before you order.",
        "Open a past order and tap Order again to get the same things.",
        "Book a table, and see whether we've confirmed it.",
        "Order food without a drink and we'll ask you to add one. You can add “nothing”, but nothing isn't free.",
      ],
      image: screen("9-4"),
      alt: "The HiCafe™ menu, with prices and buttons to add food",
      inApp: [
        { name: "Order food", link: appLinks.menu },
        { name: "Book a table", link: appLinks.bookTable },
      ],
    },
    {
      id: "staying",
      title: "Staying",
      text: "Book a room at any weB&B, from singles to families.",
      points: [
        "Choose your dates and room type, and ask for an accessible room if you need one.",
        "Check in before you arrive, and check out when you're off.",
        "Tell us when you're coming down for breakfast, and what you'd like.",
        "Change or cancel a booking yourself while it's still pending.",
      ],
      image: "/assets/pics/worsteastern/rooms/hotelroom.avif",
      alt: "A room at weB&B",
      inApp: [
        { name: "Book a room", link: appLinks.bookRoom },
        { name: "Check in", link: appLinks.checkIn },
      ],
      button: "See the rooms",
      link: "/worsteastern/rooms",
    },
    {
      id: "rewards",
      title: "HiRewards",
      text: "Everyone starts with 50 points. You earn more when you book and order in the app.",
      facts: [
        ["Ordering food", "2 points for every £1, and never fewer than 10"],
        ["Booking a table", "20 points"],
        ["Spending 100 points", "£5 off your food"],
      ],
      points: ["You can also swap points for an offer, then show it when you visit."],
      image: screen("9-5"),
      alt: "The rewards page, with a points balance and member pass",
      inApp: [
        { name: "Open HiRewards", link: appLinks.rewards },
      ],
      button: "More about HiRewards",
      link: "/hirewards",
    },
    {
      id: "member-pass",
      title: "Member pass",
      text: "Your own QR code, so we know who you are when you visit.",
      points: [
        "Shows full screen, so it's easier to scan.",
        "Lists the offers on your card underneath.",
        "Works without signal once the app is open.",
      ],
      image: screen("9-6"),
      alt: "The member pass, full screen",
      inApp: [
        { name: "Show my pass", link: appLinks.memberPass },
      ],
    },
    {
      id: "weather",
      title: "Weather",
      text: "The weather where you are, or anywhere else you choose.",
      points: [
        "The next 24 hours and the week ahead.",
        "Details such as wind, rain, sunrise and sunset.",
        "It follows where you are, unless you choose a place yourself.",
      ],
      image: screen("9-2"),
      alt: "The weather page",
      inApp: [
        { name: "See the weather", link: appLinks.weather },
      ],
    },
    {
      id: "ease-of-access",
      title: "Ease of access",
      text: "Change the text, colours and movement to suit you. The same settings are on this website.",
      points: [
        "Make text bigger or bolder, or underline links.",
        "Use high-contrast colours.",
        "Stop things sliding and turning over.",
      ],
      image: screen("9-8"),
      alt: "The ease of access settings",
      inApp: [
        { name: "Open them in the app", link: appLinks.easeOfAccess },
      ],
      button: "Try them here",
      link: "/ease-of-access",
    },
    {
      id: "account",
      title: "Your HiAccount",
      text: "One account for HiOSMobile and this website.",
      points: [
        "Add a picture, and change your name or password.",
        "Choose what syncs: your theme, home page, weather place and ease of access settings.",
        "Keep one device different from the rest if you like.",
      ],
      image: screen("9-7"),
      alt: "The profile page",
      inApp: [
        { name: "Open your profile", link: appLinks.profile },
        { name: "Choose what syncs", link: appLinks.sync },
      ],
      button: "Your HiAccount",
      link: "/account",
    },
    {
      id: "help",
      title: "Help",
      text: "Short articles you can search, with buttons that take you to the right page.",
      image: screen("9-9"),
      alt: "The help centre",
      inApp: [
        { name: "Open help", link: appLinks.help },
      ],
    },
  ],

  themes: {
    title: "Themes",
    text: "Pick a place, a flower or a plain colour, and the whole app changes to match. These are the wallpapers in HiOSMobile. Tap one to try it on this website.",
    button: "See every theme setting",
  },
};

export const install = {
  title: "Install HiOSMobile",
  intro: "There's nothing to download first. Open the app in your browser, then add it to your device.",

  why: {
    title: "Why install it?",
    text: "HiOSMobile sits with your other apps and opens in its own window. It's the same app either way, so you can just use it in your browser if you prefer.",
    points: ["You need an internet connection.", "You need a HiAccount, which you can make in the app or here."],
    image: screen("9-wide"),
    alt: "HiOSMobile on a computer",
    button: "Open HiOSMobile",
    link: appLinks.home,
  },

  start: {
    title: "New here?",
    steps: [
      "Sign up with your email address, or continue with Google.",
      "If you used your email address, tap the link we send you. Look in your spam folder if you can't see it.",
      "Open HiOSMobile and log in. You'll have 50 HiRewards points waiting.",
    ],
    button: "Create a HiAccount",
  },

  devices: [
    {
      title: "Android",
      steps: [
        "Open HiOSMobile in Chrome.",
        "Tap the three dots at the top right.",
        "Tap Add to Home screen or Install app, then follow the steps.",
      ],
    },
    {
      title: "iPhone and iPad",
      steps: [
        "Open HiOSMobile in Safari.",
        "Tap the Share button.",
        "Tap Add to Home Screen, then tap Add.",
      ],
    },
    {
      title: "Chrome or Edge on a computer",
      steps: ["Open HiOSMobile.", "Click the install icon in the address bar."],
    },
    {
      title: "Safari on a Mac",
      steps: ["Open HiOSMobile.", "Click File, then Add to Dock."],
    },
  ],
  note: "The names in the menus can be a little different in some versions of these browsers.",

  update: {
    title: "Update it",
    steps: ["In the app, go to Profile, then Updates.", "Tap Update now."],
    note: "If you can't see Updates, close the app fully and open it again.",
  },
};

// Copied from the app's src/data/whatsNew.js. Change both for each release
export const whatsNew = {
  title: "What's new",
  intro: "Version 2.3.0: a proper weather page, and more ways to make the app yours.",

  // The biggest changes, with a picture each
  main: [
    {
      title: "A new weather page",
      text: "See the next 24 hours, the week ahead, and details like wind, rain and sunset.",
      points: [
        "We fixed a bug that kept a device on the first place it found. It now checks where you are when you open the app, unless you've chosen a place yourself.",
      ],
      image: screen("9-2"),
      alt: "The new weather page",
      button: "See the weather",
      link: appLinks.weather,
    },
    {
      title: "Easier to see and use",
      text: "Make text bigger or bolder, underline links, or turn down the movement.",
      image: screen("9-8"),
      alt: "The ease of access settings",
      button: "Open ease of access",
      link: appLinks.easeOfAccess,
    },
  ],

  items: [
    {
      icon: "cloud_sync",
      name: "Choose what syncs",
      text: "Share your theme, home page, weather place and ease of access settings between devices, or keep one device different.",
    },
    {
      icon: "account_circle",
      name: "A tidier profile",
      text: "Your picture, name and account buttons have a simpler look, and every button now says what it does.",
    },
    {
      icon: "arrow_back",
      name: "A new back bar",
      text: "The bar at the top of each page now matches the rest of the app, with a clear button to go back.",
    },
  ],

  before: {
    title: "Also new in HiMaterial 9",
    items: [
      {
        icon: "grid_view",
        name: "Live tiles",
        text: "Your home page can be tiles that turn over to show your points, bookings, offers and the weather. To switch, edit your home page, tap Mode and pick compact tiles.",
      },
      {
        icon: "open_in_full",
        name: "Tiles open into pages",
        text: "Tap a tile and it grows into its page. The back button takes you home, and the page shrinks back into its tile.",
      },
      {
        icon: "drag_pan",
        name: "Easier to rearrange",
        text: "Hold any tile, then drag it where you want it. Its corner buttons resize it or unpin it.",
      },
      {
        icon: "qr_code_2",
        name: "Full-screen member pass",
        text: "A bigger code that's easier to scan, with the offers on your card underneath. It works without signal once the app is open.",
      },
      {
        icon: "award_star",
        name: "Clearer rewards",
        text: "See your points, what they're worth and which offer you could get next.",
      },
      {
        icon: "restaurant",
        name: "Simpler ordering and booking",
        text: "Ordering food, booking a table and booking a stay now share the same design.",
      },
      {
        icon: "help",
        name: "A new help centre",
        text: "Short articles you can search, with buttons that take you to the right page.",
      },
      {
        icon: "format_size",
        name: "A tidier design",
        text: "Square corners, thinner headings, and the same text and icon sizes on every page.",
      },
    ],
  },
  older: {
    title: "Older versions",
    text: "Every change to the app is listed on GitHub.",
    button: "See every change",
    link: "https://github.com/hiosmobile/app/commits/",
  },
};

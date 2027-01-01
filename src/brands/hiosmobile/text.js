// All the words on the HiOSMobile pages. HiMaterial's are in versions.js

const appLink = "https://hiosmobile.github.io/app";

export const home = {
  title: "HiOSMobile",
  intro:
    "Welcome to the greatest digital experience from The Highland Cafe™. HiOSMobile is the app for The Highland Cafe™ Enterprises.",

  open: {
    title: "Use it now",
    text: "HiOSMobile runs in your browser, and you can install it on Android, iPhone, iPad and computers. You need an internet connection and a HiAccount.",
    button: "Open HiOSMobile",
    link: appLink,
  },

  install: {
    title: "Install it",
    text: "There's nothing to download first. Your browser adds the app for you.",
    button: "How to install",
  },

  features: {
    title: "What you can do",
    items: [
      {
        icon: "restaurant",
        name: "Order food",
        text: "Order from HiCafe™, visit CafeFiesta, and check in for Breakfast.",
      },
      {
        icon: "hotel",
        name: "Book a table or a stay",
        text: "Book a table, or a stay at weB&B properties.",
      },
      {
        icon: "award_star",
        name: "Use HiRewards",
        text: "Collect points, redeem offers, and show your member pass.",
      },
      {
        icon: "palette",
        name: "Make it yours",
        text: "Arrange your home page with live tiles, and change the wallpaper and colours.",
      },
    ],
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
        text: "The older app, written in Java. No longer updated.",
        icon: "android",
        link: "https://github.com/aarjay123/harmony",
      },
      {
        name: "HiOSMobile Web",
        text: "The older web version. No longer updated.",
        image: "/assets/pics/hiosmobile/web-logo.png",
        link: "https://github.com/thehighlandcafe/hiosmobileweb",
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

export const install = {
  title: "Install HiOSMobile",
  intro: "There's nothing to download first. Open the app in your browser, then add it to your device.",
  button: "Open HiOSMobile",
  link: appLink,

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
  intro: "HiMaterial 9: a new look for the whole app, and a home page that does more.",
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
  older: {
    title: "Older versions",
    text: "Every change to the app is listed on GitHub.",
    button: "See every change",
    link: "https://github.com/hiosmobile/app/commits/",
  },
};

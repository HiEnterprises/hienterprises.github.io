// All the words on the nuggetdev page

const logo = (name) =>
  `https://thehighlandcafe.github.io/hioswebcore/assets/pics/${name}.png`;

export const home = {
  title: "nuggetdev",
  intro: "The brains behind multiple great tech experiences.",
  image: "/assets/pics/nuggetdev/backdrop.avif",

  about: {
    title: "By The Highland Cafe™",
    text: "We are a brand, by The Highland Cafe™ Enterprises, that prides itself in providing brilliant experiences across many devices.",
  },

  active: {
    title: "Active Projects",
    items: [
      {
        name: "HiOSMobile",
        text: "The main app by The Highland Cafe™, engineered by us at nuggetdev.",
        image: "/assets/pics/brands/hiosmobile.png",
        link: "/hiosmobile",
      },
      {
        name: "novaOS",
        text: "The upcoming Linux distro by nuggetdev. The simple, fun Linux distro.",
        image: "/assets/pics/nuggetdev/nuggetos.png",
        link: "https://sites.google.com/view/nuggetos",
      },
    ],
  },

  story: {
    title: "The story of HiOSMobile",
    items: [
      { name: "December 2021", text: "We start making HiOSMobile, an Android app written in Java." },
      { name: "May 2024", text: "It's rewritten, with navigation along the bottom instead of a side drawer." },
      { name: "May 2025", text: "We start making Harmony, a new app built in Flutter." },
      { name: "March 2026", text: "We start on today's HiOSMobile, completely overhauled in React." },
      { name: "April 2026", text: "Harmony is discontinued." },
      { name: "May 2026", text: "The Java app and HiOSMobileWeb are discontinued." },
    ],
  },

  harmony: {
    title: "Harmony",
    text: "Our app built in Flutter, for food, stays and HiRewards. We don't update it any more, but you can still open it and look around.",
    facts: [
      ["Started", "May 2025"],
      ["Discontinued", "April 2026"],
      ["Replaced by", "HiOSMobile"],
    ],
    image: "/assets/pics/nuggetdev/harmony-app.avif",
    alt: "Harmony on a computer",
    button: "Open Harmony",
    link: "https://thehighlandcafe.github.io/harmony/",
  },

  discontinued: {
    title: "Discontinued Projects",
    items: [
      {
        name: "HiOSMobile for Android",
        text: "Discontinued May 2026",
        image: logo("logos/logo_new"),
      },
      {
        name: "HiOSMobileWeb",
        text: "Discontinued May 2026",
        image: "/assets/pics/hiosmobile/web-logo.png",
      },
      {
        name: "Harmony",
        text: "Discontinued April 2026",
        image: "/assets/pics/nuggetdev/harmony.png",
      },
      {
        name: "HiOSDesktop",
        text: "Discontinued June 2024",
        image: logo("logos/hioslogo-new"),
      },
      {
        name: "HiOSUnified2",
        text: "Discontinued February 2024",
        image: logo("logos/logo_hiosunified2"),
      },
      {
        name: "HiOSUnified",
        text: "Discontinued February 2023",
        image: logo("logos/wenew"),
      },
      {
        name: "WorstEastern App",
        text: "Discontinued May 2022",
        image: logo("logos/we_dark"),
      },
      {
        name: "HiOS",
        text: "Discontinued March 2022",
        image: logo("logo"),
      },
    ],
  },
};

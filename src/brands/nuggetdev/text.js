// All the words on the nuggetdev page

const logo = (name) =>
  `https://thehighlandcafe.github.io/hioswebcore/assets/pics/${name}.png`;

export const home = {
  title: "nuggetdev",
  intro: "The brains behind multiple great tech experiences.",
  image: "/assets/pics/nuggetdev/backdrop.avif",

  about: {
    title: "By The Highland Cafe™",
    text: "We are a brand, by The Highland Cafe™️ Enterprises, that prides itself in providing brilliant experiences across many devices.",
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

  discontinued: {
    title: "Discontinued Projects",
    items: [
      {
        name: "HiOSMobile for Android",
        text: "Discontinued May 2025",
        image: logo("logos/logo_new"),
      },
      {
        name: "HiOSMobileWeb",
        text: "Discontinued May 2025",
        image: "/assets/pics/hiosmobile/web-logo.png",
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

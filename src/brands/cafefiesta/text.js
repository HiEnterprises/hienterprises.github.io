// All the words on the CafeFiesta™ page
import { appLinks } from "../hiosmobile/appLinks";

export const home = {
  title: "CafeFiesta™",
  intro: "Coffee, done properly. Welcome to CafeFiesta™.",
  image: "/assets/pics/cafefiesta/backdrop.avif",

  about: {
    title: "By The Highland Cafe™",
    text: "CafeFiesta is a brand new experience dedicated to the coffee lovers in all of us. What makes it even more special is that it is by The Highland Cafe™️ Enterprises.",
  },

  links: [
    {
      name: "View our menus online",
      image: "/assets/pics/hicafe/home/menu.png",
      link: "/hicafe/menu",
    },
    {
      name: "Order in the HiOSMobile app",
      image: "/assets/pics/brands/hiosmobile.png",
      link: appLinks.cafefiesta,
    },
  ],

  reviews: {
    title: "Our Brilliant Restaurant Reviews, as seen on Dougal Maps",
    items: [
      {
        stars: 1,
        text: "Weak and poor. They say 'coffee done properly' but they're lying.",
        from: "Dougal Maps",
      },
      {
        stars: 1,
        text: "CafeFiesta's specialty blend tastes like diluted disappointment in a cup.",
        from: "Dougal Maps",
      },
      {
        stars: 1,
        text: "There's only one 'fiesta' at CafeFiesta—the celebration of overpriced mediocrity.",
        from: "Dougal Maps",
      },
      {
        stars: 1,
        text: "CafeFiesta: Consistently burning beans and calling it 'done properly'.",
        from: "Dougal Maps",
      },
      {
        stars: 1,
        text: "CafeFiesta's true motto: 'Coffee, now served with a side of regret.'",
        from: "Dougal Maps",
      },
    ],
  },
};

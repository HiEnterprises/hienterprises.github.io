// Every brand, in one list. The home page shows them as tiles, and the brands
// page shows them with their text. Change a brand here and both pages update.
//
// link: a page on this site ("/hicafe") or another website ("https://...")
// image: a square picture in the public folder

export const brandGroups = [
  {
    title: "Food & shopping",
    brands: [
      {
        name: "The Highland Cafe™",
        text: "Our main restaurant brand, the food brand you know and love!",
        image: "/assets/pics/brands/hicafe.png",
        link: "/hicafe",
      },
      {
        name: "HYPED",
        text: "Elevated energy cafe, nightclub, and restaurant.",
        image: "/assets/pics/hyped/hyped.png",
        link: "/hyped",
      },
      {
        name: "CafeFiesta™",
        text: "This is our coffee-focused brand!",
        image: "/assets/pics/brands/cafefiesta.png",
        link: "/cafefiesta",
      },
      {
        name: "FoodHall™",
        text: "Our supermarkets. Massive in British, Massive in Quality.",
        image: "/assets/pics/brands/foodhall.png",
        link: "https://sites.google.com/view/hifoodhall",
      },
      {
        name: "HiRewards",
        text: "This is our amazing rewards programme!",
        image: "/assets/pics/brands/rewards.png",
        link: "https://sites.google.com/view/hirewards",
      },
      {
        name: "HiCard",
        text: "This is our amazing rewards programme and card!",
        image: "/assets/pics/brands/rewards.png",
        link: "/hicard",
      },
      {
        name: "Highland Cola™",
        text: "This is our company that makes sodas and more!",
        image: "/assets/pics/brands/hicola.png",
        link: "https://sites.google.com/view/highlandcola",
      },
    ],
  },
  {
    title: "Hotels & accommodation",
    brands: [
      {
        name: "weB&B",
        text: "This is the best hotel experience from The Highland Cafe™!",
        image: "/assets/pics/brands/worsteastern.png",
        link: "/worsteastern",
      },
    ],
  },
  {
    title: "Technology",
    brands: [
      {
        name: "HiOSMobile",
        text: "The app for The Highland Cafe™ Enterprises.",
        image: "/assets/pics/brands/hiosmobile.png",
        link: "/hiosmobile",
      },
      {
        name: "nuggetdev",
        text: "The brains behind our tech experiences.",
        image: "/assets/pics/nuggetdev/nuggetdev.png",
        link: "/nuggetdev",
      },
      {
        name: "HiTech",
        text: "This is our technology brand, the best ever tech to improve your life!",
        image: "/assets/pics/brands/hitech.png",
        link: "/hitech",
      },
      {
        name: "HiOSCore",
        text: "Discontinued. This is the software that formerly powered all our app experiences!",
        image: "/assets/pics/brands/hioswebcore.png",
        link: "https://hiosbythc.home.blog",
      },
    ],
  },
  {
    title: "Politics",
    brands: [
      {
        name: "HiParty™",
        text: "Our brilliant political party. Your Priorities, Our Mission.",
        image: "/assets/pics/brands/hiparty.png",
        link: "https://sites.google.com/view/thehighlandparty",
      },
    ],
  },
];

export const allBrands = brandGroups.flatMap((group) => group.brands);

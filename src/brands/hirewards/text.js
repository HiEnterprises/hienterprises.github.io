// All the words on the HiRewards pages.
// The points and steps match HiOSMobile's help centre, in its articles.js file

const rewardsInApp = "https://hiosmobile.github.io/app/#/hirewards";
const screen = (name) => `/assets/pics/hiosmobile/himaterial/${name}.avif`;

export const home = {
  title: "HiRewards",
  intro:
    "The more money you spend at our brands, the more money we make, and eventually the more money you save. Time to dig deep in that wallet of yours.",

  about: {
    title: "Our rewards programme",
    text: "Collect points when you order food or book a table, then use them for money off and offers. It's all in HiOSMobile, and it's free to join.",
    facts: [
      ["When you join", "50 points"],
      ["Ordering food", "2 points for every £1"],
      ["Booking a table", "20 points"],
      ["100 points", "£5 off your food"],
    ],
    image: screen("9-5"),
    alt: "The rewards page in HiOSMobile, with a points balance and member pass",
    button: "Open HiRewards",
    link: rewardsInApp,
  },
  join: "Create a HiAccount",

  how: {
    title: "What you get",
    items: [
      {
        icon: "stars",
        name: "Points",
        text: "They're added as soon as you send an order or a booking in the app.",
      },
      {
        icon: "restaurant",
        name: "Money off food",
        text: "Use 100 points in your basket to take £5 off.",
      },
      {
        icon: "local_activity",
        name: "Offers",
        text: "Swap points for an offer, then claim it when you visit.",
      },
      {
        icon: "qr_code_2",
        name: "A member pass",
        text: "Your own QR code, so we know who you are.",
      },
    ],
  },

  more: {
    title: "Find out more",
    items: [
      {
        icon: "stars",
        name: "Points",
        text: "How to earn them, and what they're worth.",
        link: "/hirewards/points",
      },
      {
        icon: "mobile",
        name: "How to use it",
        text: "Join, spend points and use offers in HiOSMobile.",
        link: "/hirewards/app",
      },
    ],
  },
};

export const points = {
  title: "Points",
  intro: "How to earn them, and what they're worth.",

  earn: {
    title: "Earning points",
    facts: [
      ["Joining", "50 points"],
      ["Ordering food", "2 points for every £1"],
      ["The fewest you'll get for an order", "10 points"],
      ["Booking a table", "20 points"],
    ],
    text: "Order and book in HiOSMobile while you're logged in, and your points are added by themselves.",
  },

  spend: {
    title: "Spending points",
    facts: [
      ["Cost", "100 points"],
      ["What you get", "£5 off your food"],
      ["Smallest order", "£5"],
      ["How often", "Once per order"],
    ],
    text: "You still earn points on what's left to pay.",
  },

  examples: {
    title: "What you'd earn",
    items: [
      { name: "A £4 order", text: "10 points, because that's the fewest you can get." },
      { name: "A £20 order", text: "40 points." },
      { name: "A £20 order with £5 off", text: "30 points, for the £15 left to pay." },
      { name: "A £50 order", text: "100 points, which is £5 off your next one." },
    ],
  },

  offers: {
    title: "Offers",
    text: "Each offer says how many points it costs and when it ends. They change, so look in the app to see what's on.",
    points: [
      "You can use each offer once.",
      "It stays on your card for 24 hours, or until the offer ends if that's sooner.",
      "Add it on the day you want to use it.",
    ],
    image: screen("9-6"),
    alt: "The member pass in HiOSMobile, full screen",
    button: "See the offers",
    link: rewardsInApp,
  },
};

export const app = {
  title: "How to use it",
  intro: "HiRewards is part of HiOSMobile. There's no separate app or card.",
  jump: "Jump to",

  // steps: done in order    points: a list of short facts
  items: [
    {
      id: "join",
      title: "Join",
      text: "If you have a HiAccount, you're already in.",
      steps: [
        "Create a HiAccount, here or in HiOSMobile.",
        "If you used your email address, tap the link we send you.",
        "Open HiOSMobile, log in and go to Rewards. Your first 50 points are there.",
      ],
      image: screen("9-5"),
      alt: "The rewards page in HiOSMobile",
      button: "Create a HiAccount",
      link: "/signup",
    },
    {
      id: "spend",
      title: "Get £5 off your food",
      text: "You need 100 points and at least £5 of food.",
      steps: [
        "Go to Eat, then The Highland Cafe™, and fill your basket.",
        "In the basket, tick Use 100 points for £5 off.",
        "Check the new total, then send your order.",
      ],
      image: screen("9-4"),
      alt: "The Highland Cafe™ menu in HiOSMobile",
      button: "Open the menu",
      link: "https://hiosmobile.github.io/app/#/restaurant/hicafe",
    },
    {
      id: "offers",
      title: "Use an offer",
      text: "Swap your points for it, then show it when you visit.",
      steps: [
        "Go to Rewards and look through the active offers.",
        "Tap Add to card on the one you want, then confirm.",
        "Show us your member pass. The offer is listed on it.",
      ],
      image: screen("9-6"),
      alt: "The member pass, full screen",
      button: "See the offers",
      link: rewardsInApp,
    },
    {
      id: "home-page",
      title: "Keep it on your home page",
      text: "Pin your points, offers and member pass, so you can see them when you open the app.",
      points: [
        "The points tile turns over to show what they're worth.",
        "The offers tile shows what you can get.",
        "Tap the member pass and it opens full screen, ready to scan.",
      ],
      image: screen("9-1"),
      alt: "The HiOSMobile home page, with live tiles",
      button: "More about HiOSMobile",
      link: "/hiosmobile/features",
    },
  ],

  questions: {
    id: "questions",
    title: "Questions",
    items: [
      {
        name: "Do I have to install the app?",
        text: "No. HiOSMobile works in your browser too, with the same points.",
      },
      {
        name: "Do I get points for staying at weB&B?",
        text: "Not at the moment. You get them for ordering food and booking tables.",
      },
      {
        name: "Can I take £10 off with 200 points?",
        text: "Not in one order. It's £5 off each time, so save the rest for your next one.",
      },
      {
        name: "Does my pass work without signal?",
        text: "Yes, as long as the app is already open.",
      },
    ],
  },
};

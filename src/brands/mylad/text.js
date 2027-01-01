// All the words on the MyLad pages. The bad spelling is on purpose!

export const links = [
  { to: "/mylad", label: "HOME" },
  { to: "/mylad/myphones", label: "MyPhone Ranges" },
  { to: "/mylad/mylad-ranges", label: "MyLad Ranges" },
  { to: "/mylad/mytv-ranges", label: "MyTV Ranges" },
  { to: "/mylad/mytendo-ranges", label: "MyTendo Ranges" },
  { to: "/mylad/about", label: "ABOUT" },
  { to: "/", label: "← HiEnterprises" },
];

export const modes = {
  text: "you wanting eassiers to see in night light modes? click bustons below :)",
  dark: "mode darcs",
  light: "mode lihts",
};

export const copyright = "Copyright (c) MyLad Gurgland Inc. 2020. All Rights Reserved.";

export const home = {
  title: "welcometo mylad-gurgland.net , place where you buys good qualities tech !",
  office:
    "Our head offices situateds in Gurgville, place in Gurgland. You see can image below image down there:->",
  boss: "Our CEO his name is John Smith see image of below his now:",
  products: [
    "The right products are designed to be beautiful.",
    "If do you wanting findings about more our of product? Clicks button above below :)",
  ],
  game: {
    title: "🕹️ Play MyLad Retro Snake Game!",
    text: "Try out our brand new, fully interactive game page!",
    button: "PLAY GAME",
  },
};

// The lists of products. An item can have an image and a link
export const ranges = {
  myphones: {
    title: "MyPhones ranges",
    text: "*CLICKINGS* See plase MyPhone items model in screens belows;",
    items: [
      {
        name: "MyPhone E",
        image: "/assets/pics/mylad/myphonee.avif",
        button: "MyPhone E",
        link: "/mylad/myphone-e",
      },
      {
        name: "MyPhone",
        image: "/assets/pics/mylad/myphone.avif",
        button: "MyPhone",
        link: "/mylad/myphone-detail",
      },
    ],
  },
  mylads: {
    title: "MyLad ranges",
    text: "*CLIC * plaes experience MyLad to trhe Max with dese wonerful product elbow;",
    items: [
      { name: "MyLad 2.0D", button: "MyLad 2.0D Details", link: "/mylad/about" },
      { name: "MyLad 2.0E", button: "MyLad 2.0E Details", link: "/mylad/about" },
      {
        name: "MyLad 2.0E kid edition tablet game app fun pigeon",
        button: "MyLad Kid Edition Details",
        link: "/mylad/about",
      },
    ],
  },
  mytv: {
    title: "MyTV Ranges",
    text: "This section is under construction. Check back in a moment for amazing television ranges from MyLad!",
    items: [],
  },
  mytendo: {
    title: "MyTendo Ranges",
    text: "Under construction. The next-generation gaming products by MyLad are coming soon.",
    items: [],
  },
};

// video: the end of its YouTube link
export const products = {
  myphone: { title: "MyPhone", price: "£136.73", video: "mL6l87z3E7g" },
  myphoneE: { title: "MyPhone E", price: "£136.73", video: "Jfb3JyUKggI" },
};

export const about = {
  title: "About MyLad Incorporated",
  text: [
    "MyLad is the leading designer of budget tech in Gurgland, providing custom smart products since 2013.",
    "CEO: John Smith | HQ: Gurgville, Gurgland",
  ],
};

export const checkout = {
  title: "mylad-gurgland.net Product purchase websagesite",
  copyright:
    "copyright (c) 2013 MyLad Incorporated. All Rights Reserved. all word like MyTV MyLad etc are all intelectial propertie of MyLad Inc.",
  copyrightChinese:
    "版权所有（c）2013 MyLad Incorporated。 版权所有。 MyTV MyLad等所有词语都是MyLad Inc.的知识产权。",

  redirect:
    "You will now be redirected in 3 seconds to our product purchasing website operated by MyLad to purchase this product.",

  form: {
    text: "hi please put email phone fax card detail address and date of birth in form to to purchase [product from mylad-gurgland.net websiteform",
    product: "PLEASE TYPE NAME OF PRODUCT YOU BUY --->:*",
    name: "NAME: in FUL*",
    // These boxes can't be typed in, so nobody puts real details in a joke form
    locked: [
      "Email:*",
      "phone:*",
      "fAx:[optionla]:",
      "credit card no xxxx xxxx xxxx xxxx:*",
      "expreiey date xx/yy:*",
      "security no xxx:*",
      "date of birtfh *",
      "ADDRESS*:",
    ],
    lockedText: "not needed",
    button: "CONFIRM",
  },

  confirm: {
    text: "YOU ABOUT TO PAY €money for {PRODUCT}. WOULD YOU LIEK TO CONTINUE.",
    buttons: ["YES", "YES"],
  },

  thanks: {
    text: "thank .! you pay forproduct from HiTech webite. you get e -mail wthin the next 10 hors for resit.product now be delivgered to your door within 12 month.!",
    button: "🛖Home",
  },
};

export const snake = {
  title: "MyLad Retro Snake Game",
  help: "Use Arrow keys or W/A/S/D to play, or the buttons on a phone. Eat the red apples to score points!",
};

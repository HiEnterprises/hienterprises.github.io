// All the words on the HiTech pages

const product = (name) => `/assets/pics/hitech/products/${name}.avif`;

export const home = {
  title: "HiTech",
  intro: "Welcome to something special. Welcome to HiTech.",
  banner: {
    image: "/assets/pics/hitech/homebanner.avif",
    button: "Explore computers",
    link: "/hitech/computers",
  },
  categories: {
    title: "Product Categories",
    text: "We sell tonnes of quality tech products, both by HiTech and MyLad, from a variety of different categories. Pick a category from below to explore more.",
    items: [
      { name: "Phones", image: product("myphoneai"), link: "/hitech/phones" },
      { name: "Tablets", image: product("tablets"), link: "/hitech/tablets" },
      { name: "Consoles", image: product("mytendo-sd"), link: "/hitech/consoles" },
      { name: "Computers", image: product("himicpro"), link: "/hitech/computers" },
      { name: "TVs", image: product("hitv"), link: "/hitech/televisions" },
      { name: "MyLad's website", image: "/assets/pics/mylad/logo.png", link: "/mylad" },
    ],
  },
  headquarters: {
    title: "Our headquarters in Birmingham",
    image: "/assets/pics/hitech/hq.avif",
  },
};

const motto =
  "we love to make products that inspire creative and help people keep productive.";

export const phones = {
  title: "Phones",
  intro: "The most innovative phones on the planet. Developed by HiTech and MyLad.",
  about: {
    title: "Phones by MyLad",
    text: "We sell every phone MyLad has ever released. And their phones are STUNNING. Take a look below.",
  },
  buy: "Buy now",

  // video: the end of its YouTube link
  items: [
    {
      name: "MyPhone AI",
      text: [
        "Introducing the all-new MyPhone AI, with MyLad AI and MyLad AI OS built in.",
        motto,
      ],
      image: product("myphoneai"),
      video: "mAq1KEDIQ5E",
      details: [
        ["Runs", "MyLad AI OS 16 ✨"],
        ["Released", "February 2026"],
        ["Manufactured in", "China"],
      ],
    },
    {
      name: "XPhone",
      text: [
        "The new XPhone by MyLad, geared towards those of you who are MASSIVE fans of the works of Elon. This phone is primarily designed to be focused around using X formerly Twitter on a daily basis.",
        motto,
      ],
      image: product("xphone"),
      video: "D1pWwYykcqA",
      details: [
        ["Runs", "MyLadOS 15 X Edition"],
        ["Released", "October 2025"],
        ["Manufactured in", "China"],
      ],
    },
    {
      name: "MyPhone 2.0E",
      text: [
        "Our Best Ever Smartphone. At Our Best Ever Price.",
        "Designed by MyLad, hand crafted by our professionals.",
        motto,
      ],
      image: product("myphone2e"),
      video: "yJFmL5Ur7AU",
      details: [
        ["Runs", "MyLadOS 3.1"],
        ["Released", "December 2022"],
        ["Manufactured in", "China"],
      ],
    },
    {
      name: "MyPhone 2.0",
      text: [
        "Our Best Ever Smartphone.",
        "Designed by MyLad, hand crafted by our professionals.",
        motto,
        "**FACES BOOKS CERTIFIED**",
      ],
      image: product("myphone2"),
      video: "JmPv0LmlmuM",
      details: [
        ["Runs", "MyLadOS 3.0"],
        ["Released", "April 2022"],
        ["Manufactured in", "China"],
      ],
    },
    {
      name: "MyPhone E",
      text: [
        "Our First Smartphone, But On A Budget.",
        "Designed by MyLad, hand crafted by our professionals.",
        motto,
      ],
      image: product("myphonee"),
      video: "Jfb3JyUKggI",
      details: [
        ["Runs", "MyLadOS 2.5"],
        ["Released", "June 2021"],
        ["Manufactured in", "China"],
      ],
    },
    {
      name: "MyPhone",
      text: [
        "Our First Smartphone.",
        "Designed by MyLad, hand crafted by our professionals.",
        motto,
      ],
      image: product("myphone"),
      video: "mL6l87z3E7g",
      details: [
        ["Runs", "MyLadOS 2.2"],
        ["Released", "April 2021"],
        ["Manufactured in", "China"],
      ],
    },
  ],
};

// Pages with nothing for sale yet. The names are the ends of their addresses
export const comingSoon = {
  tablets: {
    title: "Tablets",
    intro: "Check back soon for the latest Tablets by HiTech.",
    image: product("tablets"),
  },
  consoles: {
    title: "Consoles",
    intro: "Check back soon for the latest gaming consoles.",
    image: product("mytendo-sd"),
  },
  computers: {
    title: "Computers",
    intro: "Check back soon for the latest computing power by HiTech.",
    image: product("himicpro"),
  },
  televisions: {
    title: "Televisions",
    intro: "Check back soon for the latest high definition TVs.",
    image: product("hitv"),
  },
};

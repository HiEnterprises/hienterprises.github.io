// The HiMaterial page: its words, and every version from newest to oldest.
// To add a version, copy a block to the top of the list and change it.
// text: one paragraph per line    points: extra boxes    pictures: screenshots
// wide: one wide screenshot        link: a button

const pic = (name) => `/assets/pics/hiosmobile/himaterial/${name}.avif`;

export const himaterial = {
  title: "HiMaterial",
  intro: "Welcome to the future of UX. Welcome to HiMaterial.",

  about: {
    title: "What is HiMaterial?",
    text: "HiMaterial is the core design philosophy for every app by The Highland Cafe™️ Enterprises. Inspired loosely by Google's Material Design v3, we strive to create and communicate a pleasant and visually appealing experience to all our customers when they use our apps and software experiences.",
  },

  source: {
    button: "HiMaterial source code",
    link: "https://github.com/hiosmobile/app",
  },
};

export const versions = [
  {
    number: "9",
    text: [
      "HiMaterial 9 is a new look for the whole app, with live tiles on the home page that open into their pages.",
      "It has square corners, thinner headings, and the same text and icon sizes on every page. This website uses it too.",
    ],
    pictures: [
      { image: pic("9-1"), name: "Home page with live tiles" },
      { image: pic("9-2"), name: "New weather page" },
      { image: pic("9-3"), name: "Eat page" },
      { image: pic("9-4"), name: "HiCafe™ menu" },
      { image: pic("9-5"), name: "Rewards page" },
      { image: pic("9-6"), name: "Full-screen member pass" },
      { image: pic("9-7"), name: "Profile page" },
      { image: pic("9-8"), name: "Ease of access settings" },
      { image: pic("9-9"), name: "New help centre" },
    ],
    wide: {
      image: pic("9-wide"),
      caption: "The home page on a wide screen, such as a tablet or desktop.",
    },
  },
  {
    number: "8",
    text: [
      "HiMaterial 8 made all the colour schemes more vibrant. It also came with a new Themes page, a new help centre, and a floating button for customising the home page.",
      "Headings became lowercase and lighter. The buttons in the bottom bar were joined together, with your profile picture beside them.",
    ],
    pictures: [
      { image: pic("8-1"), name: "Home page" },
      { image: pic("8-2"), name: "Weather popup" },
      { image: pic("8-3"), name: "Eat page" },
      { image: pic("8-4"), name: "Booking a room" },
      { image: pic("8-5"), name: "Rewards page" },
      { image: pic("8-6"), name: "Profile page" },
      { image: pic("8-7"), name: "New Themes page" },
      { image: pic("8-8"), name: "New help centre" },
    ],
  },
  {
    number: "7",
    text: [
      "HiMaterial 7 was a huge refinement built on top of HiMaterial 6's overhaul. We began to build this design update on the last version of the older HiOSWebCore html/css/js codebase, but we completed the new design after building the brand-new app from scratch in ReactJS. This update brings back the card and element joins that were present in previous HiMaterial versions, and gives us the technical freedom to look backward to move forward.",
      "HiMaterial 7 is deeply nostalgic, heavily drawing on the DNA of the classic versions that came before it to build a unified design system that feels both incredibly modern and comforting to anyone who has followed the journey since the beginning.",
    ],
    points: [
      {
        name: 'The Return of the "Joins"',
        text: "Deliberately rediscovering the structural security of HiMaterial 3 and HiMaterial 5, elements now feel anchored together. Deeply nested component joins seal modules like weather and reward trackers inside single parent cards, while individual actions are fused into smooth, continuous capsule lists.",
      },
      {
        name: "The Reimagined Legacy Backdrop",
        text: "The scenic Montenegrin Lake environment that users fell in love with in HiMaterial 2 makes a sweeping return. It now acts as a beautifully integrated, layered canvas that interacts natively with dark and light modes.",
      },
      {
        name: "Matured Brand Colourways",
        text: "The distinct green theme for accommodations originally introduced in HiMaterial 5.1 is back. It is now elegantly restrained, acting as a functional visual anchor inside the headers of joined booking modules.",
      },
      {
        name: "Layout Alignment & Controls",
        text: "The prominent left-aligned headings and native action buttons that defined our bridge to Material Design 3 in HiMaterial 5 remain the unwavering foundation. Meanwhile, the bottom-docked navigation from HiMaterial 5.2 has matured to effortlessly transform into a top tab bar on wider screens.",
      },
    ],
    pictures: [
      { image: pic("7-1"), name: "Welcome/Home page" },
      { image: pic("7-2"), name: "An expanded widget popup" },
      { image: pic("7-3"), name: "Updated Restaurant page" },
      { image: pic("7-4"), name: "Updated Hotel page" },
      { image: pic("7-5"), name: "Brand new HiRewards page" },
      { image: pic("7-6"), name: "Bottom sheet popup to access Settings and Help" },
      { image: pic("7-7"), name: "Re-developed Settings page with accounts center" },
      {
        image: pic("7-8"),
        name: "Re-designed Appearance settings with more customisation options",
      },
      { image: pic("7-9"), name: "Updated Help Center" },
    ],
    wide: {
      image: pic("7-10"),
      caption:
        "Re-designed navigation for wide-screen devices (like tablets or desktops), replacing the previous side rail.",
    },
  },
  {
    number: "6",
    text: [
      "HiMaterial 6 was a massive overhaul of HiOSMobile's design language; HiMaterial 6 was designed with inspiration taken from Google's leaked upcoming Material 3 Expressive design, and HiMaterial 2.",
      "HiMaterial 6 had all of the refinements made in all of version 5's updates, but with the added design changes of 6.",
      "This update re-introduced the concept to HiOSCore of a background image with blurred cards, which were last present in HiMaterial 2. There are a list of pre-defined wallpapers, but users can upload their own.",
      "The font was also changed back to Outfit, and every component was converted to Bootstrap (from v5.3).",
    ],
    pictures: [
      { image: pic("6-1"), name: "Welcome/Home page" },
      { image: pic("6-2"), name: "A top-level page" },
      { image: pic("6-3"), name: "A sub-page" },
      { image: pic("6-4"), name: "Updated Hotel page" },
      { image: pic("6-5"), name: "New appearance settings for changing background" },
      { image: pic("6-6"), name: "Pre-defined background options" },
    ],
  },
  {
    number: "5.2",
    text: [
      "HiMaterial 5.2 was another minor, but meaningful design language update. We decided to change the bottom navigation bar to be docked to the bottom, but rounded at each corner, to give a more visually pleasing feeling. We also did this because the system navigation bar was black, which didn't look very good with the white floating nav bar in light mode.",
      "We also changed the font family of the app and HiOSWebCore to SUSE from Outfit, to make it in line with all of The Highland Cafe™️ Enterprises' other projects.",
      "We have also updated some design elements such as the bottom 'More' flyout in HiOSMobile Lite to match its Android app counterpart.",
    ],
    pictures: [
      { image: pic("5.2-1"), name: "Welcome/Home page" },
      { image: pic("5.2-2"), name: "Updated Restaurant page" },
      { image: pic("5.2-3"), name: "Updated Hotel page" },
      { image: pic("5.2-4"), name: "Updated Room Key" },
      { image: pic("5.2-5"), name: "Modernised Settings page" },
      { image: pic("5.2-6"), name: "Modernised Help Center" },
      { image: pic("5.2-7"), name: "HiOSMobile Lite - Updated 'More' menu design" },
      { image: pic("5.2-8"), name: "HiOSMobile Lite - Updated Settings page design" },
    ],
  },
  {
    number: "5.1",
    text: [
      "HiMaterial 5.1 was more of a minor update based on HiMaterial 5, with minor but welcome improvements and tweaks to the overall design language. With this design update, we have made tweaks such as changing the new Dashboard screen back to the original Homescreen, changing the button designs, applying custom colours to specific brand pages such as weB&B (formerly WorstEastern) where we changed the theme to green to match the brand's colour scheme, streamlined the HiMaterial CSS files, making all the corners more rounded, and making the design more accessible.",
    ],
    pictures: [
      { image: pic("5.1-1"), name: "Welcome/Home page" },
      { image: pic("5.1-2"), name: "Restaurant page with overhauled buttons" },
      { image: pic("5.1-3"), name: "Hotel page with new colour scheme" },
      { image: pic("5.1-4"), name: "Room Key with more rounded corners" },
    ],
  },
  {
    number: "5",
    text: [
      "HiMaterial 5 was a huge update that bridged the gap between Google's Material Design v3, and the HiOSMobile app design. With this new HiMaterial 5 design, it came with the new top navigation back buttons, and the left-aligned titles. This update also brought the new high-quality native buttons, and departs from the png navigation buttons at the bottom and top.",
      "We also changed some of our design elements recently to better match the Material 3 guidelines, and we made the CSS design files more streamlined with variables defining colours rather than defining them over and over again for every element. Around the time of creating this iteration of HiMaterial, we also created native Settings, Help Center, and feedback pages.",
      "We went through a few different fonts with this design, such as Cantarell and Prompt, but we settled on Outfit since it fitted the rest of the The Highland Cafe™️ Enterprises' design philosophy at the time.",
    ],
    pictures: [1, 2, 3, 4, 5, 6].map((n) => ({
      image: pic(`5-${n}`),
      name: `HiMaterial 5, screen ${n}`,
    })),
  },
  {
    number: "4",
    text: [
      "HiMaterial 4 had less major design updates, and was a very welcome refinement based on user feedback on HiMaterial 3. This update included a fully light light-mode, and a fully dark dark-mode.",
    ],
    pictures: [1, 2, 3].map((n) => ({
      image: pic(`4-${n}`),
      name: `HiMaterial 4, screen ${n}`,
    })),
    wide: { image: pic("hiosunified2"), caption: "HiOSUnified2" },
  },
  {
    number: "3",
    text: [
      "HiMaterial 3 was a game changing update to the design language of HiOSMobile. This included the debut of the HiOSMobile dark theme, along with the first opaque card-focused design, that made the app look properly professional for the first time.",
      "Wanting to test out HiMaterial 3? Try the legacy version of HiOSMobileWeb!",
    ],
    pictures: [1, 2].map((n) => ({
      image: pic(`3-${n}`),
      name: `HiMaterial 3, screen ${n}`,
    })),
    link: {
      name: "HiOSMobileWeb with HiMaterial 3",
      to: "https://aarjay123.github.io/hiosmobileweb",
    },
  },
  {
    number: "2",
    text: [
      "HiMaterial 2 was the second iteration of our main design language; HiMaterial 2 debuted on HiOSMobile version 1.2, and the new HiOSUnified software.",
    ],
    pictures: [{ image: pic("2"), name: "HiOSMobile 1.2" }],
    wide: { image: pic("hiosunified"), caption: "HiOSUnified" },
  },
  {
    number: "1",
    text: [
      "HiMaterial 1 was released in December 2021 and was the first version of our new HiMaterial design language that replaced HiOSUX, which was used on the first version of HiOSDesktop.",
    ],
    pictures: [{ image: pic("1"), name: "HiMaterial 1" }],
  },
];

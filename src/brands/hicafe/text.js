// All the words on The Highland Cafe™ pages.
// The staff's replies to the reviews are spelt badly on purpose
import { appLinks } from "../hiosmobile/appLinks";

export const reviews = {
  title: "Reviews",
  intro: "Take a look below at some of our amazing reviews!",
  items: [
    {
      stars: 1,
      text: "My chicken was raw, almost got salmonella, will not be visiting again",
      from: "Dougal Maps",
      reply:
        "i can asure you we kook chicken's to prefect temprature so It must be some thing you aet some were eles. NB",
    },
    {
      stars: 1,
      text: "The staff were rude and they overcharged me",
      from: "Dougal Maps",
      reply: "we had good mannerizmz so i dont know what yoy are taking about. BC",
    },
    {
      stars: 1,
      text: "I didn't get served, so I just left",
      from: "Dougal Maps",
      reply:
        "soz we like very buzy on dat dae so liek yeah. we dont like wantn peoples like like youse comin' so yeah. JB",
    },
    {
      stars: 1,
      text: "Simply awful",
      from: "Dougal Maps",
      reply: "You are looking in a mirror for definite. SH",
    },
    {
      stars: 1,
      text: "One of the staff got hit in the head with a pan, will not be risking my life again",
      from: "Dougal Maps",
      reply: "YOU ARE A DUMB WE NOT EVER WANT TO SEE YOU EVER AGAIN IN OUR RESTRANT THANKS PR",
    },
    {
      stars: 1,
      text: "I got screamed at by this guy called Patrick. I almost had a heart attack as I am 97. DO NOT COME HERE!",
      from: "Dougal Maps",
      reply: "go back to you old fokes home you noob NB",
    },
    {
      stars: 1,
      text: "My daughter got severe salmonella from the kids' chamomile ice cream; the customer support was useless so don't expect compensation",
      from: "Dougal Maps",
      reply:
        "we keep our ices in the frij so they are nice and cold so no samonela, no were near chicken. BC",
    },
    {
      stars: 1,
      text: "A full-on scam show they're running down in Birmingham",
      from: "Dougal Maps",
      reply:
        "WE ARE LEGIT BUSNESS ASK ANYONE LIKE DE-ADVERTISEMENT COMPANIE RAINBOW OR NUGGETOS WE LEGIT ALRIGHT?!! PR",
    },
  ],
  longest: {
    stars: 1,
    text: "We came here after a long flight from Alicante and we arrived at around 23:00. We were carrying quite a few bags and when we came into the hotel reception we were greeted by a strong smell of cigarette smoke. I read a few other reviews saying that the fire alarm went off, so I'm guessing it went off due to someone smoking in the reception area. We were also greeted by a small sign telling us that the reception had been permanently moved to the bar next door. How annoying! That meant we had to walk back out of the reception and go over to the bar next door in the cold and the dark. The room was nice and clean and they had put in an extra single bed for us which was nice. In the morning, we went over to the bar next door for continental breakfast and a cooked breakfast. It was nice, but the pancakes weren't freshly made to order, probably just packet pancakes put in the microwave. The full English breakfast wasn't the best. The bacon was hard and very very salty. They only gave us a cup of tea instead of a pot of tea, which wasn't great. I would rate it 2 stars but the cigarette smoke smell in the entrance room wasn't nice.",
    from: "Dougal Maps",
    reply:
      "soz i like had like been having a like ciggaret in like the recepsion yester like day morning so like yeah JB",
  },
};

export const home = {
  title: "The Highland Cafe™",
  intro: "Welcome to the greatest restaurant experience ever. Welcome to The Highland Cafe™.",
  image: "/assets/pics/hicafe/contact-us/restaurant.avif",

  options: {
    title: "Options",
    items: [
      {
        name: "View our menus online",
        image: "/assets/pics/hicafe/home/menu.png",
        link: "/hicafe/menu",
      },
      {
        name: "Order in the HiOSMobile app",
        image: "/assets/pics/brands/hiosmobile.png",
        link: appLinks.menu,
      },
      {
        name: "Chef",
        image: "/assets/pics/hicafe/chef/chef1.avif",
        link: "/hicafe/chef",
      },
      {
        name: "Contact us",
        icon: "call",
        link: "/hicafe/contact-us",
      },
    ],
  },

  reviews: {
    title: "Our Brilliant Restaurant Reviews, as seen on Dougal Maps",
    howMany: 5,
    button: "More Great Reviews!",
  },
};

export const menu = {
  title: "Our Menu",
  intro: "View our menus below.",
  button: "Open the menu folder",
  link: "https://www.dropbox.com/scl/fo/7gmlnnjcau1np91ee83ht/AJN5i_THAIhHAoMVKqtVZ_s?rlkey=33w724yp3xqnocswhk5o2xwqx&e=1&st=4zyb42da&dl=0",
  app: {
    title: "Order in the app",
    text: "You can also see the menu and order food in HiOSMobile.",
    button: "Order food",
    link: appLinks.menu,
  },
};

export const barista = {
  title: "Barista",
  intro: "Welcome to the best ever coffee experience. Welcome to Barista @ The Highland Cafe™.",
  image: "/assets/pics/hicafe/barista/1.avif",
  about: {
    title: "What is Barista?",
    text: [
      "Barista by The Highland Cafe™ is not just a reinvention of how coffee is to be experienced -- it is the world's best coffee experience ever. Every adult in the UK has probably had coffee at least once in their lifetimes. Regardless of where or when you had it, you experienced it wrong.",
      "We fix that by offering coffee done properly. Our coffee is sourced from wonderful places all across the southern hemisphere, ranging from Somalia all the way to Ethiopia and Burma!! They know how to grow coffee right. Every other coffee comes from the EU which is wrong, coffee needs to come from a place like where we get ours from. That's our HiCafe Brexit Promise (TM) -- 100% produce, never from the EU.",
      "Furthermore, a lot of coffee shops grind their coffee on their premises -- this is bad. The coffee usually goes stale if it is kept in their full bean form until ground. We get our coffee pre-ground to mitigate these big issues. That's why our Brexit promise matters the most. If we got beans from the EU they would be stale but since we get our pre ground coffee from Africa it is very fresh you will not believe how fresh it would be !",
    ],
  },
};

export const chef = {
  title: "Chef",
  intro: "Our philosophy: our chefs are artists.",
  items: [
    {
      title: "They create the most wonderful food ever known to people.",
      text: "Enjoy the full on experience when visiting us.",
      image: "/assets/pics/hicafe/chef/chef1.avif",
      caption: "Our chefs are artists.",
    },
    {
      title: "We mostly make British food.",
      image: "/assets/pics/hicafe/chef/chef2.avif",
      caption: "Cooking the BBQ",
    },
    {
      title:
        "Who else works in the kitchen? Tell your viewers more about the chef's team. What does the cooking process look like?",
      text: "All our staff.",
      image: "/assets/pics/hicafe/chef/chef3.avif",
      caption: "Cooking the bread",
    },
  ],
};

export const contact = {
  title: "Contact Us",
  map: {
    title: "Our Location",
    link: "https://maps.google.com/maps?width=520&height=400&hl=en&q=%20Birmingham%20UK+()&t=p&z=10&ie=UTF8&iwloc=B&output=embed",
  },
  details: {
    title: "Get in touch",
    items: [
      ["Email", "thehighlandcafe@email.com"],
      ["Phone", "01234 567890"],
      ["Address", "The Highland Cafe, Birmingham"],
    ],
  },
  hours: {
    title: "Opening Hours",
    items: [
      ["Monday - Friday", "06:00 - 23:30"],
      ["Saturday", "05:00 - 00:00"],
      ["Sunday", "06:30 - 22:00"],
    ],
    note: "Please note that we will not serve alcohol after 23:00 every evening except Sunday.",
  },
  restaurant: {
    title: "The best experience anyone ever feeled",
    text: "Wonderful airy restaurants with friendly staff and lovely high standardized food",
    image: "/assets/pics/hicafe/contact-us/restaurant.avif",
    caption: "Our restaurant supposedly",
  },
};

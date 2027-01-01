// Every theme, with the same names as HiOSMobile so they sync with the app.
//
// To add a wallpaper, run this with its day and night pictures (name.webp and
// name-dark.webp), then add its name to a list below:
//   npm run add-wallpaper path/to/name.webp path/to/name-dark.webp
// Its colours go in colours.css. Without any, it uses the standard blue.

export const landscapes = [
  { value: "default", label: "montenegrin lake" },
  { value: "dobrota", label: "dobrota" },
  { value: "spain", label: "montefrío" },
  { value: "almeria", label: "almeria" },
  { value: "france", label: "terrasson" },
  { value: "turkey", label: "tlos" },
  { value: "morocco", label: "dades gorge" },
  { value: "clouds", label: "cloudy sunrise" },
  { value: "london", label: "tower bridge" },
  { value: "yorkshire", label: "keld" },
  { value: "scotland", label: "knockan crag" },
];

export const flowers = [
  { value: "rose", label: "rose" },
  { value: "roses", label: "roses" },
  { value: "rhododendron", label: "rhododendron" },
];

export const basicColours = [
  { value: "default-light", label: "default blue", icon: "palette" },
  { value: "generic-cyan", label: "hiosmobile v1.3", icon: "water_drop" },
  { value: "generic-green", label: "green", icon: "eco" },
  { value: "generic-orange", label: "orange", icon: "local_fire_department" },
];

const wallpapers = [...landscapes, ...flowers];

// If the app has a newer wallpaper than the site, show the default one
export const wallpaperUrl = (theme, isDark, small = false) => {
  const name = wallpapers.some((item) => item.value === theme) ? theme : "default";
  return `/assets/backgrounds/${name}${isDark ? "-dark" : ""}${small ? "-small" : ""}.avif`;
};

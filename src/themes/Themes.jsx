// The same choices as Themes and Ease of access in HiOSMobile's settings
import { useState } from "react";
import { Columns, Panel } from "../shared/parts";
import { ActionButton, Dropdown, Info, Slider, Switch, Tabs } from "../shared/controls";
import { useTheme } from "./ThemeContext";
import { basicColours, flowers, landscapes } from "./themeList";
import WallpaperStrip from "./WallpaperStrip";

const tabs = [
  {
    id: "themes",
    label: "themes",
    description: "pick a theme for hienterprises from our collections below.",
  },
  {
    id: "advanced",
    label: "advanced",
    description:
      "further customise the look and feel of hienterprises to your taste below.",
  },
];

const timesOfDay = [
  { value: "auto", label: "auto (match device)" },
  { value: "light", label: "daytime (light)" },
  { value: "dark", label: "nighttime (dark)" },
];

const tints = [
  { value: "off", label: "neutral glass (no tint)" },
  { value: "subtle", label: "subtle palette tint" },
  { value: "bold", label: "bold palette tint" },
];

export default function Themes() {
  const [tab, setTab] = useState("themes");

  return (
    <Tabs tabs={tabs} value={tab} onChange={setTab}>
      {tab === "themes" ? <Pick /> : <Advanced />}
    </Tabs>
  );
}

function Pick() {
  const theme = useTheme();

  const pickColour = (value) =>
    theme.changeTheme({
      backgroundEnabled: false,
      acrylicEnabled: false,
      autoColor: false,
      genericColor: value,
    });

  return (
    <>
      {theme.highContrastEnabled && (
        <Panel>
          <Info icon="contrast" title="the high-contrast UI is on.">
            it hides wallpapers and colours. you can turn it off under advanced.
          </Info>
        </Panel>
      )}

      <Columns>
        <WallpaperStrip title="landscapes" wallpapers={landscapes} />
        <WallpaperStrip title="flowers" wallpapers={flowers} />
      </Columns>

      <Panel title="basic colours">
        <div className="hm-stack">
          {basicColours.map(({ value, label, icon }) => {
            const active = !theme.backgroundEnabled && theme.genericColor === value;
            return (
              <ActionButton
                key={value}
                icon={active ? "check_circle" : icon}
                aria-pressed={active}
                onClick={() => pickColour(value)}
              >
                {active ? `${label} (active)` : label}
              </ActionButton>
            );
          })}
        </div>
      </Panel>
    </>
  );
}

function Advanced() {
  const theme = useTheme();
  const { backgroundEnabled, acrylicEnabled, highContrastEnabled, changeTheme } = theme;

  const wallpaperOff = !backgroundEnabled || highContrastEnabled;
  const basicOn = !backgroundEnabled || !theme.autoColor;

  // Remembers the wallpaper and glass, to put them back afterwards
  const changeContrast = (on) => {
    if (on) {
      localStorage.setItem("hiosBackupBackground", backgroundEnabled);
      localStorage.setItem("hiosBackupAcrylic", acrylicEnabled);
    }
    changeTheme({
      highContrastEnabled: on,
      backgroundEnabled: !on && localStorage.getItem("hiosBackupBackground") !== "false",
      acrylicEnabled: !on && localStorage.getItem("hiosBackupAcrylic") !== "false",
    });
  };

  return (
    <Columns>
      <div className="hm-column">
        <Panel title="wallpaper time-of-day">
          <div className="hm-stack">
            <Dropdown
              label="wallpaper time-of-day"
              value={theme.darkModePref}
              onChange={(value) => changeTheme({ darkModePref: value })}
              options={timesOfDay}
              disabled={wallpaperOff}
            />
            <Info icon="brightness_4" title="pick a colour of wallpaper.">
              we have a colour of wallpaper for day or night. have us change the mode
              automatically with your device, or manually set it yourself.
            </Info>
          </div>
        </Panel>

        <Panel title="glass and transparency">
          <div className="hm-stack">
            <Switch
              label="glass"
              checked={acrylicEnabled}
              onChange={(on) => changeTheme({ acrylicEnabled: on })}
              disabled={wallpaperOff}
            />
            <Dropdown
              label="glass tint"
              value={theme.glassTint}
              onChange={(value) => changeTheme({ glassTint: value })}
              options={tints}
              disabled={wallpaperOff || !acrylicEnabled}
            />
            {!wallpaperOff && acrylicEnabled && (
              <>
                <Slider
                  label="transparency"
                  unit="%"
                  min={10}
                  max={80}
                  step={5}
                  value={theme.glassTransparency}
                  onChange={(value) => changeTheme({ glassTransparency: value })}
                />
                <Slider
                  label="blur"
                  unit="px"
                  min={0}
                  max={50}
                  step={2}
                  value={theme.glassBlur}
                  onChange={(value) => changeTheme({ glassBlur: value })}
                />
                <Switch
                  label="frosted grain"
                  checked={theme.glassGrain}
                  onChange={(on) => changeTheme({ glassGrain: on })}
                />
              </>
            )}
            <Info icon="blur_on" title="turn glass on or off, or tint it with your palette.">
              glass is the translucent effect used throughout hienterprises. choose
              neutral glass, or tint your glass surfaces with your active colour palette.
            </Info>
          </div>
        </Panel>
      </div>

      <div className="hm-column">
        <Panel title="colours">
          <div className="hm-stack">
            <Switch
              label="enable basic colours"
              checked={basicOn}
              onChange={(on) => changeTheme({ autoColor: !on })}
              disabled={wallpaperOff}
            />
            {basicOn && (
              <Dropdown
                label="basic colour"
                value={theme.genericColor}
                onChange={(value) => changeTheme({ genericColor: value, autoColor: false })}
                options={basicColours}
                disabled={highContrastEnabled}
              />
            )}
            <Info icon="colors" title="turn off dynamic wallpaper colours.">
              toggle this on if you want to turn off the matching wallpaper colours and
              use a basic static colour scheme instead.
            </Info>
          </div>
        </Panel>

        <Panel title="vision">
          <div className="hm-stack">
            <Switch
              label="High-contrast UI"
              checked={highContrastEnabled}
              onChange={changeContrast}
            />
            <Info icon="contrast" title="Increase legibility across HiEnterprises™.">
              This overrides theme colours with high-contrast alternatives and disables
              effects like Glass, and also adds thicker borders to elements.
            </Info>
          </div>
        </Panel>
      </div>
    </Columns>
  );
}

// The same choices as Ease of access in HiOSMobile. Works without logging in
import { Columns, Page, Panel } from "../shared/parts";
import { Dropdown, Info, Switch } from "../shared/controls";
import { textSizes } from "./access";
import { useTheme } from "./ThemeContext";

export default function EaseOfAccess() {
  const { access, changeAccess } = useTheme();

  const toggle = (name, label) => (
    <Switch
      label={label}
      checked={access[name]}
      onChange={(on) => changeAccess({ [name]: on })}
    />
  );

  return (
    <Page title="Ease of access" intro="Make HiEnterprises™ easier to see and use.">
      <Columns>
        <Panel title="Text">
          <div className="hm-stack">
            <Dropdown
              label="text size"
              value={access.textSize}
              onChange={(textSize) => changeAccess({ textSize })}
              options={textSizes}
            />
            {toggle("boldText", "Bold text")}
            {toggle("underlineLinks", "Underline links")}
            <Info icon="format_size" title="Easier to read.">
              Text size changes everything on the website. Bold text thickens the thin
              letters used in titles and buttons.
            </Info>
          </div>
        </Panel>

        <div className="hm-column">
          <Panel title="Contrast">
            <div className="hm-stack">
              {toggle("highContrast", "High-contrast UI")}
              <Info icon="contrast" title="Stronger colours.">
                Uses high-contrast colours and thicker borders, and hides your wallpaper
                and glass until you turn it off.
              </Info>
            </div>
          </Panel>

          <Panel title="Movement">
            <div className="hm-stack">
              {toggle("reduceMotion", "Reduce motion")}
              <Info icon="animation" title="Less moving about.">
                Stops pages and buttons moving. If your device already asks for less
                motion, this happens anyway.
              </Info>
            </div>
          </Panel>
        </div>
      </Columns>
    </Page>
  );
}

// The pieces every page is built from. Their styles are in himaterial.css.
import { useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { reducedMotion } from "../motion/reducedMotion";
import Icon from "./Icon";

export const isOtherSite = (to) => /^https?:/.test(to);

// A link to a page here ("/hicafe") or to another website ("https://...")
export function SmartLink({ to, children, ...rest }) {
  return isOtherSite(to) ? (
    <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  ) : (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}

const LinkIcon = ({ to }) => (
  <Icon name={isOtherSite(to) ? "open_in_new" : "arrow_forward"} />
);

// A whole page. The title shows at the top and in the browser tab.
// image: a wide picture above the title
// tabTitle: use this if the tab should say something else
export function Page({ title, intro, image, tabTitle, children }) {
  const site = useOutletContext();

  useEffect(() => {
    document.title = tabTitle ?? (title === site.name ? title : `${title} - ${site.name}`);
  }, [title, tabTitle, site.name]);

  return (
    <main className="hm-page">
      <header className="hm-panel">
        {image && <img className="hm-banner" src={image} alt="" />}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </header>
      {children}
    </main>
  );
}

// A glass panel, with a heading if you give it a title.
// Give it an id if a JumpLinks button should scroll to it
export function Panel({ title, id, children }) {
  return (
    <section className="hm-panel" id={id}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

// Words with a picture beside them, or above them on a phone.
// alt: what the picture shows    flip: puts the picture on the right
export function Feature({ id, title, text, steps, points, facts, image, alt, button, link, flip, children }) {
  return (
    <section className="hm-panel" id={id}>
      <div className={`hm-feature ${flip ? "is-flipped" : ""}`}>
        <img src={image} alt={alt} loading="lazy" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          {facts && <Facts items={facts} />}
          {steps && <Steps items={steps} />}
          {points && (
            <ul className="hm-points">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          {(button || children) && (
            <div className="hm-buttons">
              {button && <Button to={link}>{button}</Button>}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// One paragraph for each line in the list
export const Text = ({ lines }) => lines.map((line) => <p key={line}>{line}</p>);

// Puts two panels side by side, or one above the other on a phone
export const Columns = ({ children }) => <div className="hm-columns">{children}</div>;

export function Button({ to, children }) {
  return (
    <SmartLink to={to} className="hm-button">
      {children}
      <LinkIcon to={to} />
    </SmartLink>
  );
}

// A list of links, with room for their text. Each item needs a name and link.
// An item can have an icon instead of an image
export function Rows({ items }) {
  return (
    <div className="hm-rows">
      {items.map((item) => (
        <SmartLink key={item.name} to={item.link} className="hm-row">
          {item.icon ? (
            <Icon name={item.icon} />
          ) : (
            <img src={item.image} alt="" loading="lazy" />
          )}
          <span>
            <strong>{item.name}</strong>
            {item.text && <small>{item.text}</small>}
          </span>
          <LinkIcon to={item.link} />
        </SmartLink>
      ))}
    </div>
  );
}

// Boxes that aren't links. Each needs a name, and can have a text, image or icon.
// Add `tall` for phone screenshots or `logos` for logos, so they aren't cropped
export function Cards({ items, tall = false, logos = false }) {
  return (
    <div className={`hm-cards ${tall ? "is-tall" : ""} ${logos ? "is-logos" : ""}`}>
      {items.map((item) => (
        <article key={item.name} className="hm-card">
          {item.image && <img src={item.image} alt={item.text ? "" : item.name} loading="lazy" />}
          {item.icon && <Icon name={item.icon} />}
          {item.text ? <h3>{item.name}</h3> : <p>{item.name}</p>}
          {item.text && <p>{item.text}</p>}
        </article>
      ))}
    </div>
  );
}

// Numbered steps, in order
export function Steps({ items }) {
  return (
    <ol className="hm-steps">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

// Pairs of words in two columns, such as ["Saturday", "05:00 - 00:00"]
export function Facts({ items }) {
  return (
    <dl className="hm-facts">
      {items.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// A picture as wide as its panel. The caption is optional
export function Picture({ image, caption }) {
  return (
    <figure className="hm-picture">
      <img src={image} alt={caption ?? ""} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// id: the end of the YouTube link, such as "7By-gcfB_iY"
export const Video = ({ id, title }) => (
  <iframe
    className="hm-video"
    src={`https://www.youtube.com/embed/${id}`}
    title={title}
    loading="lazy"
    allowFullScreen
  />
);

// link: a Google Maps embed link
export const Map = ({ link, title }) => (
  <iframe className="hm-video" src={link} title={title} loading="lazy" />
);

// Buttons that scroll down to a panel. Each item needs the panel's id and a name
export function JumpLinks({ items }) {
  return (
    <div className="hm-jumps">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => document.getElementById(item.id).scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" })}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}

// Each review needs stars (0 to 5), text and from. The reply is optional
export function Reviews({ items }) {
  return (
    <div className="hm-reviews">
      {items.map((review) => (
        <figure key={review.text} className="hm-review">
          <div
            className="hm-stars"
            role="img"
            aria-label={`${review.stars} out of 5 stars`}
          >
            {"★".repeat(review.stars)}
            <span>{"★".repeat(5 - review.stars)}</span>
          </div>
          <blockquote>"{review.text}"</blockquote>
          <figcaption>{review.from}</figcaption>
          {review.reply && (
            <p className="hm-reply">
              <strong>Response:</strong> "{review.reply}"
            </p>
          )}
        </figure>
      ))}
    </div>
  );
}

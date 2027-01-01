// MyLad's pages, apart from the checkout and the snake game
import { Link } from "react-router-dom";
import { about, home, products, ranges } from "./text";

export function Home() {
  return (
    <>
      <h1>{home.title}</h1>
      <p>{home.office}</p>
      <img className="office" src="/assets/pics/mylad/office.avif" alt="MyLad Office" />
      <p>{home.boss}</p>
      <img src="/assets/pics/mylad/scammer.png" alt="John Smith CEO" />
      {home.products.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <div className="box">
        <h3>{home.game.title}</h3>
        <p>{home.game.text}</p>
        <Link className="button" to="/mylad/snakegame">
          {home.game.button}
        </Link>
      </div>
    </>
  );
}

// range: one of the lists in text.js, such as "myphones"
export function Range({ range }) {
  const { title, text, items } = ranges[range];

  return (
    <>
      <h1>{title}</h1>
      <p>{text}</p>
      {items.map((item) => (
        <section key={item.name}>
          <h2>{item.name}</h2>
          {item.image && <img src={item.image} width="420" alt={item.name} />}
          <p>
            <Link className="button" to={item.link}>
              {item.button}
            </Link>
          </p>
        </section>
      ))}
    </>
  );
}

// product: one of the products in text.js, such as "myphone"
export function Product({ product }) {
  const { title, price, video } = products[product];

  return (
    <>
      <h1>{title}</h1>
      <iframe src={`https://www.youtube.com/embed/${video}`} title={title} allowFullScreen />
      <p className="price">{price}</p>
      <Link to="/mylad/buynow">
        <img src="/assets/pics/mylad/buynow.gif" alt="Buy Now" />
      </Link>
    </>
  );
}

export function About() {
  return (
    <>
      <h1>{about.title}</h1>
      {about.text.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </>
  );
}

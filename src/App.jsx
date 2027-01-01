// Every page address on the site. Addresses start with #/, such as /#/brands
import { HashRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { AuthProvider } from "./account/AuthContext";
import { ThemeProvider } from "./themes/ThemeContext";
import Site from "./shared/Site";
import NotFound from "./shared/NotFound";
import Login from "./account/Login";
import ForgotPassword from "./account/ForgotPassword";
import Account from "./account/Account";
import EaseOfAccess from "./themes/EaseOfAccess";
import Themes from "./themes/Themes";

import mainSite from "./brands/main/site";
import Home from "./brands/main/Home";
import Brands from "./brands/main/Brands";
import Blog from "./brands/main/Blog";

import hiosmobile from "./brands/hiosmobile/site";
import HiOSMobileHome from "./brands/hiosmobile/Home";
import Features from "./brands/hiosmobile/Features";
import Install from "./brands/hiosmobile/Install";
import WhatsNew from "./brands/hiosmobile/WhatsNew";
import HiMaterial from "./brands/hiosmobile/HiMaterial";

import hicafe from "./brands/hicafe/site";
import HiCafeHome from "./brands/hicafe/Home";
import Menu from "./brands/hicafe/Menu";
import Barista from "./brands/hicafe/Barista";
import Chef from "./brands/hicafe/Chef";
import ReviewsPage from "./brands/hicafe/ReviewsPage";
import Contact from "./brands/hicafe/Contact";

import webandb from "./brands/webandb/site";
import WebandbHome from "./brands/webandb/Home";
import Rooms from "./brands/webandb/Rooms";
import Staying from "./brands/webandb/Staying";
import Reserve from "./brands/webandb/Reserve";
import OldApp from "./brands/webandb/OldApp";

import hirewards from "./brands/hirewards/site";
import HiRewardsHome from "./brands/hirewards/Home";
import Points from "./brands/hirewards/Points";
import InTheApp from "./brands/hirewards/InTheApp";

import cafefiesta from "./brands/cafefiesta/site";
import CafeFiestaHome from "./brands/cafefiesta/Home";
import hyped from "./brands/hyped/site";
import HypedHome from "./brands/hyped/Home";
import nuggetdev from "./brands/nuggetdev/site";
import NuggetdevHome from "./brands/nuggetdev/Home";

import hitech from "./brands/hitech/site";
import HiTechHome from "./brands/hitech/Home";
import Phones from "./brands/hitech/Phones";
import ComingSoon from "./brands/hitech/ComingSoon";

import MyladSite from "./brands/mylad/MyladSite";
import * as Mylad from "./brands/mylad/Pages";
import * as Checkout from "./brands/mylad/Checkout";
import SnakeGame from "./brands/mylad/SnakeGame";

// Addresses from before, and where they go now, so old links still work
const oldAddresses = {
  "/hicard": "/hirewards",
  "/harmony": "/hiosmobile",
  "/harmony/himaterial": "/hiosmobile/himaterial",
  "/hiosmobile/lite": "/hiosmobile/download",
  "/hiosmobile/changelog-archive": "/hiosmobile/whats-new",

  // HiTech uses MyLad's checkout
  "/hitech/buynow/buyx": "/mylad/buynow",
  "/hitech/buynow/purchase": "/mylad/purchase",
  "/hitech/buynow/confirmPurchase": "/mylad/confirm",
  "/hitech/buynow/thanksPurchase": "/mylad/thanks",

  "/mylad/myphone": "/mylad/myphone-detail",
  "/mylad/myphone_e": "/mylad/myphone-e",
  "/mylad/buyx": "/mylad/buynow",
  "/mylad/confirmPurchase": "/mylad/confirm",
  "/mylad/thanksPurchase": "/mylad/thanks",
  "/mylad/newsnakegame": "/mylad/snakegame",
  "/mylad/purchase.html": "/mylad/purchase",
  "/mylad/snakegame.html": "/mylad/snakegame",
};

// Old links such as /hiosmobile/home go to /hiosmobile
const BrandHome = () => <Navigate to={`/${useParams().brand}`} replace />;

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <HashRouter>
          <Routes>
            <Route element={<Site site={mainSite} />}>
              <Route path="/" element={<Home />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/login" element={<Login key="login" />} />
              <Route path="/signup" element={<Login key="signup" startTab="signup" />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/account" element={<Account />} />
              <Route path="/themes" element={<Themes />} />
              <Route path="/ease-of-access" element={<EaseOfAccess />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/hiosmobile" element={<Site site={hiosmobile} />}>
              <Route index element={<HiOSMobileHome />} />
              <Route path="features" element={<Features />} />
              <Route path="download" element={<Install />} />
              <Route path="whats-new" element={<WhatsNew />} />
              <Route path="himaterial" element={<HiMaterial />} />
            </Route>

            <Route path="/hicafe" element={<Site site={hicafe} />}>
              <Route index element={<HiCafeHome />} />
              <Route path="menu" element={<Menu />} />
              <Route path="barista" element={<Barista />} />
              <Route path="chef" element={<Chef />} />
              <Route path="reviews" element={<ReviewsPage />} />
              <Route path="contact-us" element={<Contact />} />
            </Route>

            <Route path="/worsteastern" element={<Site site={webandb} />}>
              <Route index element={<WebandbHome />} />
              <Route path="rooms" element={<Rooms />} />
              <Route path="howtogetthere" element={<Staying />} />
              <Route path="how-to-reserve-room" element={<Reserve />} />
              <Route path="hios-mobile-app" element={<OldApp />} />
            </Route>

            <Route path="/hirewards" element={<Site site={hirewards} />}>
              <Route index element={<HiRewardsHome />} />
              <Route path="points" element={<Points />} />
              <Route path="app" element={<InTheApp />} />
            </Route>

            {/* Brands with one page */}
            <Route element={<Site site={cafefiesta} />}>
              <Route path="/cafefiesta" element={<CafeFiestaHome />} />
            </Route>
            <Route element={<Site site={hyped} />}>
              <Route path="/hyped" element={<HypedHome />} />
            </Route>
            <Route element={<Site site={nuggetdev} />}>
              <Route path="/nuggetdev" element={<NuggetdevHome />} />
            </Route>

            <Route path="/hitech" element={<Site site={hitech} />}>
              <Route index element={<HiTechHome />} />
              <Route path="phones" element={<Phones />} />
              <Route path="tablets" element={<ComingSoon category="tablets" />} />
              <Route path="consoles" element={<ComingSoon category="consoles" />} />
              <Route path="computers" element={<ComingSoon category="computers" />} />
              <Route path="televisions" element={<ComingSoon category="televisions" />} />
            </Route>

            <Route path="/mylad" element={<MyladSite />}>
              <Route index element={<Mylad.Home />} />
              <Route path="myphones" element={<Mylad.Range range="myphones" />} />
              <Route path="mylad-ranges" element={<Mylad.Range range="mylads" />} />
              <Route path="mytv-ranges" element={<Mylad.Range range="mytv" />} />
              <Route path="mytendo-ranges" element={<Mylad.Range range="mytendo" />} />
              <Route path="myphone-detail" element={<Mylad.Product product="myphone" />} />
              <Route path="myphone-e" element={<Mylad.Product product="myphoneE" />} />
              <Route path="about" element={<Mylad.About />} />
              <Route path="buynow" element={<Checkout.Redirect />} />
              <Route path="purchase" element={<Checkout.Purchase />} />
              <Route path="confirm" element={<Checkout.Confirm />} />
              <Route path="thanks" element={<Checkout.Thanks />} />
              <Route path="snakegame" element={<SnakeGame />} />
            </Route>

            <Route path="/:brand/home" element={<BrandHome />} />
            {Object.entries(oldAddresses).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            {/* The same old addresses ending in .html */}
            {Object.entries(oldAddresses).map(([from, to]) => (
              <Route key={from} path={`${from}.html`} element={<Navigate to={to} replace />} />
            ))}
          </Routes>
        </HashRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

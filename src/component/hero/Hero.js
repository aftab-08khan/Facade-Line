import React from "react";
import styles from "./Hero.module.css";
import Image from "next/image";
import HeroImg from "../../../public/HeroImg.png";
import Header from "../header/Header.js";
import Link from "next/link";
import Marquee from "../marquee/Marquee";
const Hero = () => {
  const marqueeData = [
    " Hilton Hotel Jeddah Madina Road",
    " Mansha’ at Building / Riyadh",
    " Commercial complex, King Salman Road",
    "Commercial Buildings",

    "Authority Company Building",
    "Dr.Iman Clinics/Al-Rayed",

    "Al-Yasmine commercial complex",

    "Medical clinic, King Abdul Aziz Road",

    "SDK Specialized Clinics",
    "Al Yabis Commercial Complex",
    "Al Qasim warehouses",

    "Al Yabis Compound / Kairouan",

    "Java Cafe",

    "Commercial Exit7 / Riyadh",

    "Rivera Complex / King Abdul Aziz Road",

    "Commercial building/Riyadh",
    "Restaurants and cafes/King Abdullah Road",
    "Exit 5 restaurant complex",
  ];
  return (
    <>
      <Marquee />
      {/* <marquee width="100%" bgcolor="#edf6f9" className={styles.marq}>
        {marqueeData.map((list, i) => (
          <span className={styles.space}>{list}</span>
        ))}
      </marquee> */}
      <Header />
      <section className={styles.Hero} id="hero">
        <div className={styles.HeroText}>
          <h1 className={styles.HeadingPrimary}>
            <span>facade line</span> company for aluminum
          </h1>
          <p className={styles.HeroPara}>
            Facade line Aluminum company is one of the leading factories in the
            world of aluminum, glass systems and stainless steel In the Kingdom
            of Saudi Arabia.
          </p>
          <Link href="/#about">
            <button className={styles.HeroBtn}>More Info</button>
          </Link>
        </div>
        <div className={styles.HeroImgBox}>
          <Image src={HeroImg} alt="Hero Image"></Image>
        </div>
      </section>
    </>
  );
};

export default Hero;

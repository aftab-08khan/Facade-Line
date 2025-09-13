import React from "react";
import styles from "./Markquee.module.css";
const Marquee = () => {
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
      <div className={styles.flex}>
        <p>Our Projects</p>
        <marquee width="100%" bgcolor="#edf6f9" className={styles.marq}>
          {marqueeData.map((list, i) => (
            <span className={styles.space} key={i}>
              {list}
            </span>
          ))}
        </marquee>
      </div>
    </>
  );
};

export default Marquee;

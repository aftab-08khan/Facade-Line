import React, { useEffect, useState } from "react";
import logo from "../../../public/logo.png";
import styles from "./Header.module.css";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { MdMenu } from "react-icons/md";

const Header = () => {
  const [menu, setMenu] = useState(false);
  const [menuBar, setMenuBar] = useState(false);
  const NavLists = [
    {
      names: ["About", "Vision", "Projects", "Contact Us", "Products"],
      links: ["/#about", "/#vision", "/projects", "/contact", "/products"],
    },
  ];
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScrollMenu = () => {
      const scrollMenu = window.scrollY;
      // console.log(scrollMenu);
      if (scrollMenu >= 288) {
        setMenuBar(true);
      } else {
        setMenuBar(false);
      }
    };
    window.addEventListener("scroll", handleScrollMenu);
    return () => {
      window.removeEventListener("scroll", handleScrollMenu);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition >= 103) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleBtn = () => {
    setMenu(!menu);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerMain}>
          <div className={styles.logoBox}>
            <Link href="/">
              <Image src={logo} alt="Facade-Logo" className={styles.logo} />
            </Link>
          </div>
          <div className={styles.contactDetails}>
            <Link
              href="https://www.google.com/maps/place/Istanbul+street/@24.6279996,46.8437848,16.33z/data=!4m6!3m5!1s0x3e2fa7ee26cc6667:0xf8c5827d67810a75!8m2!3d24.6276055!4d46.8503812!16s%2Fg%2F11rvf_0yvb?entry=ttu"
              target="/"
              className={styles.Link}
            >
              <div className={styles.AddBox}>
                <FaLocationDot className={styles.locIcon} />
                <p>Exit18, Istanbul Street Riyadh</p>
              </div>
            </Link>
            <div className={styles.contactBox}>
              <FaPhone className={styles.contactIcon} />
              <div className={styles.contactNo}>
                <span>+966551546222</span>
                <span>+966509729402</span>
              </div>
            </div>
            <Link href="/contact">
              <button className={styles.contactBtn}>contact us</button>
            </Link>
          </div>
        </div>
        <div
          className={`${menuBar ? styles.MenuMain : ""} ${
            menu ? styles.none : ""
          }`}
        >
          <div className={`${styles.none} ${menuBar ? styles.menuLogo : ""}`}>
            <Link href="/">
              <Image src={logo} alt="Facade-Logo" />
            </Link>
          </div>
          <div
            className={`${styles.menu} ${styles.MenuBarBox}`}
            onClick={toggleBtn}
          >
            <MdMenu className={styles.MenuBar} />
          </div>
        </div>
      </header>
      <nav
        className={`${styles.NavBar} ${sticky ? styles.sticky : ""} ${
          menu ? styles.fullWidth : ""
        }`}
      >
        <ul
          className={`${styles.NavList} ${sticky ? styles.width : ""} ${
            menu ? styles.change : ""
          }`}
        >
          {NavLists.map((list, i) => {
            return list.links.map((e, index) => {
              return (
                <Link href={e} key={index} onClick={() => setMenu(false)}>
                  <li className={styles.list}>{list.names[index]}</li>
                </Link>
              );
            });
          })}
          <div className={styles.cancelButton} onClick={() => setMenu(false)}>
            <span>Cancel</span>
          </div>
        </ul>
      </nav>
    </>
  );
};

export default Header;

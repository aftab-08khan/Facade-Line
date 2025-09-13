import React from "react";
import styles from "./Footer.module.css";
import Image from "next/image";
import logo from "../../../public/logo.png";
import Link from "next/link";
import { FaPhone, FaInstagram, FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const FooterData = [
    {
      head: "company",
      listsData: {
        list: ["about us", "Privacy policy", "our services", "our projects"],
        links: ["/#about", "/contact", "/products", "/projects"],
      },
    },
    {
      head: "quick links",
      listsData: {
        list: ["contact us", "mail", "our vision", "help"],
        links: ["/contact", "/contact", "/#vision", "/contact"],
      },
    },
    // {
    //   head: "social media",
    //   listsData: {
    //     list: ["instagram", "facebook", "twitter", "linked in"],
    //     links: ["#", "#", "#", "#"],
    //   },
    // },
  ];
  return (
    <>
      <footer className={styles.Footer}>
        <div className={styles.FooterMain}>
          <div className={styles.FooterLogo}>
            <div>
              <Link href="/">
                <Image src={logo} alt={logo} className={styles.Flogo} />
              </Link>
              <p className={styles.rights}>
                &copy; {currentYear} by Facade Line. All rights reserved.
              </p>
            </div>
          </div>
          <div className={styles.info}>
            <h5 className={styles.Heading}>Contact Us</h5>
            <div className={styles.Lists}>
              {/* <FaLocationDot className={styles.icon} /> */}
              <Link
                href="https://www.google.com/maps/place/Istanbul+street/@24.6279996,46.8437848,16.33z/data=!4m6!3m5!1s0x3e2fa7ee26cc6667:0xf8c5827d67810a75!8m2!3d24.6276055!4d46.8503812!16s%2Fg%2F11rvf_0yvb?entry=ttu"
                target="/"
                className={styles.Link}
              >
                <p>Exit18, Istanbul Street Riyadh</p>
              </Link>
            </div>
            <div className={styles.Lists}>
              {/* <MdEmail className={styles.icon} /> */}
              <Link
                href="https://mail.google.com"
                target="/"
                className={styles.Link}
              >
                <p>info@facadeline.co</p>
              </Link>
            </div>
            <div className={styles.Lists}>
              {/* <FaPhone className={styles.icon} /> */}
              <p className={styles.gap}>
                +960540827043 <br />
                +966551546222
              </p>
            </div>
          </div>
          {FooterData.map((data, index) => {
            return (
              <div className={styles.Services} key={index}>
                <h5 className={styles.Heading}>{data.head}</h5>
                <ul className={styles.Lists}>
                  {data.listsData.list.map((listItem, idx) => (
                    <li className={styles.list} key={idx}>
                      <Link href={data.listsData.links[idx]}>{listItem}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </footer>
    </>
  );
};

export default Footer;

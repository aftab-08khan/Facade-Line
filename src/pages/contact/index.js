import { useState } from "react";
import styles from "./Contact.module.css";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import { FaPhone, FaInstagram, FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import Link from "next/link";
import Marquee from "@/component/marquee/Marquee";

const Contact = () => {
  const [focus, setFocus] = useState(false);

  const focusFunc = () => {
    setFocus(true);
  };

  const blurFunc = (e) => {
    if (!e.target.value) {
      setFocus(false);
    }
  };

  return (
    <>
      <Marquee />
      <Header />
      <section className={styles.ContactUs} id="contact">
        <h2 className={styles.Heading}>Contact Us</h2>
        <div className={styles.container}>
          <div className={styles.form}>
            <div className={styles.contactInfo}>
              <h3 className={styles.title}>Let's get in touch</h3>
              <p className={styles.text}>
                Belonging to work leads To success in addition this Only comes
                through creating A work environment suitable For everyone which
                reflects Positively on customers Positively on customers By
                building a bridge of trust with them.
              </p>

              <div className={styles.info}>
                <div className={styles.information}>
                  <FaLocationDot className={styles.icon} />

                  <p>Exit18, Istanbul Street Riyadh</p>
                </div>
                <div className={styles.information}>
                  <MdEmail className={styles.icon} />
                  <Link
                    href="https://mail.google.com"
                    target="/"
                    className={styles.Link}
                  >
                    <p>info@facadeline.co</p>
                  </Link>
                </div>
                <div className={styles.information}>
                  <FaPhone className={styles.icon} />
                  <p>
                    +966509729402 <br />
                    +966551546222
                  </p>
                </div>
              </div>

              {/* <div className={styles.socialMedia}>
                <p>Connect with us :</p>
                <div className={styles.socialIcons}>
                  <a href="#">
                    <FaWhatsapp />
                  </a>
                  <a href="#">
                    <FaInstagram />
                  </a>
                  <a href="#">
                    <FaFacebook />
                  </a>
                  <a href="#">
                    <MdEmail />
                  </a>
                </div>
              </div> */}
            </div>

            <div className={styles.contactForm}>
              <span className={`${styles.circle} ${styles.one}`}></span>
              <span className={`${styles.circle} ${styles.two}`}></span>

              <form
                action="https://formspree.io/f/mqkrwozw"
                method="POST"
                autoComplete="off"
                className={styles.formDetail}
              >
                <h3 className={styles.title}>Contact us</h3>
                <br />
                <div
                  className={`${styles.inputContainer} ${
                    focus ? styles.focus : ""
                  }`}
                >
                  <input
                    type="text"
                    name="name"
                    className={styles.input}
                    onFocus={focusFunc}
                    onBlur={blurFunc}
                    required
                  />
                  <label htmlFor="">Username</label>
                  <span>Username</span>
                </div>
                <div
                  className={`${styles.inputContainer} ${
                    focus ? styles.focus : ""
                  }`}
                >
                  <input
                    type="email"
                    name="email"
                    className={styles.input}
                    onFocus={focusFunc}
                    onBlur={blurFunc}
                    required
                  />
                  <label htmlFor="">Email</label>
                  <span>Email</span>
                </div>
                <div
                  className={`${styles.inputContainer} ${
                    focus ? styles.focus : ""
                  }`}
                >
                  <input
                    required
                    type="tel"
                    name="phone"
                    className={styles.input}
                    onFocus={focusFunc}
                    onBlur={blurFunc}
                  />
                  <label htmlFor="">Phone</label>
                  <span>Phone</span>
                </div>
                <div
                  className={`${styles.inputContainer} ${styles.textarea} ${
                    focus ? styles.focus : ""
                  }`}
                >
                  <textarea
                    name="message"
                    className={styles.input}
                    onFocus={focusFunc}
                    onBlur={blurFunc}
                    required
                  ></textarea>
                  <label htmlFor="">Message</label>
                  <span>Message</span>
                </div>
                <input type="submit" value="Send" className={styles.btn} />
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;

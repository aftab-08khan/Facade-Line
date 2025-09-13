import React from "react";
import styles from "./Product.module.css";
import Footer from "@/component/footer/Footer";
import Header from "@/component/header/Header";
import Marquee from "@/component/marquee/Marquee";

const Product = () => {
  return (
    <>
      <Marquee />
      <Header />
      <section className={styles.ProjectsMain} id="products">
        <h2 className={styles.Heading}>Our Products</h2>
        <div className={styles.Projects}>
          {ProductLists.map((item, i) => (
            <div className={styles.Project}>
              <div className={styles.ProjectImg}>
                <div className={styles.test}>
                  <img src={item.imgsrc} alt={item.text}></img>
                </div>
                <div className={styles.ProjectName}>
                  <span>{item.text}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

const ProductLists = [
  {
    imgsrc: "./Products/product17.jpg",
    text: "Aluminum Profile",
  },
  {
    imgsrc: "./Products/product18.jpg",
    text: "Steel Profile",
  },
  {
    imgsrc: "./Products/product1.jpg",
    text: "Unitized Curtain Wall Glazing System",
  },
  {
    imgsrc: "./Products/product2.jpg",
    text: "Conventional Stick Curtain Wall Glazing System",
  },
  {
    imgsrc: "./Products/product3.jpg",
    text: "Thermal & Non Thermal Doors",
  },
  {
    imgsrc: "./Products/product4.jpg",
    text: "Thermal & Non Thermal Windows",
  },
  {
    imgsrc: "./Products/product5.jpg",
    text: "Roof Skylights Glazing System",
  },
  {
    imgsrc: "./Products/product6.jpg",
    text: "Entrance Facade Glazing System",
  },
  {
    imgsrc: "./Products/product7.jpg",
    text: "Point Fixed Spider Glazing System",
  },
  {
    imgsrc: "./Products/product8.jpg",
    text: "Architectural Aluminium Metal Louvers",
  },
  {
    imgsrc: "./Products/product9.jpg",
    text: "Steel Pergola",
  },
  {
    imgsrc: "./Products/product10.jpg",
    text: "Aluminium Pergola",
  },
  {
    imgsrc: "./Products/product11.jpg",
    text: "Glass Canopy",
  },
  {
    imgsrc: "./Products/product12.jpg",
    text: "Metal Canopy",
  },

  {
    imgsrc: "./Products/product13.jpg",
    text: "Glass Railing",
  },

  {
    imgsrc: "./Products/product14.jpg",
    text: "Metal Railing",
  },
  {
    imgsrc: "./Products/product15.jpg",
    text: "Internal Glass Partitions",
  },
  {
    imgsrc: "./Products/product16.jpg",
    text: "Architectural Aluminium Decorative Metal Panel",
  },
];
export default Product;

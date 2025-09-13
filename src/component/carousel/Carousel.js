import React from "react";
import styles from "./Carousel.module.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

const Products = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className={styles.ProductsSlider}>
      <h2 className={styles.Heading}>Our Projects</h2>
      <div className={styles.Slider}>
        <Slider {...settings}>
          {SliderData.map((item, index) => (
            <Link href="/projects" className={styles.link} key={index}>
              <div className={styles.slide} key={index}>
                <div className={styles.ImgBox}>
                  <img
                    src={item.imgsrc}
                    className={styles.Img}
                    alt={item.text}
                  />
                </div>

                <div className={styles.Name}>
                  <span>{item.text}</span>
                </div>
              </div>
            </Link>
          ))}
        </Slider>
      </div>
    </section>
  );
};

const SliderData = [
  {
    imgsrc: "./Projects-Images/hiltonhotel.png",
    text: "Hilton Hotel Jeddah Madina Road",
  },
  {
    imgsrc: "./Projects-Images/ManshaatBuildingRiyadh.png",
    text: "Mansha’ at Building / Riyadh",
  },
  {
    imgsrc: "./Projects-Images/Commercialcomplex.jpg",
    text: "Commercial complex, King Salman Road",
  },
  {
    imgsrc: "./Projects-Images/CommercialBuilding.jpg",
    text: "Commercial Buildings",
  },
  {
    imgsrc: "./Projects-Images/AuthorityCompanyBuilding.png",
    text: "Authority Company Building",
  },
  {
    imgsrc: "./Projects-Images/Dr.ImanClinicsAl-Rayed.png",
    text: "Dr.Iman Clinics / Al-Rayed",
  },
  {
    imgsrc: "./Projects-Images/Al-Yasminecommercialcomplex.png",
    text: "Al-Yasmine commercial complex",
  },
  {
    imgsrc: "./Projects-Images/MedicalclinicKingAbdulAzizRoad.png",
    text: "Medical clinic, King Abdul Aziz Road",
  },
  {
    imgsrc: "./Projects-Images/SDKSpecializedClinics.png",
    text: "SDK Specialized Clinics",
  },
  {
    imgsrc: "./Projects-Images/Al Yabis Commercial Complex.png",
    text: "Al Yabis Commercial Complex",
  },
  {
    imgsrc: "./Projects-Images/AlQasim warehouses.png",
    text: "Al Qasim warehouses",
  },
  {
    imgsrc: "./Projects-Images/Al Yabis compound.png",
    text: "Al Yabis Compound / Kairouan",
  },
  // {
  //   imgsrc: "./Projects-Images/unknown.png",
  //   text: "Building unknown",
  // },
  // {
  //   imgsrc: "./Projects-Images/unknown2.png",
  //   text: "unknown2",
  // },

  {
    imgsrc: "./Projects-Images/javacafe.jpg",
    text: "Java Cafe",
  },
  // {
  //   imgsrc: "./Projects-Images/unknown3.png",
  //   text: "unknown3",
  // },
  {
    imgsrc: "./Projects-Images/CommercialExit7Riyadh.png",
    text: "Commercial Exit7 / Riyadh",
  },
  {
    imgsrc: "./Projects-Images/RiveraComplexKingAbdulAzizRoad.png",
    text: "Rivera Complex / King Abdul Aziz Road",
  },
  {
    imgsrc: "./Projects-Images/variousproject.png",
    text: "various project",
  },
  {
    imgsrc: "./Projects-Images/variousproject2.png",
    text: "various project",
  },
  {
    imgsrc: "./Projects-Images/CommercialbuildingRiyadh.png",
    text: "Commercial building / Riyadh",
  },
  {
    imgsrc: "./Projects-Images/RestaurantsandcafesKingAbdullahRoad.png",
    text: "Restaurants and cafes / King Abdullah Road",
  },
  {
    imgsrc: "./Projects-Images/Exit5restaurantcomplex.png",
    text: "Exit 5 restaurant complex",
  },
];

export default Products;

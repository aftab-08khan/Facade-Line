import React from "react";
import styles from "./Project.module.css";
import Header from "@/component/header/Header";
import Footer from "@/component/footer/Footer";
import Marquee from "@/component/marquee/Marquee";
const Projects = () => {
  const ProjectsData = [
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
  return (
    <>
      <Marquee />
      <Header />
      <section className={styles.ProjectsMain} id="Projects">
        <h2 className={styles.Heading}>Our Projects</h2>
        <div className={styles.Projects}>
          {ProjectsData.map((item, i) => (
            <div className={styles.Project}>
              <div className={styles.ProjectImg}>
                <img src={item.imgsrc} alt={item.text}></img>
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

export default Projects;

import styles from "./AluminumPaints.module.css";

const AluminumPaints = () => {
  const Data = [
    {
      eng: "Powder coated paints",
      urdu: "دتوكردوابلاتاناهد",
    },
    {
      eng: "Super Durable paints",
      urdu: "دتوكردوابلاتاناهد",
    },
    {
      eng: "Anodizing dip paints",
      urdu: "دتوكردوابلاتاناهد",
    },
    {
      eng: "Fluo carbon paints",
      urdu: "دتوكردوابلاتاناهد",
    },
  ];

  return (
    <section className={styles.AluminumSection} id="services">
      <div className={styles.AluminumMain}>
        <h2 className={styles.HeadingSecondary}>
          Aluminum <span className={styles.change}>Paints</span>
        </h2>
        <div className={styles.AluminumText}>
          {/* <div className={styles.Desc}> */}
          <p className={styles.AluminumInfo}>
            A special world with high precision and since it is exposed to
            weather specialists the world of paints have devised many methods to
            preserve the aluminum surface from corrosion and glare and to resist
            acid rain as well as glare and to resist acid rain as well as ultra
            violet rays,and these methods include.
          </p>
          <br />
          <hr />
          <br />
          <p className={`${styles.AluminumInfo} ${styles.TextChange}`}>
            عالم خاص بدقة عالية وبما أنه معرض لمتخصصي الطقس فقد ابتكر عالم
            الدهانات العديد من الطرق للحفاظ على سطح الألمنيوم من التآكل والوهج
            ولمقاومة المطر الحمضي وكذلك الوهج ولمقاومة المطر الحمضي وكذلك الأشعة
            فوق البنفسجية الأشعة، وتشمل هذه الطرق.
          </p>
        </div>
        {/* </div> */}
      </div>
      <div className={styles.ServicesCards}>
        {Data.map((e, key) => {
          return (
            <div className={styles.ServicesCard} key={key}>
              <span className={styles.engtitle}>{e.eng}</span>
              <br />
              <span className={styles.urduTilte}>{e.urdu}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AluminumPaints;

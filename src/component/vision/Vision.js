import React, { useState } from "react";
import styles from "./Vision.module.css";
import Image from "next/image";
import VisionRight from "../../../public/VisionRight1.png";

import VisionTextImage from "../../../public/Vision2030.png";
const Vision = () => {
  return (
    <>
      <section className={styles.Vision} id="vision">
        <div className={styles.VisionMain}>
          <div className={styles.VisionText}>
            <div className={styles.VisionLeft}>
              <Image src={VisionTextImage} alt="VisionTextImage"></Image>
            </div>
            <p className={styles.VisionInfo}>
              It is our pleasure to present the vision of the Kingdom of Saudi
              Arabia It is an achievable plan that expresses our long-term
              ambitions expectations and reflects the strengths and capabilities
              of the Kingdom of Saudi Arabia.
            </p>

            <p className={`${styles.VisionInfo} ${styles.TextChange}`}>
              إنه لمن دواعي سرورنا أن نقدم رؤية المملكة العربية السعودية وهي خطة
              قابلة للتنفيذ تعبر عن توقعاتنا الطموحة طويلة المدى وتعكس نقاط
              القوة والقدرات التي تتمتع بها المملكة العربية السعودية.
            </p>
          </div>

          <div className={styles.VisionRight}>
            <Image src={VisionRight} alt="Vision Image"></Image>
          </div>
        </div>
      </section>
    </>
  );
};

export default Vision;

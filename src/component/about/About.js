import React from "react";
import styles from "./About.module.css";
const About = () => {
  return (
    <section className={styles.AboutUs} id="about">
      <h2 className={styles.Heading}>About Us</h2>
      <div className={styles.AboutInfo}>
        <div className={styles.TextEng}>
          <p>
            Line of Facades Company for Aluminum Works is one of the leading
            factories in the world of aluminum, iron, glass systems and
            stainless steel In the Kingdom of Saudi Arabia. We have gone through
            stages of development Thanks to God, which has made us proud of our
            achievements In addition, of our cadres who work in the spirit of
            one team With high ability, starting from studying projects In
            addition, providing technical advice to customers. Passing through
            price offers and real competition in price Quality and accuracy of
            implementation dates Ending with after-sales service. Since the
            trust of our valued customers In us is the greatest motivation
            behind Our development and the progress We have achieved over the
            past periods We are keen to maintain the bridges of trust Between us
            and them and provide Everything that is new in this field.
          </p>
        </div>
        <div className={styles.TextUrdu}>
          <p>
            تعد شركة خط الواجهات لأعمال الألمنيوم إحدى الشركات الرائدة مصانع في
            عالم أنظمة الألمنيوم والحديد والزجاج و الفولاذ المقاوم للصدأ في
            المملكة العربية السعودية. لقد مررنا مراحل التطور والحمد لله الذي
            جعلنا نفتخر بما لدينا الإنجازات بالإضافة إلى ذلك، من كوادرنا الذين
            يعملون بروح فريق واحد ذو قدرة عالية، بدءاً من دراسة المشاريع في
            بالإضافة إلى تقديم المشورة الفنية للعملاء. عابر طريق عروض الأسعار
            والمنافسة الحقيقية في جودة الأسعار ودقتها مواعيد التنفيذ تنتهي بخدمة
            ما بعد البيع. منذ ثقة عملائنا الكرام فينا هي الدافع الأكبر وراء
            تطورنا والتقدم الذي حققناه على مدار الفترات الماضية حرصنا على الحفاظ
            .على جسور الثقة بيننا ولهم وتقديم كل ما هو جديد في هذا المجال.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

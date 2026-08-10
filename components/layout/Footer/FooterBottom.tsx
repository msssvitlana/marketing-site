import Link from "next/link";
import styles from "./Footer.module.css";

const FooterBottom = () => {
  return (
    <div className={styles.footerBottom}>
      <p className={styles.footerBottomText}>
        &copy; 2026 ADA. Всі права захищені.
      </p>

      <p className={styles.footerBottomText}>
        Розроблено{" "}
        <Link className={styles.footerBottomLink} href="/developers">
          DevCraft
        </Link>
      </p>
    </div>
  );
};

export default FooterBottom;

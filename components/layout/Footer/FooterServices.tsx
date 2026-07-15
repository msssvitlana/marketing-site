import styles from "./Footer.module.css";
import { NavigationItem } from "@/types/nav";
import Link from "next/link";

type FooterServicesProps = {
  items: NavigationItem[];
};

const FooterServices = ({ items }: FooterServicesProps) => {
  return (
    <section className={`${styles.footerSection} ${styles.footerServices}`}>
      <h2 className={styles.footerTitle}>Послуги</h2>
      <ul className={styles.footerList}>
        {items.map(({ id, label, link }) => (
          <li key={id} className={styles.footerItem}>
            {link ? (
              <Link
                href={link}
                className={`${styles.footerLink} ${styles.footerTextBase}`}
              >
                {label}
              </Link>
            ) : (
              <p className={`${styles.footerText} ${styles.footerTextBase}`}>
                {label}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FooterServices;

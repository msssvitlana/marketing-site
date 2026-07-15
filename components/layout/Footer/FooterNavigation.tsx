import Link from "next/link";
import styles from "./Footer.module.css";
import { NavigationItem } from "@/types/nav";

type FooterNavigationProps = {
  items: NavigationItem[];
};

const FooterNavigation = ({ items }: FooterNavigationProps) => {
  return (
    <section className={`${styles.footerSection} ${styles.footerNavigation}`}>
      <h2 className={styles.footerTitle}>Навігація</h2>
      <ul className={styles.footerList}>
        {items.map(({ id, label, link }) => (
          <li key={id} className={styles.footerItem}>
            {link ? (
              <Link
                className={`${styles.footerLink} ${styles.footerTextBase}`}
                href={link}
              >
                {label}
              </Link>
            ) : (
              <p className={`${styles.footerText} ${styles.footerTextBase}`}>{label}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FooterNavigation;

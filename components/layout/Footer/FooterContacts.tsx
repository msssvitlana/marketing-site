import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./Footer.module.css";
import { Contact } from "@/types/contacts";
import Icon from "@/components/ui/Icon/Icon";

type FooterContactsProps = {
  items: Contact[];
};

const FooterContacts = ({ items }: FooterContactsProps) => {
  return (
    <section className={styles.contactsSection}>
      <h2 className={styles.footerTitle}>Контакти</h2>
      <ul className={styles.contactsList}>
        {items.map(({ id, value, href, icon, target, rel }) => (
          <li key={id} className={`${styles.contactsItem} ${styles[id]}`}>
            <a
              href={href}
              target={target}
              rel={rel}
              className={`${styles.contactsLink} ${styles.footerTextBase}`}
            >
              <Icon
                width={24}
                height={24}
                name={icon}
                className={styles.contactsIcon}
              />
              <span className={styles.contactsText}>{value}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.contactsSocialWrap}>
        <SocialLinks
          listClassName={styles.contactsSocialList}
          linkClassName={styles.contactsSocialLink}
        />
      </div>
    </section>
  );
};

export default FooterContacts;

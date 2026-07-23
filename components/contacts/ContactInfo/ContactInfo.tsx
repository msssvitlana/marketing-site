import Icon from "@/components/ui/Icon/Icon";
import styles from "./ContactInfo.module.css";
import { Contact } from "@/types/contacts";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

type ContactInfoProps = {
  items: Contact[];
};

const ContactInfo = ({ items }: ContactInfoProps) => {
  return (
    <section className="sectionLast">
      <div className="container">
        <div className={styles.contactsWrap}>
          <div className={styles.contactsInfoContainer}>
            <h2 className={`sectionTitle ${styles.contactsTitle}`}>
              Наші <span className="accent">контакти</span>
            </h2>

            <ul className={styles.contactsList}>
              {items.map(({ id, value, href, icon, target, rel }) => (
                <li key={id} className={`${styles.contactsItem} ${styles[id]}`}>
                  <a
                    href={href}
                    className={`linkDefault ${styles.contactsLink}`}
                    target={target}
                    rel={rel}
                  >
                    <Icon
                      width={24}
                      height={24}
                      name={icon}
                      className={styles.contactsLinkIcon}
                    />

                    <span className={styles.contactsLinkText}>{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.contactsSocialContainer}>
              <p className={styles.contactsSocialTitle}>Ми у месенджерах:</p>
              <SocialLinks listClassName={styles.contactsSocialList} />
            </div>
          </div>
          <div className={styles.contactsMapContainer}>
            <iframe
              className={styles.contactsMap}
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2574.043585910776!2d23.982474999999994!3d49.822846000000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDnCsDQ5JzIyLjMiTiAyM8KwNTgnNTYuOSJF!5e0!3m2!1sru!2sua!4v1784831922735!5m2!1sru!2sua"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              title="Розташування ADA"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;

import Logo from "@/components/Logo/Logo";
import styles from "./Footer.module.css";
import FooterServices from "./FooterServices";
import FooterNavigation from "./FooterNavigation";
import FooterContacts from "./FooterContacts";
import { footerNavigation, navService } from "@/constants/nav";
import { contacts } from "@/constants/contacts";
import FooterBottom from "./FooterBottom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBackground}>
        <div className="container">
          <div className={styles.content}>
            <section className={styles.brand}>
              <Logo
                width={180}
                height={84}
                className={styles.brandLogo}
                iconClassName={styles.brandLogoIcon}
              />
              <p className={styles.brandDescription}>
                <span>Рекламні рішення будь-якої складності.</span>

                <span>
                  Від дизайну до реалізації масштабних рекламних конструкцій.
                </span>
              </p>
            </section>
            <FooterServices items={navService} />
            <FooterNavigation items={footerNavigation} />
            <FooterContacts items={contacts} />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
};

export default Footer;

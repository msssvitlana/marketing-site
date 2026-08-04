import styles from "./Services.module.css";
import Link from "next/link";

import Image from "next/image";
import Icon from "@/components/ui/Icon/Icon";
import { CompanyService } from "@/types/company";

type ServicesProps = {
  companyServices: CompanyService[];
};

const Services = ({ companyServices }: ServicesProps) => {
  return (
    <section className="sectionBase">
      <div className="container">
        <h2 className={`sectionTitle ${styles.servicesTitle}`}>
          Наші <span className="accent">послуги</span>
        </h2>
        <p className={`sectionDescription ${styles.servicesDescription}`}>
          Широкий спектр рекламних і не тільки послуг для вашого бізнесу.
        </p>

        <ul className={styles.servicesList}>
          {companyServices.map(({ id, anchor, photo, title, description }) => (
            <li className={styles.servicesItem} key={id}>
              <div className={styles.servicesItemImageWrap}>
                <Image
                  className={styles.servicesItemImage}
                  src={photo}
                  alt={title}
                  fill
                  sizes="(max-width: 767px) 100vw, 647px"
                />
              </div>
              <div className={styles.servicesItemContent}>
                <h3 className={styles.servicesItemTitle}>{title}</h3>
                <p
                  className={`sectionDescription ${styles.servicesItemDescription}`}
                >
                  {description}
                </p>
                <Link
                  className={`linkAccent ${styles.servicesLink}`}
                  href={`/services#${anchor}`}
                >
                  <span>Детальніше</span>
                  <Icon
                    className={styles.servicesIcon}
                    width={18}
                    height={18}
                    name="arrow-right"
                  />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;

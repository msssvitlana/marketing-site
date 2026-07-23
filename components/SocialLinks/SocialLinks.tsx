import { socials } from "@/constants/social";
import styles from "./SocialLinks.module.css";
import Icon from "../ui/Icon/Icon";

type SocialLinksProps = {
  listClassName?: string;
  linkClassName?: string;
};

const SocialLinks = ({ listClassName, linkClassName }: SocialLinksProps) => {
  return (
    <ul className={`${styles.socialList} ${listClassName ?? ""}`}>
      {socials.map(({ id, href, label, icon }) => (
        <li className={styles.socialItem} key={id}>
          <a
            className={`${styles.socialLink} ${linkClassName ?? ""}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon
              className={styles.socialIcon}
              width={24}
              height={24}
              name={icon}
            />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;

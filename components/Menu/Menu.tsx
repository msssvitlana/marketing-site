import HeaderBar from "../layout/Header/HeaderBar";
import NavigationPanel from "../Navigation/NavigationPanel";
import Social from "../Social/Social";
import PhoneLink from "../ui/PhoneLink/PhoneLink";
import styles from "./Menu.module.css";
import MenuCloseButton from "./MenuCloseButton";

type MenuProps = {
  onClose: () => void;
};

const Menu = ({ onClose }: MenuProps) => {
  return (
    <div className={styles.menuModal}>
      <HeaderBar className={styles.menuHeader}>
        <MenuCloseButton onCloseMenu={onClose} />
      </HeaderBar>

      <NavigationPanel variant="menu" onClose={onClose} />
      <div className={styles.menuActions}>
        <PhoneLink phone="+380673327701"/>

        <Social />
      </div>
    </div>
  );
};

export default Menu;

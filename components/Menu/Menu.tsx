import React from "react";
import HeaderBar from "../layout/Header/HeaderBar";
import NavigationPanel from "../Navigation/NavigationPanel";
import SocialLinks from "../SocialLinks/SocialLinks";
import PhoneLink from "../ui/PhoneLink/PhoneLink";
import styles from "./Menu.module.css";
import MenuCloseButton from "./MenuCloseButton";
import { COMPANY_PHONE } from "@/constants/company";

type MenuProps = {
  onClose: () => void;
  isOpen: boolean;
};

const Menu = ({ onClose, isOpen }: MenuProps) => {
  const closeMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div onClick={closeMenu} className={styles.menu}>
      <div className={styles.menuHeaderWrap}>
        <HeaderBar className={styles.menuHeader}>
          <div className={styles.menuHeaderInner}>
            <SocialLinks />
          </div>
          <MenuCloseButton onCloseMenu={onClose} />
        </HeaderBar>
      </div>

      <div className={`${styles.menuBody} ${isOpen ? styles.open : ""}`}>
        <NavigationPanel onClose={onClose} />
        <div className={styles.menuActions}>
          <PhoneLink phone={COMPANY_PHONE} className={styles.phoneNumber} />
          <div className={styles.menuActionsInner}>
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;

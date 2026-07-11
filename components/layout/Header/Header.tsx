"use client";

import styles from "./Header.module.css";
import NavigationPanel from "../../Navigation/NavigationPanel";
import Modal from "../../Modal/Modal";
import { useEffect, useState } from "react";
import Menu from "../../Menu/Menu";
import SocialLinks from "../../Social/Social";
import MenuToggleButton from "./MenuToggleButton";
import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import HeaderBar from "./HeaderBar";

const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openMenu = () => setIsOpenMenu(true);
  const closeMenu = () => setIsOpenMenu(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsOpenMenu(false);
      }
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <>
      <header className={styles.header}>
        <HeaderBar className={styles.headerMain}>
          <div className={styles.headerNavigationWrap}>
            <NavigationPanel />
          </div>

          <div className={styles.headerActions}>
            <div className={styles.headerActionsInner}>
              <SocialLinks />
            </div>

            <MenuToggleButton onClick={openMenu} />

            <PhoneLink phone="+380673327701" className={styles.headerPhone} />
          </div>
        </HeaderBar>
      </header>
      <Modal isOpen={isOpenMenu} onClose={closeMenu}>
        <Menu onClose={closeMenu} isOpen={isOpenMenu} />
      </Modal>
    </>
  );
};

export default Header;

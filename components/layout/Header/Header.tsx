"use client";

import { useEffect, useState } from "react";

import { COMPANY_PHONE } from "@/constants/company";
import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";

import HeaderBar from "./HeaderBar";
import MenuToggleButton from "./MenuToggleButton";
import NavigationPanel from "../../Navigation/NavigationPanel";
import Modal from "../../Modal/Modal";
import Menu from "../../Menu/Menu";
import SocialLinks from "../../SocialLinks/SocialLinks";

import styles from "./Header.module.css";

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

            <PhoneLink phone={COMPANY_PHONE} className={styles.headerPhone} />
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

"use client";

import styles from "./Header.module.css";
import NavigationPanel from "../../Navigation/NavigationPanel";
import Modal from "../../Modal/Modal";
import { useState } from "react";
import Menu from "../../Menu/Menu";
import Social from "../../Social/Social";
import MenuToggleButton from "./MenuToggleButton";
import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import HeaderBar from "./HeaderBar";

const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const openMenu = () => setIsOpenMenu(true);
  const closeMenu = () => setIsOpenMenu(false);

  return (
    <>
      <header className={styles.header}>
        <HeaderBar className={styles.headerMain}>
          <NavigationPanel variant="header" />

          <div className={styles.headerActions}>
            <Social />

            <MenuToggleButton onClick={openMenu} />

            <PhoneLink phone="+380673327701" className={styles.phoneNumber} />
          </div>
        </HeaderBar>
      </header>
      <Modal isOpen={isOpenMenu} onClose={closeMenu}>
        <Menu onClose={closeMenu} />
      </Modal>
    </>
  );
};

export default Header;

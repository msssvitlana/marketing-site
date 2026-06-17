import React from "react";
import Logo from "../../Logo/Logo";
import styles from "./Header.module.css";

type HeaderBarProps = {
  children: React.ReactNode;
  className?: string;
};

const HeaderBar = ({ children, className }: HeaderBarProps) => {
  return (
    <div className={className}>
      <Logo
        width={114}
        height={54}
        className={styles.logoLink}
        iconClassName={styles.iconLogo}
      />
      {children}
    </div>
  );
};

export default HeaderBar;

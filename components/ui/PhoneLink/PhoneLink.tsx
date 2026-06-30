import React from "react";
import styles from "./PhoneLink.module.css";

type PhoneLinkProps = {
  phone: string;
  children?: React.ReactNode;
  className?: string;
};

const PhoneLink = ({ phone, children, className }: PhoneLinkProps) => {
  return (
    <a
      href={`tel:${phone}`}
      className={`${styles.phoneNumber} ${className ?? ""}`}
    >
      {children ?? phone}
    </a>
  );
};

export default PhoneLink;

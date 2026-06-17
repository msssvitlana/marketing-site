import React from "react";

type PhoneLinkProps = {
  phone: string;
  children?: React.ReactNode;
  className?: string;
};

const PhoneLink = ({ phone, children, className }: PhoneLinkProps) => {
  return (
    <a href={`tel:${phone}`} className={className}>
      {children ?? phone}
    </a>
  );
};

export default PhoneLink;

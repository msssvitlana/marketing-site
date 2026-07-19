import { Contact } from "@/types/contacts";
import { COMPANY_PHONE } from "./company";

export const contacts: Contact[] = [
  {
    id: "phone",
    value: COMPANY_PHONE,
    href: `tel:${COMPANY_PHONE}`,
    icon: "phone",
  },
  {
    id: "email",
    value: "Ada.alex21@gmail.com",
    href: "mailto:ada.alex21@gmail.com",
    icon: "email",
  },
  {
    id: "address",
    value: "м. Львів, вул. Садова, 2а",
    href: "https://www.google.com/maps/search/?api=1&query=49.822846,23.982475",
    icon: "location",
    target: "_blank",
    rel: "noopener noreferrer",
  },
];

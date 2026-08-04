import { Contact } from "@/types/contacts";
import { companyPhone } from "./company";

export const contacts: Contact[] = [
  {
    id: "phone",
    value: companyPhone,
    href: `tel:${companyPhone}`,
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

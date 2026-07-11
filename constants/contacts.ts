import { Contact } from "@/types/contacts";

export const contacts: Contact[] = [
  {
    id: "phone",
    value: "+38 067 332 77 01",
    href: "tel:+380673327701",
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

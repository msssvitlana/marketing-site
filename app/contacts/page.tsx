import ContactInfo from "@/components/contacts/ContactInfo/ContactInfo";
import Hero from "@/components/contacts/Hero/Hero";
import { contacts } from "@/constants/contacts";

const Contacts = () => {
  return (
    <>
      <Hero />

      <ContactInfo items={contacts} />
    </>
  );
};

export default Contacts;

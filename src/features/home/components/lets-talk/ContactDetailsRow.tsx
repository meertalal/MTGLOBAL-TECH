import { Mail, MapPin, Phone } from "lucide-react";
import ContactInfoItem from "./ContactInfoItem";
import { useSiteSettings } from "../../../site-settings/useSiteSettings";

/** Left-column contacts pinned under copy (image layout). */
export default function ContactDetailsRow() {
  const settings = useSiteSettings();
  const email = settings.email;
  const phone = settings.phone;

  const phoneExtMatch = phone.match(/ext[.\- ]?(\d+)/i);
  const mainPhone = phone.replace(/[^\d+]/g, "");
  const phoneHref = phoneExtMatch
    ? `tel:${mainPhone};ext=${phoneExtMatch[1]}`
    : `tel:${mainPhone}`;

  const contactInfo = [
    {
      id: "email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      Icon: Mail,
    },
    {
      id: "location",
      label: "Location",
      value: settings.location,
      Icon: MapPin,
    },
    {
      id: "phone",
      label: "Phone",
      value: phone,
      href: phoneHref,
      Icon: Phone,
    },
  ];

  return (
    <ul className="flex flex-col gap-4" aria-label="Contact details">
      {contactInfo.map((item) => (
        <li key={item.id}>
          <ContactInfoItem
            label={item.label}
            value={item.value}
            href={item.href}
            Icon={item.Icon}
          />
        </li>
      ))}
    </ul>
  );
}

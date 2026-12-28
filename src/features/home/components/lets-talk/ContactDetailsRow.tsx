import { useLocation } from "react-router-dom";
import { MailOpen, Globe, PhoneCall } from "lucide-react";
import { letsTalkContactInfo } from "../../data/lets-talk.data";
import ContactInfoItem from "./ContactInfoItem";
import { useSiteSettings } from "../../../site-settings/useSiteSettings";

/** PayBlink placeholders shown only on the contact route. */
const payblinkContact = {
  email: "hello@payblink.com",
  phone: "+1 (000) 000-0000",
} as const;

/** Left-column contacts pinned under copy (image layout). */
export default function ContactDetailsRow() {
  const settings = useSiteSettings();
  const isContactPage =
    useLocation().pathname.replace(/\/+$/, "") === "/contact";
  const email = isContactPage ? payblinkContact.email : settings.email;
  const phone = isContactPage ? payblinkContact.phone : settings.phone;

  const phoneExtMatch = phone.match(/ext[.\- ]?(\d+)/i);
  const mainPhone = phone.replace(/[^\d+]/g, "");
  const phoneHref = phoneExtMatch
    ? `tel:${mainPhone};ext=${phoneExtMatch[1]}`
    : `tel:${mainPhone}`;

  /** Alternate icons used only on the contact route. */
  const contactIcons = [MailOpen, Globe, PhoneCall];

  const contactInfo = [
    {
      id: "email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      Icon: isContactPage ? contactIcons[0] : letsTalkContactInfo[0].Icon,
    },
    {
      id: "location",
      label: "Location",
      value: settings.location,
      Icon: isContactPage ? contactIcons[1] : letsTalkContactInfo[1].Icon,
    },
    {
      id: "phone",
      label: "Phone",
      value: phone,
      href: phoneHref,
      Icon: isContactPage ? contactIcons[2] : letsTalkContactInfo[2].Icon,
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

// components/footer/FooterColumn.tsx
import { FooterSection } from "@/lib/footerData";
import Link from "next/link";

interface Props {
  section: FooterSection;
}

const FooterColumn: React.FC<Props> = ({ section }) => {
  return (
    <div>
      <h3 className="font-semibold text-white mb-3">{section.title}</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        {section.links.map((link, i) => (
          <li key={i}>
            <Link href={link.href} className="hover:text-white transition">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;

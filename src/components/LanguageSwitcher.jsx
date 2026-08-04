import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { languages } from "../i18n";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const current = languages.find((l) => l.code === i18n.language)
    || languages.find((l) => i18n.language && i18n.language.startsWith(l.code))
    || languages[0];

  const onChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="flex items-center gap-1 text-gray-700">
      <Globe className="w-4 h-4" />
      <select
        value={current.code}
        onChange={onChange}
        aria-label="Select language"
        className="bg-transparent text-xs sm:text-sm outline-none cursor-pointer"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;

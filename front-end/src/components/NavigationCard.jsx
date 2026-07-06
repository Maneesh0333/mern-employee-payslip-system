import { Link } from "react-router-dom";

const NavigationCard = ({
  to,
  icon,
  iconBg,
  iconColor,
  title,
  description,
  accentColor,
}) => {
  return (
    <Link
      to={to}
      className="group bg-white rounded-3xl shadow-lg border border-slate-200 p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <div
          className={`${iconBg} ${iconColor} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl`}
        >
          {icon}
        </div>

        <span
          className={`${accentColor} font-medium group-hover:translate-x-1 transition-transform`}
        >
          Open →
        </span>
      </div>

      <h2 className="text-3xl font-bold text-slate-800 mb-3">{title}</h2>

      <p className="text-slate-500 leading-relaxed">{description}</p>
    </Link>
  );
};

export default NavigationCard;
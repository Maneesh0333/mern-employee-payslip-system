import React from "react";

const Header = ({
  title,
  description,
  TitleClassName,
  DescriptionClassName,
}) => {
  return (
    <div className="mb-10">
      <h1
        className={`text-5xl font-bold text-slate-800 mb-3 ${TitleClassName}`}
      >
        {title}
      </h1>

      <p className={`text-slate-500 text-lg ${DescriptionClassName}`}>
        {description}
      </p>
    </div>
  );
};

export default Header;

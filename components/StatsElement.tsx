import React from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa6";

interface StatsElementProps {
  title: string;
  value: string | number;
  subText?: string;
  trend?: "up" | "down";
  trendValue?: string;
  icon?: React.ReactNode;
}

const StatsElement = ({ title, value, subText, trend, trendValue, icon }: StatsElementProps) => {
  return (
    <div className="w-80 h-32 bg-gradient-to-br from-blue-500 to-blue-600 text-white flex flex-col justify-center p-6 rounded-xl shadow-md max-md:w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="flex justify-between items-center w-full mb-1">
        <h4 className="text-sm font-medium text-blue-100 uppercase tracking-wider">{title}</h4>
        {icon && <div className="text-blue-200 opacity-80">{icon}</div>}
      </div>
      <p className="text-3xl font-bold tracking-tight mb-1">{value}</p>
      <div className="flex gap-x-2 items-center text-xs">
        {trend && (
          <span className={`flex gap-x-0.5 items-center font-semibold ${trend === "up" ? "text-green-300" : "text-red-300"}`}>
            {trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
            {trendValue}
          </span>
        )}
        <span className="text-blue-200">{subText}</span>
      </div>
    </div>
  );
};

export default StatsElement;

import React from "react";

export const ProgressCard = ({
  title,
  subtitle,
  percentage,
  status,
  description,
}) => {
  const getStatusBadgeClasses = (color) => {
    const colorClasses = {
      orange: "bg-orange-100 text-orange-800 border-orange-200",
      red: "bg-red-100 text-red-800 border-red-200",
      green: "bg-green-100 text-green-800 border-green-200",
    };
    return colorClasses[color] || colorClasses.orange;
  };

  const getProgressBarColor = (color) => {
    const colorClasses = {
      orange: "bg-orange-500",
      red: "bg-red-500",
      green: "bg-green-500",
    };
    return color ? colorClasses[color] : "bg-blue-500";
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            {description && <p className="text-sm text-gray-500">{description}</p>}
          </div>
          {status && (
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClasses(
                status.color
              )}`}
            >
              {status.label}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-2xl font-bold text-gray-900">{percentage}%</span>
        <div className="h-2 w-full rounded-full bg-gray-200">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getProgressBarColor(status?.color)}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

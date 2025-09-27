import React from "react";
import { CheckCircle } from "lucide-react";

export const SuggestedStep = () => {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-lg border-2 border-green-100 bg-gradient-to-r from-green-50 to-blue-50 p-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <CheckCircle className="h-6 w-6 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900">Suggested Next Step</h3>
          <p className="mt-1 text-sm text-gray-600">Keep momentum by taking this step</p>
          <p className="mt-3 text-base text-gray-800">Complete your next learning module</p>
        </div>
      </div>
      <button
        type="button"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-4 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700"
      >
        Do it now
      </button>
    </div>
  );
};

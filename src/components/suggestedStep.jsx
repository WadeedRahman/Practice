import React from 'react';
import { CheckCircle } from 'lucide-react';

export const SuggestedStep = () => {
  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-100 p-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <CheckCircle className="h-6 w-6 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Suggested Next Step
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            Keep momentum by taking this step
          </p>
          <p className="text-base text-gray-800 mb-4">
            Complete your next learning module
          </p>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
            Do it now
          </button>
        </div>
      </div>
    </div>
  );
};
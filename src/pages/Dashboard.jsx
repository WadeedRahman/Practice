import React, { useState } from 'react';
import { Header } from '../components/Header';
import { ProgressCard } from '../components/progressCard';
import { LearningChart } from '../components/learningChart';
import { SuggestedStep } from '../components/suggestedStep';

export const Dashboard = () => {
  const [lastActive] = useState('23/08/2025, 14:23:51');

  const progressData = [
    {
      title: 'Modules Completed',
      subtitle: '9 of 14',
      percentage: 64,
      description: '64% complete',
    },
    {
      title: 'Resume Readiness',
      subtitle: 'How close your resume is to job-ready',
      percentage: 72,
      status: { label: 'On Track', color: 'orange' },
    },
    {
      title: 'Interview Readiness',
      subtitle: 'Confidence across interview loops',
      percentage: 38,
      status: { label: 'Needs Work', color: 'red' },
    },
    {
      title: 'Profile Completeness',
      subtitle: 'Resume + LinkedIn + Portfolio',
      percentage: 84,
      status: { label: 'Strong', color: 'green' },
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <Header userName="Rohit" />
      
      <main className="flex-1 p-6">
        {/* Progress Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {progressData.map((card, index) => (
            <ProgressCard
              key={index}
              title={card.title}
              subtitle={card.subtitle}
              percentage={card.percentage}
              status={card.status}
              description={card.description}
            />
          ))}
        </div>

        {/* Chart Section */}
        <div className="mb-8">
          <LearningChart />
        </div>

        {/* Suggested Next Step */}
        <div className="mb-6">
          <SuggestedStep />
        </div>

        {/* Footer */}
        <div className="text-right">
          <p className="text-sm text-gray-500">Last active: {lastActive}</p>
        </div>
      </main>
    </div>
  );
};
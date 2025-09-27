import React, { useMemo, useState } from "react";
import { Header } from "../components/Header";
import { ProgressCard } from "../components/progressCard";
import { LearningChart } from "../components/learningChart";
import { SuggestedStep } from "../components/suggestedStep";
import { useAppLayout } from "../components/AppLayoutProvider.jsx";

export const Dashboard = () => {
  const [lastActive] = useState("23/08/2025, 14:23:51");
  const { openSidebar } = useAppLayout();

  const progressData = useMemo(
    () => [
      {
        title: "Modules Completed",
        subtitle: "9 of 14",
        percentage: 64,
        description: "64% complete",
      },
      {
        title: "Resume Readiness",
        subtitle: "How close your resume is to job-ready",
        percentage: 72,
        status: { label: "On Track", color: "orange" },
      },
      {
        title: "Interview Readiness",
        subtitle: "Confidence across interview loops",
        percentage: 38,
        status: { label: "Needs Work", color: "red" },
      },
      {
        title: "Profile Completeness",
        subtitle: "Resume + LinkedIn + Portfolio",
        percentage: 84,
        status: { label: "Strong", color: "green" },
      },
    ],
    []
  );

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <Header userName="Rohit" onMenuToggle={openSidebar} />

      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
          </section>

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <LearningChart />
            </div>
            <div className="flex h-full flex-col">
              <SuggestedStep />
            </div>
          </section>

          <section className="flex justify-end">
            <p className="text-sm text-gray-500">Last active: {lastActive}</p>
          </section>
        </div>
      </main>
    </div>
  );
};

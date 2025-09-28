import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, Layers } from "lucide-react";
import { Header } from "../components/Header";
import { useAppLayout } from "../components/AppLayoutProvider.jsx";
import { mockLearningModules } from "../lib/mockLearningModules";

export default function LearningModuleDetail() {
  const { openSidebar } = useAppLayout();
  const { moduleId } = useParams();
  const module = mockLearningModules.find((item) => item.id === moduleId);

  if (!module) {
    return (
      <div className="flex flex-1 flex-col bg-gray-50">
        <Header userName="Rohit" onMenuToggle={openSidebar} />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-medium text-gray-500">We couldn't find that module.</p>
          <Link
            to="/learning-modules"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Learning Modules
          </Link>
        </main>
      </div>
    );
  }

  const sectionsCompleted = module.sectionsList.filter((section) => section.complete).length;

  return (
    <div className="flex flex-1 flex-col bg-gray-50">
      <Header userName="Rohit" onMenuToggle={openSidebar} />

      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-4xl">
          <Link
            to="/learning-modules"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Learning Modules
          </Link>

          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{module.moduleNumber}</p>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">{module.name}</h1>
            <p className="mt-3 text-sm text-gray-600">{module.description}</p>

            <div className="mt-8 mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-blue-600">Sections</p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-blue-900">
                  <Layers className="h-4 w-4" />
                  {sectionsCompleted} / {module.sections}
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Estimated Time</p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Clock className="h-4 w-4" />
                  {module.estimatedTime}
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Completion</p>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-xs text-gray-500">
                    <span>Progress</span>
                    <span>{module.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Module Sections</h2>
              <ul className="space-y-3">
                {module.sectionsList.map((section, index) => {
                  const sectionNumber = index + 1;
                  const isSectionOne = module.id === "career-story" && sectionNumber === 1;

                  const sectionContent = (
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {sectionNumber}. {section.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {section.complete ? "Completed" : "Pending"}
                      </p>
                    </div>
                  );

                  return (
                    <li
                      key={section.title}
                      className={`flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 ${
                        isSectionOne ? "transition-shadow hover:shadow-sm" : ""
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-1 h-5 w-5 ${section.complete ? "text-green-500" : "text-gray-300"}`}
                        aria-hidden="true"
                      />
                      {isSectionOne ? (
                        <Link
                          to={`/learning-modules/${module.id}/section-1?page=1`}
                          className="flex-1 text-left text-sm text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        >
                          {sectionContent}
                        </Link>
                      ) : (
                        sectionContent
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

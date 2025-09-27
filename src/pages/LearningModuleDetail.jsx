import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, Layers } from "lucide-react";
import { Header } from "../components/Header";
import { mockLearningModules } from "../lib/mockLearningModules";

export default function LearningModuleDetail() {
  const { moduleId } = useParams();
  const module = mockLearningModules.find((item) => item.id === moduleId);

  if (!module) {
    return (
      <div className="flex-1 flex flex-col bg-gray-50">
        <Header userName="Rohit" />
        <main className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-gray-500 mb-4">We couldn't find that module.</p>
          <Link
            to="/learning-modules"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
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
    <div className="flex-1 flex flex-col bg-gray-50">
      <Header userName="Rohit" />

      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/learning-modules"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Learning Modules
          </Link>

          <section className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
            <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">{module.moduleNumber}</p>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">{module.name}</h1>
            <p className="mt-3 text-sm text-gray-600">{module.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 mb-8">
              <div className="rounded-lg bg-blue-50 border border-blue-100 px-4 py-3">
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Sections</p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-blue-900">
                  <Layers className="h-4 w-4" />
                  {sectionsCompleted} / {module.sections}
                </div>
              </div>
              <div className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Estimated Time</p>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Clock className="h-4 w-4" />
                  {module.estimatedTime}
                </div>
              </div>
              <div className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Completion</p>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{module.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Module Sections</h2>
              <ul className="space-y-3">
                {module.sectionsList.map((section, index) => (
                  <li
                    key={section.title}
                    className="flex items-start gap-3 rounded-lg border border-gray-200 px-4 py-3 bg-gray-50"
                  >
                    <CheckCircle2
                      className={`h-5 w-5 mt-1 ${section.complete ? "text-green-500" : "text-gray-300"}`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {index + 1}. {section.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {section.complete ? "Completed" : "Pending"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

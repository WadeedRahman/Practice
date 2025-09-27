import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { Header } from "../components/Header";
import { useAppLayout } from "../components/AppLayoutProvider.jsx";
import { mockLearningModules } from "../lib/mockLearningModules";

const formatSectionsLabel = (count) => `${count} section${count === 1 ? "" : "s"}`;

export default function LearningModules() {
  const { openSidebar } = useAppLayout();

  return (
    <div className="flex flex-1 flex-col bg-gray-50">
      <Header userName="Rohit" onMenuToggle={openSidebar} />

      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Learning Modules</h1>
              <p className="mt-2 text-sm text-gray-600">
                Stay on track with curated sprints that move you toward offer-ready confidence.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white px-5 py-3 shadow-sm">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Overall Progress</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-gray-900">
                  {Math.round(
                    mockLearningModules.reduce((total, mod) => total + mod.progress, 0) /
                      mockLearningModules.length || 0
                  )}
                  %
                </span>
                <span className="text-sm text-gray-500">average completion</span>
              </div>
            </div>
          </div>

          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {mockLearningModules.map((module) => (
              <article
                key={module.id}
                className="flex h-full flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <header>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {module.moduleNumber}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-gray-900">{module.name}</h2>
                  <p className="mt-2 text-sm text-gray-600">{module.description}</p>
                </header>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-4 w-4 text-gray-400" />
                    {formatSectionsLabel(module.sections)}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    {module.estimatedTime}
                  </span>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs text-gray-500">
                    <span>Progress</span>
                    <span>{module.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-auto">
                  <Link
                    to={`/learning-modules/${module.id}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    Open
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}

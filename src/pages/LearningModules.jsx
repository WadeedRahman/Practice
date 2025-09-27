import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { Header } from "../components/Header";
import { mockLearningModules } from "../lib/mockLearningModules";

const formatSectionsLabel = (count) => `${count} section${count === 1 ? "" : "s"}`;

export default function LearningModules() {
  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <Header userName="Rohit" />

      <main className="flex-1 p-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Learning Modules</h1>
            <p className="mt-2 text-sm text-gray-600">
              Stay on track with curated sprints that move you toward offer-ready confidence.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-1">Overall Progress</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-gray-900">{Math.round(
                mockLearningModules.reduce((total, mod) => total + mod.progress, 0) /
                  mockLearningModules.length || 0
              )}%</span>
              <span className="text-sm text-gray-500">average completion</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockLearningModules.map((module) => (
            <article
              key={module.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col gap-4 transition hover:shadow-md"
            >
              <header>
                <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">{module.moduleNumber}</p>
                <h2 className="mt-1 text-lg font-semibold text-gray-900">{module.name}</h2>
                <p className="mt-2 text-sm text-gray-600">{module.description}</p>
              </header>

              <div className="flex items-center gap-4 text-sm text-gray-600">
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
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Progress</span>
                  <span>{module.progress}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${module.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-auto">
                <Link
                  to={`/learning-modules/${module.id}`}
                  className="inline-flex items-center justify-center w-full rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 text-sm font-medium transition-colors"
                >
                  Open
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}


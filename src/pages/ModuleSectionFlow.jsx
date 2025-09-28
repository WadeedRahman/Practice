import React, { useMemo } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Header } from "../components/Header";
import { useAppLayout } from "../components/AppLayoutProvider.jsx";
import { mockLearningModules } from "../lib/mockLearningModules";
import { module01Section1Pages } from "../content/module01Section1Pages";
import { clampPageNumber, formatPageFraction } from "../lib/moduleSectionFlow.js";

const TOTAL_PAGES = module01Section1Pages.length;

export default function ModuleSectionFlow() {
  const { openSidebar } = useAppLayout();
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const module = useMemo(
    () => mockLearningModules.find((item) => item.id === moduleId),
    [moduleId]
  );

  if (!module || module.id !== "career-story") {
    return (
      <div className="flex flex-1 flex-col bg-gray-50">
        <Header userName="Rohit" onMenuToggle={openSidebar} />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-medium text-gray-500">We could not find that section.</p>
          <Link
            to="/learning-modules"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            Back to Learning Modules
          </Link>
        </main>
      </div>
    );
  }

  const parsedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const currentPageNumber = clampPageNumber(parsedPage, TOTAL_PAGES);
  const currentIndex = currentPageNumber - 1;
  const currentPage = module01Section1Pages[currentIndex];

  const goToPage = (page) => {
    navigate(`?page=${page}`, { replace: true });
  };

  const handlePrev = () => {
    if (currentPageNumber > 1) {
      goToPage(currentPageNumber - 1);
    }
  };

  const handleNext = () => {
    if (currentPageNumber < TOTAL_PAGES) {
      goToPage(currentPageNumber + 1);
    }
  };

  const handleDone = () => {
    navigate(`/learning-modules/${moduleId}`);
  };

  return (
    <div className="flex flex-1 flex-col bg-gray-50">
      <Header userName="Rohit" onMenuToggle={openSidebar} />

      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <Link
            to={`/learning-modules/${moduleId}`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            Back to {module.moduleNumber}
          </Link>

          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{module.moduleNumber}</p>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">
              Section 1: {module.sectionsList[0].title}
            </h1>
            <p className="mt-1 text-sm text-gray-500">{formatPageFraction(currentPageNumber, TOTAL_PAGES)}</p>

            <div className="mt-8 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">{currentPage.title}</h2>
              <p className="text-sm leading-6 text-gray-700">{currentPage.body}</p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentPageNumber === 1}
                className={`inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  currentPageNumber === 1
                    ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                Previous
              </button>

              {currentPageNumber < TOTAL_PAGES ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center rounded-lg border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDone}
                  className="inline-flex items-center justify-center rounded-lg border border-green-600 bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                >
                  Done
                </button>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

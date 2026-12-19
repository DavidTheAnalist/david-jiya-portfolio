
import { useState, useEffect } from "react";

const Academy = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isTutorialsVisible, setIsTutorialsVisible] = useState(true);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
  const handleEscape = (event) => {
    if (event.key === "Escape" && selectedTutorial) {
      if (isMaximized) {
        setIsMaximized(false);
      } else {
        setSelectedTutorial(null);
      }
    }
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    window.removeEventListener("keydown", handleEscape);
  };
}, [selectedTutorial, isMaximized]);

const categories = [
  "All",
  "SQL",
  "Excel",
  "Python",
  "Power BI",
  "Tableau",
];

const tutorials = [
  {
    id: 1,
    title: "Introduction to SQL",
    category: "SQL",
    description: "Understand SQL and how it is used to work with databases.",
    level: "Beginner",
    youtubeId: "NnHiR-dBHCM",
  },
  {
    id: 2,
    title: "Excel Functions and Formulas",
    category: "Excel",
    description: "Learn how to use Excel functions to analyse information.",
    level: "Beginner",
    youtubeId: "yEwMhiYf3ss",
  },
  {
    id: 3,
    title: "Introduction to Python for Data Analysis",
    category: "Python",
    description: "Explore Python and its role in modern data analytics.",
    level: "Beginner",
    youtubeId: "",
  },
  {
    id: 4,
    title: "Getting Started with Power BI",
    category: "Power BI",
    description: "Discover how to transform data into interactive reports.",
    level: "Beginner",
    youtubeId: "",
  },
  {
    id: 5,
    title: "Introduction to Tableau",
    category: "Tableau",
    description: "Learn the foundations of data visualisation with Tableau.",
    level: "Beginner",
    youtubeId: "",
  },
  {
    id: 6,
    title: "Understanding SQL Joins",
    category: "SQL",
    description: "Learn how to combine information from multiple tables.",
    level: "Intermediate",
    youtubeId: "",
  },
];

const filteredTutorials =
  activeCategory === "All"
    ? tutorials
    : tutorials.filter(
        (tutorial) => tutorial.category === activeCategory
      );

const handleCategoryChange = (category) => {
  if (category === activeCategory) {
    setIsCategoryOpen(false);
    return;
  }

  setIsTutorialsVisible(false);
  setIsCategoryOpen(false);

  setTimeout(() => {
    setActiveCategory(category);
    setIsTutorialsVisible(true);
  }, 500);
};
  return (
    <main className="bg-white text-black">

      {/* Hero Section */}
      <section className="min-h-[75vh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20">

        <div className="max-w-4xl">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-6">
            DEE-ANALYST / ACADEMY
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8">
            Learn SQL.
            <br />
            Think Analytically.
            <br />
            Solve Real Problems.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed mb-10">
            Welcome to DEE-ANALYST Academy, a learning space designed to help
            you develop practical skills in SQL, Excel, Python, Power BI and
            Tableau, and become confident solving real-world data problems.
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href="#learning-paths"
              className="bg-black rounded-full text-white px-8 py-4 text-sm font-medium hover:bg-gray-800 hover-lift"
            >
              Explore Learning Paths
            </a>

            <a
              href="#tutorials"
              className="border border-gray-300 rounded-full px-8 py-4 text-sm font-medium hover:bg-blue-50 hover:border-blue-500 hover:text-blue-700 hover-lift"
            >
              Browse Tutorials
            </a>

          </div>

        </div>

      </section>

            
      {/* Learning Categories Section */}
      <section
        id="learning-paths"
        className="px-6 md:px-16 lg:px-24 py-24 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              EXPLORE THE ACADEMY
            </p>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Learn the Tools. Master the Skills.
            </h2>

            <p className="text-gray-600 leading-8">
              Explore practical tutorials covering the essential tools
              used by modern data analysts. Learn at your own pace,
              practise your skills, and apply what you learn to real-world
              data problems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* SQL */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 card-hover hover:border-blue-400">
              <p className="text-sm text-gray-400 font-medium mb-6">
                01 / DATABASE MANAGEMENT
              </p>
              <h3 className="text-2xl font-bold mb-4">SQL</h3>
              <p className="text-gray-600 leading-7 mb-8">
                Learn database management, querying, data manipulation,
                and extracting meaningful insights from structured data.
              </p>
              <p className="text-sm font-semibold">Explore SQL Tutorials →</p>
            </div>

            {/* Excel */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 card-hover hover:border-blue-400">
              <p className="text-sm text-gray-400 font-medium mb-6">
                02 / SPREADSHEET ANALYSIS
              </p>
              <h3 className="text-2xl font-bold mb-4">Microsoft Excel</h3>
              <p className="text-gray-600 leading-7 mb-8">
                Develop spreadsheet skills through formulas, functions,
                data cleaning, PivotTables, charts, and interactive dashboards.
              </p>
              <p className="text-sm font-semibold">Explore Excel Tutorials →</p>
            </div>

            {/* Python */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 card-hover hover:border-blue-400">
              <p className="text-sm text-gray-400 font-medium mb-6">
                03 / PROGRAMMING & ANALYSIS
              </p>
              <h3 className="text-2xl font-bold mb-4">Python</h3>
              <p className="text-gray-600 leading-7 mb-8">
                Learn Python for data analysis, including data cleaning,
                manipulation, exploration, and visualisation.
              </p>
              <p className="text-sm font-semibold">Explore Python Tutorials →</p>
            </div>

            {/* Power BI */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 card-hover hover:border-blue-400">
              <p className="text-sm text-gray-400 font-medium mb-6">
                04 / BUSINESS INTELLIGENCE
              </p>
              <h3 className="text-2xl font-bold mb-4">Power BI</h3>
              <p className="text-gray-600 leading-7 mb-8">
                Transform raw data into meaningful business insights
                using data modelling, DAX, reports, and interactive dashboards.
              </p>
              <p className="text-sm font-semibold">Explore Power BI Tutorials →</p>
            </div>

            {/* Tableau */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 card-hover hover:border-blue-400">
              <p className="text-sm text-gray-400 font-medium mb-6">
                05 / DATA VISUALISATION
              </p>
              <h3 className="text-2xl font-bold mb-4">Tableau</h3>
              <p className="text-gray-600 leading-7 mb-8">
                Discover data visualisation, interactive dashboards,
                analytical storytelling, and presenting insights effectively.
              </p>
              <p className="text-sm font-semibold">Explore Tableau Tutorials →</p>
            </div>

          </div>
        </div>
      </section>

      
      {/* Tutorial Library Section */}
      <section
        id="tutorials"
        className="px-6 md:px-16 lg:px-24 py-24"
      >
        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              VIDEO LEARNING LIBRARY
            </p>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Learn Through Practical Tutorials.
            </h2>

            <p className="text-gray-600 leading-8">
              Explore tutorials covering different data analytics
              tools and techniques. Select a category to find lessons
              that match your learning interests.
            </p>
          </div>

          
{/* Modern Category Dropdown */}
<div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
  <div className="relative w-full md:w-80">
  <label className="block text-sm font-medium text-gray-700 mb-3">
    Browse Tutorials by Category
  </label>

  <button
    type="button"
    onClick={() => setIsCategoryOpen((prev) => !prev)}
    className={`w-full flex items-center justify-between border bg-white px-5 py-4 text-sm rounded-xl transition-all duration-300 ${
      isCategoryOpen
        ? "border-blue-500 ring-4 ring-blue-100"
        : "border-gray-300 hover:border-gray-500"
    }`}
    aria-expanded={isCategoryOpen}
    aria-haspopup="listbox"
  >
    <span className="font-medium text-gray-800">
      {activeCategory === "All"
        ? "All Tutorials"
        : activeCategory}
    </span>

    <svg
      className={`w-5 h-5 text-gray-500 transition-transform duration-500 ease-in-out ${
        isCategoryOpen ? "rotate-180" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m6 9 6 6 6-6"
      />
    </svg>
  </button>

  <div
    className={`absolute z-30 top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden transition-all duration-500 ease-in-out origin-top ${
      isCategoryOpen
        ? "opacity-100 translate-y-0 scale-100 visible"
        : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
    }`}
    role="listbox"
  >
    {categories.map((category) => (
      <button
        key={category}
        type="button"
        role="option"
        aria-selected={activeCategory === category}
        onClick={() => handleCategoryChange(category)}
        className={`w-full flex items-center justify-between px-5 py-3.5 text-sm text-left transition-colors duration-300 ease-in-out ${
          activeCategory === category
            ? "bg-blue-50 text-blue-700 font-semibold"
            : "text-gray-700 hover:bg-gray-50 hover:text-blue-700"
        }`}
      >
        {category === "All" ? "All Tutorials" : category}

        {activeCategory === category && (
          <span className="text-blue-600">✓</span>
        )}
      </button>
    ))}
      </div>

  <a
    href="https://www.youtube.com/@Dee-Analyst"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-blue-600 transition-colors duration-300 sm:mb-1"
  >
    Visit My YouTube Channel

    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 17 17 7M7 7h10v10"
      />
    </svg>
  </a>
  </div>
</div>
          
          {/* Tutorial Cards */}
          <div
  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ease-in-out ${
    isTutorialsVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-3"
  }`}
>

            {filteredTutorials.map((tutorial) => (
              <div
                key={tutorial.id}
                className="group border border-gray-200 bg-white rounded-2xl overflow-hidden card-hover hover:border-blue-400 transition-colors duration-300"
              >

                {/* Video Thumbnail */}
<button
  type="button"
  disabled={!tutorial.youtubeId}
  onClick={() => setSelectedTutorial(tutorial)}
  className="w-full aspect-video bg-gradient-to-br from-gray-100 to-blue-50 flex items-center justify-center relative overflow-hidden disabled:cursor-default"
>
  {tutorial.youtubeId ? (
    <>
      <img
        src={`https://img.youtube.com/vi/${tutorial.youtubeId}/hqdefault.jpg`}
        alt={tutorial.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition">
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500 transition-all duration-500 shadow-lg">
          <span className="text-black text-2xl ml-1 group-hover:text-white transition-colors duration-300">▶</span>
        </div>
      </div>
    </>
  ) : (
    <div className="flex flex-col items-center justify-center">
      <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
        <span className="text-white text-xl ml-1">▶</span>
      </div>

      <p className="text-xs text-gray-500 mt-4 uppercase tracking-widest">
        Video Coming Soon
      </p>
    </div>
  )}
</button>

                {/* Tutorial Information */}
                <div className="p-7">

                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {tutorial.category}
                    </span>

                    <span className="text-xs text-gray-400">
                      {tutorial.level}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    <button
                      type="button"
                      disabled={!tutorial.youtubeId}
                      onClick={() => setSelectedTutorial(tutorial)}
                      className="text-left transition-colors duration-300 hover:text-blue-600 disabled:cursor-default disabled:hover:text-black"
                    >
                      {tutorial.title}
                    </button>
                  </h3>

                  <p className="text-sm text-gray-600 leading-7 mb-7">
                    {tutorial.description}
                  </p>

                  <div className="border-t border-gray-200 pt-5">
                    <span className="text-sm font-medium text-gray-400 italic">
                      Video link coming soon
                    </span>
                  </div>

                </div>

              </div>
            ))}

          </div>

          {filteredTutorials.length === 0 && (
            <p className="text-gray-500">
              No tutorials available in this category yet.
            </p>
          )}

        </div>
      </section>

{/* Large Video Player Modal */}
{selectedTutorial && (
  <div className="fixed inset-0 z-50 bg-black md:bg-black/75 flex items-center justify-center p-0 md:p-8 overflow-hidden">

    <div
      className={`w-full lg:bg-white lg:rounded-2xl md:overflow-hidden md:shadow-2xl md:transition-all md:duration-500 ${
        isMaximized
          ? "lg:w-[75vw] md:max-w-[1400px] md:max-h-[98vh]"
          : "md:w-[min(85vw,800px)]"
      }`}
    >

      {/* Mobile Close Bar */}
      <div className="flex lg:hidden justify-end px-4 py-3">
        <button
          type="button"
          onClick={() => {
            setSelectedTutorial(null);
            setIsMaximized(false);
          }}
          className="text-white hover:text-red-400 transition-colors"
          aria-label="Close video"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      {/* Desktop Video Header */}
      <div className="hidden lg:flex items-center justify-between px-6 py-4 border-b border-gray-100">

        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
            {selectedTutorial.category} / {selectedTutorial.level}
          </p>

          <h2 className="text-lg font-bold text-black truncate">
            {selectedTutorial.title}
          </h2>
        </div>

        <div className="flex items-center gap-4 ml-3 shrink-0">

          {/* Maximize / Restore */}
          <button
            type="button"
            onClick={() => setIsMaximized((prev) => !prev)}
            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
            aria-label={isMaximized ? "Restore video size" : "Maximise video"}
            title={isMaximized ? "Restore" : "Maximise"}
          >
            {isMaximized ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="4" y="4" width="12" height="12" rx="1" />
                <path d="M8 16v4h12V8h-4" />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
              </svg>
            )}
          </button>

          {/* Close */}
          <button
            type="button"
            onClick={() => {
              setSelectedTutorial(null);
              setIsMaximized(false);
            }}
            className="text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full p-2 transition-all duration-300"
            aria-label="Close video"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

        </div>
      </div>

      {/* YouTube Player */}
      <div className="relative w-full aspect-video bg-black">
        <iframe
          key={selectedTutorial.youtubeId}
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${selectedTutorial.youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={selectedTutorial.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      {/* Desktop Player Footer */}
      <div className="hidden md:block px-6 py-3">
        <p className="text-xs text-gray-500 text-center">
          Use the player controls to adjust video quality or enter fullscreen.
        </p>
      </div>

    </div>
  </div>
)}
      {/* Quick Insights Section */}
      <section className="px-6 md:px-16 lg:px-24 py-20 bg-black text-white rounded-3xl mx-4 md:mx-8 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-10">

          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-5">
              LEARN SOMETHING IN MINUTES
            </p>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Quick <span className="text-blue-400">Insights.</span>
            </h2>

            <p className="text-gray-300 leading-8">
              Short, engaging videos covering data analytics concepts,
              industry insights, useful tips, and practical knowledge.
              Learn something valuable, even when you have just a few minutes.
            </p>
          </div>

          <div>
            <a
              href="https://www.youtube.com/@Dee-Analyst/shorts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white text-black px-8 py-4 text-sm font-semibold hover:bg-gray-200 transition hover-lift"
            >
              Explore Quick Insights →
            </a>
          </div>

        </div>
      </section>


    </main>
  );
};

export default Academy;

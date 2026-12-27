import { Link } from "react-router-dom";


const Projects = () => {
  
const featuredProject = {
  number: "01",
  title: "Employee Sentiment Analysis",
  category: "Python & AI",
  description:
    "A text analytics project involving employee feedback classification, sentiment analysis and identification of workplace concerns.",
  tools: ["Python", "Pandas", "Scikit-learn", "TextBlob"],
  image: `${import.meta.env.BASE_URL}employee-sentiment-card.png`,
};

const projects = [
  {
    number: "02",
    slug: "covid-19-data-exploration",
    title: "COVID-19 Data Exploration",
    image: `${import.meta.env.BASE_URL}covid-19-cover.png`,
    category: "SQL Analysis",
    description:
      "An exploratory analysis of COVID-19 data using SQL to investigate infection rates, death percentages, vaccination progress and global trends.",
    tools: ["SQL", "PostgreSQL", "Data Analysis"],
  },
  {
    number: "03",
    slug: "bike-sales-dashboard",
    title: "Bike Sales Dashboard",
    category: "Excel Dashboard",
    image: `${import.meta.env.BASE_URL}bike-sales-cover.png`,
    description:
      "An interactive Excel dashboard designed to explore bike sales performance and communicate important business insights through visualizations.",
    tools: ["Microsoft Excel", "Pivot Tables", "Charts"],
  },
  {
    number: "04",
    slug: "seattle-airbnb-analysis",
    title: "Seattle Airbnb Analysis",
    category: "Data Visualization",
    image: `${import.meta.env.BASE_URL}seattle-airbnb-cover.png`,
    description:
      "An interactive Tableau visualization exploring Seattle Airbnb listings, pricing patterns and accommodation trends.",
    tools: ["Tableau", "Data Visualization"],
  },
];

  return (
    <section className="py-20">

      {/* Page Heading */}
      <div className="mb-16 animate-fade-in">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
          My Work
        </p>

        <h1 className="text-5xl md:text-6xl font-bold text-black tracking-tight">
          Projects<span className="text-gray-400">.</span>
        </h1>

        <p className="text-gray-500 leading-8 mt-6 max-w-2xl text-[15px] md:text-base">
          A collection of analytical projects demonstrating
          my ability to clean, explore, analyze and visualize
          data to uncover meaningful insights and support
          informed decision-making.
        </p>
      </div>


{/* Featured Project */}
<div className="mb-16 border border-gray-200 bg-white rounded-2xl p-8 md:p-10 card-hover hover:border-blue-400 transition-colors duration-300">
  <div className="flex items-center justify-between mb-8">
    <span className="text-sm font-medium text-gray-400">
      FEATURED PROJECT
    </span>

    <span className="text-xs uppercase tracking-wider text-gray-500">
      {featuredProject.category}
    </span>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

{/* Featured Project Image */}
<div className="min-h-[280px] overflow-hidden rounded-xl bg-gray-100">
  <img
    src={featuredProject.image}
    alt="Employee Sentiment Analysis project cover"
    className="w-full h-full min-h-[280px] object-cover transition-transform duration-700 hover:scale-105"
  />
</div>

    {/* Project Information */}
    <div>
      <p className="text-sm text-gray-400 mb-3">
        PROJECT {featuredProject.number}
      </p>

      <h2 className="text-3xl md:text-4xl font-bold text-black mb-5">
        {featuredProject.title}
      </h2>

      <p className="text-gray-500 leading-8 mb-7">
        {featuredProject.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {featuredProject.tools.map((tool) => (
          <span
            key={tool}
            className="bg-gray-100 rounded-full text-gray-700 px-3 py-2 text-xs"
          >
            {tool}
          </span>
        ))}
      </div>

      <Link
  to="/projects/employee-sentiment-analysis"
  className="inline-block rounded-full bg-black text-white px-7 py-3 text-sm hover:bg-blue-600 transition-all duration-300 hover-lift"
>
  View Project →
</Link>
    </div>

  </div>
</div>

      {/* Other Projects */}
<div className="mb-20">
  <div className="mb-8">
    <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-3">
      More Projects
    </p>
    <h2 className="text-3xl font-bold text-black">
      Other Work<span className="text-gray-400">.</span>
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {projects.map((project) => (
      <div
        key={project.number}
        className="group border border-gray-200 bg-white rounded-2xl p-7 card-hover hover:border-blue-400 transition-colors duration-300"
      >
        <div className="flex items-center justify-between mb-7">
          <span className="text-sm text-gray-400 font-medium">
            PROJECT {project.number}
          </span>

          <span className="text-xs uppercase tracking-wider text-gray-500">
            {project.category}
          </span>
        </div>

        <div className="mb-6 overflow-hidden rounded-xl bg-gray-100">
  <img
    src={project.image}
    alt={`${project.title} project cover`}
    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
  />
</div>

        <h3 className="text-2xl font-semibold text-black mb-4">
          {project.title}
        </h3>

        <p className="text-gray-500 leading-7 mb-7">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="bg-gray-100 rounded-full text-gray-700 px-3 py-2 text-xs"
            >
              {tool}
            </span>
          ))}
        </div>

        <Link
  to={`/projects/${project.slug}`}
  className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-blue-600 transition-colors duration-300"
>
  View Project →
</Link>
      </div>
    ))}
  </div>
</div>

      {/* Closing Message */}
      <div className="mt-20 border-t border-gray-200 pt-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-black tracking-tight">
          Interested in working together?
        </h2>

        <p className="text-gray-500 mt-3 mb-6">
          Let's discuss how data and analytical thinking
          can help solve your business challenges.
        </p>

        <Link
          to="/contact"
          className="inline-block rounded-full bg-black text-white px-7 py-3 text-sm hover:bg-blue-600 transition-all duration-300 hover-lift"
>
          Get In Touch
        </Link>
      </div>

    </section>
  );
};

export default Projects;

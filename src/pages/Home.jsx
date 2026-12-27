
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full py-16 md:py-20">

        {/* Left: Introduction */}
        <div className="relative z-10 animate-fade-in">
          <p className="text-sm uppercase tracking-[0.25em] text-gray-500 mb-5">
            Data Analyst <span className="mx-2">·</span> Business Analyst
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black leading-[1.08]">
            Turning data into meaningful insights.
          </h1>

          <p className="text-gray-600 leading-8 mt-7 max-w-xl text-base md:text-lg">
            I'm David Jiya, an analyst passionate about transforming
            data into insights that support better decisions.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/projects"
              className="bg-black rounded-full text-white px-7 py-3.5 text-sm font-medium hover:bg-gray-800 hover-lift"
            >
              Explore My Work <span className="ml-2">→</span>
            </Link>

            <Link
              to="/about"
              className="border border-gray-400 rounded-full text-black px-7 py-3.5 text-sm font-medium hover:bg-black hover:text-white hover:border-black hover-lift"
            >
              More About Me
            </Link>
          </div>
        </div>

        {/* Right: Profile Photograph */}
        <div className="relative flex justify-center md:justify-end items-center">
          <div className="absolute w-[280px] h-[280px] md:w-[420px] md:h-[420px] rounded-full bg-gray-200/70 -z-10" />

          <img
            src={`${import.meta.env.BASE_URL}profile.png`}
            alt="David Jiya"
            className="relative w-full max-w-md md:max-w-lg h-[420px] md:h-[540px] object-contain object-bottom animate-fade-in transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 items-center gap-3 text-sm text-gray-500">
        <span className="h-10 w-px bg-gray-400" />
        Scroll Down <span>↓</span>
      </div>
    </section>


    {/* About Preview */}
    <section className="py-24 border-t border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Introduction */}
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-5">
            01 / About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight mb-7">
            More than numbers.
            <br />
            A passion for solving problems.
          </h2>

          <p className="text-gray-600 leading-8 mb-5">
            My journey brings together data analytics, teaching,
            entrepreneurship and technology. I enjoy exploring
            data, identifying patterns and turning findings into
            practical solutions.
          </p>

          <p className="text-gray-600 leading-8 mb-8">
            From analytical projects to real-world business
            activities, I believe good decisions begin with
            understanding the information behind them.
          </p>

          <Link
            to="/about"
            className="inline-flex items-center gap-3 border-b border-black pb-2 text-sm font-medium text-black hover:gap-5 transition-all duration-300"
          >
            Discover My Journey <span>→</span>
          </Link>
        </div>

        {/* Skills Preview */}
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-6">
            Areas of Focus
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              "SQL & Databases",
              "Python Analytics",
              "Excel & Reporting",
              "Power BI",
              "Tableau",
              "Business Analysis",
              "Data Visualization",
              "AI & Automation",
            ].map((skill, index) => (
              <div
                key={skill}
                className="border border-gray-200 bg-white rounded-xl p-5 min-h-[85px] flex items-center hover:bg-black hover:text-white hover:border-black card-hover transition-colors duration-300"
              >
                <span className="text-xs text-blue-500 mr-3 font-semibold">
                  0{index + 1}
                </span>
                <span className="text-sm font-medium">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>


    {/* Featured Project */}
    <section className="py-24 border-t border-gray-200">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
          02 / Selected Work
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-black">
          Featured Project<span className="text-gray-400">.</span>
        </h2>

        <p className="text-gray-500 leading-8 mt-5 max-w-2xl">
          A closer look at one of my analytical projects,
          showcasing how data and technology can help
          uncover meaningful insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Project Image */}
        <div className="overflow-hidden rounded-2xl bg-gray-100 card-hover group">
          <img
            src={`${import.meta.env.BASE_URL}employee-sentiment-card.png`}
            alt="Employee Sentiment Analysis project"
            className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Project Details */}
        <div>
          <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">
            Internship Project / Python & AI
          </p>

          <h3 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Employee Sentiment Analysis
          </h3>

          <p className="text-gray-600 leading-8 mb-7">
            An NLP project exploring employee email sentiment
            using Python and machine learning techniques to
            identify patterns, monitor sentiment and uncover
            potential workplace concerns.
          </p>

          <div className="flex flex-wrap gap-2 mb-9">
            {["Python", "Pandas", "Scikit-learn", "TextBlob"].map((tool) => (
              <span
                key={tool}
                className="border border-gray-200 bg-white rounded-full px-4 py-2 text-xs font-medium text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors duration-300"
              >
                {tool}
              </span>
            ))}
          </div>

          <Link
            to="/projects/employee-sentiment-analysis"
            className="inline-flex items-center gap-3 bg-black text-white rounded-full px-7 py-3 text-sm hover:bg-gray-800 transition hover-lift"
          >
            Explore Featured Project <span>→</span>
          </Link>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-black border-b border-black pb-2 hover:gap-4 transition-all duration-300"
        >
          Discover All Projects <span>→</span>
        </Link>
      </div>
    </section>


    {/* Academy Preview */}
    <section className="py-24 border-t border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* Academy Introduction */}
        <div className="animate-fade-in">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-5">
            03 / DEE-ANALYST ACADEMY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight tracking-tight mb-7">
            Learn.
            <br />
            Practise.
            <br />
            Analyse.
          </h2>

          <p className="text-gray-600 leading-8 mb-8 max-w-xl">
            Explore practical tutorials designed to help you
            develop data analytics skills, understand essential
            tools and apply what you learn to real-world problems.
          </p>

          <a
            href="/academy"
            className="inline-flex items-center gap-3 bg-black text-white rounded-full px-7 py-3.5 text-sm font-medium hover:bg-gray-800 transition hover-lift"
          >
            Explore the Academy <span>→</span>
          </a>
        </div>

        {/* Learning Areas */}
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-6">
            Learning Areas
          </p>

          <div className="border-t border-gray-300">
            {[
              ["01", "SQL", "Database querying and analysis"],
              ["02", "Microsoft Excel", "Formulas, PivotTables and dashboards"],
              ["03", "Python", "Programming and data analysis"],
              ["04", "Power BI", "Business intelligence and reporting"],
              ["05", "Tableau", "Data visualization and storytelling"],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex items-center justify-between gap-4 py-5 border-b border-gray-300 group hover:bg-white hover:px-4 transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <span className="text-xs text-gray-400 mt-1">
                    {number}
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold text-black group-hover:translate-x-1 transition-transform">
                      {title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {description}
                    </p>
                  </div>
                </div>

                <span className="text-gray-400 group-hover:text-black transition">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>


      {/* FAQ Section */}
      <section className="py-24 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* FAQ Introduction */}
          <div className="animate-fade-in">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-5">
              04 / FAQ
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight tracking-tight mb-7">
              Got questions?
              <br />
              I've got answers.
            </h2>

            <p className="text-gray-600 leading-8 max-w-md">
              Here are a few things you might want to know about my work,
              skills and learning resources.
            </p>
          </div>

          {/* FAQ Questions */}
          <div className="group border-b border-gray-300 hover:border-blue-400 transition-colors duration-300">
            {[
              {
                question: "What do you do?",
                answer:
                  "I work across data analytics and business analysis, using data to identify patterns, communicate insights and support better decision-making.",
              },
              {
                question: "What tools and technologies do you use?",
                answer:
                  "My toolkit includes SQL, Python, Microsoft Excel, Power BI, Tableau and automation tools such as Microsoft Power Automate.",
              },
              {
                question: "Do you create data analytics tutorials?",
                answer:
                  "Yes. Through DEE-ANALYST Academy, I share practical tutorials covering SQL, Excel, Python, Power BI and Tableau.",
              },
              {
                question: "Can I view your previous projects?",
                answer:
                  "Absolutely. Visit the Projects page to explore selected case studies, project summaries and available deliverables.",
              },
              {
                question: "Are you open to collaboration?",
                answer:
                  "Yes. I'm open to meaningful opportunities to collaborate, learn and contribute to data-driven projects. Feel free to get in touch.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group border-b border-gray-300"
              >
                <summary className="flex items-center justify-between gap-5 py-6 cursor-pointer list-none hover:px-2 transition-all duration-300">
                  <span className="text-base md:text-lg font-medium text-black">
                    {item.question}
                  </span>

                  <span className="text-xl text-gray-500 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="text-gray-600 text-sm leading-7 pb-6 pr-8">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>


      {/* Closing CTA Section */}
      <section className="py-24 border-t border-gray-200">
        <div className="bg-black text-white rounded-2xl px-8 py-16 md:px-16 md:py-20 animate-fade-in">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-6">
            Let's Connect
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-7">
                Have a project
                <br />
                or idea in mind?
              </h2>

              <p className="text-gray-300 leading-8 max-w-lg">
                Whether it's a data-driven project, a collaboration
                or an opportunity to create something meaningful,
                I'd be glad to hear from you.
              </p>
            </div>

            <div className="md:text-right">
              <Link
                to="/contact"
                className="inline-flex items-center gap-4 bg-white text-black rounded-full px-8 py-4 text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 hover-lift"
              >
                Let's Talk
                <span className="text-lg">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Home;


const About = () => {
  const skills = [
    "SQL",
    "Python",
    "Microsoft Excel",
    "Power BI",
    "Tableau",
    "Data Cleaning",
    "Data Visualization",
    "Sentiment Analysis",
    "Business Analysis",
    "Microsoft Power Automate",
  ];

  return (
    <section className="py-20">

      {/* Page Heading */}
      <div className="mb-16 animate-fade-in">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
          Get to know me
        </p>

        <h1 className="text-5xl md:text-6xl font-bold text-black tracking-tight">
          About Me<span className="text-gray-400">.</span>
        </h1>
      </div>

      {/* Professional Introduction */}
      <div className="max-w-4xl mb-20 animate-fade-in">
        <h2 className="text-3xl font-bold text-black tracking-tight mb-6">
          Who I Am
        </h2>

        <p className="text-gray-600 leading-8 mb-5">
          I am David Jiya, a Data Analyst and Business Analyst
          passionate about transforming raw data into meaningful
          insights that support informed decision-making.
        </p>

        <p className="text-gray-600 leading-8">
          My professional journey combines analytical thinking,
          teaching, entrepreneurship and practical business
          experience. I enjoy exploring data, identifying patterns,
          solving problems and communicating findings in ways
          that make a difference.
        </p>
      </div>

      {/* Professional Journey */}
      <div className="mb-20 animate-fade-in">
        <h2 className="text-2xl font-semibold text-black mb-8">
          My Journey
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="border border-gray-200 bg-white rounded-2xl p-7 card-hover hover:border-blue-400 transition-colors duration-300">
            <h3 className="text-xl font-bold text-black mb-4">
              Data Analytics
            </h3>
            <p className="text-gray-600 leading-7">
              Developing practical analytical solutions using
              SQL, Python, Excel, Power BI and Tableau to
              extract insights and support business decisions.
            </p>
          </div>

          <div className="border border-gray-200 bg-white rounded-2xl p-7 card-hover hover:border-blue-400 transition-colors duration-300">
            <h3 className="text-xl font-bold text-black mb-4">
              Teaching & Mentorship
            </h3>
            <p className="text-gray-600 leading-7">
              Bringing several years of teaching and mentorship
              experience, with a focus on Mathematics,
              quantitative reasoning and knowledge sharing.
            </p>
          </div>

          <div className="border border-gray-200 bg-white rounded-2xl p-7 card-hover hover:border-blue-400 transition-colors duration-300">
            <h3 className="text-xl font-bold text-black mb-4">
              Entrepreneurship
            </h3>
            <p className="text-gray-600 leading-7">
              Managing practical catfish farming activities
              through Dzuma Fish Farm, gaining experience in
              operations, planning and business management.
            </p>
          </div>

          <div className="border border-gray-200 bg-white rounded-2xl p-7 card-hover hover:border-blue-400 transition-colors duration-300">
            <h3 className="text-xl font-bold text-black mb-4">
              AI & Technology
            </h3>
            <p className="text-gray-600 leading-7">
              Exploring artificial intelligence, data processing,
              automation and machine learning applications
              to solve practical problems.
            </p>
          </div>

        </div>
      </div>

      {/* Technical Skills */}
      <div className="animate-fade-in">
        <h2 className="text-3xl font-bold text-black tracking-tight mb-8">
           Technical Skills<span className="text-gray-400">.</span>
        </h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="border border-gray-200 bg-white rounded-full px-5 py-3 text-sm font-medium text-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover-lift cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
};

export default About;

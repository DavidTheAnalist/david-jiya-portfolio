
import { Link } from "react-router-dom";

const testimonials = [];

function Testimonials() {
  return (
    <section className="min-h-[70vh] py-20">

      {/* Page Heading */}
      <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500 mb-4">
          Testimonials
        </p>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
          What People Say
        </h1>

        <p className="text-gray-600 leading-8 text-base md:text-lg max-w-2xl mx-auto">
          Feedback and experiences from people I've had the opportunity
          to work, learn and collaborate with.
        </p>
      </div>

      {/* Testimonials */}
      {testimonials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-8 bg-white"
            >
              <p className="text-gray-600 leading-7 mb-8">
                "{item.message}"
              </p>

              <div>
                <h3 className="font-semibold text-black">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center border border-gray-200 rounded-2xl px-8 py-16 bg-white card-hover hover:border-blue-400 transition-colors duration-300">
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            Testimonials Coming Soon
          </h2>

          <p className="text-gray-600 leading-8">
            This space will feature feedback from people I've worked
            with and those who have experienced my work. Check back
            soon for updates.
          </p>
        </div>
      )}

      {/* Back to Home */}
      <div className="text-center mt-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-black text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-blue-600 transition-all duration-300 hover-lift"
        >
          <span>←</span>
          Back to Home
        </Link>
      </div>

    </section>
  );
}

export default Testimonials;

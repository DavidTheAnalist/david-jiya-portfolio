import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa6";

function Contact() {
  const socialLinks = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/david-jiya-7b9b69311/",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/DavidTheAnalist",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/davidjiya_deeanalyst/",
  },
  {
    name: "X",
    icon: FaXTwitter,
    url: "https://x.com/official_blingz",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    url: "https://www.facebook.com/david.jiya.1",
  },
];

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
      `Hello David,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    window.location.href = `mailto:jiyadavid1@outlook.com?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <main className="bg-white text-black min-h-screen">

      {/* Page Heading */}
      <section className="px-6 md:px-12 lg:px-20 pt-20 pb-12">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Get in touch
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
            Let's Start a <span className="text-gray-400">Conversation.</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl leading-8">
            Have a project in mind, a job opportunity, or an idea you'd
            like to discuss? I'd be happy to hear from you. Let's connect
            and explore how we can create something meaningful together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left Column - Contact Information */}
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold tracking-tight mb-8">
              Contact Information
            </h2>

            {/* Email */}
<div className="border-b border-gray-200 pb-6 mb-6">
  <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
    Email
  </p>

  <a
    href="mailto:jiyadavid1@outlook.com"
    className="flex items-center gap-3 text-lg md:text-xl font-medium hover:text-gray-500 transition break-all"
  >
    <FaEnvelope size={20} className="shrink-0" />
    jiyadavid1@outlook.com
  </a>
</div>

            {/* Phone */}
<div className="border-b border-gray-200 pb-6 mb-8">
  <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
    Phone
  </p>

  <a
    href="tel:+2348151444482"
    aria-label="Call David"
    title="Call David"
    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-gray-300 text-black hover:bg-black hover:text-white hover:border-black transition-all duration-300"
  >
    <FaPhone size={18} />
  </a>
</div>

            {/* Social Media */}
<h3 className="text-xl font-bold mb-5">
  Connect with me
</h3>

<div className="space-y-0">
  {socialLinks.map((social) => {
    const Icon = social.icon;

    return (
      <a
        key={social.name}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.name}
        title={social.name}
        className="flex items-center justify-between border-b border-gray-200 py-5 group hover:px-3 hover:bg-gray-50 transition-all duration-300"
      >
        {/* Social Media Icon */}
        <Icon
          size={23}
          className="text-black group-hover:text-blue-600 group-hover:scale-110 transition-all duration-300"
        />

        {/* Slanted Arrow */}
        <span cclassName="text-xl text-gray-500 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
          ↗
        </span>
      </a>
    );
  })}
</div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-10 card-hover">
            <h2 className="text-2xl font-bold tracking-tight mb-3">
               Send Me a Message
            </h2>

            <p className="text-gray-600 mb-8">
              Fill in the details below and I'll look forward to hearing from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="What is this about?"
                  className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Write your message here..."
                  className="w-full rounded-xl bg-white border border-gray-300 px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-black text-white py-4 font-semibold hover:bg-blue-600 transition-all duration-300 hover-lift"
              >
                Send Message →
              </button>

              <p className="text-xs text-gray-500">
                Submitting opens your email application with the message
                prepared for sending.
              </p>

            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;

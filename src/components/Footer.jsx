
import { Link } from "react-router-dom";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa6";

function Footer() {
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

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Academy", path: "/academy" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16">

          {/* Brand and Description */}
          <div>
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight"
            >
              DAVID JIYA.
            </Link>

            <p className="text-gray-600 text-sm leading-7 mt-5 max-w-sm">
              Data Analyst | Business Analyst | AI Enthusiast.
              Turning data into meaningful insights and practical solutions.
            </p>

            <a
              href="mailto:jiyadavid1@outlook.com"
              className="inline-flex items-center gap-3 mt-6 text-sm font-medium hover:text-gray-500 transition"
            >
              <FaEnvelope size={17} />
              jiyadavid1@outlook.com
            </a>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm text-gray-600 hover:text-black hover:translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              Follow Along
            </h3>

            <p className="text-sm text-gray-600 leading-7 mb-6">
              Connect with me and follow my work, projects and learning journey.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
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
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="border-t border-gray-200 py-6 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-xs text-gray-500">
            © 2026 David Jiya. All rights reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="text-sm font-medium flex items-center gap-2 hover:text-gray-500 transition"
          >
            Back to Top
            <span className="text-lg">↑</span>
          </button>

        </div>
      </div>
    </footer>
  );
}

export default Footer;

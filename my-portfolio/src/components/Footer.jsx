

// export default Footer;
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Copyright */}
        <p className="text-center md:text-left text-sm">
          © {new Date().getFullYear()} - All rights reserved by{" "}
          <span className="text-yellow-400 font-semibold">Md. Anamul Haque</span>
        </p>

        {/* Right: Social Links */}
        <div className="flex gap-4 justify-center md:justify-end">
          <a
            href="https://github.com/Anamul029"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-xl transition-all"
          >
            <FaGithub />
          </a>
          <a
            href="https://web.facebook.com/profile.php?id=100054799467994"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-xl transition-all"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.linkedin.com/in/md-anamul-haque15177/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full text-xl transition-all"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from "react-router-dom";
import ReactIcon from "../../assets/react-icon";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="p-4 bg-gray-800 text-white">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="transition hover:brightness-95 active:brightness-90"
          >
            <ReactIcon />
          </Link>
          <div className="flex gap-4 text-2xl">
            <a
              href="https://www.youtube.com/@ujitoueda"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500 transition-colors"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors"
            >
              <FaInstagram />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <FaTwitter />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

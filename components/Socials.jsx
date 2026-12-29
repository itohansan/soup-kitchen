import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPinterest,
} from "react-icons/fa";

export default function Socials() {
  return (
    <div className=" flex flex-1  gap-4 items-center cursor-pointer md:text-2xl xl:text-3xl mr-5">
      <a
        className=""
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebook className="hover:text-[var(--deep-orange)]  transition " />
      </a>
      <a href="https://x.com" target="_blank" rel="noopener noreferrer">
        <FaTwitter className="hover:text-[var(--deep-orange)] transition" />
      </a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
        <FaInstagram className="hover:text-[var(--deep-orange)]  transition" />
      </a>
      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
        <FaYoutube className="hover:text-[var(--deep-orange)] transition" />
      </a>
      <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
        <FaPinterest className="hover:text-[var(--deep-orange)]  transition" />
      </a>
    </div>
  );
}

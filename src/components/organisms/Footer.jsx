export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-gray-700 mt-auto bg-gray-900/30 text-center">
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex gap-6">
          <a
            href="https://github.com/Harsh-Mahatha"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-white transition-colors font-medium"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/harshmahatha/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-blue-400 transition-colors font-medium"
          >
            LinkedIn
          </a>
        </div>
        <span className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Harsh Mahatha. Built by me
          ofcourse.
        </span>
      </div>
    </footer>
  );
}

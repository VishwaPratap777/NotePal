/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

export function SiteFooter() {
  return (
    <footer>
      <hr className="opacity-100 dark:opacity-35" />
      <div className="mb-6 mt-14 flex justify-between items-center mx-6 md:mx-16 lg:mx-32 flex-col md:flex-row font-wotfard">
        <div className="opacity-50 hidden lg:block">
          &#169; Notes Buddy 2025
        </div>
        <div className="flex items-center gap-2">
          <Link
            className="opacity-50 hover:opacity-100 transition-opacity duration-300 ease-in-out hidden lg:block"
            href="/"
          >
            Home
          </Link>
          <span className="opacity-40 hidden lg:block">|</span>

          <Link
            className="opacity-50 hover:opacity-100 transition-opacity duration-300 ease-in-out hidden lg:block"
            href="/notes"
          >
            Notes
          </Link>
          <span className="opacity-40 hidden lg:block"> </span>
          <Link
            className="flex gap-2 hover:text-green-500 transition-colors duration-300 ease-in-out opacity-50"
            target="_blank"
            href="https://chat.whatsapp.com/EcretA1N7eCFQeHecm1uWO"
          >
                      </Link>
        </div>
        <div className="flex items-center gap-2">
          <p className="opacity-50 transition-all duration-300 ease-in-out">
            Built with ❤️ by Witbix
          </p>
        </div>
      </div>
    </footer>
  );
}

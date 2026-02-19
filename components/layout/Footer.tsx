import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="text-lg font-semibold">Taste of India</p>
            <p className="mt-3 text-sm text-gray-600">
              Authentic pure vegetarian dining in Bhopal. Family dining, catering
              and events.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-sm font-semibold text-gray-900">Quick Links</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-black">
                Home
              </Link>
              <Link href="/menu" className="hover:text-black">
                Menu
              </Link>
              <Link href="/gallery" className="hover:text-black">
                Gallery
              </Link>
              <Link href="/contact" className="hover:text-black">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-gray-900">Contact</p>
            <div className="mt-3 space-y-2 text-sm text-gray-600">
              <p>
                L-1, Radhakrishna Shopping Complex, Near Sargam Cinema / Metro
                Gate No. 3, Zone-II, M.P. Nagar, Bhopal (MP) 462011
              </p>

              <p>
                <a className="hover:text-black" href="tel:+919827029374">
                  +91 98270 29374
                </a>
              </p>

              <p>
                <a
                  className="hover:text-black"
                  href="mailto:tasteofindiampngr@gmail.com"
                >
                  tasteofindiampngr@gmail.com
                </a>
              </p>

              <p className="text-xs text-gray-500">
                Timings: 9:00 AM – 11:00 PM (Open all days)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-sm text-gray-600">
          © {new Date().getFullYear()} Taste of India, Bhopal. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
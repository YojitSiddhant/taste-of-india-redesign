"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
            Authentic Pure Veg Dining in Bhopal
          </h1>

          <p className="mt-6 max-w-md text-lg text-gray-600">
            Family Dining • South & North Indian • Catering • Events
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {/* Primary Brand Button */}
            <Link
              href="/contact"
              className="rounded-lg bg-[var(--brand-600)] px-7 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              Book a Table
            </Link>

            {/* Secondary Button */}
            <Link
              href="/menu"
              className="rounded-lg border border-gray-300 bg-white px-7 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              Order Online
            </Link>

            {/* Call Button */}
            <a
              href="tel:+919827029374"
              className="rounded-lg border border-gray-300 bg-white px-7 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              Call Now
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE PLACEHOLDER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border bg-gray-50 p-6 card-shadow"
        >
          <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
          <p className="mt-3 text-xs text-gray-500">
            Hero food image / video will be placed here.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <Link href="/" className="text-2xl font-extrabold text-gray-950">
              xen<span className="text-indigo-600">loop</span>.
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
              Building better digital experiences through
              innovation, simplicity and technology.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gray-900">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-gray-500">
              <Link href="/">Home</Link>
              <Link href="/login">Login</Link>
              <Link href="/signup">Sign Up</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gray-900">
              Get in Touch
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              Have questions about Xenloop?
              Stay connected with us.
            </p>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-100 pt-6 text-center text-sm text-gray-400">
          © 2026 Xenloop. All rights reserved.
        </div>

      </div>
    </footer>
  );
}


import Link from "next/link";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Layers,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Experience smooth and efficient digital workflows designed to save your time.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Platform",
    description:
      "Keep your information protected with a security-focused platform.",
  },
  {
    icon: Layers,
    title: "Easy Integration",
    description:
      "Bring your tools and workflows together in one convenient place.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">

          {/* Hero Content */}
          <div>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm">
              <Zap size={15} />
              Welcome to the future
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-950 md:text-6xl">
              Build smarter.
              <br />
              Work <span className="text-indigo-600">better.</span>
              <br />
              Grow faster.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-500">
              Discover a smarter way to manage your digital
              experience. Simplify your workflow and move
              your ideas forward with Xenloop.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Get Started <ArrowRight size={18} />
              </Link>

              <a
                href="#features"
                className="rounded-lg border border-gray-200 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:bg-gray-50"
              >
                Explore Features
              </a>

            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-gray-500">

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-500" />
                Simple to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-500" />
                Modern experience
              </span>

            </div>

          </div>

          {/* Hero Illustration */}
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-indigo-200 opacity-30 blur-3xl" />

            <div className="relative rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl shadow-indigo-100 md:p-10">

              <div className="flex items-center justify-between border-b border-gray-100 pb-5">

                <div>
                  <p className="text-sm font-medium text-gray-400">
                    Dashboard Overview
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    Welcome back!
                  </h3>
                </div>

                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Rocket size={25} />
                </div>

              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl bg-indigo-50 p-5">
                  <p className="text-sm text-gray-500">Performance</p>
                  <h3 className="mt-3 text-3xl font-bold text-indigo-700">
                    98%
                  </h3>
                  <p className="mt-2 text-xs text-indigo-500">
                    Excellent progress
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50 p-5">
                  <p className="text-sm text-gray-500">Efficiency</p>
                  <h3 className="mt-3 text-3xl font-bold text-purple-700">
                    92%
                  </h3>
                  <p className="mt-2 text-xs text-purple-500">
                    Looking great
                  </p>
                </div>

              </div>

              <div className="mt-6 rounded-2xl border border-gray-100 p-5">

                <h4 className="font-semibold text-gray-900">
                  Your progress
                </h4>

                <div className="mt-5 space-y-5">

                  {[
                    { name: "Planning", value: "85%" },
                    { name: "Development", value: "70%" },
                    { name: "Optimization", value: "95%" },
                  ].map((item) => (
                    <div key={item.name}>

                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-gray-600">
                          {item.name}
                        </span>
                        <span className="font-semibold text-gray-900">
                          {item.value}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: item.value }}
                        />
                      </div>

                    </div>
                  ))}

                </div>

              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4">
                <CheckCircle2 className="text-green-600" size={22} />
                <p className="text-sm font-medium text-green-700">
                  Everything is running smoothly!
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">

            <span className="font-semibold text-indigo-600">
              OUR FEATURES
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
              Everything you need to move forward
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Powerful features designed to make your
              digital experience easier and more productive.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-100 bg-white p-8 transition hover:-translate-y-2 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50"
                >

                  <div className="inline-flex rounded-xl bg-indigo-50 p-4 text-indigo-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-500">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-gray-50 py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>
            <span className="font-semibold text-indigo-600">
              WHY XENLOOP?
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-950 md:text-4xl">
              Simplicity meets innovation.
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              We believe technology should make life easier.
              Xenloop brings simplicity, performance and
              modern design together to help you achieve more.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Join Xenloop <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl bg-indigo-600 p-10 text-white md:p-14">

            <Rocket size={45} />

            <h3 className="mt-8 text-3xl font-bold">
              Turn your ideas into reality.
            </h3>

            <p className="mt-5 leading-8 text-indigo-100">
              Take the next step with a modern digital
              experience built around simplicity and innovation.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              Get Started
            </Link>

          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section id="contact" className="px-6 py-24">

        <div className="mx-auto max-w-5xl rounded-3xl bg-gray-950 px-8 py-16 text-center text-white md:px-16">

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to get started?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Take your first step towards a smarter digital
            experience with Xenloop.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-7 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >
            Create Your Account <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      <Footer />

    </main>
  );
}

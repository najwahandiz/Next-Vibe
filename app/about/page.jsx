import Image from "next/image"

export default function About() {
  return (
    <section className="bg-[#FAF7F2] py-24">
      <div className="container mx-auto px-6 space-y-24">

        {/* Section 1 - About Intro */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-orange-500 font-semibold tracking-wide">
              ABOUT US
            </span>
            <h2 className="text-4xl font-bold mt-3">
              Trusted Home Service Professionals
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              We provide high-quality home services including roofing, plumbing,
              electrical work, and maintenance. Our certified professionals
              ensure safety, reliability, and long-lasting solutions for your home.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              With years of experience and a customer-first approach, we guarantee
              excellence in every project we handle.
            </p>
          </div>

          <div className="relative h-[420px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/team2.jpg"
              alt="Home service team"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Section 2 - Why Choose Us */}
        <div className="text-center">
          <span className="text-orange-500 font-semibold tracking-wide">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl font-bold mt-3 mb-12">
            We Deliver Quality & Trust
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3">Certified Experts</h3>
              <p className="text-gray-600">
                Our technicians are trained, certified, and experienced to handle
                all types of home services professionally.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3">Reliable Support</h3>
              <p className="text-gray-600">
                We provide fast response times and ongoing support to ensure
                customer satisfaction at every step.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3">Affordable Pricing</h3>
              <p className="text-gray-600">
                Transparent pricing with no hidden fees. Quality services that
                fit your budget.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 - Mission & Stats */}
        <div className="bg-black text-white rounded-2xl px-10 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-orange-500 font-semibold tracking-wide">
                OUR MISSION
              </span>
              <h2 className="text-4xl font-bold mt-3">
                Making Homes Safer & Better
              </h2>
              <p className="mt-6 text-gray-300 leading-relaxed">
                Our mission is to deliver reliable, efficient, and affordable home
                services while building long-term relationships with our clients.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                <h3 className="text-4xl font-bold text-orange-500">10+</h3>
                <p className="mt-2 text-gray-300">Years Experience</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold text-orange-500">5K+</h3>
                <p className="mt-2 text-gray-300">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold text-orange-500">4.9</h3>
                <p className="mt-2 text-gray-300">Customer Rating</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold text-orange-500">24/7</h3>
                <p className="mt-2 text-gray-300">Support</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

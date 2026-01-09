import Link from "next/link"
import { Linkedin, Youtube, Facebook, Instagram, Headset, ArrowRight } from "lucide-react"

export default function Home() {

  const specialists = [
  {
    name: "Juan Carlos",
    role: "Plumber",
    image: "/pman.jpg",
  },
  {
    name: "Alexander Paul",
    role: "electrician",
    image: "/elman.jpg",
  },
  {
    name: "Katrin David",
    role: "Professional cleaner",
    image: "/cleanwoman.jpg",
  },
  {
    name: "Sarah James",
    role: "chef",
    image: "/chefWoman.jpg",
  },
]

  return (
<div>
      <section className="relative min-h-screen flex items-center">

        <img src="./hero.png" 
          alt="heroSectin services picture"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/*---- Dark overlay ---*/}
        <div className="absolute inset-0 bg-black/50"></div>

        {/*---- Content ---*/}
        <div className="relative z-10 px-6 container mx-auto mt-20">
          <span className="text-orange-500 uppercase tracking-widest text-sm font-semibold">
            Reliable Home Services
          </span>

          <h1 className="text-white text-4xl md:text-6x1 mt-4 font-bold leading-tight">
            We Take Care of <br />Your Home, Stress-Free
          </h1>

          <p className="text-gray-200 mt-6 max-w-xl">
            Professional cleaning, plumbing, and electrical services delivered by
            trusted experts. Fast, safe, and affordable solutions for your home.
          </p>

          {/* button */}
          <div className="mt-8 ">
            <a href="/services" className="inline-flex items-center bg-orange-500 gap-3 text-white rounded-lg px-6 py-3 font-semibold bg-orange-600 transition ">
              Discover Our Services
              <span className="bg-white text-gray-800 rounded-full w-8 px-2 font-bold items-center justify-center">
                →
              </span>
            </a>
          </div>

          {/* custommer */}
          <div className="mt-10 flex gap-4 items-center">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-2 border-white"  src="https://i.pravatar.cc/100?img=1" />
              <img className="w-10 h-10 rounded-full border-2 border-white"  src="https://i.pravatar.cc/100?img=2" />
              <img className="w-10 h-10 rounded-full border-2 border-white"  src="https://i.pravatar.cc/100?img=3" />
            </div>
            <p className="text-white text-sm ">
              <span className=" font-bold text-orange" >10k+ <br/> </span> 
              Happy Customers
            </p>
          </div>

        </div>
    </section>



    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-14">
   
              <h2 className="text-3xl md:text-4xl font-bold">
                 Our Professional Home Services
              </h2>

          <p className="text-gray-600 mt-3">
            Trusted experts for every home need.
          </p>
        </div>

 
        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Cleaning */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="/clean1.jpg"
              alt="Cleaning service"
              className="h-48 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Cleaning Services</h3>
              <p className="text-gray-600 text-sm mb-4">
                Deep cleaning, regular maintenance, move-in & move-out cleaning.
              </p>
              <Link
                href="/services"
                className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-orange-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Electrical */}
          <div className="bg-black text-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transformation border-orange">
            <img
              src="/electrique2.jpg"
              alt="Electrical service"
              className="h-48 w-full object-cover opacity-90"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Electrical Services</h3>
              <p className="text-gray-300 text-sm mb-4">
                Wiring, lighting installation, repairs, and safety checks.
              </p>
              <Link
                href="/services"
                className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-orange-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Plumbing */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
            <img
              src="/plumbing.jpg"
              alt="Plumbing service"
              className="h-48 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Plumbing Services</h3>
              <p className="text-gray-600 text-sm mb-4">
                Leak repairs, pipe installation, bathroom & kitchen fixtures.
              </p>
              <Link
                href="/services"
                className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-orange-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-black text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-lg">
            Can’t find what you need? We offer custom home solutions.
          </p>
          <Link
            href="/services"
            className="bg-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Discover All Services
          </Link>
        </div>

      </div>
    </section>


    <section className="bg-[#f8f5ec] py-20">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-orange-500 uppercase tracking-widest text-sm font-semibold">
            Our Specialists
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Meet The Professionals
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {specialists.map((person, index) => (
            <div key={index} className="text-center">

              {/* Image Card */}
              <div className="relative group bg-[#f1ede3] rounded-xl overflow-hidden">

                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-72 object-cover"
                />

                {/* Hover Overlay */}
                <div className="
                  absolute inset-0
                  bg-black/60
                  flex items-center justify-center
                  gap-4
                  opacity-0
                  group-hover:opacity-100
                  transition
                ">
                  <a className="social-icon cursor-pointer "><Linkedin size={22} color="#fc6603" /></a>
                  <a className="social-icon cursor-pointer"><Youtube size={22} color="#fc6603" /></a>
                  <a className="social-icon cursor-pointer"><Facebook size={22} color="#fc6603" /></a>
                  <a className="social-icon cursor-pointer"><Instagram size={22} color="#fc6603" /></a>
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="mt-5 text-lg font-semibold">
                {person.name}
              </h3>
              <p className="text-orange-500 uppercase text-sm font-medium mt-1">
                {person.role}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>


    <section className="bg-white py-20">
      <div className="container mx-auto px-6">

        <div className="bg-gradient-to-r from-black to-gray-900 rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10">

          {/* Left Content */}
          <div className="text-center md:text-left max-w-xl">
            <div className="flex items-center justify-center md:justify-start gap-3 text-orange-500 mb-4">
              <Headset size={28} />
              <span className="uppercase tracking-widest text-sm font-semibold">
                Support Team
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Need Help? Contact Our Support Team
            </h2>

            <p className="text-gray-300 mt-4">
              Our friendly and professional support team is ready to assist you
              with any questions about our home services, pricing, or bookings.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition"
          >
            Contact Us
            <ArrowRight />
          </Link>

        </div>

      </div>
    </section>


</div>

    

  )
}

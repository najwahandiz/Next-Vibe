import Image from "next/image"
import Link from "next/link"

const services = [
  {
    id: 1,
    name: "Cleaning Services",
    description:
      "Professional home and office cleaning with eco-friendly products and trained staff.",
    image: "/clean1.jpg",
  },
  {
    id: 2,
    name: "Electrical Services",
    description:
      "Installation, maintenance, and repair of electrical systems with safety guaranteed.",
    image: "/electrique2.jpg",
  },
  {
    id: 3,
    name: "Plumbing Services",
    description:
      "Leak repairs, pipe installation, and full plumbing solutions for your home.",
    image: "/plumbing.jpg",
  },
  {
    id: 4,
    name: "Roofing Services",
    description:
      "Roof installation, inspection, and repair performed by certified professionals.",
    image: "/roofing.jpg",
  },
  {
    id: 5,
    name: "Painting Services",
    description:
      "Interior and exterior painting services for a modern and clean finish.",
    image: "/painting.jpg",
  },
  {
    id: 6,
    name: "Maintenance Services",
    description:
      "Complete home maintenance solutions to keep your property in perfect condition.",
    image: "/maintenance.jpg",
  },
]

export default function Services() {
  return (
    <section className="bg-[#FAF7F2] py-24">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-semibold tracking-wide">
            OUR SERVICES
          </span>
          <h1 className="text-4xl font-bold mt-3">
            Professional Home Services
          </h1>
          <p className="mt-4 text-gray-600">
            Discover our wide range of reliable and high-quality home services
            designed to meet all your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <div
          key={service.id}
          className="group bg-white rounded-xl overflow-hidden shadow-sm 
                    transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-3 transition-colors duration-300 group-hover:text-orange-500">
              {service.name}
            </h3>

            <p className="text-gray-600 mb-6">
              {service.description}
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-orange-500 font-semibold
                        transition-all duration-300 group-hover:gap-4"
            >
              Request Service
              <span>→</span>
            </Link>
          </div>
        </div>

          ))}
        </div>

      </div>
    </section>
  )
}

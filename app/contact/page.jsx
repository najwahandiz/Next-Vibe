"use client"

import { useState } from "react"

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Simple validation
  const validate = () => {
    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email is invalid"
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) return

    // Simulate successful submit
    console.log("Form submitted:", form)
    setSuccess(true)
    setForm({ name: "", email: "", message: "" })
  }

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 mt-10">
      <div className="bg-white max-w-xl w-full rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          Contact Our Support Team
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Need help? Send us a message and we’ll get back to you shortly.
        </p>

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-6 text-center">
            Message sent successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
                ${errors.name ? "border-red-500 focus:ring-red-300" : "focus:ring-orange-300"}
              `}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
                ${errors.email ? "border-red-500 focus:ring-red-300" : "focus:ring-orange-300"}
              `}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block font-medium mb-1">Message</label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
                ${errors.message ? "border-red-500 focus:ring-red-300" : "focus:ring-orange-300"}
              `}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold
                       hover:bg-orange-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

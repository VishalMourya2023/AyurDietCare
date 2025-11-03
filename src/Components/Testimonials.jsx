import { Star } from "lucide-react";
import { testimonials } from "../assets/asseets";

export default function Testimonials() {
  return (
    <section className="px-6 md:px-16 lg:px-24 py-12">
      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        Reviews
      </h2>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white shadow-md border border-gray-200 rounded-2xl p-6 text-center hover:shadow-xl transition duration-300"
          >
            {/* User Image */}
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            />

            {/* Name & Role */}
            <h3 className="text-lg font-bold text-gray-900">
              {testimonial.name}
            </h3>
            <p className="text-gray-500 text-sm">{testimonial.role}</p>

            {/* Rating Stars */}
            <div className="flex justify-center gap-1 my-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={`${
                    i < testimonial.rating
                      ? "text-yellow-400 fill-yellow-400" // filled star
                      : "text-gray-300" // unfilled star
                  }`}
                />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {testimonial.review}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import { doctors } from "../assets/asseets";

export default function DoctorsSection() {
  return (
    <section className="px-6 md:px-16 lg:px-20 py-12">
      {/* Section Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-8">
        Doctors / Dietitians
      </h2>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {doctors.map((doctor, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
          >
            {/* Doctor Image */}
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-64 object-cover"
            />

            {/* Card Content */}
            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
              <p className="text-green-700 font-medium">{doctor.title}</p>
              <p className="text-gray-600 text-sm mt-2">{doctor.description}</p>

              {/* Social Links */}
              <div className="flex justify-center gap-4 mt-4">
                <a
                  href={doctor.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 transition"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={doctor.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 transition"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href={doctor.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 transition"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${doctor.socials.email}`}
                  className="text-green-600 hover:text-green-800 transition"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

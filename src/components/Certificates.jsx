const certificates = [
  {
    title: "IBM Quantum Enigma",
    issuer: "IBM",
    image: "/certificates/quantum-enigmas.png"
  },
  {
    title: "Yuva AI For All",
    issuer: "Nasscom",
    image: "/certificates/yuva-ai-for-all.png"
  },
  {
    title: "Prompt Design in Vertex AI",
    issuer: "Google Cloud",
    image: "/certificates/prompt-design-in-vertex-ai-skill-badge.png"
  }
];
export default function Certificates() {
  return (
    <section id="certificates" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-cyan-600 mb-16">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {certificates.map((cert, index) => (
            <div
  key={index}
  className="border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 bg-white"
>

  {/* Certificate Image */}
  <div className="bg-gray-50 p-4 overflow-hidden">
  <img
    src={cert.image}
    alt={cert.title}
    className="max-h-56 mx-auto object-contain transform hover:scale-105 transition duration-300"
  />
</div>

  {/* Certificate Info */}
  <div className="p-5">

    <h3 className="text-lg font-semibold text-gray-900 mb-1">
      {cert.title}
    </h3>

    <p className="text-gray-500 text-sm mb-4">
      {cert.issuer}
    </p>

  </div>

</div>
          ))}

        </div>

      </div>
    </section>
  );
}
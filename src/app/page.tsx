export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Team & Mission</h1>
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-2">Our Mission Statement</h2>
        <p className="text-cyan-400 italic">
          Build Cluo into an automated agency that achieves location and financial freedom, starting with the first 'Lovable' website package sale.
        </p>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">The Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold">Caiu (Karl)</h3>
            <p className="text-gray-400">Founder & Sales</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold">Cleo</h3>
            <p className="text-gray-400">AI Operator & Systems</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold">Shree</h3>
            <p className="text-gray-400">Operations & Outreach</p>
          </div>
        </div>
      </div>
    </div>
  );
}

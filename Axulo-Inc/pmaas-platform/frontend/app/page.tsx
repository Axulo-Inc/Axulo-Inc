import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">Axulo PMaaS</h1>
          <p className="text-xl text-gray-600 mb-8">AI-Powered Project Manager-as-a-Service</p>
          
          <Link href="/wizard">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
              Start New Project →
            </button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-lg mb-2">AI-Powered</h3>
            <p className="text-gray-600">Generate professional project charters instantly</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-lg mb-2">PMP Best Practices</h3>
            <p className="text-gray-600">Built on PMBOK standards</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-lg mb-2">Export Ready</h3>
            <p className="text-gray-600">Download as PDF, DOCX, or XLSX</p>
          </div>
        </div>
      </div>
    </div>
  );
}

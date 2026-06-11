'use client';

import { useState } from 'react';

export default function DiscoveryWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    company_name: '',
    industry: '',
    country: '',
    employees: '',
    project_name: '',
    business_problem: '',
    desired_outcome: '',
    strategic_objectives: '',
    budget: '',
    timeline: '',
    risks: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const generateCharter = async () => {
    const response = await fetch('http://localhost:8000/api/generate-charter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intake: {
          ...formData,
          employees: parseInt(formData.employees) || 0,
          budget: parseFloat(formData.budget) || 0,
          strategic_objectives: formData.strategic_objectives.split(',').map(s => s.trim()),
          risks: formData.risks.split(',').map(r => r.trim()),
          assumptions: [],
          constraints: []
        }
      })
    });
    
    const data = await response.json();
    alert('Project Charter Generated! Check console for output.');
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Axulo PMaaS</h1>
        <p className="text-gray-600 mb-8">Project Discovery Wizard</p>
        
        <div className="mb-8">
          <div className="flex justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className={`flex-1 h-2 ${step >= s ? 'bg-blue-600' : 'bg-gray-300'} rounded`} />
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">Step {step} of 4</p>
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Organization Information</h2>
            <input name="company_name" placeholder="Company Name" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <input name="industry" placeholder="Industry" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <input name="country" placeholder="Country" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <input name="employees" type="number" placeholder="Number of Employees" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Project Information</h2>
            <input name="project_name" placeholder="Project Name" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <textarea name="business_problem" placeholder="Business Problem" rows={3} onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <textarea name="desired_outcome" placeholder="Desired Outcome" rows={3} onChange={handleChange} className="w-full p-2 border rounded mb-3" />
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Strategic & Financial</h2>
            <textarea name="strategic_objectives" placeholder="Strategic Objectives (comma-separated)" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <input name="budget" type="number" placeholder="Budget (USD)" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <input name="timeline" placeholder="Timeline (e.g., 6 months)" onChange={handleChange} className="w-full p-2 border rounded mb-3" />
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Risks & Final</h2>
            <textarea name="risks" placeholder="Initial Risks (comma-separated)" rows={4} onChange={handleChange} className="w-full p-2 border rounded mb-3" />
            <button onClick={generateCharter} className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">
              Generate Project Charter
            </button>
          </div>
        )}

        <div className="flex justify-between mt-8">
          {step > 1 && <button onClick={prevStep} className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400">Back</button>}
          {step < 4 && <button onClick={nextStep} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Next</button>}
        </div>
      </div>
    </div>
  );
}

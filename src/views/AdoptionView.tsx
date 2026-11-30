import React, { useState } from 'react';
import { AdoptionApplication, Animal } from '../types';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { INCLUDED_WITH_ADOPTION } from '../data/animals';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface AdoptionViewProps {
  preSelectedAnimal?: Animal | null;
}

export const AdoptionView: React.FC<AdoptionViewProps> = ({ preSelectedAnimal }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<AdoptionApplication>>({
    preferredAnimalType: preSelectedAnimal ? preSelectedAnimal.type : 'either',
    selectedAnimalId: preSelectedAnimal ? preSelectedAnimal.id : undefined,
    experienceLevel: 'Beginner',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    // Type narrowing for checkbox
    if (type === 'checkbox') {
        const checkbox = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checkbox.checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'applications'), {
        ...formData,
        status: 'pending',
        submittedAt: serverTimestamp()
      });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Error submitting application:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-stone-950 py-20 flex items-center justify-center">
        <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 rounded-2xl max-w-2xl w-full mx-4 text-center">
          <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-amber-100 mb-4">Application Received!</h2>
          <p className="text-stone-300 text-lg mb-8 leading-relaxed">
            Thank you for applying to adopt from PJ Alpacas Farm. We are reviewing your application and will be in touch via email within 48-72 hours to schedule a phone consultation.
          </p>
          <div className="bg-stone-950 p-6 rounded-xl border border-stone-800 text-left space-y-4 text-sm text-stone-400">
            <h3 className="font-bold text-stone-200 text-base border-b border-stone-800 pb-2">Next Steps</h3>
            <p><strong className="text-amber-500">1. Review:</strong> Paul & Jane will review your property details.</p>
            <p><strong className="text-amber-500">2. Consultation:</strong> We'll call to discuss herd dynamics and answer your questions.</p>
            <p><strong className="text-amber-500">3. Visit:</strong> A farm visit is scheduled to meet your prospective animals.</p>
            <p><strong className="text-amber-500">4. Contract & Deposit:</strong> Once approved, we sign the digital contract.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">Digital Adoption Application</h1>
          <p className="text-stone-300 text-lg">
            We are committed to finding the best lifelong homes for our animals. Please fill out this application thoroughly to help us understand your farm setup and experience level.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 md:p-8 shadow-xl">
              
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-stone-800 -z-10"></div>
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-600 transition-all duration-300 -z-10 ${step === 1 ? 'w-0' : step === 2 ? 'w-1/2' : 'w-full'}`}></div>
                
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step >= i ? 'bg-amber-600 border-amber-600 text-stone-950' : 'bg-stone-900 border-stone-700 text-stone-500'}`}>
                    {i}
                  </div>
                ))}
              </div>

              <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
                {step === 1 && (
                  <div className="space-y-6 animate-fadeIn">
                    <h3 className="font-serif text-2xl font-bold text-amber-200 border-b border-stone-800 pb-3">Personal Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Full Name *</label>
                        <input required type="text" name="applicantName" value={formData.applicantName || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Email Address *</label>
                        <input required type="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Phone Number *</label>
                        <input required type="tel" name="phone" value={formData.phone || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-stone-300">Farm/Property Address *</label>
                      <input required type="text" name="address" value={formData.address || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">City *</label>
                        <input required type="text" name="city" value={formData.city || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">State *</label>
                        <input required type="text" name="state" value={formData.state || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">ZIP Code *</label>
                        <input required type="text" name="zip" value={formData.zip || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6 animate-fadeIn">
                    <h3 className="font-serif text-2xl font-bold text-amber-200 border-b border-stone-800 pb-3">Property & Experience</h3>
                    
                    <div className="bg-amber-950/30 border border-amber-900/50 p-4 rounded-xl flex gap-3 text-amber-200 text-sm">
                      <Info className="w-5 h-5 shrink-0 text-amber-500" />
                      <p>Alpacas require at least a 4ft secure woven-wire perimeter fence and a 3-sided covered shelter. Llamas require a 5ft fence.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Pasture Acreage *</label>
                        <select required name="propertyAcreage" value={formData.propertyAcreage || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none">
                          <option value="">Select size...</option>
                          <option value="under 1">Under 1 Acre</option>
                          <option value="1-3">1 - 3 Acres</option>
                          <option value="3-5">3 - 5 Acres</option>
                          <option value="5+">5+ Acres</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Fencing Type *</label>
                        <select required name="fencingType" value={formData.fencingType || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none">
                          <option value="">Select fencing...</option>
                          <option value="woven-wire">No-Climb Woven Wire</option>
                          <option value="field-fence">Standard Field Fence</option>
                          <option value="electric">Electric (High Tensile)</option>
                          <option value="wooden">Wooden Rail with Mesh</option>
                          <option value="none-yet">Planning to build</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Experience Level *</label>
                        <select required name="experienceLevel" value={formData.experienceLevel || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none">
                          <option value="Beginner">Beginner (First Time Owner)</option>
                          <option value="Intermediate">Intermediate (Own/have owned livestock)</option>
                          <option value="Experienced">Experienced (Current Camelid Owner)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-stone-300">Existing Animals on Property</label>
                        <input type="text" name="existingAnimals" placeholder="e.g. 2 dogs, 4 sheep..." value={formData.existingAnimals || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-stone-300">Veterinarian Contact (if you have one)</label>
                      <input type="text" name="veterinarianName" placeholder="Dr. Name / Clinic & Phone Number" value={formData.veterinarianName || ''} onChange={handleInputChange} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6 animate-fadeIn">
                    <h3 className="font-serif text-2xl font-bold text-amber-200 border-b border-stone-800 pb-3">Adoption Intent & Signature</h3>
                    
                    {preSelectedAnimal && (
                      <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 mb-6 flex items-center gap-4">
                        <img src={preSelectedAnimal.imageUrl} alt={preSelectedAnimal.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div>
                          <p className="text-xs text-amber-500 font-bold uppercase">Applying For:</p>
                          <p className="text-lg font-bold text-stone-200">{preSelectedAnimal.name}</p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-stone-300">Primary purpose for adopting? *</label>
                      <textarea required name="intendedUse" placeholder="e.g. Fiber production, family pets, guarding sheep..." rows={3} className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 focus:border-amber-500 focus:outline-none" />
                    </div>

                    <div className="bg-stone-950 p-6 rounded-xl border border-stone-800 text-sm text-stone-400 space-y-4">
                      <h4 className="font-bold text-stone-300">Adoption Terms Acknowledgment</h4>
                      <p>By submitting this application, I acknowledge that alpacas and llamas are herd animals and cannot be kept alone. I agree to provide adequate shelter, annual shearing, and routine veterinary care.</p>
                      <label className="flex items-start gap-3 cursor-pointer mt-4">
                        <input required type="checkbox" className="mt-1 w-4 h-4 accent-amber-600" />
                        <span className="text-stone-300">I certify that all information provided is accurate and agree to a farm site visit prior to adoption approval.</span>
                      </label>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-stone-300">Digital Signature (Type Full Name) *</label>
                      <input required type="text" name="signatureTyped" placeholder="Your Full Name" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 font-serif italic text-lg focus:border-amber-500 focus:outline-none" />
                    </div>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between pt-6 border-t border-stone-800">
                  {step > 1 ? (
                    <button type="button" onClick={handlePrev} className="px-6 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold rounded-xl transition-colors">
                      Back
                    </button>
                  ) : <div></div>}
                  
                  <button disabled={isSubmitting} type="submit" className="px-8 disabled:opacity-50 py-2.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl transition-colors shadow-lg flex items-center gap-2">
                    {step === 3 ? (isSubmitting ? 'Submitting...' : 'Submit Application') : 'Next Step'} <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-amber-200 mb-4 border-b border-stone-800 pb-2">Included with Adoption</h3>
              <ul className="space-y-4">
                {INCLUDED_WITH_ADOPTION.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
                    <div>
                      <strong className="text-stone-200 block mb-0.5">{item.title}</strong>
                      <span className="text-stone-400">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-amber-950/20 border border-amber-900/50 rounded-2xl p-6 text-center">
              <h3 className="font-bold text-amber-400 mb-2">Need Help?</h3>
              <p className="text-sm text-stone-300 mb-4">Unsure about your fencing or have questions before applying?</p>
              <a href="tel:5415550198" className="inline-block px-4 py-2 bg-stone-800 text-stone-200 font-bold rounded-lg hover:bg-stone-700 transition-colors border border-stone-700 text-sm">
                Call Paul: (541) 555-0198
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

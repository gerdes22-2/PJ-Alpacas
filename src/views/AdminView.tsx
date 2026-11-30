import React, { useState, useEffect } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, orderBy, getDocs, doc, updateDoc, deleteDoc, writeBatch, addDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { FAQS } from '../data/faqs';
import { ANIMALS } from '../data/animals';
import { LayoutDashboard, Users, MessageSquare, LogOut, Loader2, Database, Save, Trash2, Check, X, ShieldAlert } from 'lucide-react';
import { Animal } from '../types';

export const AdminView: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [activeTab, setActiveTab] = useState<'animals' | 'applications' | 'messages'>('animals');
  
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  
  const [loadingData, setLoadingData] = useState(false);
  const [seedLoading, setSeedLoading] = useState(false);
  const [seedSuccess, setSeedSuccess] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addingAnimal, setAddingAnimal] = useState(false);
  const [newAnimal, setNewAnimal] = useState<Partial<Animal>>({
    name: '',
    type: 'alpaca',
    breed: '',
    age: '',
    gender: 'Female',
    color: '',
    colorCategory: 'White',
    status: 'available',
    price: 0,
    bio: '',
    imageUrl: 'https://images.unsplash.com/photo-1549474758-a53ec2d14cb1?auto=format&fit=crop&w=800&q=80'
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user, activeTab]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setLoginError(err.message || 'Failed to login');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const fetchData = async () => {
    setLoadingData(true);
    try {
      if (activeTab === 'animals') {
        const q = query(collection(db, 'animals'));
        const snapshot = await getDocs(q);
        const data: Animal[] = [];
        snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() } as Animal));
        setAnimals(data);
      } else if (activeTab === 'applications') {
        const q = query(collection(db, 'applications'), orderBy('submittedAt', 'desc'));
        const snapshot = await getDocs(q);
        const data: any[] = [];
        snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() }));
        setApplications(data);
      } else if (activeTab === 'messages') {
        const q = query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data: any[] = [];
        snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() }));
        setMessages(data);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleUpdateAnimalStatus = async (animalId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'animals', animalId), { status: newStatus });
      setAnimals(animals.map(a => a.id === animalId ? { ...a, status: newStatus as any } : a));
    } catch (err) {
      console.error("Error updating animal:", err);
    }
  };

  const handleDeleteAnimal = async (animalId: string) => {
    if (!confirm('Are you sure you want to delete this animal?')) return;
    try {
      await deleteDoc(doc(db, 'animals', animalId));
      setAnimals(animals.filter(a => a.id !== animalId));
    } catch (err) {
      console.error("Error deleting animal:", err);
    }
  };

  const handleAddAnimalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingAnimal(true);
    try {
      const animalData = {
        ...newAnimal,
        price: Number(newAnimal.price),
        temperament: [],
        galleryImages: [newAnimal.imageUrl],
        healthStatus: 'Healthy',
        suitableFor: [],
        birthDate: 'Unknown',
        microchipId: 'Pending'
      } as Animal;
      
      const docRef = await addDoc(collection(db, 'animals'), animalData);
      setAnimals([...animals, { ...animalData, id: docRef.id }]);
      setIsAddModalOpen(false);
      
      // Reset form
      setNewAnimal({
        name: '',
        type: 'alpaca',
        breed: '',
        age: '',
        gender: 'Female',
        color: '',
        colorCategory: 'White',
        status: 'available',
        price: 0,
        bio: '',
        imageUrl: 'https://images.unsplash.com/photo-1549474758-a53ec2d14cb1?auto=format&fit=crop&w=800&q=80'
      });
    } catch (err) {
      console.error("Error adding animal:", err);
      alert("Failed to add animal.");
    } finally {
      setAddingAnimal(false);
    }
  };
  
  const handleUpdateAppStatus = async (appId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'applications', appId), { status: newStatus });
      setApplications(applications.map(a => a.id === appId ? { ...a, status: newStatus } : a));
    } catch (err) {
      console.error("Error updating application:", err);
    }
  };

  const handleSeedData = async () => {
    if (!confirm('This will upload the default hardcoded animals into Firestore. Continue?')) return;
    setSeedLoading(true);
    setSeedSuccess('');
    try {
      const batch = writeBatch(db);
      ANIMALS.forEach(animal => {
        // use animal.id as doc id if possible, otherwise auto-generate
        const ref = doc(db, 'animals', animal.id);
        batch.set(ref, animal);
      });
      await batch.commit();
      setSeedSuccess('Successfully seeded ' + ANIMALS.length + ' animals to Firestore.');
      fetchData();
    } catch (err: any) {
      console.error("Error seeding:", err);
      setSeedSuccess('Error seeding: ' + err.message);
    } finally {
      setSeedLoading(false);
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center py-16 px-4">
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 shadow-2xl max-w-md w-full">
          <div className="w-16 h-16 rounded-full bg-amber-600/20 text-amber-500 flex items-center justify-center text-3xl mx-auto mb-6">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-amber-100 mb-6 text-center">Admin Access</h2>
          {loginError && <div className="bg-red-900/30 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-4">{loginError}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Email</label>
              <input required value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 mt-1" />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Password</label>
              <input required value={password} onChange={e => setPassword(e.target.value)} type="password" className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-200 mt-1" />
            </div>
            <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-3.5 rounded-xl transition-colors">
              Login to Dashboard
            </button>
            <p className="text-xs text-stone-500 text-center mt-4">
              Since we are using Firebase Auth, you need to create a user in your Firebase Console &rarr; Authentication to log in here.
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      {/* Admin Header */}
      <div className="bg-stone-900 border-b border-stone-800">
        <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-500 font-bold text-lg font-serif">
            <ShieldAlert className="w-5 h-5" />
            PJ Farm Admin
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-stone-400">{user.email}</span>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-stone-400 hover:text-white transition-colors bg-stone-800 px-3 py-1.5 rounded-md">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64 space-y-2">
          <button onClick={() => setActiveTab('animals')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${activeTab === 'animals' ? 'bg-amber-600/10 text-amber-400 border border-amber-600/30' : 'text-stone-400 hover:bg-stone-900'}`}>
            <LayoutDashboard className="w-5 h-5" /> Manage Animals
          </button>
          <button onClick={() => setActiveTab('applications')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${activeTab === 'applications' ? 'bg-amber-600/10 text-amber-400 border border-amber-600/30' : 'text-stone-400 hover:bg-stone-900'}`}>
            <Users className="w-5 h-5" /> Applications
          </button>
          <button onClick={() => setActiveTab('messages')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${activeTab === 'messages' ? 'bg-amber-600/10 text-amber-400 border border-amber-600/30' : 'text-stone-400 hover:bg-stone-900'}`}>
            <MessageSquare className="w-5 h-5" /> Contact Messages
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {loadingData ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            </div>
          ) : (
            <>
              {activeTab === 'animals' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-bold text-amber-100">Animal Inventory</h2>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm px-4 py-2 rounded-lg transition-colors border border-amber-600">
                        + Add Animal
                      </button>
                      <button onClick={handleSeedData} disabled={seedLoading} className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm px-4 py-2 rounded-lg transition-colors border border-stone-700">
                        {seedLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                        Seed Demo Data
                      </button>
                    </div>
                  </div>
                  
                  {seedSuccess && <div className="bg-emerald-900/40 text-emerald-400 border border-emerald-500/50 p-3 rounded-lg text-sm">{seedSuccess}</div>}

                  <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-stone-950 border-b border-stone-800 text-stone-400">
                        <tr>
                          <th className="p-4 font-semibold">Name</th>
                          <th className="p-4 font-semibold">Type</th>
                          <th className="p-4 font-semibold">Status</th>
                          <th className="p-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800">
                        {animals.map((animal) => (
                          <tr key={animal.id} className="hover:bg-stone-800/50 transition-colors">
                            <td className="p-4 flex items-center gap-3">
                              <img src={animal.imageUrl} className="w-10 h-10 rounded object-cover bg-stone-800" />
                              <span className="font-semibold text-stone-200">{animal.name}</span>
                            </td>
                            <td className="p-4 capitalize text-stone-400">{animal.type}</td>
                            <td className="p-4">
                              <select 
                                value={animal.status}
                                onChange={(e) => handleUpdateAnimalStatus(animal.id, e.target.value)}
                                className={`bg-stone-950 border rounded-lg px-2 py-1 text-xs font-bold uppercase tracking-wider ${
                                  animal.status === 'available' ? 'border-emerald-500/50 text-emerald-400' :
                                  animal.status === 'pending' ? 'border-amber-500/50 text-amber-400' :
                                  'border-stone-500/50 text-stone-400'
                                }`}
                              >
                                <option value="available">Available</option>
                                <option value="pending">Pending</option>
                                <option value="adopted">Adopted</option>
                              </select>
                            </td>
                            <td className="p-4">
                              <button onClick={() => handleDeleteAnimal(animal.id)} className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-400/10 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {animals.length === 0 && (
                          <tr>
                            <td colSpan={4} className="p-8 text-center text-stone-500">
                              No animals found. Click "Seed Demo Data" to load initial animals.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'applications' && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">Adoption Applications</h2>
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div key={app.id} className="bg-stone-900 border border-stone-800 rounded-xl p-5">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold text-lg text-amber-200">{app.firstName} {app.lastName}</h3>
                            <p className="text-stone-400 text-sm">{app.email} • {app.phone}</p>
                          </div>
                          <select 
                            value={app.status || 'pending'}
                            onChange={(e) => handleUpdateAppStatus(app.id, e.target.value)}
                            className={`bg-stone-950 border rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
                              app.status === 'approved' ? 'border-emerald-500/50 text-emerald-400' :
                              app.status === 'rejected' ? 'border-red-500/50 text-red-400' :
                              'border-amber-500/50 text-amber-400'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </div>
                        <div className="bg-stone-950 rounded-lg p-4 border border-stone-800 text-sm space-y-2">
                          <p><strong className="text-stone-300">Address:</strong> {app.address}, {app.city}, {app.state} {app.zip}</p>
                          <p><strong className="text-stone-300">Property:</strong> {app.propertyType} ({app.acreage} acres) • Fenced: {app.isFenced ? 'Yes' : 'No'}</p>
                          <p><strong className="text-stone-300">Experience:</strong> {app.experience}</p>
                          {app.currentAnimals && <p><strong className="text-stone-300">Current Animals:</strong> {app.currentAnimals}</p>}
                          {app.vetName && <p><strong className="text-stone-300">Vet Reference:</strong> {app.vetName} ({app.vetPhone})</p>}
                        </div>
                      </div>
                    ))}
                    {applications.length === 0 && (
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-8 text-center text-stone-500">
                        No applications received yet.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">Contact Messages</h2>
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className="bg-stone-900 border border-stone-800 rounded-xl p-5">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-amber-200">{msg.name}</h3>
                            <p className="text-stone-400 text-sm">{msg.email}</p>
                          </div>
                          <span className="text-xs bg-stone-800 text-stone-300 px-2 py-1 rounded border border-stone-700">
                            {msg.subject}
                          </span>
                        </div>
                        <div className="bg-stone-950 rounded-lg p-4 border border-stone-800 text-sm text-stone-300 whitespace-pre-wrap">
                          {msg.message}
                        </div>
                      </div>
                    ))}
                    {messages.length === 0 && (
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-8 text-center text-stone-500">
                        No messages received yet.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-800 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-amber-100">Add New Animal</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-stone-400 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <form id="add-animal-form" onSubmit={handleAddAnimalSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Name *</label>
                    <input type="text" required value={newAnimal.name} onChange={e => setNewAnimal({...newAnimal, name: e.target.value})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Type *</label>
                    <select required value={newAnimal.type} onChange={e => setNewAnimal({...newAnimal, type: e.target.value as any})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500">
                      <option value="alpaca">Alpaca</option>
                      <option value="llama">Llama</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Breed</label>
                    <input type="text" value={newAnimal.breed} onChange={e => setNewAnimal({...newAnimal, breed: e.target.value})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" placeholder="e.g. Huacaya Alpaca" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Age</label>
                    <input type="text" value={newAnimal.age} onChange={e => setNewAnimal({...newAnimal, age: e.target.value})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" placeholder="e.g. 2 yrs" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Gender</label>
                    <select value={newAnimal.gender} onChange={e => setNewAnimal({...newAnimal, gender: e.target.value as any})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-300 mb-1">Price ($) *</label>
                    <input type="number" required min="0" value={newAnimal.price || ''} onChange={e => setNewAnimal({...newAnimal, price: Number(e.target.value)})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-300 mb-1">Image URL</label>
                  <input type="url" value={newAnimal.imageUrl} onChange={e => setNewAnimal({...newAnimal, imageUrl: e.target.value})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-stone-300 mb-1">Short Bio</label>
                  <textarea rows={3} value={newAnimal.bio} onChange={e => setNewAnimal({...newAnimal, bio: e.target.value})} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-stone-200 focus:outline-none focus:border-amber-500" />
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-stone-800 bg-stone-950 flex justify-end gap-3">
              <button onClick={() => setIsAddModalOpen(false)} type="button" className="px-5 py-2 rounded-lg text-stone-400 hover:text-stone-200 transition-colors font-bold">
                Cancel
              </button>
              <button form="add-animal-form" type="submit" disabled={addingAnimal} className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-stone-950 px-6 py-2 rounded-lg transition-colors font-bold disabled:opacity-50">
                {addingAnimal ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Animal
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

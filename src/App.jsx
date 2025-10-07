/*
LegalAidApp - Single-file React app (Updated to Modern Dark Theme)
This is a working UI scaffold with mock flows. Replace placeholders (ChatGPT API, payments, auth) when ready.
*/
import React, { useEffect, useState } from 'react';
import { IonButton } from '@ionic/react';
// Removing Bootstrap import as we are fully moving to Tailwind for styling
// import 'bootstrap/dist/css/bootstrap.min.css'; 

// Mock data seeded
const sampleLawyers = [
  { id: 'L1', name: 'Adv. Rajesh Kumar', experience: 8, casesFought: 120, barId: 'BC-1234', courts: 'Delhi High Court', state: 'Delhi', practice: ['Criminal','Vehicle'], fee: 500 },
  { id: 'L2', name: 'Adv. Meera Singh', experience: 12, casesFought: 210, barId: 'BC-2233', courts: 'Mumbai High Court', state: 'Maharashtra', practice: ['Civil','Theft'], fee: 800 },
  { id: 'L3', name: 'Adv. Suresh Patel', experience: 5, casesFought: 60, barId: 'BC-9988', courts: 'Ahmedabad District Court', state: 'Gujarat', practice: ['Criminal','Civil'], fee: 400 },
  { id: 'L4', name: 'Adv. Anita Verma', experience: 15, casesFought: 340, barId: 'BC-4455', courts: 'Kolkata High Court', state: 'West Bengal', practice: ['Vehicle','Civil'], fee: 1000 },
  { id: 'L5', name: 'Adv. Rajiv Menon', experience: 6, casesFought: 89, barId: 'BC-5566', courts: 'Kerala High Court', state: ['Criminal','Theft'], fee: 600 }
];

const sampleInternships = [
  { id: 'I1', company: 'Veritas Law', months: 3, remote: true, details: 'Legal research and drafting.', stipend: '10000' },
  { id: 'I2', company: 'Lex Partners', months: 6, remote: false, details: 'Litigation support.', stipend: '12000' },
  { id: 'I3', company: 'Justice For All', months: 1, remote: true, details: 'Pro bono case assistance.', stipend: '0' },
  { id: 'I4', company: 'CorporateCounsel', months: 4, remote: false, details: 'Corporate legal team internship.', stipend: '15000' }
];

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch (e) { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch(e){}
  }, [key, state]);
  return [state, setState];
}

// Helper component for dark-themed inputs/selects/textareas
const DarkInput = (props) => (
  <input
    {...props}
    className={`w-full p-2.5 bg-gray-700 border border-indigo-700 text-gray-50 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out ${props.className || ''}`}
  />
);

const DarkSelect = (props) => (
  <select
    {...props}
    className={`form-select w-full p-2.5 bg-gray-700 border border-indigo-700 text-gray-50 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out ${props.className || ''}`}
  />
);

const DarkTextarea = (props) => (
  <textarea
    {...props}
    className={`form-control w-full p-2.5 bg-gray-700 border border-indigo-700 text-gray-50 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out ${props.className || ''}`}
  />
);

// Helper component for dark-themed buttons
const DarkButton = ({ variant = 'primary', children, ...props }) => {
  let classes = 'px-4 py-2 font-semibold rounded-lg transition duration-200 ease-in-out shadow-md';
  if (variant === 'primary') {
    classes += ' bg-indigo-600 hover:bg-indigo-700 text-white';
  } else if (variant === 'secondary') {
    classes += ' bg-gray-600 hover:bg-gray-700 text-gray-100';
  } else if (variant === 'danger') {
    classes += ' bg-red-600 hover:bg-red-700 text-white';
  } else if (variant === 'outline-secondary') {
    classes += ' border border-gray-500 hover:bg-gray-700 text-gray-300';
  } else if (variant === 'outline-info') {
    classes += ' border border-cyan-500 hover:bg-cyan-900 text-cyan-300';
  } else if (variant === 'success') {
    classes += ' bg-emerald-600 hover:bg-emerald-700 text-white';
  }
  
  // Replace the original IonButton with a simple button for consistent styling unless it's a specific Ionic need
  const Component = props.ionic ? IonButton : 'button';

  return (
    <Component
      {...props}
      className={`${classes} ${props.className || ''}`}
    >
      {children}
    </Component>
  );
};


export default function App() {
  // Data stores
  const [user, setUser] = useLocalStorage('la_user', null);
  const [lawyers, setLawyers] = useLocalStorage('la_lawyers', sampleLawyers);
  const [internships, setInternships] = useLocalStorage('la_internships', sampleInternships);
  const [applications, setApplications] = useLocalStorage('la_applications', []);
  const [tab, setTab] = useLocalStorage('la_tab', 'home');

  // UI state
  const [filters, setFilters] = useState({ caseType: '', state: '', minExp: 0 });
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [instantCaseType, setInstantCaseType] = useState('Vehicle');
  const [aiHistory, setAiHistory] = useLocalStorage('la_ai_history', []);

  // Auth mocks
  // UPDATED: Use a non-generic name for Google sign-in mock
  const loginWithGoogle = () => {
    // In a real app, this would be the name fetched from Google's user profile API
    const mockGoogleName = "Priya Sharma"; 
    const mock = { id: 'U1', name: mockGoogleName, method: 'google' };
    setUser(mock);
    setTab('home');
  };
  const loginWithPhone = (phone) => {
    const mock = { id: `phone-${phone}`, name: `User ${phone}`, method: 'phone', phone };
    setUser(mock);
    setTab('home');
  };
  const guestLogin = () => { setUser({ id: 'guest', name: 'Guest', method: 'guest' }); setTab('home'); };
  const logout = () => { setUser(null); setTab('home'); };

  // Filters
  const filteredLawyers = lawyers.filter(l => {
    if (filters.caseType && !l.practice.includes(filters.caseType)) return false;
    if (filters.state && l.state !== filters.state) return false;
    if (filters.minExp && l.experience < filters.minExp) return false;
    return true;
  });

  // Instant consult flow (mock payment)
  const startInstantConsult = (caseType) => {
    setInstantCaseType(caseType);
    setShowPaymentModal(true);
  };
  const completePaymentAndConnect = (amount) => {
    setShowPaymentModal(false);
    alert(`Payment of ₹${amount} completed. Connecting you to a lawyer in under 1 minute (mock).`);
    const available = lawyers.find(l => l.practice.includes(instantCaseType)) || lawyers[0];
    if (available) {
      const rec = { id: Date.now(), userId: user?.id || 'guest', lawyerId: available.id, mode: 'instant', fee: amount, caseType: instantCaseType, status: 'connected' };
      const records = JSON.parse(localStorage.getItem('la_records') || '[]');
      records.unshift(rec);
      localStorage.setItem('la_records', JSON.stringify(records));
      alert(`Connected to ${available.name} (mock).`);
    }
  };

  // Register lawyer
  const registerLawyer = (form) => {
    const newL = { id: `L${Date.now()}`, ...form };
    setLawyers(prev => [newL, ...prev]);
    alert('Lawyer registered (mock).');
    setTab('consult-lawyer');
  };

  // Apply internship
  const applyInternship = (internId, application) => {
    const app = { id: `APP${Date.now()}`, internId, ...application, status: 'applied' };
    setApplications(prev => [app, ...prev]);
    alert('Applied to internship (mock).');
  };

  // Complaint / Contact
  const submitComplaint = (c) => { const list = JSON.parse(localStorage.getItem('la_complaints')||'[]'); list.unshift(c); localStorage.setItem('la_complaints', JSON.stringify(list)); alert('Complaint submitted'); };
  const submitContact = (c) => { const list = JSON.parse(localStorage.getItem('la_contacts')||'[]'); list.unshift(c); localStorage.setItem('la_contacts', JSON.stringify(list)); alert('Contact request submitted'); };

  // AI Bot (simple local bot placeholder)
  const callChatGPT = async (message) => {
    if (!message) return 'Please ask a question about drafting or cases.';
    const lower = message.toLowerCase();
    if (lower.includes('draft')) return 'To draft a simple plaint, include heading, parties, facts, cause of action, and relief sought.';
    if (lower.includes('procedure')) return 'Court procedures vary by jurisdiction; generally file plaint, serve notice, and appear for hearings.';
    return "I can help draft or explain processes. For more detailed answers, connect to the ChatGPT API via your backend.";
  };
  const sendAi = async (text) => {
    const reply = await callChatGPT(text);
    const h = { id: Date.now(), userMsg: text, botMsg: reply, date: new Date().toISOString() };
    setAiHistory(prev => [h, ...prev]);
  };

  // Simple profile update
  const updateProfile = (data) => { setUser(prev => ({...prev, ...data})); alert('Profile updated'); };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <header className="container mx-auto flex items-center justify-between py-4 border-b border-indigo-900">
        <h1 className="text-3xl font-extrabold text-indigo-400 tracking-wider">LegalAid <span className="text-sm font-light text-gray-400">— Platform Demo</span></h1>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="text-sm text-gray-300">Welcome, <strong className="text-indigo-300">{user.name}</strong></div>
              <DarkButton variant="outline-secondary" onClick={() => setTab('profile')}>My Profile</DarkButton>
              <DarkButton variant="danger" onClick={logout}>Logout</DarkButton>
            </>
          ) : (
            <div className="flex gap-2">
              <DarkButton variant="primary" onClick={() => setTab('auth')}>Sign In</DarkButton>
              <DarkButton variant="outline-secondary" onClick={guestLogin}>Guest Access</DarkButton>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left nav */}
        <nav className="col-span-1 bg-gray-800 p-4 rounded-xl shadow-lg h-fit">
          <ul className="space-y-1">
            {['home', 'consult-instant', 'consult-lawyer', 'internship', 'ai-help', 'register-lawyer', 'complaint', 'contact', 'about'].map(navTab => (
              <li key={navTab}>
                <button
                  className={`w-full text-left px-3 py-2 rounded-lg font-medium transition duration-200 ease-in-out
                    ${tab === navTab ? 'bg-indigo-700 text-white shadow-inner' : 'text-gray-300 hover:bg-gray-700'}`
                  }
                  onClick={() => setTab(navTab)}
                >
                  {navTab.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main content */}
        <section className="col-span-3">
          {tab === 'auth' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 text-indigo-400">Sign In to LegalAid</h2>
              <div className="flex flex-col gap-4">
                <DarkButton variant="danger" className="w-full py-3" onClick={loginWithGoogle}>Sign in with Google (mock)</DarkButton>
                <DarkButton variant="success" className="w-full py-3" onClick={()=>loginWithPhone('9999999999')}>Sign in with Phone (mock)</DarkButton>
                <DarkButton variant="outline-secondary" className="w-full py-3" onClick={guestLogin}>Continue as Guest</DarkButton>
              </div>
            </div>
          )}

          {tab === 'home' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-3xl font-bold text-indigo-400">Welcome to LegalAid</h2>
              <p className="mt-2 text-gray-300">Your portal for quick legal consultation, formal lawyer search, and career opportunities.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="p-5 border border-indigo-800 bg-gray-700 rounded-lg shadow-xl">
                  <h3 className="font-bold text-xl text-indigo-300">Instant Consult</h3>
                  <p className="text-sm text-gray-400 mt-1">Lawyer connection in under 1 minute. Starting at ₹500.</p>
                  <div className="mt-3 flex flex-col gap-2">
                    <DarkButton variant="primary" onClick={()=>{ setTab('consult-instant'); }}>View Options</DarkButton>
                    {/* Replaced IonButton with DarkButton and passing ionic flag as a placeholder for original design intent */}
                    <DarkButton variant="secondary" className="text-xs" onClick={()=>startInstantConsult('Vehicle')} ionic>Quick Vehicle Consult (₹500)</DarkButton>
                  </div>
                </div>

                <div className="p-5 border border-indigo-800 bg-gray-700 rounded-lg shadow-xl">
                  <h3 className="font-bold text-xl text-indigo-300">Formal Consult</h3>
                  <p className="text-sm text-gray-400 mt-1">Filter, review, and formally request consultation with a specific lawyer.</p>
                  <div className="mt-3"><DarkButton variant="outline-info" onClick={()=>setTab('consult-lawyer')}>Browse Lawyers</DarkButton></div>
                </div>

                <div className="p-5 border border-indigo-800 bg-gray-700 rounded-lg shadow-xl">
                  <h3 className="font-bold text-xl text-indigo-300">Get Internship</h3>
                  <p className="text-sm text-gray-400 mt-1">Find and apply to legal internships at top firms.</p>
                  <div className="mt-3"><DarkButton variant="success" onClick={()=>setTab('internship')}>View Internships</DarkButton></div>
                </div>
              </div>
            </div>
          )}

          {tab === 'consult-instant' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Instant Consult — Connect Fast</h2>
              <p className="text-gray-400 mt-2">Select your case type and pay a flat fee to be instantly connected to an available lawyer.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {['Vehicle','Criminal','Civil','Theft'].map(ct => (
                  <div key={ct} className="p-4 border border-indigo-800 bg-gray-700 rounded-lg flex flex-col hover:border-indigo-600 transition duration-150">
                    <h4 className="font-bold text-indigo-200">{ct} Cases</h4>
                    <p className="text-sm text-gray-400">Instant consult — ₹500</p>
                    <div className="mt-auto pt-3 flex flex-col gap-2">
                      <DarkButton variant="primary" onClick={()=>startInstantConsult(ct)}>Consult in 1 min</DarkButton>
                      <DarkButton variant="outline-secondary" onClick={()=>alert('More details (mock)')}>More Info</DarkButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'consult-lawyer' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Find a Lawyer</h2>

              {/* Filter controls */}
              <div className="flex flex-wrap gap-4 items-end p-4 bg-gray-700 rounded-lg mt-4 shadow-inner">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Case type</label>
                  <DarkSelect value={filters.caseType} onChange={e=>setFilters(f=>({...f, caseType: e.target.value}))}>
                    <option value="">Any Practice</option>
                    <option>Criminal</option>
                    <option>Vehicle</option>
                    <option>Civil</option>
                    <option>Theft</option>
                  </DarkSelect>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">State</label>
                  <DarkInput placeholder="e.g., Delhi" value={filters.state} onChange={e=>setFilters(f=>({...f, state: e.target.value}))} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Min Experience (yrs)</label>
                  <DarkInput type="number" value={filters.minExp} onChange={e=>setFilters(f=>({...f, minExp: Number(e.target.value)}))} />
                </div>
                <div><DarkButton variant="outline-secondary" onClick={()=>setFilters({caseType:'',state:'',minExp:0})}>Reset Filters</DarkButton></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {filteredLawyers.slice(0, 20).map(l => (
                  <div key={l.id} className="p-5 border border-indigo-800 bg-gray-700 rounded-lg flex gap-4 transition duration-150 hover:bg-gray-600 shadow-xl">
                    <div className="w-20 h-20 bg-indigo-900 border border-indigo-700 rounded-full flex items-center justify-center text-indigo-300 text-xs flex-shrink-0">Photo</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-white">{l.name} <span className="text-xs font-normal text-indigo-400 ml-2">₹{l.fee}/hr</span></h3>
                      <div className="text-sm text-gray-400">Exp: {l.experience} yrs | Cases: {l.casesFought}</div>
                      <div className="text-xs text-gray-500">Courts: {l.courts}</div>
                      <div className="mt-3 flex gap-2">
                        <DarkButton variant="primary" onClick={()=>{ setSelectedLawyer(l); alert('Requested consult (mock).'); }}>Consult Now</DarkButton>
                        <DarkButton variant="outline-info" onClick={()=>{ setSelectedLawyer(l); setTab('lawyer-detail'); }}>Details</DarkButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {tab === 'lawyer-detail' && selectedLawyer && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">{selectedLawyer.name}</h2>
              <p className="text-sm text-gray-500">Bar ID: {selectedLawyer.barId} | Courts: {selectedLawyer.courts}</p>
              <p className="mt-4 text-gray-300">
                <span className="font-semibold">Experience:</span> {selectedLawyer.experience} yrs <span className="mx-2">•</span> 
                <span className="font-semibold">Cases fought:</span> {selectedLawyer.casesFought}
              </p>
              <p className="mt-1 text-gray-300"><span className="font-semibold">Practice Areas:</span> {selectedLawyer.practice.join(', ')}</p>
              
              <div className="mt-6 p-4 bg-gray-700 rounded-lg border border-indigo-800">
                <h4 className="font-semibold text-indigo-300 mb-2">Brief about your case</h4>
                <DarkTextarea rows="4" placeholder="Write a brief about your case here (this will be sent if the lawyer accepts)"></DarkTextarea>
                <div className="mt-3 flex gap-2">
                  <DarkButton variant="primary" onClick={()=>alert('Request sent to lawyer (mock)')}>Send Formal Request</DarkButton>
                  <DarkButton variant="outline-secondary" onClick={()=>setTab('consult-lawyer')}>Back to Search</DarkButton>
                </div>
              </div>
            </div>
          )}

          {tab === 'internship' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Legal Internships</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {internships.map(i => (
                  <div key={i.id} className="p-5 border border-indigo-800 bg-gray-700 rounded-lg shadow-lg">
                    <h3 className="font-bold text-xl text-indigo-300">{i.company}</h3>
                    <div className="text-sm text-gray-400 mt-1">
                      <span className="font-semibold">Duration:</span> {i.months} months | 
                      <span className="font-semibold ml-2">Remote:</span> {i.remote? 'Yes' : 'No'} | 
                      <span className="font-semibold ml-2">Stipend:</span> ₹{i.stipend}
                    </div>
                    <p className="mt-3 text-gray-300">{i.details}</p>
                    <div className="mt-4 flex gap-2">
                      <DarkButton variant="outline-info" onClick={()=>setTab(`intern-${i.id}`)}>More details</DarkButton>
                      <DarkButton variant="success" onClick={()=>{ const resume = prompt('Paste resume text (mock upload)'); if(resume) applyInternship(i.id, { applicant: user?.name || 'Guest', resume }); }}>Apply Now</DarkButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab.startsWith('intern-') && (
            (() => {
              const id = tab.split('-')[1];
              const inf = internships.find(it=>it.id===id);
              if (!inf) return <div className="bg-gray-800 p-6 rounded-xl text-red-400">Internship not found</div>;
              return (
                <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
                  <h2 className="text-2xl font-bold text-indigo-400">{inf.company} — Internship Details</h2>
                  <p className="mt-2 text-gray-300">{inf.details}</p>
                  <p className="mt-4 text-gray-400">
                    <span className="font-semibold text-indigo-300">Duration:</span> {inf.months} months <span className="mx-2">•</span> 
                    <span className="font-semibold text-indigo-300">Remote:</span> {inf.remote? 'Yes': 'No'} <span className="mx-2">•</span> 
                    <span className="font-semibold text-indigo-300">Stipend:</span> ₹{inf.stipend}
                  </p>
                  <div className="mt-6 p-4 bg-gray-700 rounded-lg border border-indigo-800">
                    <h4 className="text-xl font-semibold text-indigo-300 mb-3">Apply</h4>
                    <DarkButton variant="success" onClick={()=>{ const resume = prompt('Paste resume text (mock)'); if(resume) applyInternship(inf.id, { applicant: user?.name || 'Guest', resume }); }}>Apply Now</DarkButton>
                    <DarkButton variant="outline-secondary" className="ml-3" onClick={()=>setTab('internship')}>Back to Listings</DarkButton>
                  </div>
                </div>
              );
            })()
          )}

          {tab === 'ai-help' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">AI Legal Assistant</h2>
              <p className="text-sm text-gray-400 mt-2">Ask for drafting tips or procedure summaries. (Local bot + ChatGPT placeholder)</p>
              <AiPanel history={aiHistory} onSend={sendAi} />
            </div>
          )}

          {tab === 'register-lawyer' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Register as a Legal Professional</h2>
              <LawyerRegistration onSubmit={registerLawyer} />
            </div>
          )}

          {tab === 'complaint' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Complaint Form</h2>
              <ComplaintForm onSubmit={submitComplaint} />
            </div>
          )}

          {tab === 'contact' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">Contact LegalAid Support</h2>
              <ContactForm onSubmit={submitContact} />
            </div>
          )}

          {tab === 'about' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">About LegalAid / FAQ</h2>
              <p className="mt-4 text-gray-300">This platform provides instant consults (paid), formal consults with selected lawyers, internships, and an AI drafting assistant. Our goal is to connect users to legal aid and provide career opportunities in a modern, streamlined interface.</p>
              <h3 className="text-xl font-semibold text-indigo-300 mt-4">FAQ (Mock)</h3>
              <ul className="list-disc list-inside ml-4 text-gray-400">
                <li>Instant consults are for quick advice and require pre-payment.</li>
                <li>Formal consults allow you to choose a lawyer based on their profile.</li>
                <li>All payments are mock in this demo and fees are indicative.</li>
              </ul>
            </div>
          )}

          {tab === 'profile' && (
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-indigo-400">My Profile</h2>
              {user ? (
                <ProfileView user={user} onUpdate={updateProfile} />
              ) : (
                <div className="text-red-400 mt-4">Please sign in to view your profile.</div>
              )}
            </div>
          )}

        </section>
      </main>

      {/* Payment Modal (simple) */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-8 rounded-xl shadow-2xl max-w-lg w-full border border-indigo-700">
            <h3 className="text-xl font-bold text-indigo-400">Secure Payment for Instant Consult</h3>
            <p className="mt-3 text-gray-300">You are about to pay <strong className="text-lg text-white">₹500</strong> for an instant consult on a <strong className="text-indigo-300">{instantCaseType}</strong> case type.</p>
            <div className="mt-6 flex gap-3">
              <DarkButton variant="success" className="py-3 flex-1" onClick={()=>completePaymentAndConnect(500)}>Complete Payment (₹500)</DarkButton>
              <DarkButton variant="outline-secondary" className="py-3" onClick={()=>setShowPaymentModal(false)}>Cancel</DarkButton>
            </div>
          </div>
        </div>
      )}

      <footer className="container mx-auto text-center mt-12 py-4 text-sm text-gray-600 border-t border-indigo-900">
        © LegalAid  
      </footer>
    </div>
  );
}

/* --- Subcomponents below --- */

function AiPanel({ history, onSend }) {
  const [text, setText] = useState('');
  return (
    <div className="mt-6">
      <div className="mb-4">
        <DarkTextarea rows={4} value={text} onChange={e=>setText(e.target.value)} placeholder="Ask about drafting, procedure, templates..."></DarkTextarea>
        <div className="mt-3 flex justify-end">
          <DarkButton 
            variant="primary" 
            className="w-32" 
            onClick={()=>{ if(text.trim()){ onSend(text); setText(''); } }}>
            Send
          </DarkButton>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-indigo-300 mb-3">Chat History</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {history.length === 0 && <p className="text-gray-500">No chat history yet.</p>}
        {history.map(h => (
          <div key={h.id} className="p-4 bg-gray-700 rounded-lg shadow-inner border border-indigo-900">
            <div className="text-sm text-indigo-300 font-semibold">You:</div>
            <p className="text-gray-100">{h.userMsg}</p>
            <div className="mt-2 text-sm text-emerald-300 font-semibold">AI Bot:</div>
            <p className="text-gray-200">{h.botMsg}</p>
            <div className="text-xs text-gray-500 mt-2 text-right">{new Date(h.date).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LawyerRegistration({ onSubmit }) {
  const [form, setForm] = useState({ name:'', courts:'', experience:0, casesFought:0, barId:'', state:'', practice:[], fee:500 });
  const togglePractice = (p) => setForm(f=>({...f, practice: f.practice.includes(p) ? f.practice.filter(x=>x!==p) : [...f.practice, p]}));
  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DarkInput placeholder="Full Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <DarkInput placeholder="Primary Courts (e.g. Delhi High Court)" value={form.courts} onChange={e=>setForm({...form, courts:e.target.value})} />
        <DarkInput type="number" placeholder="Experience (yrs)" value={form.experience} onChange={e=>setForm({...form, experience:Number(e.target.value)})} />
        <DarkInput type="number" placeholder="Cases Fought (Approx)" value={form.casesFought} onChange={e=>setForm({...form, casesFought:Number(e.target.value)})} />
        <DarkInput placeholder="Bar Council ID" value={form.barId} onChange={e=>setForm({...form, barId:e.target.value})} />
        <DarkInput placeholder="State of Practice" value={form.state} onChange={e=>setForm({...form, state:e.target.value})} />
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">Practice Areas (Select all that apply)</label>
          <div className="flex flex-wrap gap-2">
            {['Criminal','Vehicle','Civil','Theft','Corporate','Family'].map(p=> (
              <button 
                key={p} 
                className={`px-4 py-2 text-sm rounded-full transition duration-150 ${form.practice.includes(p)?'bg-indigo-600 text-white':'border border-gray-600 text-gray-300 hover:bg-gray-700'}`} 
                onClick={()=>togglePractice(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        <DarkButton variant="success" className="py-3 px-8" onClick={()=>onSubmit(form)}>Submit Registration ()</DarkButton>
      </div>
    </div>
  );
}

function ComplaintForm({ onSubmit }) {
  const [c, setC] = useState({ name:'', idNumber:'', details:'' });
  return (
    <div className="mt-4">
      <DarkInput className="mb-4" placeholder="Your Full Name" value={c.name} onChange={e=>setC({...c, name:e.target.value})} />
      <DarkInput className="mb-4" placeholder="Related Identification / Case number" value={c.idNumber} onChange={e=>setC({...c, idNumber:e.target.value})} />
      <DarkTextarea className="mb-4" rows={6} placeholder="Brief your complaint details here..." value={c.details} onChange={e=>setC({...c, details:e.target.value})} />
      <div className="flex gap-2"><DarkButton variant="primary" className="py-3 px-8" onClick={()=>onSubmit(c)}>Submit Complaint</DarkButton></div>
    </div>
  );
}

function ContactForm({ onSubmit }) {
  const [c, setC] = useState({ name:'', email:'', phone:'', message:'' });
  return (
    <div className="mt-4">
      <DarkInput className="mb-4" placeholder="Your Name" value={c.name} onChange={e=>setC({...c, name:e.target.value})} />
      <DarkInput className="mb-4" placeholder="Email Address" value={c.email} onChange={e=>setC({...c, email:e.target.value})} />
      <DarkInput className="mb-4" placeholder="Phone Number" value={c.phone} onChange={e=>setC({...c, phone:e.target.value})} />
      <DarkTextarea className="mb-4" rows={4} placeholder="Your Message" value={c.message} onChange={e=>setC({...c, message:e.target.value})} />
      <div className="flex gap-2"><DarkButton variant="primary" className="py-3 px-8" onClick={()=>onSubmit(c)}>Send Message</DarkButton></div>
    </div>
  );
} 

function ProfileView({ user, onUpdate }) {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: user.name || '', phone: user.phone || '' });
  return (
    <div className="mt-4 p-4 bg-gray-700 rounded-lg border border-indigo-800">
      {!edit ? (
        <div>
          <div className="text-gray-300 mb-2"><strong className="text-indigo-300">User ID:</strong> <span className="text-sm">{user.id}</span></div>
          <div className="text-gray-100 text-lg mb-1"><strong className="text-indigo-300">Name:</strong> {user.name}</div>
          {user.phone && <div className="text-gray-100 text-lg mb-4"><strong className="text-indigo-300">Phone:</strong> {user.phone}</div>}
          
          <div className="mt-2">
            <DarkButton variant="outline-info" onClick={()=>setEdit(true)}>Edit Profile</DarkButton>
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
          <DarkInput className="mb-3" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <label className="block text-sm font-medium text-gray-400 mb-1">Phone</label>
          <DarkInput className="mb-4" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
          
          <div className="flex gap-2">
            <DarkButton variant="primary" onClick={()=>{ onUpdate(form); setEdit(false); }}>Save Changes</DarkButton>
            <DarkButton variant="outline-secondary" onClick={()=>setEdit(false)}>Cancel</DarkButton>
          </div>
        </div>
      )}
    </div>
  );
}
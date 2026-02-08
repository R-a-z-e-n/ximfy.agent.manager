
import React, { useState, useRef } from 'react';
import { 
  User, 
  MapPin, 
  Truck, 
  Building2, 
  FileText, 
  Camera, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Upload,
  RefreshCw,
  Info,
  FileCheck,
  AlertCircle,
  Loader2,
  Smartphone,
  ShieldCheck,
  SmartphoneIcon
} from 'lucide-react';
import { analyzeDocument } from '../../services/geminiService';
import { XimfyLogo } from '../../components/Brand';
import { COLORS } from '../../constants';

const STEPS = [
  { id: 1, label: 'Contact', icon: User },
  { id: 2, label: 'KYC (Aadhar)', icon: ShieldCheck },
  { id: 3, label: 'Vehicle Details', icon: Truck },
  { id: 4, label: 'Bank', icon: Building2 },
  { id: 5, label: 'Review', icon: FileText },
];

type DocStatus = 'Verifying' | 'Verified' | 'Rejected';

interface FileDetail {
  name: string;
  status: DocStatus;
}

const OnboardingFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  // OTP States
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [aadharOtpSent, setAadharOtpSent] = useState(false);
  const [aadharVerified, setAadharVerified] = useState(false);
  
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, FileDetail>>({});
  
  const fileInputRefs = {
    aadharFront: useRef<HTMLInputElement>(null),
    aadharBack: useRef<HTMLInputElement>(null),
    drivingLicense: useRef<HTMLInputElement>(null),
    vehicleRC: useRef<HTMLInputElement>(null),
    panCard: useRef<HTMLInputElement>(null),
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const simulateOtp = (type: 'phone' | 'aadhar') => {
    if (type === 'phone') {
      setPhoneOtpSent(true);
      setTimeout(() => alert("DEBUG: Phone OTP is 1234"), 500);
    } else {
      setAadharOtpSent(true);
      setTimeout(() => alert("DEBUG: Aadhar OTP is 5678"), 500);
    }
  };

  const verifyOtp = (type: 'phone' | 'aadhar', code: string) => {
    if (type === 'phone' && code === '1234') {
      setPhoneVerified(true);
    } else if (type === 'aadhar' && code === '5678') {
      setAadharVerified(true);
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };

  const handleFileChange = async (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFiles(prev => ({ 
        ...prev, 
        [key]: { name: file.name, status: 'Verifying' } 
      }));

      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        try {
          const result = await analyzeDocument(base64, file.type);
          setUploadedFiles(prev => ({ 
            ...prev, 
            [key]: { 
              name: file.name, 
              status: result.isValid ? 'Verified' : 'Rejected' 
            } 
          }));
        } catch (error) {
          setUploadedFiles(prev => ({ 
            ...prev, 
            [key]: { name: file.name, status: 'Rejected' } 
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = (key: keyof typeof fileInputRefs) => {
    fileInputRefs[key].current?.click();
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate data being sent to database
    console.log("SENDING TO DATABASE:", {
      phoneVerified,
      aadharVerified,
      uploadedFiles: Object.keys(uploadedFiles).map(k => ({ key: k, name: uploadedFiles[k].name }))
    });
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsFinished(true);
    }, 2000);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl max-w-md w-full text-center space-y-6 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-lg">
            <CheckCircle2 className="text-[#22c55e]" size={48} />
          </div>
          <h1 className="text-3xl font-black text-[#14532d] tracking-tight">Onboarding Complete!</h1>
          <p className="text-gray-500 font-medium leading-relaxed">
            Your KYC details and documents have been sent to our secure database. Our Hub Manager will verify your profile within 12-24 hours.
          </p>
          <button 
            onClick={() => window.location.hash = '#/login'}
            className="w-full bg-[#14532d] hover:bg-black text-white py-5 rounded-2xl font-black shadow-xl transition-all active:scale-95"
          >
            Go to Partner Login
          </button>
        </div>
      </div>
    );
  }

  const DocumentUploadBox = ({ id, label, icon: Icon = Upload }: { id: keyof typeof fileInputRefs, label: string, icon?: any }) => {
    const file = uploadedFiles[id];
    let boxStyles = "bg-gray-50 border-gray-200 hover:border-[#22c55e] hover:bg-green-50";
    let statusIcon = <Icon className="text-gray-400 group-hover:text-[#22c55e]" size={32} />;
    let statusText = "JPG, PNG or PDF";
    let textColor = "text-gray-700";

    if (file?.status === 'Verifying') {
      boxStyles = "bg-amber-50 border-amber-200 animate-pulse";
      statusIcon = <Loader2 className="text-amber-500 animate-spin" size={32} />;
      statusText = "AI Verifying...";
      textColor = "text-amber-700";
    } else if (file?.status === 'Verified') {
      boxStyles = "bg-green-50 border-green-200";
      statusIcon = <FileCheck className="text-green-500" size={32} />;
      statusText = "Verified";
      textColor = "text-green-700";
    } else if (file?.status === 'Rejected') {
      boxStyles = "bg-red-50 border-red-200";
      statusIcon = <AlertCircle className="text-red-500" size={32} />;
      statusText = "Rejected";
      textColor = "text-red-700";
    }

    return (
      <div 
        onClick={() => triggerUpload(id)}
        className={`p-6 rounded-3xl border-2 border-dashed cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 group h-full ${boxStyles}`}
      >
        <input 
          type="file" 
          ref={fileInputRefs[id]} 
          className="hidden" 
          onChange={(e) => handleFileChange(id, e)}
          accept="image/*,.pdf"
        />
        {statusIcon}
        <div className="text-center w-full">
          <p className={`font-black text-xs truncate px-1 uppercase tracking-tight ${textColor}`}>{file?.name || label}</p>
          <p className={`text-[9px] font-black uppercase tracking-widest ${file?.status === 'Rejected' ? 'text-red-500' : 'text-gray-400'}`}>
            {statusText}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      <div className="bg-[#14532d] text-white pt-16 pb-32 px-4 text-center">
        <XimfyLogo size="lg" color="white" className="mb-8 justify-center" />
        <h1 className="text-4xl font-black mb-2 tracking-tight">Partner Enrollment</h1>
        <p className="text-white/60 font-medium">Step-by-step KYC & Vehicle Verification</p>
      </div>

      <div className="max-w-4xl mx-auto -mt-20 px-4">
        {/* Progress Stepper */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl mb-8 flex justify-between overflow-x-auto gap-8 no-scrollbar border border-gray-100">
          {STEPS.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-3 relative shrink-0">
              <div className={`
                w-12 h-12 rounded-[1.25rem] flex items-center justify-center transition-all duration-500
                ${currentStep >= step.id ? 'bg-[#22c55e] text-white shadow-lg shadow-green-200 scale-110' : 'bg-gray-100 text-gray-400'}
                ${currentStep === step.id ? 'ring-4 ring-green-100' : ''}
              `}>
                <step.icon size={24} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${currentStep >= step.id ? 'text-[#14532d]' : 'text-gray-400'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[3rem] p-10 shadow-2xl min-h-[500px] border border-gray-100">
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col gap-1">
                 <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
                    <User className="text-[#22c55e]" size={28} /> Contact & Personal Details
                 </h2>
                 <p className="text-sm text-gray-500 font-medium">Verify your phone number to proceed.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                  <input type="text" placeholder="As per Identity Document" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mobile Number</label>
                  <div className="flex gap-3">
                    <div className="relative group flex-1">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#22c55e]">
                        <Smartphone size={18} />
                      </div>
                      <input 
                        type="tel" 
                        placeholder="10-digit number" 
                        disabled={phoneVerified}
                        className={`w-full pl-12 pr-4 py-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold transition-all ${phoneVerified ? 'opacity-50' : ''}`} 
                      />
                    </div>
                    {!phoneVerified && (
                      <button 
                        onClick={() => simulateOtp('phone')}
                        className="px-6 bg-[#14532d] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all"
                      >
                        {phoneOtpSent ? 'Resend' : 'Get OTP'}
                      </button>
                    )}
                  </div>
                  {phoneOtpSent && !phoneVerified && (
                    <div className="mt-4 p-5 bg-green-50 rounded-2xl border border-green-100 flex gap-4 items-center animate-in slide-in-from-top-2">
                       <input 
                        type="text" 
                        placeholder="Enter 4-digit OTP" 
                        maxLength={4}
                        onChange={(e) => e.target.value.length === 4 && verifyOtp('phone', e.target.value)}
                        className="w-full p-4 rounded-xl border-none font-black text-center tracking-[1em]" 
                       />
                    </div>
                  )}
                  {phoneVerified && (
                    <div className="flex items-center gap-2 text-green-600 font-black text-[10px] uppercase tracking-widest mt-2">
                      <CheckCircle2 size={16} /> Phone Verified Successfully
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" placeholder="email@example.com" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Date of Birth</label>
                  <input type="date" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8 animate-in slide-in-from-right duration-500">
              <div className="flex flex-col gap-1">
                 <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
                    <ShieldCheck className="text-[#22c55e]" size={28} /> Identity & KYC (Aadhar)
                 </h2>
                 <p className="text-sm text-gray-500 font-medium">Provide Aadhar details and photos for e-KYC.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Aadhar Number (12-Digit)</label>
                    <div className="flex gap-3">
                      <input 
                        type="text" 
                        placeholder="XXXX XXXX XXXX" 
                        maxLength={12}
                        disabled={aadharVerified}
                        className={`flex-1 p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-black tracking-widest text-lg ${aadharVerified ? 'opacity-50' : ''}`} 
                      />
                      {!aadharVerified && (
                        <button 
                          onClick={() => simulateOtp('aadhar')}
                          className="px-6 bg-[#14532d] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all"
                        >
                          {aadharOtpSent ? 'Resend' : 'Verify via OTP'}
                        </button>
                      )}
                    </div>
                  </div>

                  {aadharOtpSent && !aadharVerified && (
                    <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 space-y-4 animate-in zoom-in-95">
                      <div className="flex items-center gap-3">
                        <SmartphoneIcon size={20} className="text-blue-600" />
                        <p className="text-xs font-black text-blue-900 uppercase tracking-tight">Enter OTP sent to UIDAI registered mobile</p>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Enter 4-digit code" 
                        maxLength={4}
                        onChange={(e) => e.target.value.length === 4 && verifyOtp('aadhar', e.target.value)}
                        className="w-full p-5 bg-white rounded-2xl border-none font-black text-center tracking-[1em] shadow-sm" 
                      />
                    </div>
                  )}

                  {aadharVerified && (
                    <div className="p-6 bg-green-50 rounded-[2rem] border border-green-200 flex items-center gap-4">
                      <div className="p-3 bg-white rounded-2xl shadow-sm text-green-500"><CheckCircle2 size={24} /></div>
                      <div>
                        <p className="text-xs font-black text-green-900 uppercase tracking-widest">e-KYC Verified</p>
                        <p className="text-[10px] text-green-700 font-medium">Identity authenticated with UIDAI database</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Upload Card Photos</p>
                   <div className="grid grid-cols-2 gap-4 h-full">
                      <DocumentUploadBox id="aadharFront" label="Aadhar Front" />
                      <DocumentUploadBox id="aadharBack" label="Aadhar Back" />
                   </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-8 animate-in slide-in-from-right duration-500">
               <div className="flex flex-col gap-1">
                 <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
                    <Truck className="text-[#22c55e]" size={28} /> Vehicle Details
                 </h2>
                 <p className="text-sm text-gray-500 font-medium">Registration details and document scans are required for authorization.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Vehicle Type</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button className="p-5 border-2 border-[#22c55e] bg-green-50 rounded-2xl font-bold text-gray-800 flex items-center justify-center gap-2">Two Wheeler</button>
                        <button className="p-5 border-2 border-transparent bg-gray-50 rounded-2xl font-bold text-gray-400 hover:bg-gray-100">Three Wheeler</button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Registration Number</label>
                      <input type="text" placeholder="MH 12 AB 1234" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-black uppercase tracking-widest" />
                    </div>
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Upload Documents</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full min-h-[200px]">
                       <DocumentUploadBox id="drivingLicense" label="Driving License" />
                       <DocumentUploadBox id="vehicleRC" label="Vehicle RC Book" />
                    </div>
                 </div>
              </div>
            </div>
          )}

          {(currentStep === 4) && (
            <div className="space-y-8 animate-in slide-in-from-right duration-500">
               <div className="flex flex-col gap-1">
                 <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-3">
                    <Building2 className="text-[#22c55e]" size={28} /> Banking & Wallet Details
                 </h2>
                 <p className="text-sm text-gray-500 font-medium">Earnings will be credited directly to this account.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Bank Account Holder</label>
                  <input type="text" placeholder="Same as Aadhar Name" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Account Number</label>
                  <input type="password" placeholder="••••••••••••" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">IFSC Code</label>
                  <input type="text" placeholder="HDFC0001234" className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-black uppercase tracking-widest" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">PAN Card Link</label>
                   <DocumentUploadBox id="panCard" label="PAN Card Photo" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500 text-center max-w-2xl mx-auto">
               <div className="w-20 h-20 bg-green-50 rounded-[2rem] flex items-center justify-center mx-auto text-[#22c55e] border border-green-100 mb-4">
                  <FileCheck size={40} />
               </div>
               <div>
                  <h2 className="text-3xl font-black text-gray-800 tracking-tight">Review & Finalize</h2>
                  <p className="text-gray-500 mt-2 font-medium">By clicking submit, you authorize Ximfy to store your KYC data in our secure partner database.</p>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col items-center gap-2">
                    <CheckCircle2 size={24} className="text-green-500" />
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone & SMS</p>
                    <p className="font-bold text-gray-800">Verified</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col items-center gap-2">
                    <ShieldCheck size={24} className="text-[#22c55e]" />
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Aadhar e-KYC</p>
                    <p className="font-bold text-gray-800">Verified</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col items-center gap-2 col-span-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Documents Status</p>
                    <p className="font-bold text-[#14532d]">{Object.keys(uploadedFiles).length}/5 Items Provided</p>
                  </div>
               </div>
            </div>
          )}

          <div className="mt-16 flex justify-between items-center pt-10 border-t border-gray-50">
            <button 
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 font-black text-sm uppercase tracking-widest transition-all ${currentStep === 1 ? 'text-gray-200 cursor-not-allowed' : 'text-gray-400 hover:text-gray-800'}`}
            >
              <ArrowLeft size={20} /> Back
            </button>
            
            {currentStep < STEPS.length ? (
              <button 
                onClick={nextStep}
                disabled={currentStep === 1 && !phoneVerified}
                className="bg-[#22c55e] hover:bg-black text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
              >
                Continue <ArrowRight size={20} />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-[#14532d] hover:bg-black text-white px-14 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : 'Submit to Database'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;

import{ useState, useRef } from "react";

export default function VerifyIdentity() {
  const [profileFile, setProfileFile] = useState(null);
  const [idFile, setIdFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const profileInputRef = useRef(null);
  const idInputRef = useRef(null);

  // File Selection Handlers
  const handleFileChange = (e, setFile) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, setFile) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleRegister = () => {
    if (!profileFile || !idFile) {
      alert("Please upload both your Profile Photo and National ID Photo to proceed.");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      alert("Registration complete!");
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col md:flex-row antialiased font-sans">
      
      {/* Hidden file inputs to trigger programmatically */}
      <input
        type="file"
        ref={profileInputRef}
        onChange={(e) => handleFileChange(e, setProfileFile)}
        accept=".jpg,.jpeg,.png,.pdf"
        className="hidden"
      />
      <input
        type="file"
        ref={idInputRef}
        onChange={(e) => handleFileChange(e, setIdFile)}
        accept=".jpg,.jpeg,.png,.pdf"
        className="hidden"
      />

      {/* Left Split: Hero Image */}
      <div 
        className="hidden md:flex w-full md:w-5/12 lg:w-1/2 relative bg-surface-variant flex-col justify-end p-2xl" 
        style={{ 
          backgroundImage: `url('https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg')`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/20 to-transparent"></div>
        <div className="relative z-10 text-on-primary">
          <h2 className="text-headline-md font-headline-md mb-sm text-2xl font-semibold">Secure & Seamless</h2>
          <p className="text-body-lg font-body-lg text-on-primary/90 max-w-md text-lg">
            Join thousands of verified tenants discovering their next perfect home through RentFlow.
          </p>
        </div>
      </div>

      {/* Right Split: Verification Form */}
      <div className="w-full md:w-7/12 lg:w-1/2 flex items-center justify-center p-lg md:p-3xl bg-surface">
        <div className="w-full max-w-[480px] flex flex-col">
          
          {/* Brand Logo */}
          <div className="text-headline-md font-headline-md font-bold text-primary mb-xl flex items-center gap-sm text-2xl text-blue-600">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              real_estate_agent
            </span>
            RentFlow
          </div>

          {/* Header */}
          <div className="mb-xl">
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface mb-sm text-3xl font-bold">
              Verify Identity
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant text-gray-600">
              Please provide high-quality photos of your identity documents to complete your tenant profile setup securely.
            </p>
          </div>

          {/* Form Areas */}
          <div className="flex flex-col gap-lg space-y-6">
            
            {/* Profile Photo Upload */}
            <div 
              onClick={() => profileInputRef.current.click()}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, setProfileFile)}
              className="group border-2 border-dashed border-outline-variant rounded-xl p-xl flex flex-col items-center justify-center gap-sm bg-surface-container-lowest hover:bg-surface-container-low hover:border-primary transition-all duration-200 cursor-pointer p-6 border-gray-300 hover:border-blue-600 hover:bg-blue-50"
            >
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-xs group-hover:bg-primary-container transition-colors bg-blue-100">
                <span className="material-symbols-outlined text-[28px] text-primary text-blue-600">
                  {profileFile ? "check_circle" : "account_circle"}
                </span>
              </div>
              <div className="text-body-md font-body-md text-on-surface-variant text-center">
                <span className="text-primary font-bold text-blue-600">
                  {profileFile ? "Change file" : "Click to browse"}
                </span>{" "}
                or drag and drop
                <br />
                <span className="font-semibold block mt-1">
                  {profileFile ? profileFile.name : "Profile Photo"}
                </span>
              </div>
              <div className="text-label-sm font-label-sm text-outline mt-xs text-xs text-gray-400">
                JPG, PNG or PDF (max. 5MB)
              </div>
            </div>

            {/* National ID Upload */}
            <div 
              onClick={() => idInputRef.current.click()}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, setIdFile)}
              className="group border-2 border-dashed border-outline-variant rounded-xl p-xl flex flex-col items-center justify-center gap-sm bg-surface-container-lowest hover:bg-surface-container-low hover:border-primary transition-all duration-200 cursor-pointer p-6 border-gray-300 hover:border-blue-600 hover:bg-blue-50"
            >
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-xs group-hover:bg-primary-container transition-colors bg-blue-100">
                <span className="material-symbols-outlined text-[28px] text-primary text-blue-600">
                  {idFile ? "check_circle" : "badge"}
                </span>
              </div>
              <div className="text-body-md font-body-md text-on-surface-variant text-center">
                <span className="text-primary font-bold text-blue-600">
                  {idFile ? "Change file" : "Click to browse"}
                </span>{" "}
                or drag and drop
                <br />
                <span className="font-semibold block mt-1">
                  {idFile ? idFile.name : "National ID Photo"}
                </span>
              </div>
              <div className="text-label-sm font-label-sm text-outline mt-xs text-xs text-gray-400">
                JPG, PNG or PDF (max. 5MB)
              </div>
            </div>

          </div>

          {/* Actions */}
          <div className="flex flex-col gap-md mt-2xl space-y-4 mt-8">
            <button 
              onClick={handleRegister}
              disabled={isSubmitting}
              className="w-full bg-primary text-on-primary rounded-lg py-3 px-xl flex items-center justify-center gap-sm hover:opacity-90 transition-opacity text-label-md font-label-md shadow-sm bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-blue-400"
            >
              <span className="material-symbols-outlined mr-2">
                {isSubmitting ? "sync" : "check_circle"}
              </span>
              {isSubmitting ? "Processing..." : "Complete Registration"}
            </button>
            <button className="w-full border border-outline-variant text-on-surface-variant rounded-lg py-3 px-xl flex items-center justify-center gap-sm hover:bg-surface-container-low transition-colors text-label-md font-label-md border-gray-300 text-gray-700 hover:bg-gray-50 font-medium">
              <span className="material-symbols-outlined mr-2">arrow_back</span>
              Back
            </button>
          </div>

          {/* Security Trust Indicator */}
          <div className="mt-xl flex items-center justify-center gap-xs text-label-sm font-label-sm text-outline mt-6 text-xs text-gray-500">
            <span className="material-symbols-outlined text-[16px] mr-1">lock</span>
            Your data is encrypted and securely stored.
          </div>

        </div>
      </div>
    </div>
  );
}
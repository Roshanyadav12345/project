import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDropzone } from 'react-dropzone';
import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { User, Mail, Phone, Lock, FileText, ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

// Nepal phone format validation regex: 98XXXXXXXX or 97XXXXXXXX
const nepalPhoneRegex = /^(98|97)\d{8}$/;

const schema = z.object({
  fullName: z.string().min(3, { message: "FullName must be at least 3 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  phone: z.string().regex(nepalPhoneRegex, { message: "Invalid Nepal phone format (e.g. 98XXXXXXXX)" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  role: z.enum(['TENANT', 'OWNER']),
  citizenshipNumber: z.string().optional()
});

export default function RegisterPage() {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Role, 2: Personal Details, 3: (Owner Only) Document Photo
  const [documentPhoto, setDocumentPhoto] = useState(null);

  const { register, handleSubmit, setValue, watch, trigger, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      role: 'TENANT',
      citizenshipNumber: ''
    }
  });

  const selectedRole = watch('role');
  const passwordVal = watch('password') || '';
  const citizenshipNum = watch('citizenshipNumber') || '';

  // Password strength check
  const getPasswordStrength = (pass) => {
    if (!pass) return { label: '', color: 'bg-gray-100', width: 'w-0' };
    if (pass.length < 6) return { label: 'Weak', color: 'bg-error', width: 'w-1/3' };
    if (pass.length >= 8 && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) {
      return { label: 'Strong', color: 'bg-accent', width: 'w-full' };
    }
    return { label: 'Medium', color: 'bg-warning', width: 'w-2/3' };
  };

  const strength = getPasswordStrength(passwordVal);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setDocumentPhoto(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1
  });

  const handleNextStep = async () => {
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      // Validate inputs of step 2 before transitioning
      const isValid = await trigger(['fullName', 'email', 'phone', 'password']);
      if (!isValid) return;

      if (selectedRole === 'OWNER') {
        setStep(3);
      } else {
        await handleSubmit(onSubmit)();
      }
    }
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const onSubmit = async (data) => {
    if (selectedRole === 'OWNER' && !documentPhoto) {
      toast.error("Please upload your citizenship document image to complete registration");
      return;
    }

    const formData = new FormData();
    formData.append('fullName', data.fullName);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('password', data.password);
    formData.append('role', data.role);
    if (data.role === 'OWNER') {
      formData.append('citizenshipNumber', data.citizenshipNumber);
      if (documentPhoto) {
        formData.append('citizenshipPhoto', documentPhoto);
      }
    }

    try {
      await authRegister(formData);
      toast.success("Account registered successfully! Please log in.");
      navigate('/login');
    } catch (err) {
      toast.error(err.message || "Registration failed. Try again.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-background px-4 py-12">
      <div className="bg-white border border-gray-100 rounded-3xl max-w-lg w-full p-8 shadow-xl space-y-6">
        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-2 pb-4 border-b border-gray-50">
          {[1, 2, selectedRole === 'OWNER' ? 3 : null].filter(Boolean).map((sIdx) => (
            <div key={sIdx} className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  step === sIdx
                    ? 'bg-primary text-white ring-4 ring-primary/10'
                    : step > sIdx
                    ? 'bg-accent text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {step > sIdx ? '✓' : sIdx}
              </div>
              {sIdx < (selectedRole === 'OWNER' ? 3 : 2) && (
                <div className={`w-8 h-0.5 ${step > sIdx ? 'bg-accent' : 'bg-gray-100'}`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none block">Register Account</span>
          <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Get Started with Hamro Ghar</h2>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider leading-none">Join our trusted rental community</p>
        </div>

        {/* Form Container */}
        <div>
          {/* STEP 1: CHOOSE ROLE */}
          {step === 1 && (
            <div className="space-y-5">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Select Your Primary Account Role</label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Tenant option */}
                <button
                  type="button"
                  onClick={() => setValue('role', 'TENANT')}
                  className={`p-6 rounded-3xl border-2 text-left space-y-3 cursor-pointer transition-all flex flex-col justify-between h-48 ${
                    selectedRole === 'TENANT'
                      ? 'border-primary bg-primary/5 shadow-md shadow-primary/5'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                  }`}
                >
                  <User className={`w-10 h-10 ${selectedRole === 'TENANT' ? 'text-primary' : 'text-gray-400'}`} />
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-gray-800 text-sm">Rent Searcher</h4>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Tenant Portal</p>
                  </div>
                </button>

                {/* Owner option */}
                <button
                  type="button"
                  onClick={() => setValue('role', 'OWNER')}
                  className={`p-6 rounded-3xl border-2 text-left space-y-3 cursor-pointer transition-all flex flex-col justify-between h-48 ${
                    selectedRole === 'OWNER'
                      ? 'border-primary bg-primary/5 shadow-md shadow-primary/5'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                  }`}
                >
                  <FileText className={`w-10 h-10 ${selectedRole === 'OWNER' ? 'text-primary' : 'text-gray-400'}`} />
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-gray-800 text-sm">Property Owner</h4>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Landlord Portal</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: FILL PERSONAL DETAILS */}
          {step === 2 && (
            <div className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="Roshan Kumar Yadav"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.fullName && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.fullName.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="roshan@gmail.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.email.message}</p>
                )}
              </div>

              {/* Phone (Nepal format 98XXXXXXXX) */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contact Number (Nepal)</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    {...register('phone')}
                    placeholder="e.g. 9812345678"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.phone.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="password"
                    {...register('password')}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {/* Password Strength Indicator */}
                {passwordVal && (
                  <div className="space-y-1">
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-300 ${strength.color} ${strength.width}`}></div>
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Strength: <strong className="text-gray-600">{strength.label}</strong>
                    </span>
                  </div>
                )}
                {errors.password && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.password.message}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: OWNER DOCUMENT UPLOAD */}
          {step === 3 && selectedRole === 'OWNER' && (
            <div className="space-y-4">
              {/* Citizenship Number */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Citizenship Number</label>
                <input
                  type="text"
                  {...register('citizenshipNumber')}
                  placeholder="e.g. 12-34-56-7890"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
              </div>

              {/* Photo upload dropzone */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Citizenship Document Photo</label>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                    isDragActive ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input {...getInputProps()} />
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  {documentPhoto ? (
                    <div className="text-xs font-semibold text-gray-700 space-y-1">
                      <p>Selected Document:</p>
                      <span className="text-secondary">{documentPhoto.name}</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-gray-500 font-semibold space-y-1">
                      <p>Drag 'n' drop citizenship image photo here</p>
                      <p className="text-gray-400">Accepted formats: JPG, PNG (Max 5MB)</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Buttons Controls */}
        <div className="flex gap-3 justify-between pt-4 border-t border-gray-50">
          {step > 1 ? (
            <button
              onClick={handlePrevStep}
              className="border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-5 py-2.5 text-xs transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div></div>
          )}

          <button
            onClick={step === (selectedRole === 'OWNER' ? 3 : 2) ? handleSubmit(onSubmit) : handleNextStep}
            disabled={isSubmitting}
            className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <span>{step === (selectedRole === 'OWNER' ? 3 : 2) ? 'Submit Registration' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Sign In CTA */}
        <div className="text-center pt-2 text-xs font-semibold text-gray-500">
          Already registered?{' '}
          <Link to="/login" className="text-secondary font-bold hover:underline">
            Sign In Instead
          </Link>
        </div>
      </div>
    </div>
  );
}

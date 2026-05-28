import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDropzone } from 'react-dropzone';
import { useState, useCallback } from 'react';
import { X, Send, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { COMPLAINT_CATEGORIES } from '../../utils/constants';

const schema = z.object({
  propertyId: z.string().min(1, { message: "Please select a rented property" }),
  category: z.string().min(1, { message: "Please choose a complaint category" }),
  description: z.string()
    .min(15, { message: "Please detail the issue (minimum 15 characters)" })
    .max(1000, { message: "Description is too long" })
});

export default function ComplaintForm({ properties, onClose, onSubmitComplaint }) {
  const [success, setSuccess] = useState(false);
  const [photo, setPhoto] = useState(null);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setPhoto(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1
  });

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append('propertyId', data.propertyId);
    
    const propObj = properties.find(p => p.id === data.propertyId);
    formData.append('propertyTitle', propObj?.title || 'Nepal Flat');
    
    formData.append('category', data.category);
    formData.append('description', data.description);
    if (photo) {
      formData.append('photo', photo);
    }
    
    await onSubmitComplaint(formData);
    setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 relative animate-scale-up">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 text-lg">Raise Formal Dispute</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700">
            <X className="w-5.5 h-5.5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[80vh]">
          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-100 shadow-sm animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-800 text-lg">Complaint Filed Successfully</h4>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Your ticket has been logged and sent to the owner and platform auditors. You will be updated as the investigation progresses.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-6 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Property Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Select Rented Property</label>
                <select
                  {...register('propertyId')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white"
                >
                  <option value="">Choose Rented Property</option>
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
                {errors.propertyId && (
                  <p className="text-xs text-error font-semibold flex items-center gap-1">
                    <span>⚠️</span> {errors.propertyId.message}
                  </p>
                )}
              </div>

              {/* Category Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Dispute Category</label>
                <select
                  {...register('category')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white"
                >
                  <option value="">Select Category</option>
                  {COMPLAINT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-xs text-error font-semibold flex items-center gap-1">
                    <span>⚠️</span> {errors.category.message}
                  </p>
                )}
              </div>

              {/* Description textarea */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Description of Issue</label>
                <textarea
                  {...register('description')}
                  rows="4"
                  placeholder="Please provide full details (e.g. leaking sink pipes in the second floor kitchen area...)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30"
                ></textarea>
                {errors.description && (
                  <p className="text-xs text-error font-semibold flex items-center gap-1">
                    <span>⚠️</span> {errors.description.message}
                  </p>
                )}
              </div>

              {/* Photo Upload Dropzone */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Attach Photos (Optional)</label>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                    isDragActive ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input {...getInputProps()} />
                  <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  {photo ? (
                    <div className="text-sm font-semibold text-gray-700">
                      Selected file: <span className="text-secondary">{photo.name}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-gray-500 space-y-1 font-semibold">
                      <p>Drag 'n' drop a photo here, or click to browse</p>
                      <p className="text-[10px] text-gray-400">Supported formats: JPG, PNG (Max 5MB)</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 justify-end pt-3 border-t border-gray-50">
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-5 py-2.5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 flex items-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>File Ticket</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

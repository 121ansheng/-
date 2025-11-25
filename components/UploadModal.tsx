import React, { useState, useRef } from 'react';
import { X, Upload, Link as LinkIcon, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { MediaType, InspirationItem, InspirationStatus } from '../types';
import { generateCreativeDetails } from '../services/geminiService';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (item: InspirationItem) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [description, setDescription] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [platform, setPlatform] = useState('Pinterest');
  const [mediaFile, setMediaFile] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<MediaType>(MediaType.IMAGE);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaFile(reader.result as string);
        setMediaType(file.type.startsWith('video') ? MediaType.VIDEO : MediaType.IMAGE);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!mediaFile || !description) return;

    setIsEnhancing(true);
    
    // AI Magic to generate title and tags
    let title = "My New Inspiration";
    let tags: string[] = [];
    
    try {
        const aiResult = await generateCreativeDetails(description);
        title = aiResult.title;
        tags = aiResult.tags;
    } catch(e) {
        console.error("Failed to enhance", e);
    }

    const newItem: InspirationItem = {
      id: crypto.randomUUID(),
      title,
      description,
      sourceUrl,
      platform,
      mediaType,
      mediaContent: mediaFile,
      status: InspirationStatus.PENDING,
      createdAt: Date.now(),
      tags
    };

    onUpload(newItem);
    resetForm();
    onClose();
    setIsEnhancing(false);
  };

  const resetForm = () => {
    setDescription('');
    setSourceUrl('');
    setPlatform('Pinterest');
    setMediaFile(null);
    setIsEnhancing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Add Inspiration</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
          
          {/* File Upload Area */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl h-48 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group
              ${mediaFile ? 'border-gray-300 bg-gray-100' : 'border-indigo-300 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-400'}`}
          >
            {mediaFile ? (
              mediaType === MediaType.VIDEO ? (
                 <video src={mediaFile} className="h-full w-full object-cover rounded-lg" />
              ) : (
                 <img src={mediaFile} alt="Preview" className="h-full w-full object-cover rounded-lg" />
              )
            ) : (
              <>
                <div className="bg-white p-3 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <Upload size={24} className="text-indigo-600" />
                </div>
                <p className="text-sm font-medium text-indigo-900">Click to upload image or video</p>
                <p className="text-xs text-indigo-500 mt-1">Supports JPG, PNG, MP4</p>
              </>
            )}
            <input 
              ref={fileInputRef} 
              type="file" 
              accept="image/*,video/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Inspiration Idea</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What do you want to create based on this? e.g. 'Watercolor painting of this sunset'"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none h-24 text-sm"
              />
              <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                 <Sparkles size={12} /> AI will generate title & tags from this description.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Platform</label>
                  <select 
                    value={platform} 
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                  >
                    <option>Pinterest</option>
                    <option>Instagram</option>
                    <option>TikTok</option>
                    <option>Dribbble</option>
                    <option>Other</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Source Link</label>
                  <div className="relative">
                    <LinkIcon size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input
                        type="text"
                        value={sourceUrl}
                        onChange={(e) => setSourceUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full pl-9 p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                    />
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={!mediaFile || !description || isEnhancing}
            className={`px-6 py-2 text-sm font-bold text-white rounded-full shadow-lg transition-all flex items-center gap-2
              ${!mediaFile || !description 
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-gradient-to-r from-gray-900 to-black hover:scale-105 active:scale-95'}`}
          >
            {isEnhancing ? <Loader2 className="animate-spin" size={16}/> : <Sparkles size={16} />}
            {isEnhancing ? 'Analyzing...' : 'Save Inspiration'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
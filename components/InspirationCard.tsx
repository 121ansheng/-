import React, { useRef } from 'react';
import { InspirationItem, InspirationStatus, MediaType } from '../types';
import { CheckCircle2, ExternalLink, ImagePlus, MoreHorizontal } from 'lucide-react';

interface InspirationCardProps {
  item: InspirationItem;
  onComplete: (id: string, finishedWork: string) => void;
}

const InspirationCard: React.FC<InspirationCardProps> = ({ item, onComplete }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFinishUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onComplete(item.id, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isCompleted = item.status === InspirationStatus.COMPLETED;

  return (
    <div className="break-inside-avoid mb-6 group relative">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
        
        {/* Media Display */}
        <div className="relative w-full">
          {item.mediaType === MediaType.VIDEO ? (
            <video 
              src={item.mediaContent} 
              className="w-full h-auto object-cover max-h-[500px]" 
              controls 
              muted 
              loop
            />
          ) : (
            <img 
              src={item.mediaContent} 
              alt={item.title} 
              className="w-full h-auto object-cover" 
            />
          )}
          
          {/* Status Badge */}
          <div className="absolute top-3 right-3">
             {isCompleted ? (
               <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
                 <CheckCircle2 size={12} /> DONE
               </div>
             ) : (
               <div className="bg-white/90 backdrop-blur text-gray-700 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                 PENDING
               </div>
             )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4">
          <h3 className="font-bold text-gray-900 leading-snug mb-2 line-clamp-2">{item.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3 mb-3">{item.description}</p>
          
          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {item.tags.map(tag => (
                <span key={tag} className="text-xs text-indigo-500 font-medium">#{tag}</span>
              ))}
            </div>
          )}

          {/* Source Link */}
          {item.sourceUrl && (
             <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors mb-4">
               <ExternalLink size={10} />
               Source: {item.platform}
             </a>
          )}

          {/* Footer: User Work Area */}
          <div className="mt-2 pt-3 border-t border-gray-100">
            {isCompleted ? (
               <div className="relative overflow-hidden rounded-lg bg-green-50 border border-green-100 p-2">
                  <p className="text-xs font-bold text-green-800 mb-2 flex justify-between items-center">
                    <span>Result</span>
                    <span className="text-[10px] uppercase opacity-70">Completed</span>
                  </p>
                  <img src={item.finishedWorkContent} className="w-full rounded-md shadow-sm" alt="My work" />
                  
                  {/* The Stamp Seal */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-4 border-red-600 rounded-full flex items-center justify-center opacity-80 mix-blend-multiply pointer-events-none stamp-animation z-10">
                     <div className="text-red-600 font-black text-lg rotate-[-15deg] uppercase tracking-widest text-center border-t-2 border-b-2 border-red-600 py-1">
                       Great<br/>Job
                     </div>
                  </div>
               </div>
            ) : (
               <div className="w-full">
                 <p className="text-xs text-gray-400 font-medium mb-2">My Turn:</p>
                 <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-gray-200 rounded-lg h-24 flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-all group"
                 >
                    <ImagePlus size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium">Upload Finished Work</span>
                 </button>
                 <input 
                    ref={fileInputRef} 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFinishUpload}
                 />
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InspirationCard;
import { DialogData } from '../types';

interface DialogUIProps {
  dialog: DialogData;
  onNext: () => void;
}

export function DialogUI({ dialog, onNext }: DialogUIProps) {
  const currentLine = dialog.text[dialog.currentIndex];
  
  return (
    <div className="absolute inset-0 z-[200] flex items-end justify-center pb-20 pointer-events-auto">
       <div className="absolute inset-0" onClick={onNext}></div>
       
       <div className="relative w-3/4 max-w-2xl bg-[#1a1812] border-2 border-[#b89a5e] rounded p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] cursor-pointer" onClick={onNext}>
          <div className="absolute -top-4 left-6 bg-[#1a1812] border border-[#b89a5e] text-[#b89a5e] px-4 py-1 text-sm font-bold uppercase tracking-widest shadow-lg">
             {dialog.speaker}
          </div>
          
          <p className="text-xl text-[#f5e1b8] mt-2 leading-relaxed min-h-[80px]">
             {currentLine}
          </p>
          
          <div className="text-right mt-4">
             <span className="text-[#b89a5e] text-xs uppercase tracking-widest animate-pulse opacity-70">
                {dialog.currentIndex < dialog.text.length - 1 ? 'Нажмите чтобы продолжить...' : 'Завершить разговор...'}
             </span>
          </div>
       </div>
    </div>
  );
}

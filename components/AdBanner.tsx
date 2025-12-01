import React, { useEffect } from 'react';

interface AdBannerProps {
  slotId?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ 
  slotId = "1234567890", // Default placeholder slot
  format = 'auto', 
  className = "" 
}) => {
  
  useEffect(() => {
    try {
      // This triggers the ad request. 
      // In a real environment with a valid ID, this replaces the <ins> tag with an iframe.
      if (typeof window !== 'undefined') {
        const adsbygoogle = (window as any).adsbygoogle || [];
        // Only push if the ad hasn't been filled yet (basic check)
        adsbygoogle.push({});
      }
    } catch (e) {
      // Errors are expected in development without a valid AdSense account
      console.log("AdSense Request:", e);
    }
  }, []);

  // TODO: Replace with your actual AdSense Publisher ID
  const PUBLISHER_ID = "ca-pub-XXXXXXXXXXXXXXXX";

  return (
    <div className={`w-full flex flex-col items-center justify-center my-4 ${className}`}>
      <div className="w-full max-w-4xl bg-gray-50 border border-gray-200 border-dashed rounded-lg overflow-hidden relative min-h-[100px] flex flex-col items-center justify-center">
        
        {/* 
           Production Code:
           Uncomment the <ins> tag below and remove the placeholder div when you have a valid Publisher ID.
        */}
        
        {/* <ins className="adsbygoogle"
             style={{ display: 'block', width: '100%' }}
             data-ad-client={PUBLISHER_ID}
             data-ad-slot={slotId}
             data-ad-format={format}
             data-full-width-responsive="true"></ins> */}

        {/* Placeholder for Development */}
        <div className="text-center p-4 text-gray-400 select-none pointer-events-none">
           <p className="text-xs font-bold uppercase tracking-widest mb-1">Advertisement</p>
           <p className="text-sm font-medium">Google Ads Area</p>
           <p className="text-[10px] mt-1">Slot ID: {slotId}</p>
        </div>

      </div>
    </div>
  );
};

export default AdBanner;
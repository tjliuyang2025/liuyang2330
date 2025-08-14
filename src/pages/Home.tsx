import { useState } from 'react';
import { toast } from 'sonner';
import { personalInfo } from '@/data/personal';

export default function Home() {
  const [showContactCard, setShowContactCard] = useState(false);
  
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
      .then(() => toast.success(`${label} copied!`))
      .catch(() => toast.error('Failed to copy'));
  };
  return (
    <main className="container mx-auto px-4 py-12 md:py-24 flex-grow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden border-2 border-gray-100 shadow-sm">
            <img 
              src={personalInfo.profileImage} 
              alt={personalInfo.name}
              className="w-full h-full object-cover grayscale" // Black and white effect
            />
          </div>
        </div>
        
        {/* Personal Information */}
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
            {personalInfo.name}
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-600 mb-6 font-light">
            {personalInfo.position}
          </h2>
          
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {personalInfo.introduction}
          </p>
          
            <div className="flex flex-wrap gap-4 mb-8">
              <button 
                onClick={() => setShowContactCard(true)}
                className="inline-flex items-center px-5 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all shadow-sm hover:shadow"
              >
                <i className="fa-regular fa-envelope mr-2"></i>
                Contact
              </button>
              
              <a 
                href="https://www.xiaohongshu.com/user/profile/605bdd040000000001002f74" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-all shadow-sm hover:shadow transform hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-bookmark mr-2"></i>
                RedNote
              </a>
            </div>
            
            {/* Contact Information Card */}
            {showContactCard && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowContactCard(false)}>
                <div 
                  className="bg-white rounded-xl p-8 max-w-sm w-full shadow-xl transform transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Contact Information</h3>
                    <button 
                      onClick={() => setShowContactCard(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="text-base font-medium">{personalInfo.email}</p>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(personalInfo.email, 'Email')}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <i className="fa-regular fa-copy"></i>
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="text-base font-medium">18281848913</p>
                      </div>
                      <button 
                        onClick={() => copyToClipboard('18281848913', 'Phone')}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <i className="fa-regular fa-copy"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          
          <div className="text-gray-500 text-sm">
            <p className="flex items-center mb-1">
              <i className="fa-regular fa-map-marker mr-2"></i>
              {personalInfo.location}
            </p>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <section className="mt-24 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">About</h2>
        <div className="border-t border-gray-200 pt-6">
          <p className="text-gray-700 leading-relaxed mb-4">
            {personalInfo.bio}
          </p>
        </div>
      </section>

    </main>
  );
}
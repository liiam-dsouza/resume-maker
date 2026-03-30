import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

export function ResumeHeader({ data, theme }) {
  const { fullName, jobTitle, email, phone, location, linkedin, website } = data;

  if (!fullName && !jobTitle && !email && !phone && !location && !linkedin && !website) {
    return null;
  }

  const headerFontClass = theme?.font === 'modern' ? 'font-modern' : theme?.font === 'minimal' ? 'font-mono' : 'font-serif';

  return (
    <div className="mb-6 flex flex-col items-center text-center border-b-2 border-primary pb-6">
      {fullName && <h1 className={`text-4xl font-bold ${headerFontClass} text-primary mb-1`}>{fullName}</h1>}
      {jobTitle && <h2 className="text-xl text-gray-700 font-medium mb-3">{jobTitle}</h2>}
      
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-600">
        {email && (
          <div className="flex items-center gap-1">
            <Mail size={12} />
            <a href={`mailto:${email}`} className="hover:text-primary">{email}</a>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-1">
            <Phone size={12} />
            <span>{phone}</span>
          </div>
        )}
        {location && (
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>{location}</span>
          </div>
        )}
        {linkedin && (
          <div className="flex items-center gap-1">
            <Linkedin size={12} />
            <a href={linkedin.startsWith('http') ? linkedin : `https://${linkedin}`} target="_blank" rel="noreferrer" className="hover:text-primary">
              {linkedin.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
          </div>
        )}
        {website && (
          <div className="flex items-center gap-1">
            <Globe size={12} />
            <a href={website.startsWith('http') ? website : `https://${website}`} target="_blank" rel="noreferrer" className="hover:text-primary">
              {website.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

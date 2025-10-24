import React from 'react';

interface UserInfoProps {
  candidateName?: string;
  timeRemaining?: string;
}

const UserInfo: React.FC<UserInfoProps> = ({
  candidateName = "Nom Prénom",
  timeRemaining = "90:00"
}) => {
  return (
    <div className="w-48 bg-white rounded-xl shadow-lg p-4 ml-4">
      <div className="space-y-4">
        {/* Candidate Name */}
        <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg">
          <div className="text-xs font-medium text-blue-600 mb-1">Nom</div>
          <div className="text-sm font-semibold">{candidateName}</div>
        </div>
        
        {/* Time */}
        <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg">
          <div className="text-xs font-medium text-green-600 mb-1">Temps</div>
          <div className="text-sm font-semibold">{timeRemaining}</div>
        </div>
        
        {/* Additional Info */}
        <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
          <div className="text-xs font-medium text-gray-600 mb-1">Test</div>
          <div className="text-sm font-semibold">TCF Complet</div>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;



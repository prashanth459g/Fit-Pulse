import React from 'react';
import { UserProfile } from '../types';

export const ProfileView: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  return (
    <div className="p-6 pb-24">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Profile</h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Name</span>
                <span className="font-medium text-gray-900">{profile.name}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Profession</span>
                <span className="font-medium text-gray-900">{profile.profession}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Stats</span>
                <span className="font-medium text-gray-900">{profile.height}cm / {profile.weight}kg</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Diet</span>
                <span className="font-medium text-gray-900 capitalize">{profile.dietaryPreference}</span>
            </div>
            <div className="pt-2">
                <span className="text-gray-500 block mb-2">Goals</span>
                <div className="flex flex-wrap gap-2">
                    {profile.goals.map((g, i) => (
                        <span key={i} className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-medium border border-indigo-100">
                            {g}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

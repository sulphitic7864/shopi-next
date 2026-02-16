// src/components/Loyalty/LoyaltyProgramSection.tsx
'use client'; // This component needs to be a client component to use useState

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/utils/utils'; // Assuming your cn utility is in '@/lib/utils'

interface RedeemedPointCardProps {
  program: any;
  isSelected: boolean;
  onSelect: (programId: string) => void;
}

const InternalRedeemedPointCard: React.FC<RedeemedPointCardProps> = ({
  program,
  isSelected,
  onSelect,
}) => {
  const handleClick = () => {
    onSelect(program.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all duration-200",
        "hover:border-primary hover:shadow-md", // Use primary color for hover/focus
        isSelected
          ? "border-primary ring-2 ring-primary bg-primary-50/50" // Apply selected styles
          : "border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700"
      )}
      aria-pressed={isSelected}
      aria-label={`Select ${program.name} Loyalty Program`}
    >
      <div className="relative w-24 h-16 mb-2">
        <Image
          src={program.logo}
          alt={`${program.name} Logo`}
          // fill
          className='w-[96px] h-[64px] object-contain'
        />
      </div>
    </button>
  );
};
// --- End Internal Component ---


// --- Main Component: LoyaltyProgramSection ---
interface RedeemedPointSectionProps {
  programs: any[]; // Array of available loyalty programs
  onProgramChange?: (selectedProgramId: string | null) => void; // Callback for parent
  purchasePoints?: number; // Total points earned for the current purchase, if dynamic
}

const RedeemedPoint: React.FC<RedeemedPointSectionProps> = ({
  programs,
  onProgramChange,
  purchasePoints = 18.12, // Default value from image
}) => {
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  // Find the selected program object
  const selectedProgram = programs?.find(p => p.id === selectedProgramId);

  const handleSelectProgram = (programId: string) => {
    setSelectedProgramId(programId);
    if (onProgramChange) {
      onProgramChange(programId);
    }
  };

  const handleChangeLoyaltyProgram = () => {
    setSelectedProgramId(null); // Deselect the current program
    if (onProgramChange) {
      onProgramChange(null);
    }
  };

  return (
    <div className="bg-[hsl(var(--background))] rounded-lg shadow p-6 dark:border">
      <h2 className="text-xl md:text-lg font-bold mb-6">Redeem Partners Points</h2>

      {/* Grid of Loyalty Program Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {programs?.map((program) => (
          <InternalRedeemedPointCard
            key={program.id}
            program={program}
            isSelected={selectedProgramId === program.id}
            onSelect={handleSelectProgram}
          />
        ))}
      </div>

      {/* Loyalty Points Message */}
      {selectedProgram && ( // Show message only if a program is selected
        <div className="flex items-start bg-blue-50/50 p-4 rounded-lg text-primary mb-6">
          {/* Small logo next to the message */}
          <div className="relative w-8 h-8 mr-3 shrink-0">
            <Image
              src={selectedProgram.logo}
              alt={`${selectedProgram.name} Logo`}
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <p className="text-sm font-medium">
            Mabrook! You will get {purchasePoints} {selectedProgram.name} Loyalty Points upon
            delivery of this purchase!
          </p>
        </div>
      )}

      {/* Change Loyalty Program Button */}
      {selectedProgram && ( // Only show button if a program is selected
        <div className="text-center">
          <button
            type="button"
            onClick={handleChangeLoyaltyProgram}
            className="px-6 py-2 border border-gray-300 rounded-md font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600"
          >
            Change Loyalty Program
          </button>
        </div>
      )}
    </div>
  );
};

export default RedeemedPoint;
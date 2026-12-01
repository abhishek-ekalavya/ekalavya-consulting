import React from 'react';
import { HowWeWork } from '../components/HowWeWork';

interface ServicesPageProps {
  onLockTarget: () => void;
  onSelectLongGame?: () => void;
  onSelectShortGame?: () => void;
  onSelectSmartGame?: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onLockTarget }) => {
  return (
    <div className="bg-[#0A1931] min-h-screen">
      {/* Starts directly with Three Parts, Simple Precision, Zero Waste through Book a Call */}
      <HowWeWork onLockTarget={onLockTarget} />
    </div>
  );
};

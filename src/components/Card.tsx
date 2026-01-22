import React from 'react';

interface CardProps {
  title: string;
  description: string;
  onClick: () => void;
  icon: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, description, onClick, icon, className }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-6 border rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow ${className}`}
      onClick={onClick}
    >
      <div className="mb-4">{icon}</div>
      <h2 className="text-lg font-bold mb-2 text-center">{title}</h2>
      <p className="text-sm text-center text-gray-500">{description}</p>
    </div>
  );
};

export default Card;
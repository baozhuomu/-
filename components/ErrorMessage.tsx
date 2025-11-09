
import React from 'react';

interface Props {
  message: string;
}

const ErrorMessage: React.FC<Props> = ({ message }) => (
  <div className="flex items-center justify-center h-full p-4">
    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg relative text-center shadow-lg" role="alert">
      <strong className="font-bold block text-lg">哎呀，出错了！😱</strong>
      <span className="block sm:inline mt-1">{message}</span>
    </div>
  </div>
);

export default ErrorMessage;

'use client';


import { ReactNode } from 'react';

interface ModalProps {

    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;

}

export default function Modal({ isOpen, onClose, children }: ModalProps){

    if(!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center backdrop-blur-sm">
        <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg relative">
            <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
            >
            ✕
            </button>
            {children}
        </div>
        </div>
    );

}


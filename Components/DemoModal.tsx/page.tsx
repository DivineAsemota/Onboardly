"use client";
import React from "react";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
}
export default function DemoModal({ isOpen, onClose }: ModalProps) {
    if (!isOpen) return null;
  return (
     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        {/* Form inside modal */}
        <h2 className="text-xl font-black mb-4">Contact Form</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Form submitted!");
            onClose();
          }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded p-2"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded p-2"
            required
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded p-2"
            rows={3}
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">Contact for Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <img src="/contact1.jpg" alt="Contact Online Work 1" className="rounded-2xl shadow-lg" />
        <img src="/contact2.jpg" alt="Contact Online Work 2" className="rounded-2xl shadow-lg" />
        <img src="/contact3.jpg" alt="Contact Online Work 3" className="rounded-2xl shadow-lg" />
      </div>
      <p className="text-lg text-gray-700">
        If you want to learn more about online work or collaborate on projects,
        feel free to reach out to us anytime.
      </p>
    </div>
  );
};

export default Contact;

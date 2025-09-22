"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">About Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <img src="/about1.jpg" alt="About Online Work 1" className="rounded-2xl shadow-lg" />
        <img src="/about2.jpg" alt="About Online Work 2" className="rounded-2xl shadow-lg" />
        <img src="/about3.jpg" alt="About Online Work 3" className="rounded-2xl shadow-lg" />
      </div>
      <p className="text-lg text-gray-700">
        Online work is about using your skills in digital platforms such as freelancing,
        remote jobs, and online businesses. It helps people achieve independence,
        flexibility, and global reach.
      </p>
    </div>
  );
};

export default About;

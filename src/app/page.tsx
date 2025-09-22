"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <img src="/home1.jpg" alt="Online Work 1" className="rounded-2xl shadow-lg" />
        <img src="/home2.jpg" alt="Online Work 2" className="rounded-2xl shadow-lg" />
        <img src="/home3.jpg" alt="Online Work 3" className="rounded-2xl shadow-lg" />
      </div>
      <p className="text-lg text-gray-700">
        Online work gives you the freedom to earn and grow from anywhere in the world.
        With just a laptop and internet, you can connect to opportunities globally
        and build your career from home.
      </p>
    </div>
  );
};

export default Home;


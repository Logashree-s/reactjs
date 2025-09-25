import React, { useState, useEffect, useRef } from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white flex flex-col items-center">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500 mb-6">
                    About Me
                </h2>
                <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                    Hi, I'm a passionate web developer with a knack for creating beautiful,
                    user-friendly, and responsive web applications. I love to learn new
                    technologies and solve complex problems. My expertise includes modern
                    JavaScript, React, and building RESTful APIs.
                </p>
            </div>
        </section>
    );
};
export default About
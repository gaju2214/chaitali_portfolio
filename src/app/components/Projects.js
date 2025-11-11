"use client";
import React from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Smart Home Automation System (IoT)",
    techStack: [
      "C",
      "Python",
      "ESP32",
      "MQTT",
      "Blynk",
      "Firebase",
      "IoT Dashboard",
    ],
    description:
      "Developed a smart home system enabling users to control and monitor devices remotely using IoT protocols. Integrated ESP32 with sensors and actuators for real-time control via mobile app and web dashboard.",
    github: "#",
    live: "#",
  },
  {
    title: "AI-Powered Object Detection Robot",
    techStack: [
      "Python",
      "OpenCV",
      "TensorFlow Lite",
      "Raspberry Pi",
      "Motor Driver L298N",
      "Ultrasonic Sensor",
    ],
    description:
      "Built an autonomous robot capable of detecting and tracking objects using a Raspberry Pi and AI-based computer vision models. Integrated ML inference for obstacle detection and path correction.",
    github: "#",
    live: "#",
  },
  {
    title: "Raspberry Pi Pico Based APFC/UPFC System",
    techStack: [
      "C",
      "MicroPython",
      "Raspberry Pi Pico",
      "Voltage/Current Sensors",
      "LCD Interface",
    ],
    description:
      "Implemented an Automatic Power Factor Correction system using Raspberry Pi Pico to monitor and correct reactive power. Enhanced power efficiency in industrial systems through real-time sensor interfacing.",
    github: "#",
    live: "#",
  },
  {
    title: "Industrial Automation using PLC & IoT",
    techStack: [
      "Ladder Logic",
      "Modbus",
      "ESP8266",
      "Node-RED",
      "Python",
      "ThingSpeak",
    ],
    description:
      "Designed a hybrid industrial automation system integrating PLC control and IoT-based monitoring. Enabled remote supervision of factory parameters through real-time dashboards.",
    github: "#",
    live: "#",
  },
  {
    title: "AI Voice Controlled Robot Assistant",
    techStack: [
      "Python",
      "Speech Recognition",
      "ESP32",
      "Motor Driver",
      "Google Assistant API",
    ],
    description:
      "Created a voice-controlled robot assistant using Python and ESP32 that responds to commands and performs navigation tasks. Integrated Google Speech API for natural language processing.",
    github: "#",
    live: "#",
  },
  {
    title: "Predictive Maintenance using Machine Learning",
    techStack: [
      "Python",
      "Scikit-learn",
      "IoT Sensors",
      "Flask",
      "SQLite",
      "Matplotlib",
    ],
    description:
      "Developed an ML-powered system that predicts machinery faults based on vibration and temperature sensor data. Provides early alerts to prevent industrial downtime.",
    github: "#",
    live: "#",
  },
  {
    title: "Embedded Weather Station",
    techStack: [
      "C",
      "Arduino",
      "DHT11 Sensor",
      "LCD Display",
      "ThingSpeak",
      "ESP8266",
    ],
    description:
      "Built a low-cost IoT weather station using Arduino to measure temperature, humidity, and pressure, sending live data to ThingSpeak cloud for visualization.",
    github: "#",
    live: "#",
  },
  // {
  //   title: "Avsarmarg - Your Journey from Campus to Company Starts Here",
  //   techStack: [
  //     "React.js",
  //     "Next.js",
  //     "Firebase",
  //     "Gemini",
  //     "Tailwind CSS",
  //     "github",
  //     "Vercel+CI/CD",
  //     "monaco-editor",
  //     "Judge0 API",
  //     "cheerio",
  //     "Job Listing Fetch API",
  //   ],
  //   description:
  //     "Personalized career paths, skill development, interview preparation, and job opportunities tailored for students.",
  //   github: "#",
  //   live: "https://avsarmarg.vercel.app/",
  // },
  // {
  //   title: "File Xerox - Upload → Print → Pickup",
  //   techStack: [
  //     "React.js",
  //     "Next.js",
  //     "Tailwind CSS",
  //     "Vercel+CI/CD",
  //     "Cloudinary",
  //   ],
  //   description:
  //     "Revolutionary cloud printing platform connecting users to Xerox centers seamlessly — no pen drives or queues.",
  //   github: "https://github.com/1900690105/filexerox",
  //   live: "https://filexerox.vercel.app/",
  // },
  // {
  //   title: "BodhaBot - One Chatbot, Infinite Possibilities",
  //   techStack: [
  //     "React.js",
  //     "Next.js",
  //     "Tailwind CSS",
  //     "Gemini AI API",
  //     "Vercel+CI/CD",
  //   ],
  //   description:
  //     "AI-powered chatbot integration platform allowing websites to interact intelligently using PDFs, JSON, or URLs.",
  //   github: "#",
  //   live: "https://bodhabot.vercel.app/",
  // },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6 sm:px-10 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 mb-3">
                <strong className="text-gray-300">Tech Stack:</strong>{" "}
                {project.techStack.join(", ")}
              </p>
              <p className="mb-4 text-base text-gray-300 leading-relaxed">
                {project.description}
              </p>
              <div className="flex gap-4 mt-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-gray-700/70 text-white text-sm rounded-full hover:bg-gray-600 transition-all duration-200 hover:scale-105"
                  >
                    <Github className="w-4 h-4 mr-2" /> GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white text-sm rounded-full hover:from-cyan-500 hover:to-cyan-400 transition-all duration-200 hover:scale-105 shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import React from "react";
import { Briefcase, Calendar, MapPin, Cpu, Zap, Trophy, Code, Network } from "lucide-react";
import Image from "next/image";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 px-6 sm:px-10 lg:px-24 relative overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse delay-75"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-pink-500 rounded-full blur-3xl animate-pulse delay-150"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-full border border-cyan-500/30 mb-6">
            <Briefcase className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-cyan-300">
              Professional Experience
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 leading-tight">
            Work Experience
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Journey of innovation, leadership, and hands-on development in embedded systems, IoT, and hardware design.
          </p>
        </div>

        {/* Experience Card */}
        <div className="relative bg-gradient-to-br from-slate-800/60 to-slate-900/40 p-10 rounded-3xl border border-slate-700/40 shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-500/30 transition-all duration-500">
          {/* Header Info */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">
                  Senior Embedded Developer
                </h3>
                <p className="text-lg text-cyan-300 font-medium">
                  Electrosoft System, Jalgaon
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-5 h-5 text-purple-400" />
                <span>Jan 2023 – Present</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <span>Jalgaon, Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
            As a <span className="text-cyan-400 font-semibold">Senior Embedded Developer</span> at Electrosoft System,
            I lead the research, design, and development of hardware-software integrated products.
            My work focuses on microcontroller programming, embedded firmware, IoT automation systems, 
            and real-time hardware interfacing for industrial and smart applications.  
            Collaborating with a team of engineers, I oversee the full product development lifecycle — 
            from concept and PCB design to firmware testing and system optimization.
          </p>

          {/* Highlights / Key Skills */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-r from-cyan-900/30 to-cyan-800/20 p-6 rounded-xl border border-cyan-500/20">
              <Code className="w-8 h-8 text-cyan-400 mb-3" />
              <h4 className="font-semibold text-white mb-2">
                Embedded Firmware Development
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Developed real-time firmware using C and Python for microcontrollers (ESP32, STM32, Raspberry Pi Pico). 
                Focused on efficient hardware communication protocols (UART, SPI, I2C, ADC, PWM).
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-900/30 to-purple-800/20 p-6 rounded-xl border border-purple-500/20">
              <Network className="w-8 h-8 text-purple-400 mb-3" />
              <h4 className="font-semibold text-white mb-2">
                IoT Integration & Automation
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Designed IoT-enabled automation systems using MQTT, Blynk, and Firebase for remote monitoring. 
                Created modular prototypes for smart home and industrial control solutions.
              </p>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-gradient-to-r from-slate-800/40 to-slate-700/20 p-8 rounded-2xl border border-slate-600/30">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-400" />
              Achievements & Contributions
            </h4>
            <ul className="list-disc list-inside text-gray-300 space-y-2 text-base">
              <li>
                Successfully led a 6-member engineering team on embedded IoT product design and testing.
              </li>
              <li>
                Implemented power-efficient sensor networks, reducing system energy consumption by 25%.
              </li>
              <li>
                Conducted workshops and mentored interns on microcontroller programming and hardware interfacing.
              </li>
              <li>
                Collaborated with the R&D department to integrate AI-based anomaly detection in IoT dashboards.
              </li>
            </ul>
          </div>

          {/* Image / Visual */}
          {/* <div className="mt-10 relative">
            <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-30 animate-pulse"></div>
            <div className="relative rounded-2xl overflow-hidden border border-slate-700/40 shadow-2xl">
              <Image
                src="/photos/electrosoft_team.jpg"
                alt="Electrosoft System Team"
                width={900}
                height={500}
                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>*/}
        </div> 

        {/* Footer Tagline */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 text-gray-400">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
            <span className="text-sm">
              Empowering innovation through hardware intelligence and IoT engineering
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

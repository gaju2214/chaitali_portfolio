"use client";
import React from "react";
import Image from "next/image";
import { Trophy, Users, Star, Zap, Target, Award, Briefcase } from "lucide-react";

export default function TeamLeaderSection() {
  return (
    <section
      id="leadership"
      className="py-20 px-6 sm:px-10 lg:px-24 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-75"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-150"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-full border border-cyan-500/30 mb-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-cyan-300">
              Leadership Excellence
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 leading-tight">
            Team Leadership Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Leading high-performing teams in academia and industry — driving innovation,
            collaboration, and real-world impact through technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column — Electrosoft Role */}
          <div className="space-y-8">
            {/* Industry Role Section */}
            <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/30 p-8 rounded-2xl border border-slate-600/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Team Lead — Electrosoft System, Jalgaon & Pune
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                As a <span className="text-yellow-400 font-semibold">Team Lead</span> at{" "}
                <span className="text-cyan-400 font-semibold">Electrosoft System</span>,
                I lead a multidisciplinary team of developers and engineers focused on{" "}
                <span className="text-purple-400 font-semibold">
                  embedded systems, IoT automation, and cybersecurity solutions
                </span>.
                My role includes mentoring interns, managing project lifecycles,
                and ensuring timely product delivery with high reliability standards.
              </p>
              <div className="mt-4 text-sm text-gray-400 italic">
                “Empowering engineers to build smart, connected, and secure systems.”
              </div>
            </div>

            {/* College Leadership Section */}
            {/* <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/30 p-8 rounded-2xl border border-slate-600/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Team GCOEY — Government College of Engineering, Yavatmal
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                I proudly lead{" "}
                <span className="text-cyan-400 font-semibold">Team GCOEY</span>,
                fostering a culture of competitive programming, project innovation,
                and leadership development among students.
              </p>
            </div> */}

            {/* Key Strengths */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-cyan-900/30 to-cyan-800/20 p-6 rounded-xl border border-cyan-500/20">
                <Target className="w-8 h-8 text-cyan-400 mb-3" />
                <h4 className="font-semibold text-white mb-2">Strategic Vision</h4>
                <p className="text-gray-300 text-sm">
                  Leading development teams, managing workflows, and aligning projects
                  with long-term innovation goals.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 p-6 rounded-xl border border-purple-500/20">
                <Zap className="w-8 h-8 text-purple-400 mb-3" />
                <h4 className="font-semibold text-white mb-2">Tech Innovation</h4>
                <p className="text-gray-300 text-sm">
                  Guiding embedded and IoT-based projects through cutting-edge technology integration.
                </p>
              </div>
            </div>

            {/* Achievements Section */}
            <div className="bg-gradient-to-r from-slate-800/40 to-slate-700/20 p-8 rounded-2xl border border-slate-600/30">
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-400" />
                Leadership Impact
              </h4>
              <p className="text-gray-300 mb-4">
                Under my guidance, both academic and professional teams have successfully
                executed complex projects, from embedded hardware prototypes to large-scale
                IoT platforms — driving measurable innovation at every level.
              </p>
            </div>
          </div>

          {/* Right Column — Image Section */}
          <div className="relative">
            {/* Glow Border */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-30 animate-pulse"></div>

            <div className="relative bg-gradient-to-br from-slate-800 to-slate-700 p-4 rounded-2xl shadow-2xl">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/photos/electrosoft_team.jpg"
                  alt="Team Lead - Electrosoft System"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-yellow-500 to-orange-500 p-4 rounded-2xl shadow-xl border-4 border-slate-900">
                <div className="text-center">
                  <Trophy className="w-8 h-8 text-white mx-auto" />
                  <p className="text-white font-bold text-sm mt-1">Lead</p>
                  <p className="text-yellow-100 text-xs">Electrosoft</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 text-gray-400">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
            <span className="text-sm">
              Empowering teams to innovate and excel across embedded, IoT, and software domains.
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

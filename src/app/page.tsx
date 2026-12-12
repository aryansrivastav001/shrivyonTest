"use client"
import { GoDotFill } from "react-icons/go";
import { signOut } from "next-auth/react";

export default function Home() {
  return (
    <>
      <div className="bg-[#F8F6F0] min-h-screen flex flex-col justify-between">
        {/* Top Header with Logout Button */}
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-6 flex justify-end">
          <button 
            onClick={() => signOut({ callbackUrl: "/signIn" })}
            className="px-5 py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-sm rounded-xl shadow-md transition-all duration-200 cursor-pointer"
          >
            Logout
          </button>
        </div>

        <div className="w-full max-w-7xl mx-auto my-auto p-6 sm:p-10 md:p-16 pt-0 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Side: Welcome & Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-indigo-800 text-sm sm:text-base font-semibold">
                <span className="flex items-center gap-2">
                  <GoDotFill className="text-indigo-800 text-sm shrink-0" />
                  <span>FULL STACK WEB DEVELOPER</span>
                </span>
                <span>/</span>
                <span>FRONTEND DEVELOPER</span>
              </div>
              <h1 className="text-5xl sm:text-4xl md:text-6xl font-bold text-[#3A3D45] tracking-tight leading-tight">
                Building Modern & Scalable Web Experiences.
              </h1>
              <p className="text-slate-600 text-base sm:text-lg">
                Hi, I'm Aryan Srivastav, a passionate Full Stack Web Developer specializing in building modern, responsive, and user-friendly web applications. I enjoy transforming creative ideas into functional digital experiences using modern web technologies.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 justify-center lg:justify-start">
                <button className="px-6 py-3 bg-indigo-800 hover:bg-indigo-900 active:bg-indigo-950 text-white font-medium shadow-md transition-all duration-200 cursor-pointer">
                  View My Work
                </button>
                <button className="px-6 py-3 bg-[#F8F6F0] hover:bg-indigo-800 hover:text-white active:bg-indigo-900 active:text-white text-slate-900 font-medium border border-black transition-all duration-200 cursor-pointer">
                Let's Connect
                </button>
              </div>
            </div>

            {/* Right Side: Responsive Image */}
            <div className="lg:col-span-6 w-full flex justify-center lg:p-3">
              <div className=" relative overflow-hiden flex items-center justify-center">
                <img
                  src="/images/heropic.png"
                  alt="testherosection photo coding coding pic"
                  className="w-full h-full rounded-tr-[70px] rounded-bl-[70px] rounded-tl-none rounded-br-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full border-b border-slate-300 mt-12 sm:mt-16"></div>
        {/* About Section */}
        <div className="w-full max-w-7xl mx-auto p-6 sm:p-10 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
              <h1 className="text-4xl  md:text-5xl font-bold text-[#3A3D45] tracking-tight leading-tight">
                About me
              </h1>
            </div>
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <p className= "text-[#3A3D45] sm:text-lg">
                I'm a self-motivated Web Developer with a strong interest in frontend and backend development. I enjoy building complete web applications, from designing intuitive user interfaces to developing secure backend systems.
              </p>
                <p className="text-slate-600 text-base sm:text-lg">
                I continuously explore new technologies and focus on writing clean, maintainable code while delivering meaningful digital experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/*skill & techknologies*/}
      <div className="w-full bg-[#EDF1FA] py-16 sm:py-24 px-6 sm:px-10 md:px-16">
        <div className="w-full max-w-7xl mx-auto space-y-12">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-[#3A3D45] tracking-tight leading-tight">
              Skill & technologies
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
            {/* Div 1 */}
            <div className="w-full h-full p-8 border border-indigo-800 rounded-lg bg-[#EDF1FA] flex flex-col justify-between lg:col-span-2">
              <div className="space-y-4">
                <span className="text-indigo-800 font-bold text-lg">01</span>
                <p className="text-xl font-bold text-[#3A3D45]">Frontend Development</p>
                <p className="text-slate-500 text-sm sm:text-base">Building responsive, interactive user interfaces using modern frameworks.</p>
              </div>
            </div>
            {/* Div 2 */}
            <div className="w-full h-full p-8 border border-indigo-800 rounded-lg bg-[#EDF1FA] flex flex-col justify-between lg:col-span-2">
              <div className="space-y-4">
                <span className="text-indigo-800 font-bold text-lg">02</span>
                <p className="text-xl font-bold text-[#3A3D45]">Backend & APIs</p>
                <p className="text-slate-500 text-sm sm:text-base">Developing robust server-side logic, database integrations, and RESTful APIs.</p>
              </div>
            </div>
            {/* Div 3 */}
            <div className="w-full h-full p-8 border border-indigo-800 rounded-lg bg-[#EDF1FA] flex flex-col justify-between lg:col-span-2">
              <div className="space-y-4">
                <span className="text-indigo-800 font-bold text-lg">03</span>
                <p className="text-xl font-bold text-[#3A3D45]">UI/UX & Styling</p>
                <p className="text-slate-500 text-sm sm:text-base">Designing clean layouts and styled components with Tailwind CSS.</p>
              </div>
            </div>
            {/* Div 4 */}
            <div className="w-full h-full p-8 border border-indigo-800 rounded-lg bg-[#EDF1FA] flex flex-col justify-between lg:col-span-3 lg:col-start-1">
              <div className="space-y-4">
                <span className="text-indigo-800 font-bold text-lg">04</span>
                <p className="text-xl font-bold text-[#3A3D45]">Version Control</p>
                <p className="text-slate-500 text-sm sm:text-base">Managing code repositories, branching, and collaboration using Git & GitHub.</p>
              </div>
            </div>
            {/* Div 5 */}
            <div className="w-full h-full p-8 border border-indigo-800 rounded-lg bg-[#EDF1FA] flex flex-col justify-between lg:col-span-3 lg:col-start-4">
              <div className="space-y-4">
                <span className="text-indigo-800 font-bold text-lg">05</span>
                <p className="text-xl font-bold text-[#3A3D45]">Performance & Testing</p>
                <p className="text-slate-500 text-sm sm:text-base">Optimizing web applications for speed, accessibility, and reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer Section */}
      <footer className="w-full bg-[#3A3D45] text-white py-12 px-6 sm:px-10 md:px-16">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="text-lg font-semibold">Aryan Srivastav</p>
            <p className="text-slate-400 text-sm">Full Stack Web Developer / Frontend Developer</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">© 2026 All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
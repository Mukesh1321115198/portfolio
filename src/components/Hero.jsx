import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto overflow-hidden`}>
      {/* 3D Computer Canvas - Positioned to the right */}
      <div className='absolute inset-0 w-full h-full pointer-events-auto'>
        <ComputersCanvas />
      </div>

      {/* Content Layer - In front of 3D */}
      <div
        className={`relative z-10 inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-col lg:flex-row items-start justify-between gap-10 pt-10 pointer-events-none`}
      >
        {/* Left Side - Text Content */}
        <div className='flex flex-row items-start gap-5 lg:max-w-[55%]'>
          <div className='flex flex-col justify-center items-center mt-5'>
            <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
            <div className='w-1 sm:h-[450px] h-40 bg-gradient-to-b from-[#915EFF] to-transparent' />
          </div>

          <div className='flex-1'>
            <h1 className='font-black text-white lg:text-[48px] sm:text-[40px] xs:text-[32px] text-[28px] lg:leading-[60px] mt-2'>
              Hi, I'm <span className='text-[#915EFF]'>Mukesh</span>
            </h1>
            
            <div className='mt-4 flex flex-wrap gap-3'>
              <span className='text-[#f59e0b] font-semibold text-[16px]'>Frontend Specialist</span>
              <span className='text-white'>|</span>
              <span className='text-[#00d9a3] font-semibold text-[16px]'>MERN Stack Developer</span>
              
              {/* <span className='text-[#ef4444] font-semibold text-[16px]'>Frontend </span> */}
            </div>

            <p className='text-[#dfd9ff] font-medium lg:text-[16px] sm:text-[14px] xs:text-[12px] text-[11px] lg:leading-[28px] mt-6'>
              I build highly interactive, responsive, 3D-animated
              interfaces and Modern web applications with React
              & TypeScript.
            </p>

            <p className='text-[#dfd9ff] font-medium lg:text-[16px] sm:text-[14px] xs:text-[12px] text-[11px] lg:leading-[28px] mt-4'>
              I design optimized backend systems using Node.js and
              Python, with expertise in REST APIs, database design, third-
              party integrations, and scalable cloud functions.
            </p>
          </div>
        </div>

        {/* Right Side - Magic Tooltip */}
        <div className='absolute top-4 right-4 lg:right-16'>
          <div className='bg-[#0a1628] border-2 border-[#00d9a3] rounded-2xl px-6 py-3'>
            <div className='flex items-center gap-2'>
              <span className='text-[#00d9a3] text-xl'>✨</span>
              <span className='text-[#00d9a3] font-bold'>Magic</span>
            </div>
            <p className='text-white text-sm mt-1'>
              Do you know? You can tilt and rotate me!
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;

'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Work = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  const qaProjects = [

{
  title: "Defense System – ACCCS",
  description: "Quality assurance for a mission-critical Command and Control System.",
  summary: `• Performed end-to-end manual testing of a large-scale defense application to ensure reliability, stability, and compliance with operational requirements.
• Validated map-based data visualization, including layers, coordinates, and geospatial accuracy.
• Collaborated with developers and analysts to identify defects, verify fixes, and improve overall system quality.
• Participated in onsite user trials, validating system functionality, performance, and issue resolution in real-world operational environments.`,
},
   {
  title: "Ground Control System",
  description: "Manual testing of satellite data processing and inter-system communication.",
  summary: `• Conducted manual testing on a system responsible for storing and processing satellite-fetched data across interconnected modules.
• Validated backend data flow, subsystem communication, and telemetry synchronization.
• Designed and executed test cases for data validation, system synchronization, and inter-module messaging to ensure reliable backend operations.`,
},



{
  title: "Dialysis Application",
  description: "Quality assurance for a medical software application integrated with dialysis hardware.",
  summary: `• Executed functional and integration testing to validate software-hardware interactions.
• Identified defects related to sensor accuracy and real-time patient monitoring during validation testing.
• Worked closely with developers to verify fixes and support stable software deployments.`,
},

{
  
  title: "DDA – IFMIS",
  description: "Manual testing of web and mobile financial management application.",
  summary: `• Performed manual testing of the web and mobile versions of the Integrated Financial Management Information System (IFMIS).
• Validated end-to-end financial workflows, including budgeting, transactions, approvals, and reporting.
• Verified functionality, business logic, and data accuracy across multiple modules.
• Participated in build validation, regression testing, and release verification to ensure application stability and reliability.`,
},
  ]

  const frontendProjects = [
     {
      title: "Online Jewelry Store",
      
      description: "Built a responsive Jewelry Store interface.",
      summary: "Interactive website, local storage, and a clean UI/UX experience.",
      link: "",
    },
 
    {
  title: "Ticky",

  description: "Ticky is built with React & Tailwind CSS.",
  summary: "Turn chaos into ticks!",
  link: "https://to-do-list-gules-pi-13.vercel.app/",
},
    ]

  return (
    <div id="work" className='w-full px-[12%] py-10 scroll-mt-20 text-black dark:text-white'>
      <h2 className='text-center text-5xl font-Ovo'>My Latest Work</h2>
      <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        Here's a quick overview of my QA and frontend projects, including live links and detailed summaries.
      </p>

      {/* Category Selection */}
      <div className='grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-5 my-10'>
        {/* Frontend Projects */}
        <div
          className='aspect-square rounded-lg cursor-pointer bg-cover bg-center hover:scale-105 transition-all relative'
          style={{ backgroundImage: "url('/work-3.png')" }}
          onClick={() => setSelectedCategory("Frontend")}
        >
          <div className='absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center'>
            <h3 className='text-xl font-Ovo text-white'>Frontend Projects</h3>
          </div>
        </div>

        {/* QA Projects */}
        <div
          className='aspect-square rounded-lg cursor-pointer bg-cover bg-center hover:scale-105 transition-all relative'
          style={{ backgroundImage: "url('/work-2.png')" }}
          onClick={() => setSelectedCategory("QA")}
        >
          <div className='absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center'>
            <h3 className='text-xl font-Ovo text-white'>QA Projects</h3>
          </div>
        </div>
      </div>

      {/* Project List Modal */}
      {selectedCategory && !selectedProject && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
          onClick={() => setSelectedCategory(null)}
        >
          <div className='bg-white dark:bg-zinc-800 text-black dark:text-white p-6 rounded-lg max-w-lg w-full relative max-h-[80vh] overflow-y-auto'>
            <h2 className='text-xl font-Ovo font-semibold mb-4'>
              {selectedCategory === 'QA' ? 'QA Projects' : 'Frontend Projects'}
            </h2>

            {(selectedCategory === 'QA' ? qaProjects : frontendProjects).map((proj, index) => (
              selectedCategory === 'QA' ? (
                <div
                  key={index}
                  className='mb-4 p-4 bg-gray-100 dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition'
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProject(proj)
                  }}
                >
                  <h3 className='text-lg font-Ovo font-semibold'>{proj.title}</h3>
                  <p className='text-sm italic'>{proj.duration}</p>
                  <p className='text-sm'>{proj.description}</p>
                </div>
              ) : (
                <div
                  key={index}
                  className='mb-3 p-4 bg-gray-100 dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition'
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProject(proj)
                  }}
                >
                  <h3 className='text-lg font-Ovo font-semibold'>{proj.title}</h3>
                  <p className='text-sm text-gray-600 dark:text-gray-300 italic'>{proj.duration}</p>
                  <p className='text-sm text-gray-700 dark:text-gray-300'>{proj.description}</p>
                </div>
              )
            ))}

            <button
              onClick={() => setSelectedCategory(null)}
              className='absolute top-2 right-4 text-lg font-bold text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
          onClick={() => setSelectedProject(null)}
        >
          <div className='bg-white dark:bg-zinc-800 text-black dark:text-white p-6 rounded-lg max-w-lg w-full relative transform transition-all duration-300 hover:scale-105'>
            <h2 className='text-xl font-Ovo font-semibold mb-2'>{selectedProject.title}</h2>
            <p className='text-sm italic mb-2'>{selectedProject.duration}</p>
            <p className='text-base whitespace-pre-wrap font-Ovo mb-4'>{selectedProject.summary}</p>
            {selectedProject.link ? (
              <a href={selectedProject.link} target="_blank" className="text-blue-600 underline">View Project</a>
            ) : (
              <p className="text-gray-400 italic">No link available</p>
            )}
            <button
              onClick={() => setSelectedProject(null)}
              className='absolute top-2 right-4 text-lg font-bold text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Show More Button */}
      <a
        href="#"
        className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover'
      >
        show more
        <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt="right arrow" className='w-4' />
      </a>
    </div>
  )
}

export default Work

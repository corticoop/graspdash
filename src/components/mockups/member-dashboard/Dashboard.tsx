import React, { useState } from 'react';
import { FileText, Video, Calendar, ChevronRight, User, Lock, ExternalLink, Menu, X } from 'lucide-react';
import './_group.css';

const ROLES = [
  {
    label: 'PATIENT ADVOCATES',
    description: 'A patient advocate is a person whose life has been impacted by cancer, whether as a patient or caregiver. GRASP welcomes advocates of all experience levels to participate in GRASP sessions.'
  },
  {
    label: 'GRASP MENTORS',
    description: 'The GRASP Mentor role is by invite only and is an experienced patient advocate serving as the session\'s facilitator and point person.'
  },
  {
    label: 'GRASP SCIENTISTS',
    description: 'The GRASP Scientist role is by invite only and is a clinician or researcher serving as an interpreter to help explain the science in simpler terms.'
  },
  {
    label: 'POSTER AUTHORS',
    description: 'The Poster Author role is by invite only and is a clinician or researcher serving as the presenter of a scientific poster selected by GRASP.'
  }
];

const GUIDELINES = [
  'Poster Walkthroughs',
  'Huddles',
  'Poster Meetups (in person)'
];

const VIDEOS = [
  'Watch Demo',
  'Poster Walkthroughs',
  'Huddles',
  'Poster Meetups (in person)',
  'Background & History'
];

export function Dashboard() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeRole = ROLES[activeTabIndex];

  return (
    <div className="dashboard-root min-h-screen bg-[#E8F4FA] pb-20">

      {/* Main Nav */}
      <nav className="bg-white shadow-sm sticky top-0 z-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <a href="#" className="flex-shrink-0">
              <img src="/images/grasp-logo.png" alt="GRASP" className="h-12 w-auto" />
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-10">
              {['ABOUT', 'EVENTS', 'NEWS'].map(link => (
                <a
                  key={link}
                  href="#"
                  className="text-sm font-bold tracking-wider text-[#2E3D45] hover:text-[#3FAEC9] transition-colors"
                >
                  {link}
                </a>
              ))}
              <a
                href="#"
                className="text-sm font-bold tracking-wider text-[#2E3D45] border border-[#2E3D45] px-5 py-2 hover:bg-[#2E3D45] hover:text-white transition-colors"
              >
                DONATE
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#2E3D45]"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">
            {['ABOUT', 'EVENTS', 'NEWS', 'DONATE'].map(link => (
              <a key={link} href="#" className="block text-sm font-bold tracking-wider text-[#2E3D45] py-2">
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">

        {/* Welcome Section */}
        <div className="bg-white shadow-sm border border-gray-100">
          <div className="h-1.5 w-full bg-[#3FAEC9]"></div>
          <div className="p-10">
            <p className="text-xs font-bold tracking-widest text-[#3FAEC9] uppercase mb-1">Member Dashboard</p>
            <h1 className="text-4xl font-black text-[#2E3D45] uppercase tracking-tight mb-5">
              Hi, Corti, good to see you!
            </h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Welcome to the GRASP Member Dashboard. Our patient-led program connects and empowers patients, clinicians and researchers to learn from and teach each other. Thank you for being part of our mission to bring patients and researchers together so we can drive more funding, craft better research and make faster progress to improve therapies and end cancer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* My Events */}
            <section className="bg-white shadow-sm border border-gray-100">
              <div className="px-8 pt-8 pb-2 border-b border-gray-100">
                <h2 className="text-xl font-black text-[#2E3D45] uppercase tracking-wide flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#3FAEC9]" />
                  My Events
                </h2>
                <p className="text-sm text-gray-500 mt-1 mb-4">
                  Click on your event to review the materials you'll need for your GRASP session.
                </p>
              </div>
              <div className="px-8 py-8">
                <div className="bg-gray-50 border border-gray-200 p-8 text-center">
                  <p className="text-sm text-gray-600 mb-5">You have not indicated your attendance for any upcoming events.</p>
                  <a
                    href="#"
                    className="inline-block bg-[#3FAEC9] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 hover:bg-[#2b96b0] transition-colors"
                  >
                    Browse Upcoming Events
                  </a>
                </div>
              </div>
            </section>

            {/* Guidelines & Videos */}
            <section className="bg-white shadow-sm border border-gray-100">
              <div className="border-b border-gray-200 px-8 pt-8 pb-0">
                <h2 className="text-xl font-black text-[#2E3D45] uppercase tracking-wide mb-6">
                  Guidelines &amp; Instructional Videos
                </h2>
                <p className="text-sm text-gray-500 mb-5">
                  Discover the different roles in GRASP by clicking the tabs below to view role-specific guidelines and instructional videos.
                </p>

                {/* Role Tabs */}
                <div className="flex flex-wrap -mb-px gap-0">
                  {ROLES.map((role, i) => (
                    <button
                      key={role.label}
                      onClick={() => setActiveTabIndex(i)}
                      className={`
                        px-5 py-3 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors whitespace-nowrap
                        ${activeTabIndex === i
                          ? 'border-[#3FAEC9] text-[#3FAEC9] bg-[#f0fafd]'
                          : 'border-transparent text-gray-500 hover:text-[#2E3D45] hover:border-gray-300'}
                      `}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-8 py-6">
                {/* Role description */}
                <div className="bg-[#f0fafd] border-l-4 border-[#3FAEC9] p-4 mb-8">
                  <p className="text-sm text-[#2E3D45] leading-relaxed">
                    {activeRole.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Guidelines */}
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#2E3D45] uppercase mb-4 pb-2 border-b border-gray-200">
                      GRASP Guidelines
                    </h3>
                    <ul className="space-y-3">
                      {GUIDELINES.map((item, i) => (
                        <li key={i}>
                          <a href="#" className="group flex items-center">
                            <FileText className="h-4 w-4 text-[#3FAEC9] mr-3 flex-shrink-0" />
                            <span className="text-sm font-semibold text-[#2E3D45] group-hover:text-[#3FAEC9] transition-colors">
                              {item}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Videos */}
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#2E3D45] uppercase mb-4 pb-2 border-b border-gray-200">
                      Instructional Videos
                    </h3>
                    <ul className="space-y-3">
                      {VIDEOS.map((item, i) => (
                        <li key={i}>
                          <a href="#" className="group flex items-center">
                            <Video className="h-4 w-4 text-[#3FAEC9] mr-3 flex-shrink-0" />
                            <span className="text-sm font-semibold text-[#2E3D45] group-hover:text-[#3FAEC9] transition-colors">
                              {item}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">

            {/* Quick Actions */}
            <section className="bg-white shadow-sm border border-gray-100">
              <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                <h2 className="text-sm font-black tracking-widest text-[#2E3D45] uppercase">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-2">
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 hover:border-[#3FAEC9] hover:bg-[#f0fafd] transition-all group">
                  <div className="flex items-center">
                    <User className="h-4 w-4 text-gray-400 group-hover:text-[#3FAEC9] mr-3 transition-colors" />
                    <span className="text-sm font-bold text-[#2E3D45] uppercase tracking-wide">Edit My Profile</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-[#3FAEC9] transition-colors" />
                </button>
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 hover:border-[#3FAEC9] hover:bg-[#f0fafd] transition-all group">
                  <div className="flex items-center">
                    <Lock className="h-4 w-4 text-gray-400 group-hover:text-[#3FAEC9] mr-3 transition-colors" />
                    <span className="text-sm font-bold text-[#2E3D45] uppercase tracking-wide">Change Password</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-[#3FAEC9] transition-colors" />
                </button>
              </div>
            </section>

            {/* Dig Deeper */}
            <section className="bg-white shadow-sm border border-gray-100">
              <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                <h2 className="text-sm font-black tracking-widest text-[#2E3D45] uppercase">Dig Deeper</h2>
              </div>
              <ul className="px-6 divide-y divide-gray-100">
                {['Attend an Event', 'Read the Latest News', 'Follow us on Twitter', 'Learn about our work'].map((item) => (
                  <li key={item}>
                    <a href="#" className="flex items-center justify-between py-4 text-[#2E3D45] hover:text-[#3FAEC9] group transition-colors">
                      <span className="text-sm font-semibold">{item}</span>
                      <ExternalLink className="h-4 w-4 text-gray-300 group-hover:text-[#3FAEC9] transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}

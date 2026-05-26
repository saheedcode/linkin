// src/components/ProfilePage.js

import React from "react";
import {
  Search,
  Home,
  Users2,
  Briefcase,
  MessageSquareMore,
  Bell,
  Grid3X3,
  Tv,
  ExternalLink,
  Volume2,
  Check,
  MoreHorizontal,
  Plus,
  ArrowRight,
  Sparkles,
  Eye,
  Bookmark,
  Award,
  Building2,
  HelpCircle,
  ThumbsUp,
  MessageSquare
} from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#f4f2ee] text-gray-900 font-sans antialiased text-sm">
      
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 h-14 px-4 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-full">
          
          {/* LEFT: Logo & Search */}
          <div className="flex items-center gap-2 flex-1 max-w-xs md:max-w-sm">
            <div className="bg-[#0a66c2] text-white p-1.5 rounded font-black text-xl tracking-tighter flex items-center justify-center w-9 h-9 cursor-pointer">
              in
            </div>
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-[#edf3f8] rounded pl-10 pr-4 py-1.5 text-sm focus:outline-none"
              />
              <Search className="absolute left-3 top-2.5 text-gray-600 w-4 h-4" />
            </div>
          </div>

          {/* RIGHT: Navigation Links */}
          <div className="flex items-center gap-2 md:gap-4 lg:gap-6 text-gray-500">
            <NavItem icon={<Home className="w-5 h-5" />} label="Home" />
            <NavItem icon={<Users2 className="w-5 h-5" />} label="My Network" />
            <NavItem icon={<Briefcase className="w-5 h-5" />} label="Jobs" />
            <NavItem icon={<MessageSquareMore className="w-5 h-5" />} label="Messaging" badge={1} />
            <NavItem icon={<Bell className="w-5 h-5" />} label="Notifications" />
            
            <div className="flex flex-col items-center text-[11px] cursor-pointer text-gray-600 hover:text-black min-w-[50px]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Me"
                className="w-6 h-6 rounded-full object-cover border border-gray-200"
              />
              <span className="flex items-center mt-0.5">
                Me <span className="text-[8px] ml-0.5">▼</span>
              </span>
            </div>

            <div className="w-[1px] h-8 bg-gray-200 hidden md:block" />

            <NavItem icon={<Grid3X3 className="w-5 h-5" />} label="For Business" dropdown />
            <button className="text-[#915907] hover:underline text-xs font-medium max-w-[90px] text-center hidden md:block">
              Try Premium for ₦0
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[2.4fr_1fr] gap-6 items-start">
          
          {/* ================= LEFT MAIN COLUMN ================= */}
          <div className="space-y-3">
            <ProfileHeaderCard />
            <AboutSection />
            <ServicesSection />
            <FeaturedSection />
            <ActivitySection />
            <ExperienceSection />
            <EducationSection />
            <CertificationsSection />
            <ProjectsSection />
            <VolunteeringSection />
            <SkillsSection />
            <RecommendationsSection />
            <LanguagesSection />
            <OrganizationsSection />
            <InterestsSection />
            <CausesSection />
          </div>

          {/* ================= STICKY RIGHT SIDEBAR ================= */}
          {/* h-[calc(100vh-4rem)] paired with overflow-y-auto enables crisp independent inner scrolling if needed */}
          <div className="space-y-3 sticky top-16 max-h-[calc(100vh-4.5rem)] overflow-y-auto no-scrollbar pb-4">
            <SidebarJobBanner title="Your job search powered by your network" />
            <PeopleListCard title="More profiles for you" items={moreProfilesData} showConnect />
            <PeopleListCard title="Web Developers provides you may be interested in" items={webDevsData} showServices />
            <PeopleListCard title="People you may know" items={peopleYouMayKnowData} showConnect />
            <PagesYouMightLikeCard />
            <SidebarJobBanner title="Your job search powered by your network" bottom />
          </div>

        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
}

/* ========================================================= */
/* SUB-COMPONENTS */
/* ========================================================= */

function NavItem({ icon, label, badge, dropdown }) {
  return (
    <div className="relative flex flex-col items-center justify-center text-[11px] cursor-pointer h-14 min-w-[60px] hover:text-black text-gray-500">
      <div className="relative">
        {icon}
        {badge > 0 && (
          <span className="absolute -top-1.5 -right-2 bg-red-600 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
            {badge}
          </span>
        )}
      </div>
      <span className="mt-0.5 font-normal hidden lg:inline flex items-center whitespace-nowrap">
        {label} {dropdown && <span className="text-[7px] ml-0.5">▼</span>}
      </span>
    </div>
  );
}

function SectionWrapper({ title, children, viewAllText }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 relative">
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      {children}
      {viewAllText && (
        <button className="w-full text-center border-t border-gray-100 pt-3 mt-4 text-sm font-semibold text-gray-500 hover:text-black flex items-center justify-center gap-1 transition-colors">
          {viewAllText} <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

function ProfileHeaderCard() {
  return (
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
  {/* Banner container, setting the height and a base color */}
  <div className="relative h-44 bg-[#d9ebf7] border-b border-gray-100">

    {/* COVER IMAGE CONTAINER */}
    <div className="absolute inset-0 z-10 w-full h-full bg-gray-300">
      <img
        src="bg.jpeg" // Changed from bg.jpeg to profile.jpeg to use it as cover
        alt="Profile Cover"
        className="w-full h-full object-cover"
      />
    </div>

    {/* PROFILE PICTURE overlaying the cover */}
    <div className="absolute left-8 -bottom-12 z-20">
      <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-sm">
        <img
          src="profile.jpeg" // Keeps the original profile image in place
          alt="Asabeneh Yetayeh"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>


      <div className="pt-16 px-6 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-[2.5fr_1fr] gap-4 items-start">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">Asabeneh Yetayeh</h1>
              <div className="bg-[#0a66c2] text-white rounded-full p-0.5 flex items-center justify-center w-4 h-4 scale-75">
                <Check className="w-3 h-3 stroke-[4]" />
              </div>
              <span className="text-xs text-gray-500">• 2nd</span>
            </div>
            <h2 className="text-sm md:text-base text-gray-800 mt-0.5 font-normal">
              Full Stack Engineer | Python & JavaScript | Mentor & Career Coach
            </h2>

            {/* Verification Alert Banner */}
            <div className="bg-[#f9f6f0] border border-amber-200 rounded-lg p-3 my-3 flex items-start gap-2.5 max-w-xl">
              <div className="text-amber-700 mt-0.5"><Sparkles className="w-4 h-4 fill-current" /></div>
              <div className="text-xs text-gray-700">
                <p className="font-semibold">Farojoye, you haven't verified yet</p>
                <p className="text-gray-500 mt-0.5">Add a badge like Asabeneh to show others your profile is authentic. Verified members get 60% more profile views on average.</p>
                <button className="mt-2 bg-transparent border border-gray-700 hover:bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-semibold">Verify now</button>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              Espoo, Uusimaa, Finland ·{" "}
              <span className="text-[#0a66c2] font-semibold hover:underline cursor-pointer">Contact info</span>
            </p>
            <a href="https://asabeneh.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0a66c2] mt-1 hover:underline">
              asabeneh.com <ExternalLink className="w-3 h-3" />
            </a>

            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
              <div className="flex -space-x-1.5">
                <img className="w-5 h-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&q=80" alt="" />
                <img className="w-5 h-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=60&q=80" alt="" />
              </div>
              <p><span className="font-semibold text-[#0a66c2] hover:underline cursor-pointer">7,303 followers</span> · 500+ connections</p>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              <span className="font-semibold text-gray-700 hover:underline">Abiodun, Joseph</span> and 11 other mutual connections
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              <button className="bg-[#0a66c2] hover:bg-[#004182] text-white px-4 py-1.5 rounded-full font-semibold text-sm flex items-center gap-1">
                <Plus className="w-4 h-4 stroke-[3]" /> Follow
              </button>
              <button className="border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50/50 px-4 py-1.5 rounded-full font-semibold text-sm">Message</button>
              <button className="border border-gray-500 text-gray-600 hover:bg-gray-50 px-4 py-1.5 rounded-full font-semibold text-sm">More</button>
            </div>
          </div>

          {/* Right Brand Pillar Icons */}
          <div className="space-y-3 text-xs font-semibold text-gray-800 md:pt-2">
            <div className="flex items-center gap-2 cursor-pointer hover:text-[#0a66c2]">
              <div className="w-8 h-8 bg-black text-white font-bold rounded flex items-center justify-center text-xs overflow-hidden">
                <img src="https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=50&q=80" alt="" className="w-full h-full object-cover" />
              </div>
              <span className="hover:underline">Mercor</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-[#0a66c2]">
              <div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=50&q=80" alt="" className="w-full h-full object-cover" />
              </div>
              <span className="hover:underline leading-tight">Helsinki Metropolia University of Applied Sciences</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <SectionWrapper title="About">
      <p className="text-gray-700 leading-relaxed text-sm">
        A result-driven Full-Stack Developer, Data Analyst, and Machine Learning enthusiast passionate about building scalable digital solutions and empowering developers worldwide... <span className="text-gray-500 font-semibold cursor-pointer hover:underline">see more</span>
      </p>
      <div className="mt-4">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">Top skills</h4>
        <div className="flex flex-wrap gap-2">
          {["React.js", "Node.js", "JavaScript"].map((s) => (
            <span key={s} className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-semibold text-gray-700">{s}</span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function ServicesSection() {
  return (
    <SectionWrapper title="Services">
      <p className="text-xs text-gray-600 font-medium">IT Consulting • Web Development • Web Design • Career Coaching • Application Development</p>
      <button className="mt-3 border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 px-4 py-1 rounded-full font-semibold text-xs">Request services</button>
    </SectionWrapper>
  );
}

function FeaturedSection() {
  return (
    <SectionWrapper title="Featured" viewAllText="Show all materials">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { t: "GitHub - Asabeneh/30-Days-Of-JavaScript", img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=150&q=80" },
          { t: "Day 29 of 30: UI Architectures", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=150&q=80" },
          { t: "30DaysOfPython Learning Modules", img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=150&q=80" }
        ].map((item, i) => (
          <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between">
            <img src={item.img} alt="" className="h-28 w-full object-cover border-b border-gray-100" />
            <div className="p-3">
              <h4 className="font-bold text-xs text-gray-900 truncate">{item.t}</h4>
              <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">Complete step-by-step programming structure repositories.</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ActivitySection() {
  return (
    <SectionWrapper title="Activity" viewAllText="Show all posts">
      <div className="space-y-3">
        {[
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80",
          "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=120&q=80"
        ].map((img, i) => (
          <div key={i} className="flex gap-3 items-start text-xs pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <img src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=80&q=80" alt="" className="w-10 h-10 rounded-full object-cover" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">Asabeneh Yetayeh</span>
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-gray-700 mt-1 line-clamp-2">Excited to announce our upcoming Generative AI masterclasses and functional structure frameworks...</p>
              <img src={img} alt="Post content" className="w-full h-32 object-cover rounded-lg mt-2 border border-gray-200" />
              <div className="flex items-center justify-between text-gray-500 text-[11px] mt-3 pt-2 border-t border-gray-50">
                <button className="flex items-center gap-1 font-semibold"><ThumbsUp className="w-3.5 h-3.5" /> Like</button>
                <button className="flex items-center gap-1 font-semibold"><MessageSquare className="w-3.5 h-3.5" /> Comment</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ExperienceSection() {
  const experiences = [
    { title: "Software Engineer", company: "Mercor · Contract", date: "May 2023 - Present · 3... ", img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=60&q=80", skills: "Python, JavaScript and +4 skills" },
    { title: "Full Stack Engineer", company: "DevOsore · Full-time", date: "Jan 2022 - Present · 4...", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=60&q=80", skills: "Code Review, Analytical Skills" },
    { title: "Programming Instructor", company: "Omaia Educational Center", date: "Aug 2020 - Present", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=60&q=80", skills: "Instructional System Designs" }
  ];
  return (
    <SectionWrapper title="Experience" viewAllText="Show all 10 experiences">
      <div className="space-y-4">
        {experiences.map((exp, i) => (
          <div key={i} className="flex gap-4 items-start border-b border-gray-100 last:border-0 pb-4 last:pb-0">
            <img src={exp.img} alt="" className="w-12 h-12 rounded border border-gray-200 object-cover" />
            <div className="flex-1 text-xs">
              <h4 className="text-sm font-bold text-gray-900">{exp.title}</h4>
              <p className="text-gray-800 font-medium">{exp.company}</p>
              <p className="text-gray-400 mt-0.5">{exp.date}</p>
              <p className="text-gray-500 mt-2 flex items-center gap-1.5 font-medium">
                <Bookmark className="w-3.5 h-3.5 text-gray-400" /> {exp.skills}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function EducationSection() {
  return (
    <SectionWrapper title="Education">
      <div className="flex gap-4 items-start">
        <img src="https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=60&q=80" alt="University Logo" className="w-12 h-12 rounded object-cover border border-gray-200" />
        <div className="flex-1 text-xs">
          <h4 className="text-sm font-bold text-gray-900">Helsinki Metropolia University of Applied Sciences</h4>
          <p className="text-gray-700">Bachelor's Degree, Information Technology/Software Engineering</p>
          <p className="text-gray-400 mt-0.5">2014 - 2017</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function CertificationsSection() {
  return (
    <SectionWrapper title="Licenses & Certifications" viewAllText="Show all 10 licenses & certifications">
      <div className="space-y-4">
        {[
          { title: "Web Design for Everybody Specialization", org: "University of Michigan", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=60&q=80" },
          { title: "Python Data Structures", org: "Coursera", img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=60&q=80" }
        ].map((cert, i) => (
          <div key={i} className="flex gap-4 items-start border-b border-gray-100 last:border-0 pb-4 last:pb-0">
            <img src={cert.img} alt="" className="w-11 h-11 rounded object-cover border border-gray-200" />
            <div className="flex-1 text-xs">
              <h4 className="text-sm font-bold text-gray-900">{cert.title}</h4>
              <p className="text-gray-700 font-medium">{cert.org}</p>
              <button className="mt-2 border border-gray-500 hover:bg-gray-50 px-3 py-0.5 rounded-full font-semibold text-gray-600 flex items-center gap-1">Show credential</button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ProjectsSection() {
  return (
    <SectionWrapper title="Projects" viewAllText="Show all 3 projects">
      <div className="space-y-4 text-xs">
        <div>
          <h4 className="text-sm font-bold text-gray-900">30 Days of React</h4>
          <p className="text-gray-400 mt-0.5">Oct 2020 - Present</p>
          <p className="text-gray-600 mt-1">A comprehensive developer roadmap guide to learning React framework cleanly.</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function VolunteeringSection() {
  return (
    <SectionWrapper title="Volunteering">
      <div className="flex gap-4 items-start text-xs">
        <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=60&q=80" alt="" className="w-12 h-12 rounded object-cover border border-gray-200" />
        <div>
          <h4 className="text-sm font-bold text-gray-900">Mathematics & Science Teaching</h4>
          <p className="text-gray-700">Damot Senior Secondary School</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SkillsSection() {
  return (
    <SectionWrapper title="Skills" viewAllText="Show all 16 skills">
      <div className="space-y-3 text-xs font-semibold text-gray-800">
        <div>
          <p className="text-sm font-bold text-gray-900">Tailwind CSS</p>
          <p className="text-gray-500 font-medium mt-0.5 flex items-center gap-1.5"><Building2 className="w-4 h-4 text-gray-400" /> Full Stack Engineer at DevOsore</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function RecommendationsSection() {
  return (
    <SectionWrapper title="Recommendations">
      <div className="flex gap-3 items-start text-xs">
        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="" className="w-11 h-11 rounded-full object-cover" />
        <div>
          <h4 className="text-sm font-bold text-gray-900">Ameha Habtu</h4>
          <p className="text-gray-500">Senior Analyst | SQL Developer</p>
          <p className="text-gray-600 mt-2 leading-relaxed">"Asabeneh is an incredibly insightful instructor whose training documentation remains unmatched..."</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function LanguagesSection() {
  return (
    <SectionWrapper title="Languages">
      <p className="text-sm font-bold text-gray-900">English <span className="text-xs font-normal text-gray-500">(Full professional proficiency)</span></p>
    </SectionWrapper>
  );
}

function OrganizationsSection() {
  return (
    <SectionWrapper title="Organizations">
      <p className="text-sm font-bold text-gray-900">Helsinki Toastmasters Club</p>
    </SectionWrapper>
  );
}

function InterestsSection() {
  return (
    <SectionWrapper title="Interests">
      <div className="flex gap-4 items-start text-xs">
        <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold">JT</div>
        <div>
          <h4 className="font-bold text-gray-900">Justin Trudeau</h4>
          <p className="text-gray-500">Prime Minister of Canada</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function CausesSection() {
  return (
    <SectionWrapper title="Causes">
      <p className="text-xs text-gray-700">Education • Human Rights • Science and Technology</p>
    </SectionWrapper>
  );
}

/* ========================================================= */
/* SIDEBAR MODULES */
/* ========================================================= */

function SidebarJobBanner({ title }) {
  return (
    <div className="bg-[#112233] text-white rounded-xl p-4 text-center relative overflow-hidden shadow-xs">
      <div className="text-right text-[9px] uppercase tracking-wider text-gray-400">Ad ···</div>
      <p className="text-xs font-semibold px-4 mt-1">{title}</p>
      <div className="flex justify-center gap-2 my-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-md">in</div>
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=80&q=80" alt="" className="w-10 h-10 rounded-lg object-cover" />
      </div>
      <button className="bg-[#0a66c2] hover:bg-blue-700 text-white w-full py-1 rounded-full font-semibold text-xs">Get Started</button>
    </div>
  );
}

function PeopleListCard({ title, items, showConnect, showServices }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <h3 className="font-semibold text-xs text-gray-900 mb-3 uppercase tracking-wider">{title}</h3>
      <div className="space-y-4">
        {items.map((person, i) => (
          <div key={i} className="flex gap-3 items-start pb-3 border-b border-gray-100 last:border-0 last:pb-0 text-xs">
            <img src={person.avatar} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 hover:text-[#0a66c2] cursor-pointer truncate">{person.name}</h4>
              <p className="text-gray-500 text-[11px] line-clamp-2 mt-0.5">{person.title}</p>
              {showConnect && (
                <button className="mt-2 inline-flex items-center gap-1 border border-gray-500 text-gray-600 hover:bg-gray-50 px-3 py-0.5 rounded-full font-semibold">
                  <Plus className="w-3 h-3" /> Connect
                </button>
              )}
              {showServices && (
                <button className="mt-2 inline-flex items-center border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 px-3 py-0.5 rounded-full font-semibold">
                  View services
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PagesYouMightLikeCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm text-xs">
      <h3 className="font-semibold text-gray-900 mb-3">You might like</h3>
      <div className="flex gap-3 items-start">
        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80" alt="" className="w-10 h-10 rounded object-cover" />
        <div>
          <h4 className="font-bold text-gray-900 hover:underline cursor-pointer">Claude AI (Anthropic)</h4>
          <p className="text-gray-500 text-[11px]">Technology, Information and Internet</p>
          <button className="mt-2 border border-gray-500 text-gray-600 px-3 py-0.5 rounded-full font-semibold flex items-center gap-1 hover:bg-gray-50"><Plus className="w-3 h-3" /> Follow</button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f4f2ee] border-t border-gray-200 mt-12 py-8 px-4 text-xs text-gray-500">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div className="space-y-1.5 flex flex-col">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Community Guidelines</a>
            <a href="#" className="hover:underline">Privacy & Terms</a>
          </div>
          <div className="space-y-1.5 flex flex-col">
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Careers</a>
            <a href="#" className="hover:underline">Ad Choices</a>
          </div>
          <div className="space-y-1.5 flex flex-col">
            <a href="#" className="hover:underline">Talent Solutions</a>
            <a href="#" className="hover:underline">Marketing Solutions</a>
            <a href="#" className="hover:underline">Advertising</a>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <a href="#" className="font-bold text-gray-700 hover:underline">Questions?</a>
                <p className="text-gray-400 text-[11px]">Visit our Help Center.</p>
              </div>
            </div>
          </div>
          <div>
            <select className="w-full bg-white border border-gray-300 rounded p-1 text-gray-700 focus:outline-none">
              <option>English (English)</option>
            </select>
          </div>
        </div>
        <p className="text-[11px] text-gray-400 mt-6">LinkedIn Corporation © 2026</p>
      </div>
    </footer>
  );
}

/* ========================================================= */
/* DATABASES MOCKING STACKS */
/* ========================================================= */

const moreProfilesData = [
  { name: "Ameha Habtu", title: "Senior Analyst | SQL Developer | MS Certified Azure Data Engineer Associate ...", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
  { name: "Pari Tomar", title: "Operations Engineer @ Workflow.io", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" }
];

const webDevsData = [
  { name: "Amrit Singh Padam", title: "Frontend Developer | React.js | GSAP | Building Scale Interactive Apps", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" },
  { name: "Lekha Mishra", title: "Award-Winning Software & Mobile Solutions Engineer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" }
];

const peopleYouMayKnowData = [
  { name: "Apollon Foivos Bakis", title: "Lead Engineer/Alysian AI Engine Specialist", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80" },
  { name: "Shiva Kumar", title: "SWE at Mercor Systems", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80" }
];
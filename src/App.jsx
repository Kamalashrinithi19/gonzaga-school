import React, { useState, useEffect } from 'react';
import { 
  MapPin, Phone, Mail, Clock, ChevronRight, Menu, X, 
  Users, BookOpen, Trophy, Bus, GraduationCap, 
  FlaskConical, CheckCircle, Upload, DollarSign, 
  Calendar, UserPlus, FileText, LogOut, ArrowRight,
  Star, Target, Heart, Award, GraduationCap as Cap
} from 'lucide-react';

/* --- MOCK DATA --- 
   Simulating backend data for dashboards
*/
const MOCK_STUDENTS = [
  { id: 1, name: "Arjun Kumar", grade: "10-A", attendance: 92, feesPaid: false, transport: "Bus Route #4", marks: { math: 85, science: 78, english: 90 } },
  { id: 2, name: "Priya Sharma", grade: "10-A", attendance: 98, feesPaid: true, transport: "Private", marks: { math: 95, science: 92, english: 88 } },
  { id: 3, name: "David Wilson", grade: "11-B", attendance: 85, feesPaid: true, transport: "Bus Route #2", marks: { math: 70, science: 80, english: 75 } },
];

const MOCK_JOB_APPLICATIONS = [
  { id: 101, name: "Sarah Jenkins", role: "Math Teacher", status: "Pending" },
  { id: 102, name: "Mohamed Ali", role: "PE Instructor", status: "Reviewed" },
];

/* --- REUSABLE UI COMPONENTS --- */

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = "px-6 py-2 rounded-md font-medium transition-all duration-300 transform active:scale-95";
  const variants = {
    primary: "bg-blue-900 text-white hover:bg-blue-800 shadow-lg hover:shadow-blue-900/30",
    secondary: "bg-white text-blue-900 border-2 border-blue-900 hover:bg-blue-50",
    ghost: "text-blue-900 hover:bg-blue-50",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50"
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 border border-gray-100 ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-12 animate-fade-in-up">
    <h2 className="text-4xl font-bold text-blue-900 mb-4">{title}</h2>
    <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-4"></div>
    {subtitle && <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

/* --- PAGE SECTIONS --- */

// 1. HERO SLIDESHOW
const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { 
      img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1600", 
      title: "Excellence in Education", 
      subtitle: "Gonzaga Matric Higher Secondary School" 
    },
    { 
      img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1600", 
      title: "Shaping Future Leaders", 
      subtitle: "Join our vibrant student community" 
    },
    { 
      img: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&q=80&w=1600", 
      title: "World Class Facilities", 
      subtitle: "Labs, Sports, and Modern Libraries" 
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className="absolute inset-0 bg-blue-900/40 z-10" />
          <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight drop-shadow-lg animate-fade-in-up">
              {slide.title}
            </h1>
            <p className="text-xl md:text-2xl font-light tracking-wide drop-shadow-md">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

// 2. THE "PUTNEY" STYLE GRID (Hover Effects)
const PutneyGrid = () => {
  const features = [
    { title: "Sports Academy", icon: <Trophy size={32} />, img: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?auto=format&fit=crop&q=80&w=600", desc: "State level champions in Athletics and Football." },
    { title: "Advanced Labs", icon: <FlaskConical size={32} />, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600", desc: "Physics, Chemistry and Computer Science labs." },
    { title: "House System", icon: <Users size={32} />, img: "https://images.unsplash.com/photo-1577896337349-432191986995?auto=format&fit=crop&q=80&w=600", desc: "Four houses fostering leadership and camaraderie." },
    { title: "Transportation", icon: <Bus size={32} />, img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=600", desc: "Safe and extensive bus network covering the city." },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionHeader title="Life at Gonzaga" subtitle="Experience a holistic education that goes beyond the classroom." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-96">
          {features.map((item, idx) => (
            <div key={idx} className="group relative h-full w-full overflow-hidden rounded-lg cursor-pointer shadow-lg">
              {/* Background Image - Scales on hover */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay - Slides up on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/90 to-transparent opacity-95 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <div className="mb-2 text-blue-200">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    {item.desc}
                  </p>
                </div>
              </div>
              {/* Static Title (Disappears on hover) */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3. LEGACY SECTION
const LegacySummary = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold text-blue-900 mb-6">Our Legacy</h2>
        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
          Founded in 1985, Gonzaga Matric Higher Secondary School has been a beacon of educational excellence for nearly four decades. 
          Our mission is to nurture intellectual curiosity and moral integrity in every student, creating leaders who serve with compassion.
        </p>
        <div className="flex gap-4 mt-8">
           <div className="text-center p-4 bg-blue-50 rounded-lg min-w-[120px]">
              <p className="text-3xl font-bold text-blue-900">35+</p>
              <p className="text-sm text-gray-500 font-medium">Years of Excellence</p>
           </div>
           <div className="text-center p-4 bg-blue-50 rounded-lg min-w-[120px]">
              <p className="text-3xl font-bold text-blue-900">100%</p>
              <p className="text-sm text-gray-500 font-medium">Board Results</p>
           </div>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full z-0"></div>
        <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800" alt="Students" className="relative z-10 rounded-lg shadow-xl" />
      </div>
    </div>
  </section>
);

// 4. ABOUT PAGE
const AboutPage = () => (
  <div className="animate-fade-in pb-12">
    {/* Header */}
    <div className="bg-blue-900 text-white py-20 px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">About Gonzaga</h1>
      <p className="text-xl text-blue-200 max-w-2xl mx-auto">Nurturing Hearts, Enlightening Minds.</p>
    </div>

    {/* Mission & Vision */}
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="text-center border-t-4 border-blue-600 hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Target size={32} />
          </div>
          <h3 className="text-xl font-bold text-blue-900 mb-2">Our Mission</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            To provide a safe, disciplined learning environment that empowers all students to develop their full potential.
          </p>
        </Card>
        <Card className="text-center border-t-4 border-blue-600 hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Star size={32} />
          </div>
          <h3 className="text-xl font-bold text-blue-900 mb-2">Our Vision</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            To create responsible global citizens who are innovative, resilient, and compassionate leaders of tomorrow.
          </p>
        </Card>
        <Card className="text-center border-t-4 border-blue-600 hover:shadow-xl transition-shadow">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Heart size={32} />
          </div>
          <h3 className="text-xl font-bold text-blue-900 mb-2">Core Values</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Integrity, Discipline, Excellence, Empathy, and Service to society form the bedrock of our culture.
          </p>
        </Card>
      </div>
    </div>

    {/* Leadership Section */}
    <div className="bg-slate-50 py-16">
      <div className="container mx-auto px-6">
        <SectionHeader title="Leadership Team" subtitle="Guiding our institution towards greater heights." />
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Founder */}
          <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-8 rounded-xl shadow-md transition-transform hover:-translate-y-1">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" alt="Founder" className="w-32 h-32 rounded-full object-cover border-4 border-blue-100" />
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-blue-900">Dr. A. Thomas</h3>
              <p className="text-blue-600 font-medium mb-2">Founder & Chairman</p>
              <p className="text-sm text-gray-500 italic">"Education is the most powerful weapon which you can use to change the world."</p>
            </div>
          </div>
          {/* Principal */}
          <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-8 rounded-xl shadow-md transition-transform hover:-translate-y-1">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" alt="Principal" className="w-32 h-32 rounded-full object-cover border-4 border-blue-100" />
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-blue-900">Mrs. S. Renu</h3>
              <p className="text-blue-600 font-medium mb-2">Principal</p>
              <p className="text-sm text-gray-500 italic">"We strive to foster an environment where every child feels valued and inspired."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// 5. ACADEMICS PAGE
const AcademicsPage = () => (
  <div className="animate-fade-in pb-12">
    <div className="bg-blue-900 text-white py-20 px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">Academic Excellence</h1>
      <p className="text-xl text-blue-200 max-w-2xl mx-auto">A curriculum designed to challenge and inspire.</p>
    </div>

    <div className="container mx-auto px-6 py-16">
      <SectionHeader title="Our Curriculum" subtitle="We follow the State Board Matriculation Syllabus with an integrated approach." />
      
      <div className="space-y-16">
        {/* Kindergarten */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800" alt="Kindergarten" className="rounded-xl shadow-xl hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-pink-100 text-pink-600 p-3 rounded-lg"><Star size={24} /></span>
              <h3 className="text-2xl font-bold text-blue-900">Kindergarten (KG)</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our KG program focuses on play-based learning. We emphasize cognitive development, motor skills, and social interaction through fun activities, storytelling, and arts.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Montessori Method</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Phonics Training</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Activity Room</li>
            </ul>
          </div>
        </div>

        {/* Primary & Middle */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" alt="Primary" className="rounded-xl shadow-xl hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-orange-100 text-orange-600 p-3 rounded-lg"><BookOpen size={24} /></span>
              <h3 className="text-2xl font-bold text-blue-900">Primary & Middle School (1-8)</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We build a strong foundation in core subjects while encouraging curiosity. The curriculum includes Mathematics, Sciences, Languages, and Social Studies, enriched by smart class technology.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Project-based Learning</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Computer Education</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Language Labs</li>
            </ul>
          </div>
        </div>

        {/* High School */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1427504746696-ea5abd71a32f?auto=format&fit=crop&q=80&w=800" alt="High School" className="rounded-xl shadow-xl hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-blue-100 text-blue-600 p-3 rounded-lg"><Award size={24} /></span>
              <h3 className="text-2xl font-bold text-blue-900">High School (9-12)</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our rigorous academic program prepares students for board exams and competitive entrance tests. We offer specialized streams in Science (Bio/Math/Computer) and Commerce.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> NEET/JEE Foundation</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Advanced Laboratories</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle size={18} className="text-green-500" /> Career Counseling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// 6. FOOTER
const Footer = () => (
  <footer className="bg-blue-900 text-white pt-16 pb-8">
    <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold font-serif">G</div>
            <h3 className="text-2xl font-bold">Gonzaga MHSS</h3>
        </div>
        <p className="text-blue-200 text-sm leading-relaxed mb-6">
          Educating minds, touching hearts, and shaping the future leaders of tomorrow through holistic education and moral values.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-4 border-b border-blue-700 pb-2 inline-block">Quick Contact</h4>
        <ul className="space-y-3 text-blue-100">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="mt-1 flex-shrink-0" />
            <span>123 School Road, Gandhi Nagar,<br/>Chennai, Tamil Nadu - 600020</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="flex-shrink-0" />
            <span>+91 44 1234 5678</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={18} className="flex-shrink-0" />
            <span>admissions@gonzaga.edu.in</span>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-4 border-b border-blue-700 pb-2 inline-block">Working Hours</h4>
        <ul className="space-y-2 text-blue-100">
          <li className="flex justify-between border-b border-blue-800 pb-2">
            <span>Monday - Friday</span>
            <span>8:30 AM - 3:30 PM</span>
          </li>
          <li className="flex justify-between border-b border-blue-800 pb-2">
            <span>Saturday</span>
            <span>8:30 AM - 12:30 PM</span>
          </li>
          <li className="flex justify-between text-blue-400 pt-2">
            <span>Sunday</span>
            <span>Closed</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-400 text-sm">
      &copy; 2024 Gonzaga Matric Higher Secondary School. All rights reserved.
    </div>
  </footer>
);

/* --- FORMS & DASHBOARDS --- */

const LoginForm = ({ onLogin }) => {
  const [role, setRole] = useState('parent');
  const [username, setUsername] = useState('');
  
  const handleLogin = (e) => {
    e.preventDefault();
    if (['admin', 'teacher', 'parent'].includes(username.toLowerCase())) {
        onLogin(username.toLowerCase());
    } else {
        alert("For demo, please use username: 'admin', 'teacher', or 'parent'");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md animate-fade-in-up">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-900">Portal Login</h2>
          <p className="text-gray-500">Secure access for Staff, Parents & Admin</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="bg-gray-100 p-1 rounded-md mb-6 flex">
            {['parent', 'teacher', 'admin'].map((r) => (
              <button 
                key={r} 
                type="button" 
                onClick={() => setRole(r)} 
                className={`flex-1 py-2 text-sm rounded-md capitalize font-medium transition-all ${role === r ? 'bg-white shadow text-blue-900' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {r}
              </button>
            ))}
          </div>
          
          <div className="space-y-4">
            <div>
                <label className="text-sm text-gray-600 font-medium ml-1">Username</label>
                <input 
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder={`Type '${role}' to test`} 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" 
                    required 
                />
            </div>
            <div>
                <label className="text-sm text-gray-600 font-medium ml-1">Password</label>
                <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" 
                />
            </div>
          </div>

          <Button type="submit" className="w-full mt-6 py-3 text-lg">Login to Dashboard</Button>
          <p className="text-center text-xs text-gray-400 mt-4">Protected by Gonzaga Secure Gateway</p>
        </form>
      </Card>
    </div>
  );
};

const AdmissionForm = () => (
  <div className="max-w-3xl mx-auto py-12 px-4 animate-fade-in">
    <Card>
      <div className="bg-blue-900 -mx-6 -mt-6 py-8 px-8 mb-8 rounded-t-xl flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-white">Student Admission Form</h2>
            <p className="text-blue-200 mt-1">Academic Year 2024-2025</p>
        </div>
        <Cap className="text-white opacity-20" size={48} />
      </div>
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Child's Full Name</label>
            <input type="text" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Date of Birth</label>
            <input type="date" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Grade Applying For</label>
            <select className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Select Grade</option>
                <option>Kindergarten</option>
                <option>Primary (1-5)</option>
                <option>Middle (6-8)</option>
                <option>High School (9-12)</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">Parent Contact Email</label>
            <input type="email" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>
        
        <div className="pt-4">
            <label className="text-sm font-bold text-gray-700 block mb-2">Required Documents</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 transition-colors group">
            <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-blue-500 transition-colors" />
            <p className="mt-2 text-sm text-gray-600 font-medium">Click to upload Birth Certificate & Transfer Certificate</p>
            <p className="text-xs text-gray-400 mt-1">PDF or JPG (Max 5MB)</p>
            </div>
        </div>
        
        <div className="flex justify-end pt-4">
            <Button className="w-full md:w-auto">Submit Application</Button>
        </div>
      </form>
    </Card>
  </div>
);

const CareersForm = () => (
  <div className="max-w-3xl mx-auto py-12 px-4 animate-fade-in">
    <Card>
      <h2 className="text-3xl font-bold text-blue-900 mb-2">Join Our Faculty</h2>
      <p className="text-gray-600 mb-8">We are looking for passionate educators to inspire the next generation.</p>
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <input type="text" placeholder="Full Name" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          <input type="email" placeholder="Email Address" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          <input type="text" placeholder="Qualification (e.g., M.Sc, B.Ed)" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          <input type="text" placeholder="Years of Experience" className="p-3 border rounded w-full focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <textarea placeholder="Why do you want to join Gonzaga?" rows={4} className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
        <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Upload Resume</label>
            <input type="file" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
        </div>
        <Button className="w-full">Submit Application</Button>
      </form>
    </Card>
  </div>
);

/* --- DASHBOARD VIEWS --- */

const TeacherDashboard = () => (
  <div className="p-6 max-w-7xl mx-auto animate-fade-in">
    <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-full text-blue-600"><BookOpen size={24} /></div>
        <h2 className="text-2xl font-bold text-blue-900">Staff Room: Grade 10-A</h2>
    </div>
    
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
            <thead>
                <tr className="bg-blue-50 text-blue-900 border-b border-blue-100">
                    <th className="p-4 font-semibold">Roll #</th>
                    <th className="p-4 font-semibold">Student Name</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-center">Marks Update</th>
                    <th className="p-4 font-semibold text-right">Action</th>
                </tr>
            </thead>
            <tbody>
            {MOCK_STUDENTS.map(s => (
                <tr key={s.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-gray-500">#{s.id}</td>
                    <td className="p-4 font-medium">{s.name}</td>
                    <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                            <CheckCircle size={12} /> Present
                        </span>
                    </td>
                    <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                            <input type="number" placeholder="Math" className="w-16 p-1 text-center border rounded text-sm" defaultValue={s.marks.math} />
                            <input type="number" placeholder="Sci" className="w-16 p-1 text-center border rounded text-sm" defaultValue={s.marks.science} />
                        </div>
                    </td>
                    <td className="p-4 text-right">
                        <button className="text-sm text-blue-600 hover:underline">View Profile</button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
      </div>
    </Card>
  </div>
);

const ParentDashboard = () => (
  <div className="p-6 max-w-5xl mx-auto animate-fade-in">
    <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-blue-900">Parent Portal</h2>
        <span className="bg-blue-50 text-blue-800 px-4 py-1 rounded-full text-sm font-bold">
          Student: {MOCK_STUDENTS[1].name}
        </span>
    </div>

    <div className="grid md:grid-cols-3 gap-6 mb-8">
      <Card className="text-center hover:shadow-lg transition-shadow border-t-4 border-blue-500">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-600"><Calendar /></div>
        <div className="text-4xl font-bold text-blue-900 mb-1">98%</div>
        <div className="text-gray-500 font-medium">Attendance</div>
      </Card>
      <Card className="text-center hover:shadow-lg transition-shadow border-t-4 border-green-500">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 text-green-600"><CheckCircle /></div>
        <div className="text-4xl font-bold text-green-600 mb-1">Paid</div>
        <div className="text-gray-500 font-medium">Fee Status</div>
      </Card>
      <Card className="text-center hover:shadow-lg transition-shadow border-t-4 border-purple-500">
        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 text-purple-600"><Award /></div>
        <div className="text-4xl font-bold text-purple-900 mb-1">A+</div>
        <div className="text-gray-500 font-medium">Overall Grade</div>
      </Card>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
        <Card>
            <h3 className="font-bold text-lg text-blue-900 mb-4">Recent Academic Performance</h3>
            <div className="space-y-4">
                {Object.entries(MOCK_STUDENTS[1].marks).map(([subject, mark]) => (
                    <div key={subject}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="capitalize font-medium text-gray-700">{subject}</span>
                            <span className="font-bold text-blue-900">{mark}/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${mark}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
        <Card>
            <h3 className="font-bold text-lg text-blue-900 mb-4">Transport Information</h3>
            <div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                <Bus className="text-yellow-600 mt-1" size={24} />
                <div>
                    <p className="font-bold text-gray-800">Private Transport</p>
                    <p className="text-sm text-gray-600 mt-1">Vehicle No: TN-01-AB-1234</p>
                    <p className="text-sm text-gray-600">Driver: Mr. Ramesh (+91 9876543210)</p>
                </div>
            </div>
        </Card>
    </div>
  </div>
);

const AdminDashboard = () => (
  <div className="p-6 max-w-7xl mx-auto animate-fade-in">
    <h2 className="text-2xl font-bold text-blue-900 mb-6">Admin Control Panel</h2>
    <div className="grid md:grid-cols-3 gap-6 mb-8">
      <Card className="border-l-4 border-blue-500">
        <h3 className="text-gray-500 font-bold text-xs uppercase tracking-wider">Total Students</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">1,240</p>
        <p className="text-xs text-green-600 mt-2 flex items-center gap-1"><ArrowRight size={12}/> +5% from last year</p>
      </Card>
      <Card className="border-l-4 border-purple-500">
        <h3 className="text-gray-500 font-bold text-xs uppercase tracking-wider">Fees Collected</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">85%</p>
        <p className="text-xs text-gray-400 mt-2">Target: 95% by Dec</p>
      </Card>
      <Card className="border-l-4 border-orange-500">
        <h3 className="text-gray-500 font-bold text-xs uppercase tracking-wider">Pending Applications</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">12</p>
        <div className="mt-2 text-xs text-blue-600 cursor-pointer hover:underline">View all</div>
      </Card>
    </div>

    <Card>
        <h3 className="font-bold text-lg text-gray-800 mb-4">Job Applications Review</h3>
        <table className="w-full text-sm text-left">
            <thead>
                <tr className="text-gray-500 border-b">
                    <th className="pb-2">Applicant Name</th>
                    <th className="pb-2">Role Applied</th>
                    <th className="pb-2 text-right">Status</th>
                </tr>
            </thead>
            <tbody>
                {MOCK_JOB_APPLICATIONS.map(app => (
                    <tr key={app.id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="py-3 font-medium">{app.name}</td>
                        <td className="py-3 text-gray-600">{app.role}</td>
                        <td className="py-3 text-right">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${app.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                                {app.status}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </Card>
  </div>
);

// 7. MAIN APP COMPONENT
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = (role) => {
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('home');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home': 
        return (
            <>
                <HeroCarousel />
                <LegacySummary />
                <PutneyGrid />
            </>
        );
      case 'about': return <AboutPage />;
      case 'academics': return <AcademicsPage />;
      case 'admissions': return <AdmissionForm />;
      case 'careers': return <CareersForm />;
      case 'login': return <LoginForm onLogin={handleLogin} />;
      case 'dashboard':
        if (userRole === 'teacher') return <TeacherDashboard />;
        if (userRole === 'parent') return <ParentDashboard />;
        if (userRole === 'admin') return <AdminDashboard />;
        return <LoginForm onLogin={handleLogin} />;
      default: return <div className="p-20 text-center text-gray-500">Page Not Found</div>;
    }
  };

  const navClass = (page) => 
    `text-sm font-medium transition-colors duration-200 ${currentPage === page ? 'text-blue-900 font-bold border-b-2 border-blue-900' : 'text-gray-600 hover:text-blue-900'}`;

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xl font-serif shadow-md group-hover:bg-blue-800 transition-colors">
              G
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900 leading-none">Gonzaga</h1>
              <p className="text-xs text-gray-500 tracking-wider font-medium">HIGHER SECONDARY SCHOOL</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setCurrentPage('home')} className={navClass('home')}>Home</button>
            <button onClick={() => setCurrentPage('about')} className={navClass('about')}>About Us</button>
            <button onClick={() => setCurrentPage('academics')} className={navClass('academics')}>Academics</button>
            
            <div className="h-6 w-px bg-gray-200 mx-2"></div>
            
            <button onClick={() => setCurrentPage('careers')} className={navClass('careers')}>Careers</button>
            <button 
                onClick={() => setCurrentPage('admissions')} 
                className={`text-sm font-bold border px-4 py-2 rounded hover:bg-blue-50 transition-colors ${currentPage === 'admissions' ? 'bg-blue-50 text-blue-900 border-blue-900' : 'text-blue-900 border-blue-900'}`}
            >
                Admissions
            </button>
            
            {userRole ? (
              <Button onClick={handleLogout} variant="primary" className="flex items-center gap-2 text-sm px-4 py-2">
                <LogOut size={16} /> Logout
              </Button>
            ) : (
              <Button onClick={() => setCurrentPage('login')} variant="primary" className="flex items-center gap-2 text-sm px-4 py-2">
                Login <ChevronRight size={16} />
              </Button>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-gray-700" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4 shadow-lg absolute w-full z-50 animate-fade-in">
            {['Home', 'About', 'Academics', 'Admissions', 'Careers', 'Login'].map(item => (
              <button 
                key={item} 
                onClick={() => { setCurrentPage(item.toLowerCase()); setIsMobileMenuOpen(false); }} 
                className="text-left font-medium p-3 hover:bg-gray-50 rounded-lg text-gray-700 active:bg-blue-50 active:text-blue-900"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* BODY */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
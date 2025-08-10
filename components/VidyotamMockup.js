import React from 'react';

const COURSES = [
  { id:1, title: 'Class 10 CBSE/JAC', subjects: 'Science, Math, Social Science, English & Hindi', price: '₹300/month' },
  { id:2, title: 'Class 9 CBSE/JAC', subjects: 'Science, Math, Social Science, English & Hindi', price: '₹250/month' },
  { id:3, title: 'Class 8 CBSE/JAC', subjects: 'Science, Math, Social Science, English & Hindi', price: '₹250/month' },
  { id:4, title: 'Class 7 CBSE/JAC', subjects: 'Science, Math, Social Science, English & Hindi', price: '₹200/month' },
  { id:5, title: 'Class 6 CBSE/JAC', subjects: 'Science, Math, Social Science, English & Hindi', price: '₹200/month' },
];

const TEACHERS = [
  { name: 'Abhishek Kumar', subjects: 'Math, Social Science, Hindi' },
  { name: 'Pankaj Rana', subjects: 'Science, Social Science, Hindi, English' },
  { name: 'Sonu Kumar', subjects: 'Science, Social Science, Hindi, English, Math' },
];

export default function VidyotamMockup(){ 
  return (<div className="min-h-screen bg-gray-50 text-slate-900 antialiased">
    <Header/>
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <Hero/>
      <Courses/>
      <TeachersSection/>
      <Contact/>
      <Footer/>
    </main>
  </div>);
}

function Header(){
  return (
    <header className="bg-white shadow sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Vidyotam logo" className="h-10 w-auto"/>
            <div>
              <div className="font-bold text-lg">Vidyotam Coaching Institute</div>
              <div className="text-xs text-slate-500">Ignite. Inspire. Achieve.</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#courses" className="hover:text-indigo-600">Courses</a>
            <a href="#teachers" className="hover:text-indigo-600">Faculty</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="px-4 py-2 rounded-full border text-sm">Contact</a>
            <a href="#courses" className="px-4 py-2 rounded-full bg-indigo-600 text-white">Enroll</a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero(){
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-8">
      <div>
        <h1 className="text-4xl sm:text-5xl font-extrabold">Vidyotam Coaching Institute</h1>
        <p className="mt-4 text-lg text-slate-600">Ignite. Inspire. Achieve. At Vidyotam we build strong foundations with experienced faculty, structured tests and individual progress tracking to help students reach their goals.</p>
        <div className="mt-6 flex gap-3">
          <a href="#courses" className="px-5 py-3 rounded-full bg-indigo-600 text-white font-semibold">Explore Courses</a>
          <a href="#contact" className="px-5 py-3 rounded-full border">Contact Us</a>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center font-bold">95%</div><div><div className="text-sm font-semibold">Success Rate</div><div className="text-xs">Students improving in 6 months</div></div></div>
          <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center font-bold">300+</div><div><div className="text-sm font-semibold">Students</div><div className="text-xs">Active across batches</div></div></div>
        </div>
      </div>
      <div className="relative">
        <div className="w-full h-72 rounded-2xl bg-gradient-to-tr from-indigo-50 to-pink-50 border flex items-center justify-center overflow-hidden">
          <img alt="classroom" src="https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" className="w-full h-full object-cover rounded-2xl opacity-95"/>
        </div>
      </div>
    </section>
  );
}

function Courses(){
  return (
    <section id="courses" className="mt-12">
      <h2 className="text-2xl font-semibold">Courses & Fees</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {COURSES.map(c=> (
          <div key={c.id} className="bg-white p-4 rounded-2xl shadow">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-500">{c.title}</div>
                <h3 className="font-semibold mt-1">{c.subjects}</h3>
              </div>
              <div className="text-indigo-600 font-semibold">{c.price}</div>
            </div>
            <div className="mt-3 text-sm text-slate-600">Comprehensive classes, regular tests and doubt clearing sessions.</div>
            <div className="mt-4 flex gap-2"><a href="#contact" className="px-3 py-2 rounded-full border">Book</a><a href="#" className="px-3 py-2 rounded-full bg-indigo-600 text-white">Free Demo</a></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeachersSection(){
  return (
    <section id="teachers" className="mt-12">
      <h2 className="text-2xl font-semibold">Faculty</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {TEACHERS.map((t, i)=>(
          <div key={i} className="bg-white p-4 rounded-2xl shadow">
            <div className="h-40 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">Photo</div>
            <div className="mt-3"><div className="font-semibold">{t.name}</div><div className="text-sm text-slate-600">{t.subjects}</div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact(){
  return (
    <section id="contact" className="mt-12 bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-semibold">Contact Us</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="text-sm">Phone:</div>
          <div className="font-semibold mt-1">9204925625, 8235905428, 9279052646</div>
          <div className="text-sm mt-3">Address:</div>
          <div className="mt-1">Paithiyabaghim, Jainagar, Koderma, Jharkhand</div>
        </div>
        <div>
          <form onSubmit={(e)=>{e.preventDefault(); alert('Thanks — we will contact you soon!');}} className="space-y-3">
            <input className="w-full px-3 py-2 border rounded" placeholder="Your name" required/>
            <input className="w-full px-3 py-2 border rounded" placeholder="Email or phone" required/>
            <textarea className="w-full px-3 py-2 border rounded" placeholder="Message" rows={4}></textarea>
            <button className="px-4 py-2 rounded bg-indigo-600 text-white">Send Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="mt-12 bg-white border-t">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="logo" className="h-10"/>
            <div>
              <div className="font-bold">Vidyotam Coaching Institute</div>
              <div className="text-sm text-slate-600">Ignite. Inspire. Achieve.</div>
            </div>
          </div>
        </div>
        <div>
          <div className="font-semibold">Quick Links</div>
          <div className="mt-2 flex flex-col gap-2 text-sm text-slate-600"><a href="#courses">Courses</a><a href="#teachers">Faculty</a><a href="#contact">Contact</a></div>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <div className="mt-2 text-sm text-slate-600">9204925625 • 8235905428 • 9279052646</div>
          <div className="mt-2 text-sm text-slate-600">Paithiyabaghim, Jainagar, Koderma, Jharkhand</div>
        </div>
      </div>
    </footer>
  );
}

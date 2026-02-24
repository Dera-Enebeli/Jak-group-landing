"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Zap, Globe, Truck, Leaf, Phone, Mail, MapPin, Menu, X } from "lucide-react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Sustainability", href: "#sustainability" },
  { name: "Careers", href: "#careers" },
  { name: "Contact", href: "#contact" },
];

const services = [
  {
    icon: Zap,
    title: "Energy & Trading",
    description: "Global energy trading solutions powering industries worldwide with strategic commodity management.",
    color: "from-teal-500 to-cyan-600",
  },
  {
    icon: Globe,
    title: "Telecommunication",
    description: "Cutting-edge telecom infrastructure connecting businesses across continents with reliable networks.",
    color: "from-teal-600 to-emerald-700",
  },
  {
    icon: Truck,
    title: "Logistics & Distribution",
    description: "Seamless supply chain solutions ensuring timely delivery of energy commodities globally.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Leaf,
    title: "Renewable Energy",
    description: "Sustainable energy solutions driving the future of clean power and environmental responsibility.",
    color: "from-emerald-500 to-teal-600",
  },
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "Global Partners" },
  { value: "1000+", label: "Projects Delivered" },
  { value: "24/7", label: "Support" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#036663]/95 backdrop-blur-md py-3 sm:py-4" : "bg-transparent py-4 sm:py-6"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        <motion.a
          href="#"
          className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 sm:gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-[#036663] to-teal-700 rounded-lg sm:rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg sm:text-xl">J</span>
          </div>
          <span className="hidden sm:block text-base sm:text-lg tracking-wide">J.A.K Group</span>
        </motion.a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="text-white/90 hover:text-white text-sm font-medium transition-colors relative group py-2"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden lg:inline-flex items-center gap-2 px-6 py-3 bg-[#036663] text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors"
        >
          Get in Touch
        </motion.a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white p-2"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#036663]/98 backdrop-blur-md"
          >
            <div className="px-8 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white text-lg font-medium py-3 border-b border-white/10"
                >
                  {item.name}
                </a>
              ))}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#036663] font-semibold rounded-lg"
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#036663]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#036663] via-[#036663] to-[#024d4a]" />
      
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 sm:top-32 -left-16 sm:left-8 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-teal-400/20 rounded-full blur-[80px] sm:blur-[120px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-20 sm:bottom-32 -right-16 sm:right-8 w-64 sm:w-[500px] h-64 sm:h-[500px] bg-cyan-400/15 rounded-full blur-[100px] sm:blur-[150px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8"
          >
            Energy for Tomorrow
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 leading-[1.1]"
        >
          Powering
          <span className="block text-teal-200">
            Progress
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-teal-100/80 max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0"
        >
          J.A.K Group is committed to turning Energy into Opportunity. 
          Building an Energy Business for the Future through Ethical Practices 
          and Innovative Solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center px-4 sm:px-0"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-white text-[#036663] font-bold text-base sm:text-lg rounded-xl hover:bg-teal-50 transition-colors shadow-lg w-full sm:w-auto"
          >
            Get Started
            <ArrowRight size={20} />
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 border-2 border-white/30 text-white font-semibold text-base sm:text-lg rounded-xl hover:bg-white/10 transition-colors w-full sm:w-auto"
          >
            Our Services
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-white/60 w-10 h-10" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-[#024d4a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-teal-300 text-xs sm:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[#036663] font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm">What We Do</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 sm:mt-4 mb-4 sm:mb-6">
            Comprehensive Energy Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Delivering excellence across multiple sectors with a commitment to 
            sustainability and innovative energy solutions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border-2 border-gray-100 hover:border-[#036663]/30 transition-all shadow-lg hover:shadow-xl"
            >
              <div className={`w-14 sm:w-16 h-14 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 sm:mb-7 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{service.description}</p>
              <motion.a
                href="#"
                className="inline-flex items-center gap-2 text-[#036663] font-semibold mt-5 sm:mt-8 hover:gap-3 transition-all"
              >
                Learn More <ArrowRight size={18} />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -50]);

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50 to-transparent"
      />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#036663] font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 sm:mt-4 mb-6 sm:mb-8">
              A Global Player Driven by <span className="text-[#036663]">Focus & Growth</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-5 sm:mb-6">
              J.A.K Group is a forward-thinking organization committed to meeting 
              emerging energy needs through ethical practices. We apply innovative 
              solutions that create lasting value while being at the forefront of 
              the energy transition.
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
              Our mission is to turn energy into opportunity—building a sustainable 
              energy business for the future that benefits communities, partners, 
              and stakeholders worldwide.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-[#036663] text-white font-bold text-base sm:text-lg rounded-xl hover:bg-teal-700 transition-colors shadow-lg"
            >
              Partner With Us
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-square rounded-[30px] lg:rounded-[40px] bg-gradient-to-br from-[#036663] to-teal-800 p-2 sm:p-3 lg:p-2">
              <div className="w-full h-full rounded-[22px] sm:rounded-[26px] lg:rounded-[32px] bg-white flex items-center justify-center shadow-2xl">
                <div className="text-center p-6 sm:p-8 lg:p-10">
                  <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#036663] mb-3 sm:mb-4">
                    15+
                  </div>
                  <div className="text-gray-600 text-lg sm:text-xl font-medium">Years of Industry Excellence</div>
                  <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-4 sm:gap-6">
                    <div className="p-4 sm:p-5 bg-[#036663]/5 rounded-xl sm:rounded-2xl">
                      <div className="text-3xl sm:text-4xl font-bold text-[#036663]">50+</div>
                      <div className="text-gray-500 text-xs sm:text-sm mt-1">Global Partners</div>
                    </div>
                    <div className="p-4 sm:p-5 bg-[#036663]/5 rounded-xl sm:rounded-2xl">
                      <div className="text-3xl sm:text-4xl font-bold text-[#036663]">1000+</div>
                      <div className="text-gray-500 text-xs sm:text-sm mt-1">Projects Delivered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Sustainability() {
  return (
    <section id="sustainability" className="py-16 md:py-24 lg:py-32 bg-[#036663]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-teal-200 font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm">Sustainability</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 sm:mt-4 mb-4 sm:mb-6">
            Building a Greener Future
          </h2>
          <p className="text-teal-100/80 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            We're committed to sustainable practices that protect our environment 
            while meeting the world's energy needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              title: "Renewable Energy",
              description: "Investing in solar, wind, and clean energy solutions to reduce carbon footprint.",
              color: "from-green-400 to-emerald-600",
            },
            {
              title: "Corporate Social Responsibility",
              description: "Giving back to communities through education, healthcare, and infrastructure projects.",
              color: "from-blue-400 to-indigo-600",
            },
            {
              title: "Health & Safety",
              description: "Maintaining the highest safety standards in all our operations worldwide.",
              color: "from-red-400 to-rose-600",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.color} mb-5 sm:mb-7 group-hover:scale-110 transition-transform`} />
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">{item.title}</h3>
              <p className="text-teal-100/80 text-sm sm:text-base">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-[#036663] font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm">Join Our Team</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 sm:mt-4 mb-4 sm:mb-6">
            Build Your Future with J.A.K
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            We're always looking for talented individuals who share our vision 
            for sustainable energy solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {[
            { title: "Energy Analyst", department: "Energy & Trading", location: "Lagos, Nigeria" },
            { title: "Project Manager", department: "Renewable Energy", location: "Remote" },
            { title: "Logistics Coordinator", department: "Supply Chain", location: "Lagos, Nigeria" },
            { title: "Telecom Engineer", department: "Telecommunication", location: "Abuja, Nigeria" },
          ].map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 10 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-white border-2 border-gray-100 hover:border-[#036663]/30 transition-all mb-4 sm:mb-5 shadow-sm"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">{job.title}</h3>
                <p className="text-gray-500 mt-1 text-sm sm:text-base">{job.department} • {job.location}</p>
              </div>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                className="px-6 sm:px-8 py-3 bg-[#036663] text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors w-full sm:w-auto text-center"
              >
                Apply Now
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#036663] font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 sm:mt-4 mb-6 sm:mb-8">
              Let's Work Together
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed">
              Ready to transform your energy infrastructure? Contact us today 
              and let's discuss how we can power your future together.
            </p>

            <div className="space-y-5 sm:space-y-6">
              {[
                { icon: Phone, label: "Phone", value: "+234 XXX XXX XXXX" },
                { icon: Mail, label: "Email", value: "info@jakgroup.ng" },
                { icon: MapPin, label: "Address", value: "Lagos, Nigeria" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 sm:gap-5"
                >
                  <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-[#036663]/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 sm:w-7 sm:h-7 text-[#036663]" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs sm:text-sm">{item.label}</p>
                    <p className="text-gray-900 font-semibold text-sm sm:text-lg">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-gray-50 border-2 border-gray-100"
          >
            <form className="space-y-5 sm:space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-[#036663] transition-colors text-sm sm:text-lg"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-[#036663] transition-colors text-sm sm:text-lg"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2 sm:mb-3 text-sm sm:text-base">Message</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-[#036663] transition-colors text-sm sm:text-lg resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 sm:py-5 bg-[#036663] text-white font-bold text-sm sm:text-lg rounded-xl hover:bg-teal-700 transition-colors shadow-lg"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 sm:py-16 lg:py-20 bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-12 border-b border-white/10">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-[#036663] to-teal-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">J</span>
            </div>
            <span className="text-white font-bold text-lg sm:text-xl">J.A.K Group</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-gray-400 text-sm sm:text-base">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#sustainability" className="hover:text-white transition-colors">Sustainability</a>
            <a href="#careers" className="hover:text-white transition-colors">Careers</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div className="pt-6 sm:pt-8 text-center text-gray-500 text-sm sm:text-base">
          © 2024 J.A.K Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Sustainability />
      <Careers />
      <Contact />
      <Footer />
    </div>
  );
}

import { Header } from "@/components/Header";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Cloud, 
  ShieldCheck, 
  BarChart3, 
  Code2, 
  Network 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#070d1a] pt-20">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-[#070d1a] to-[#070d1a]" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute top-1/2 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[80px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
                Leading the Digital Revolution
              </span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight tracking-tight">
                IT Cloud Excellence & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Digital Transformation
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
              Elevate your business with PetaBytz Technologies. Discover innovative solutions 
              that reshape industries, optimize operations, and drive sustainable growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-blue-500/25"
                onClick={() => window.location.href = 'https://petabytz.com'}
              >
                Explore Services
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-lg rounded-full border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white"
                onClick={() => window.location.href = 'https://petabytz.com/contact-us'}
              >
                Contact Us
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-display font-bold text-foreground">
                About <span className="text-primary">PetaBytz</span> Technologies
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a leader in IT Cloud excellence and a catalyst for digital transformation. 
                Our team of experts delivers cutting-edge solutions that empower businesses to 
                thrive in the digital age. From strategic consulting to implementation, we 
                partner with you to unlock your full potential.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With a focus on innovation and customer success, PetaBytz brings deep industry 
                expertise and technical know-how to every project.
              </p>
              <div className="pt-4">
                <Button 
                  variant="outline" 
                  className="rounded-full"
                  onClick={() => window.location.href = 'https://petabytz.com/company'}
                >
                  Read More About Us
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-3xl -z-10 transform rotate-2" />
              {/* About Image: Team working in modern office */}
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
                alt="PetaBytz Team Collaboration" 
                className="rounded-2xl shadow-2xl w-full object-cover aspect-video"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-display font-bold text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground">
              Our Mission Is To Make Your Business Better Through Technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              title="AI Solutions" 
              description="Harness the power of Gen AI, Machine Learning, NLP, and Deep Learning to automate and innovate."
              icon={<Brain className="w-6 h-6" />}
              delay={0}
            />
            <ServiceCard 
              title="ITSM Services" 
              description="Comprehensive IT Service Management solutions to streamline your operations and enhance service delivery."
              icon={<Code2 className="w-6 h-6" />}
              delay={0.1}
            />
            <ServiceCard 
              title="Cloud Transformation" 
              description="Seamless migration, optimization, modernization, and disaster recovery solutions for your infrastructure."
              icon={<Cloud className="w-6 h-6" />}
              delay={0.2}
            />
            <ServiceCard 
              title="Digital Transformation" 
              description="Transform your business with cutting-edge digital solutions that drive innovation and growth."
              icon={<BarChart3 className="w-6 h-6" />}
              delay={0.3}
            />
            <ServiceCard 
              title="Managed Services" 
              description="End-to-end managed IT services to optimize your infrastructure and reduce operational complexity."
              icon={<ShieldCheck className="w-6 h-6" />}
              delay={0.4}
            />
            <ServiceCard 
              title="Business Consulting" 
              description="Strategic consulting services to help you make informed decisions and achieve business excellence."
              icon={<Network className="w-6 h-6" />}
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 skew-x-12 translate-x-32" />
        
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">Get In Touch</h2>
              <p className="text-lg text-muted-foreground">
                Ready to transform your business? Contact our experts today.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070d1a] text-white py-16 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-lg px-4 py-3 inline-block">
                  <img 
                    src="https://petabytz.com/images/logo/logo.png" 
                    alt="PetaBytz Logo" 
                    className="h-10 w-auto"
                  />
                </div>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Empowering businesses through innovative technology solutions. 
                Your partner in digital excellence.
              </p>
            </div>
            
            <div className="space-y-6">
              <h3 className="font-bold text-lg">Quick Links</h3>
              <ul className="space-y-4 text-gray-400">
                <li><a href="https://petabytz.com/" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="https://petabytz.com/company" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="https://petabytz.com/contact-us" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-lg">Services</h3>
              <ul className="space-y-4 text-gray-400">
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">AI Solutions</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">ITSM Services</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">Cloud Transformation</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">Digital Transformation</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">Managed Services</a></li>
                <li><a href="https://petabytz.com" className="hover:text-primary transition-colors">Business Consulting</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} PetaBytz Technologies. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="https://petabytz.com/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="https://petabytz.com/terms-of-service" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Download, Mail, Phone, MapPin, Linkedin, Github, Code2, Database, Palette, Wrench, GraduationCap, Briefcase, User, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import profilePhoto from "@/assets/profile-photo.jpg";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Floating Download Button */}
      <Button
        className="fixed bottom-8 right-8 z-50 animate-glow shadow-lg"
        size="lg"
        onClick={() => toast({ title: "Resume Download", description: "Resume download will be available soon!" })}
      >
        <Download className="mr-2 h-5 w-5" />
        Download Resume
      </Button>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-electric-blue/20 rounded-full blur-3xl animate-float top-20 -left-20"></div>
          <div className="absolute w-96 h-96 bg-electric-blue/20 rounded-full blur-3xl animate-float animation-delay-2000 bottom-20 -right-20"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center animate-fade-in">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-electric-blue/10 border border-electric-blue/30 rounded-full text-electric-blue text-sm font-medium mb-4">
              Open to Work
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-electric-blue to-foreground bg-clip-text text-transparent">
            Hi, I'm Ennapureddy Akash
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            A passionate Java Full Stack Developer with AWS training
          </p>
          
          <p className="text-lg md:text-xl text-electric-blue mb-8">
            Building intelligent and scalable web solutions
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-electric-blue hover:bg-electric-blue-glow text-white"
              onClick={() => toast({ title: "Resume Download", description: "Resume download will be available soon!" })}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-electric-blue text-electric-blue hover:bg-electric-blue/10"
              onClick={() => scrollToSection("projects")}
            >
              <Briefcase className="mr-2 h-5 w-5" />
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-electric-blue text-electric-blue hover:bg-electric-blue/10"
              onClick={() => scrollToSection("contact")}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <User className="h-8 w-8 text-electric-blue" />
              About Me
            </h2>
            <div className="w-20 h-1 bg-electric-blue mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-electric-blue to-electric-blue-glow p-1 animate-glow">
                <img 
                  src={profilePhoto} 
                  alt="Ennapureddy Akash" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am a passionate technology enthusiast currently pursuing my B.Tech in Computer Science Engineering. 
                I believe in continuous learning and staying updated with the latest technologies. 
                My journey in software development has equipped me with strong problem-solving skills and a keen eye for detail.
              </p>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-electric-blue" />
                  Education
                </h3>
                
                <Card className="p-4 bg-card border-border hover:border-electric-blue/50 transition-all">
                  <h4 className="font-semibold text-lg text-electric-blue">B.Tech in Computer Science Engineering</h4>
                  <p className="text-muted-foreground">SR University, Warangal, Telangana</p>
                  <p className="text-sm text-muted-foreground">2021 - 2025 | CGPA: 7.2</p>
                </Card>

                <Card className="p-4 bg-card border-border hover:border-electric-blue/50 transition-all">
                  <h4 className="font-semibold text-lg">Intermediate (MPC)</h4>
                  <p className="text-muted-foreground">SR Junior College</p>
                  <p className="text-sm text-muted-foreground">2019 - 2021 | 72%</p>
                </Card>

                <Card className="p-4 bg-card border-border hover:border-electric-blue/50 transition-all">
                  <h4 className="font-semibold text-lg">CBSE</h4>
                  <p className="text-muted-foreground">Greenwood High School</p>
                  <p className="text-sm text-muted-foreground">2019 | 75%</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Code2 className="h-8 w-8 text-electric-blue" />
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-electric-blue mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-3 mb-4">
                  <Code2 className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Programming Languages</h3>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    Java 8
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-3 mb-4">
                  <Palette className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Web Technologies</h3>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    HTML5
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    CSS3
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Libraries & Frameworks</h3>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    React.js
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-3 mb-4">
                  <Wrench className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold">Tools & IDEs</h3>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    Eclipse
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    VS Code
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
                    MS Office
                  </li>
                </ul>
              </Card>
            </div>

            <Card className="mt-8 p-6 bg-gradient-to-r from-electric-blue/10 to-transparent border-electric-blue/30">
              <p className="text-lg">
                <span className="font-semibold text-electric-blue">Currently Training:</span> Java Full Stack Development with AWS 
                <span className="text-muted-foreground"> (Ongoing since August 2024)</span>
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Briefcase className="h-8 w-8 text-electric-blue" />
              Projects
            </h2>
            <div className="w-20 h-1 bg-electric-blue mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8 bg-card border-border hover:border-electric-blue/50 transition-all group">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                  <Database className="h-8 w-8 text-electric-blue" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Diamond Price Prediction</h3>
                  <p className="text-electric-blue font-medium">Role: Web Developer (Home Page)</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                Developed a diamond price prediction model using Random Forest Classification to analyze and predict 
                diamond prices based on historical data and economic indicators. Created an intuitive user interface 
                to make the prediction tool accessible and easy to use.
              </p>

              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-electric-blue" />
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["HTML", "CSS", "React.js"].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-electric-blue/10 border border-electric-blue/30 rounded-full text-sm text-electric-blue"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full mt-2"></span>
                    <span>Comprehensive UI with About, Features, and Contact sections</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full mt-2"></span>
                    <span>Responsive design optimized for all devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-electric-blue rounded-full mt-2"></span>
                    <span>Integration with machine learning prediction model</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Mail className="h-8 w-8 text-electric-blue" />
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-electric-blue mx-auto"></div>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              
              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <Mail className="h-6 w-6 text-electric-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:akashreddy2804@gmail.com" className="text-foreground hover:text-electric-blue transition-colors">
                      akashreddy2804@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <Phone className="h-6 w-6 text-electric-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href="tel:+919110372059" className="text-foreground hover:text-electric-blue transition-colors">
                      +91 9110372059
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <MapPin className="h-6 w-6 text-electric-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground">Hyderabad, Telangana</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <Linkedin className="h-6 w-6 text-electric-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <a 
                      href="https://www.linkedin.com/in/ennapureddy-akash-6450a3280" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-electric-blue transition-colors"
                    >
                      ennapureddy-akash
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-electric-blue/50 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                    <Github className="h-6 w-6 text-electric-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">GitHub</p>
                    <a 
                      href="https://github.com/akashroy2805" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-electric-blue transition-colors"
                    >
                      akashroy2805
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <Card className="p-6 bg-card border-border">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input
                      id="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-background border-border focus:border-electric-blue"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-background border-border focus:border-electric-blue"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Your message..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="bg-background border-border focus:border-electric-blue resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-electric-blue hover:bg-electric-blue-glow text-white"
                    size="lg"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card/50 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Ennapureddy Akash. Built with passion and React.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

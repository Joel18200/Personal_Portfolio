import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Twitter, Instagram, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ScrollReveal from "./ScrollReveal";

const socialLinks = [
  {
    icon: Github,
    color: "google-blue",
    href: "https://github.com/Joel18200",
  },
  {
    icon: Linkedin,
    color: "google-red",
    href: "https://www.linkedin.com/in/joelsamuel13/",
  },
  {
    icon: Instagram,
    color: "google-yellow",
    href: "https://www.instagram.com/jo_el_sam/",
  },
];


const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "cacad857-fee3-43c1-b66e-8e6882288b0a", // 🔴 paste from Web3Forms dashboard
        name: formData.name,
        email: formData.email,
        message: formData.message,
        subject: "New message from portfolio contact form", // optional
      }),
    });

    const data = await res.json();

    if (data.success) {
      toast({
        title: "Message sent! ✅",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      setFormData({ name: "", email: "", message: "" });
    } else {
      console.error(data);
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    }
  } catch (error) {
    console.error(error);
    toast({
      title: "Network error",
      description: "Please check your internet connection and try again.",
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
};


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:border-google-blue focus:ring-2 focus:ring-google-blue/20 outline-none transition-all duration-300 text-foreground";

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-4">
              <span className="text-google-yellow">C</span>
              <span className="text-google-green">o</span>
              <span className="text-google-blue">n</span>
              <span className="text-google-red">t</span>
              <span className="text-google-yellow">a</span>
              <span className="text-google-green">c</span>
              <span className="text-foreground">t</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground text-center mb-16 text-lg">
              Let's work together
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <ScrollReveal direction="left">
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-2xl font-medium text-foreground mb-4">
                    Get in touch
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm always open to discussing new projects, creative ideas, or opportunities 
                    to be part of your visions. Feel free to reach out!
                  </p>
                </div>

                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-google-blue/10 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Mail className="w-5 h-5 text-google-blue" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      
                      <p className="font-medium text-foreground">joelsamuel18200@gmail.com</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-google-blue/10 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Phone className="w-5 h-5 text-google-blue" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-muted-foreground">Contact No:</p>
                      
                      <p className="font-medium text-foreground">+91 7306672976</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-4 group"
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-google-red/10 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <MapPin className="w-5 h-5 text-google-red" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium text-foreground">India</p>
                    </div>
                  </motion.div>
                </div>

                {/* Social Links */}
              <div className="flex gap-4">
  {socialLinks.map((item, index) => (
    <motion.a
      key={index}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-${item.color} hover:bg-${item.color}/10 transition-all duration-300`}
      whileHover={{ scale: 1.1, y: -4 }}
      whileTap={{ scale: 0.95 }}
    >
      <item.icon size={20} />
    </motion.a>
  ))}
</div>

              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal direction="right">
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div whileFocus={{ scale: 1.01 }}>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Your name"
                  />
                </motion.div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Your email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`${inputClasses} resize-none`}
                    placeholder="Your message..."
                  />
                </div>

           <button className="send-button" type="submit" disabled={isSubmitting}>
  <div className="outline"></div>

  {/* DEFAULT STATE */}
  <div className="state state--default">
    <div className="icon">
      <svg
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g style={{ filter: "url(#shadow)" }}>
          <path
            d="M14.2199 21.63C13.0399 21.63 11.3699 20.8 10.0499 16.83L9.32988 14.67L7.16988 13.95C3.20988 12.63 2.37988 10.96 2.37988 9.78001C2.37988 8.61001 3.20988 6.93001 7.16988 5.60001L15.6599 2.77001C17.7799 2.06001 19.5499 2.27001 20.6399 3.35001C21.7299 4.43001 21.9399 6.21001 21.2299 8.33001L18.3999 16.82C17.0699 20.8 15.3999 21.63 14.2199 21.63Z"
            fill="currentColor"
          />
        </g>
      </svg>
    </div>

    <p>
      {"Send Message".split("").map((char, i) => (
        <span key={i} style={{ ["--i" as any]: i }}>
          {char}
        </span>
      ))}
    </p>
  </div>

  {/* SENT STATE */}
  <div className="state state--sent">
    <div className="icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        height="1em"
        width="1em"
        strokeWidth="0.5px"
        stroke="black"
      >
        <path
          fill="currentColor"
          d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75Z"
        />
      </svg>
    </div>

    <p>
      {"Sent".split("").map((char, i) => (
        <span key={i} style={{ ["--i" as any]: i }}>
          {char}
        </span>
      ))}
    </p>
  </div>
</button>

              </form>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

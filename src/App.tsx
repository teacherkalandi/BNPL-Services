import { 
  Users, 
  UserPlus, 
  LayoutDashboard, 
  FileText, 
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "motion/react";

export default function App() {
  const mainCards = [
    {
      title: "BNPL Customer Data",
      description: "Manage and view all BNPL customer records and history.",
      icon: <Users className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://docs.google.com/spreadsheets/d/1vn6sGUOy2STwsFihUUjmdcww0IRZBpXiUMy_9JRgY-A/edit?usp=sharing"
    },
    {
      title: "Advance Customer Data",
      description: "Track advance payments and customer credit information.",
      icon: <UserPlus className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://docs.google.com/spreadsheets/d/1vn6sGUOy2STwsFihUUjmdcww0IRZBpXiUMy_9JRgY-A/edit?gid=1288268905#gid=1288268905"
    },
    {
      title: "BNPL Dash Board",
      description: "Real-time analytics and performance metrics for BNPL services.",
      icon: <LayoutDashboard className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://bnpl-dashboard.vercel.app/"
    },
    {
      title: "BNPL PPT",
      description: "Access presentations and training materials for BNPL.",
      icon: <FileText className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://drive.google.com/file/d/1H34Ap28JBzehH2N_Nyz3qGvP2aIwPSkI/view?usp=sharing"
    },
    {
      title: "Advance Customer PPT",
      description: "Access presentations and training materials for Advance Customers.",
      icon: <FileText className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://docs.google.com/presentation/d/1BeTC0gCiNnnRFBhTP4KiO9KmGo5tMp1lX4NWnOFakak/edit?usp=sharing"
    }
  ];

  const reportCards = [
    {
      title: "BNPL Month wise report",
      description: "View detailed monthly performance and transaction reports.",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      color: "bg-red-50"
    },
    {
      title: "BNPL Year wise report",
      description: "Access annual summaries and year-over-year growth data.",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      color: "bg-red-50",
      link: "https://docs.google.com/spreadsheets/d/1cnTnI4qHrjavJCCYvxB26l99GTlmFDbPikE-_iPL268/edit?usp=sharing"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between">
          {/* Left Corner: Indian National Emblem */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="bg-white p-1 rounded-sm shadow-sm">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
                alt="Indian National Emblem" 
                className="h-10 sm:h-16 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">BNPL & Advance Customer</h1>
              <p className="text-[10px] sm:text-xs opacity-90 uppercase tracking-widest font-medium">Dhenkanal Division</p>
            </div>
          </div>

          {/* Center: Title for Mobile */}
          <div className="sm:hidden text-center flex-1 px-2">
            <h1 className="text-lg font-bold tracking-tight leading-tight">BNPL & Advance Customer</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-tighter">Dhenkanal Division</p>
          </div>

          {/* Right Corner: India Post Logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <nav className="hidden md:flex items-center gap-4 mr-2">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">Home</Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">Reports</Button>
              <a href="https://dakshiksha.netlify.app/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 font-bold border border-white/20">DakShikha</Button>
              </a>
            </nav>
            <div className="bg-white p-1 sm:p-2 rounded-lg shadow-sm">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/3/32/India_Post.svg" 
                alt="India Post Logo" 
                className="h-8 sm:h-12 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Welcome Section */}
        <section className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-extrabold text-slate-900 sm:text-4xl md:text-5xl"
          >
            Welcome to <span className="text-primary">BNPL & Advance Customer</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-600 px-2"
          >
            Streamlined management for Book Now Pay Later services at India Post.
          </motion.p>
        </section>

        {/* Main 4 Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <a 
                href={card.link} 
                target={card.link ? "_blank" : undefined} 
                rel={card.link ? "noopener noreferrer" : undefined}
                className={card.link ? "block h-full" : "block h-full cursor-default"}
              >
                <Card className="h-full border-t-4 border-t-primary hover:shadow-xl transition-all duration-300 group">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {card.icon}
                    </div>
                    <CardTitle className="text-xl flex items-center justify-between">
                      {card.title}
                      {card.link && <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="link" className="p-0 h-auto text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      {card.link ? "Open Link" : "Access Tool"} <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </a>
            </motion.div>
          ))}
        </section>

        {/* Report Section */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-bold text-slate-900">Report Section</h3>
            <Separator className="flex-1" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <a 
                  href={card.link} 
                  target={card.link ? "_blank" : undefined} 
                  rel={card.link ? "noopener noreferrer" : undefined}
                  className={card.link ? "block h-full" : "block h-full cursor-default"}
                >
                  <Card className="h-full border-l-4 border-l-primary hover:shadow-xl transition-all duration-300 group">
                    <CardHeader className="flex flex-row items-center gap-6">
                      <div className={`w-16 h-16 rounded-2xl ${card.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                        {card.icon}
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                          {card.title}
                          {card.link && <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
                        </CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 pl-24">
                      <Button variant="link" className="p-0 h-auto text-primary font-semibold group-hover:translate-x-1 transition-transform">
                        {card.link ? "View Report" : "Access Report"} <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact/Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          <div className="space-y-4">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" /> Location
            </h4>
            <p className="text-slate-600">
              Divisional Office,<br />
              Dhenkanal Postal Division,<br />
              Odisha - 759001
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" /> Contact
            </h4>
            <p className="text-slate-600">
              Phone: +91 6762 224XXX<br />
              Email: dakshiksha@gmail.com
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" /> Support
            </h4>
            <p className="text-slate-600">
              Available Monday to Saturday<br />
              10:00 AM - 6:00 PM
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="flex flex-col items-center gap-6">
            <Button 
              className="bg-primary hover:bg-red-700 text-white px-4 sm:px-8 py-4 sm:py-6 h-auto text-sm sm:text-lg font-bold rounded-2xl sm:rounded-full shadow-lg hover:shadow-primary/20 transition-all whitespace-normal text-center max-w-full"
            >
              Prepared by Kalandi Charan Sahoo, Office Assistant, Divisional Office, Dhenkanal Postal Division
            </Button>
            
            <p className="text-slate-500 text-xs sm:text-sm">
              © 2024 India Post - Dhenkanal Division. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

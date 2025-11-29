
    import React from 'react';
    import { Link } from 'react-router-dom';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
    import { motion } from 'framer-motion';
    import { CalendarPlus, ListOrdered, Users, Sparkles, ArrowRight } from 'lucide-react';
    import { useEvents } from '@/context/EventContext';
    import { useAuth } from '@/context/AuthContext';

    const HomePage = () => {
      const { events } = useEvents();
      const { user } = useAuth();
      
      const upcomingEvents = events
        .filter(event => new Date(event.date) >= new Date())
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);

      const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.2,
          },
        },
      };

      const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            type: 'spring',
            stiffness: 100,
          },
        },
      };

      return (
        <motion.div 
          className="space-y-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.section 
            className="text-center py-16 bg-gradient-to-r from-primary via-accent to-purple-600 rounded-xl shadow-2xl overflow-hidden"
            variants={itemVariants}
          >
            <div className="relative bg-slate-800/60 backdrop-blur-md py-12 px-6 rounded-lg inline-block max-w-4xl mx-auto">
              <Sparkles className="absolute -top-8 -left-8 w-24 h-24 text-yellow-400 opacity-30 transform rotate-12" />
              <Sparkles className="absolute -bottom-8 -right-8 w-24 h-24 text-pink-400 opacity-30 transform -rotate-12" />
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Welcome {user ? `${user.name} ` : ''}to <span className="block text-6xl md:text-7xl gradient-text bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">EventHorizon</span>
              </h1>
              <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                Your ultimate platform for discovering, creating, and managing memorable events. Dive in and explore a world of experiences!
              </p>
              <motion.div className="space-y-4 sm:space-y-0 sm:space-x-6 flex flex-col sm:flex-row justify-center items-center" variants={itemVariants}>
                <Button size="lg" asChild className="bg-accent hover:bg-accent/9 text-white font-semibold py-4 px-10 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 text-lg w-full sm:w-auto">
                  <Link to={user ? "/create-event" : "/register"}>
                    {user ? "Create Your Event" : "Get Started Today"} <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-accent text-accent hover:bg-accent/10 font-semibold py-4 px-10 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 text-lg w-full sm:w-auto">
                  <Link to="/events">Explore Events</Link>
                </Button>
              </motion.div>
            </div>
          </motion.section>

          <motion.section variants={itemVariants}>
            <h2 className="text-4xl font-semibold mb-10 text-center gradient-text">Why Choose EventHorizon?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: <CalendarPlus className="w-12 h-12 text-primary mb-4" />, title: "Easy Event Creation", description: "Quickly set up and customize your events with our intuitive tools." },
                { icon: <ListOrdered className="w-12 h-12 text-accent mb-4" />, title: "Seamless Management", description: "Manage attendees, schedules, and ticketing all in one place." },
                { icon: <Users className="w-12 h-12 text-purple-500 mb-4" />, title: "Engage Your Audience", description: "Connect with attendees and provide an unforgettable experience." },
              ].map((feature, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="text-center h-full hover:shadow-purple-500/30 transition-shadow duration-300 glassmorphism-card">
                    <CardHeader>
                      <div className="mx-auto w-fit p-4 bg-primary/10 rounded-full mb-2">{feature.icon}</div>
                      <CardTitle className="text-2xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="to-blue-400">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {upcomingEvents.length > 0 && (
            <motion.section variants={itemVariants}>
              <h2 className="text-4xl font-semibold mb-10 text-center gradient-text">Featured Upcoming Events</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {upcomingEvents.map(event => (
                  <motion.div key={event.id} variants={itemVariants}>
                    <Card className="h-full hover:shadow-accent/30 transition-shadow duration-300 overflow-hidden group glassmorphism-card">
                      <div className="h-48 w-full overflow-hidden">
                        <img  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={event.name} src="https://images.unsplash.com/photo-1581861625038-4b2241f941cd" />
                      </div>
                      <CardHeader>
                        <CardTitle className="text-2xl truncate">{event.name}</CardTitle>
                        <CardDescription className="text-gray-400">{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} - {event.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 line-clamp-3">{event.description}</p>
                      </CardContent>
                      <CardFooter>
                        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-lg py-3">
                          <Link to={`/event/${event.id}`}>View Details</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
               {events.length > 3 && (
                 <motion.div className="text-center mt-12" variants={itemVariants}>
                    <Button size="lg" variant="outline" asChild className="border-accent text-accent hover:bg-accent/10 font-semibold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 text-lg">
                        <Link to="/events">View All Events <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                 </motion.div>
                )}
            </motion.section>
          )}
          
          <motion.section variants={itemVariants} className="text-center py-12">
             <img  class="w-full max-w-4xl mx-auto rounded-xl shadow-2xl" alt="Diverse group of people collaborating at an event" src="https://images.unsplash.com/photo-1684220156989-0c72032b9904" />
          </motion.section>
        </motion.div>
      );
    };

    export default HomePage;
  
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center px-6"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1, 1.1, 1] }}
        transition={{ duration: 1, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
      >
        <AlertTriangle className="w-32 h-32 text-destructive mb-8" />
      </motion.div>
      
      <h1 className="text-6xl font-bold mb-4 gradient-text">404</h1>
      <h2 className="text-3xl font-semibold mb-6 text-gray-200">Oops! Page Not Found</h2>
      <p className="text-lg text-gray-400 mb-10 max-w-md">
        The page you're looking for doesn't seem to exist. It might have been moved, deleted, or maybe you just mistyped the URL.
      </p>
      
      <div className="flex gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg shadow-lg">
            <Link to="/events">Browse Events</Link>
          </Button>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button size="lg" variant="outline" asChild className="font-semibold py-3 px-8 rounded-lg shadow-lg">
            <Link to="/">Go Home</Link>
          </Button>
        </motion.div>
      </div>

      <div className="mt-16">
        <img className="w-64 h-auto opacity-50" alt="Sad robot illustration" src="https://images.unsplash.com/photo-1697564265236-1679374e6e32" />
      </div>
    </motion.div>
  );
};

export default NotFoundPage;
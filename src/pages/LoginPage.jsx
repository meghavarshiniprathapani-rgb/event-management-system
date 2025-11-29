import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react';
import axios from 'axios';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8087/api/auth', {
        email,
        password
      });

      const token = response.data.data;
      localStorage.setItem('token', token);
      
      toast({
        title: "Login Successful!",
        description: "Welcome back to your learning journey.",
      });

      navigate('/events');
    } catch (error) {
      let message = 'Login failed. Please try again.';
      
      if (error.response?.status === 401) {
        message = 'Invalid email or password.';
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      }

      toast({
        title: "Login Failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  return (
    <motion.div 
      className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
    >
      <motion.div variants={itemVariants} className="w-full max-w-md">
        <Card className="shadow-2xl glassmorphism-card">
          <CardHeader className="text-center">
            <motion.div variants={itemVariants} className="mx-auto mb-4">
              <LogIn className="w-16 h-16 text-primary" />
            </motion.div>
            <CardTitle className="text-4xl">Welcome Back!</CardTitle>
            <CardDescription className="text-lg text-gray-400">
              Sign in to continue to EventHorizon.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="email" className="text-lg flex items-center">
                  <Mail className="mr-2 h-5 w-5 text-primary" /> Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="text-lg p-3"
                  required
                />
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="password" className="text-lg flex items-center">
                  <Lock className="mr-2 h-5 w-5 text-primary" /> Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="text-lg p-3"
                  required
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-3 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 transform hover:scale-105"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2 h-5 w-5" />
                      Signing in...
                    </>
                  ) : (
                    'Login'
                  )}
                </Button>
              </motion.div>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center space-y-2 pt-6">
            <motion.p variants={itemVariants} className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-accent hover:underline">
                Register here
              </Link>
            </motion.p>
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const BookTourPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '',
    interest: '',
    notes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');

  useEffect(() => {
    const today = new Date();
    const nextMonth = new Date(today);
    nextMonth.setDate(today.getDate() + 30);
    
    setMinDate(today.toISOString().split('T')[0]);
    setMaxDate(nextMonth.toISOString().split('T')[0]);
  }, []);

  const timeSlots = [
    { id: 'morning', label: 'Morning', time: '6:00 AM - 9:00 AM' },
    { id: 'afternoon', label: 'Afternoon', time: '12:00 PM - 3:00 PM' },
    { id: 'evening', label: 'Evening', time: '5:00 PM - 8:00 PM' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTimeSlotSelect = (slotId) => {
    setFormData(prev => ({ ...prev, timeSlot: slotId }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.timeSlot) {
      toast.error('Please select a preferred time slot.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const existingBookings = JSON.parse(localStorage.getItem('vedafit_tours') || '[]');
      existingBookings.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem('vedafit_tours', JSON.stringify(existingBookings));

      setIsSubmitting(false);
      toast.success('Tour booked successfully! We look forward to showing you the facility.');
      
      setFormData({
        name: '', email: '', phone: '', date: '', timeSlot: '', interest: '', notes: ''
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Book a Tour | VedaFit</title>
        <meta name="description" content="Experience VedaFit firsthand. Book a private tour of our Mumbai facility." />
      </Helmet>
      
      <Header />

      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mb-4"
            >
              Experience <span className="text-primary">Excellence</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              Schedule a private walkthrough of our facility and consult with a performance director.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold border-b border-border pb-2">1. Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground">Full Name *</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="bg-background h-12" placeholder="Amit Patel" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground">Email Address *</Label>
                    <Input id="email" type="email" name="email" value={formData.email} onChange={handleInputChange} required className="bg-background h-12" placeholder="amit@example.com" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="phone" className="text-muted-foreground">Phone Number *</Label>
                    <Input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="bg-background h-12" placeholder="+91 98765 43210" />
                  </div>
                </div>
              </div>

              {/* Scheduling */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold border-b border-border pb-2">2. Scheduling Preference</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-muted-foreground">Preferred Date *</Label>
                    <Input 
                      id="date" type="date" name="date" 
                      min={minDate} max={maxDate} 
                      value={formData.date} onChange={handleInputChange} 
                      required className="bg-background h-12 block w-full text-foreground" 
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-muted-foreground">Preferred Time Slot *</Label>
                    <div className="grid grid-cols-1 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => handleTimeSlotSelect(slot.id)}
                          className={`flex justify-between items-center px-4 py-3 rounded-xl border transition-all duration-300 ${
                            formData.timeSlot === slot.id 
                              ? 'bg-primary/10 border-primary text-primary' 
                              : 'bg-background border-border text-muted-foreground hover:border-primary/50 hover:bg-card'
                          }`}
                        >
                          <span className="font-bold">{slot.label}</span>
                          <span className="text-sm opacity-80">{slot.time}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold border-b border-border pb-2">3. Your Goals</h3>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="interest" className="text-muted-foreground">Primary Interest *</Label>
                    <select 
                      id="interest" name="interest" 
                      value={formData.interest} onChange={handleInputChange} 
                      required
                      className="flex h-12 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                    >
                      <option value="" disabled>Select a program</option>
                      <option value="Strength Training">Strength & Power</option>
                      <option value="Yoga">Yoga & Wellness</option>
                      <option value="HIIT">High-Octane HIIT</option>
                      <option value="Personal Training">1-on-1 Personal Training</option>
                      <option value="Nutrition">Nutrition & Lifestyle</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-muted-foreground">Additional Notes (Optional)</Label>
                    <Textarea 
                      id="notes" name="notes" 
                      value={formData.notes} onChange={handleInputChange} 
                      className="bg-background min-h-[100px]" 
                      placeholder="Tell us about any specific fitness goals, injuries, or preferences..." 
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full h-16 text-lg font-bold tracking-wide uppercase bg-gradient-to-r from-primary to-accent text-primary-foreground hover:glow-primary-lg transition-all duration-300 rounded-xl disabled:opacity-50"
                >
                  {isSubmitting ? 'Confirming Tour...' : 'Confirm Tour Booking'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookTourPage;
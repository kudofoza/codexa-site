import React, { useState } from 'react';
import { Send, Mail, MessageSquare, Clock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message Sent!', {
        description: "Thanks for reaching out. I'll get back to you within 24 hours."
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message', {
        description: 'Please try again or contact me directly on Telegram.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: MessageSquare,
      title: 'Telegram',
      description: 'Fastest way to reach me',
      value: '@kudofoza',
      link: 'https://t.me/kudofoza',
      primary: true,
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'For detailed inquiries',
      value: 'ponikarchukdaria@email.com',
      link: 'mailto:ponikarchukdaria@email.com',
      primary: false,
    },
    {
      icon: Clock,
      title: 'Response Time',
      description: 'Typical turnaround',
      value: 'Within 24 hours',
      link: null,
      primary: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Let's Build
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {' '}Together
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? Let's discuss how I can help you achieve your goals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10">
            <CardContent className="p-8 lg:p-10">
              <h2 className="text-3xl font-bold text-white mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    Your Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    Subject
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={6}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Methods */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">Get In Touch</h2>
            
            {contactMethods.map((method, idx) => (
              <Card
                key={idx}
                className={`bg-gradient-to-br backdrop-blur-sm border transition-all duration-300 ${
                  method.primary
                    ? 'from-blue-600/10 to-purple-600/10 border-blue-500/30 hover:border-blue-500/50'
                    : 'from-white/5 to-white/0 border-white/10 hover:border-white/20'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      method.primary
                        ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                        : 'bg-white/10'
                    }`}>
                      <method.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {method.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-2">
                        {method.description}
                      </p>
                      {method.link ? (
                        <a
                          href={method.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{method.value}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick CTA */}
            <Card className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Prefer Telegram?
                </h3>
                <p className="text-gray-300 mb-6">
                  Get instant responses and start your project today
                </p>
                <a
                  href="https://t.me/kudofoza"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-white text-black hover:bg-gray-100 py-6 rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
                    Open Telegram Chat
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                q: 'What is your typical response time?',
                a: 'I respond to all inquiries within 24 hours, usually much faster via Telegram.',
              },
              {
                q: 'Do you work with clients globally?',
                a: 'Yes! I work with clients worldwide across all time zones.',
              },
              {
                q: 'What information should I include in my message?',
                a: 'Project goals, timeline, budget range, and any specific requirements you have.',
              },
              {
                q: 'Can we schedule a call?',
                a: 'Absolutely! After initial contact, we can arrange a call to discuss details.',
              },
            ].map((faq, idx) => (
              <div key={idx}>
                <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

import React from 'react';
import { Code2, Rocket, Target, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const About = () => {
  const skills = [
    'React & Next.js',
    'Node.js & Python',
    'React Native & Flutter',
    'MongoDB & PostgreSQL',
    'Telegram Bot API',
    'FastAPI & Express',
    'AWS & Vercel',
    'SEO & Analytics',
    'Google Ads & Meta Ads',
    'Stripe & Payment Systems',
  ];

  const values = [
    {
      icon: Code2,
      title: 'Quality Code',
      description: 'Clean, maintainable, and scalable code that stands the test of time.',
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Launch-ready products delivered on time, every time.',
    },
    {
      icon: Target,
      title: 'Results Focus',
      description: 'Every feature built to drive conversions and revenue.',
    },
    {
      icon: Award,
      title: 'Client Success',
      description: '98% success rate with 150+ projects delivered.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            About
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {' '}Codexa
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Turning ideas into profitable digital products since 2019
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Building Digital Products That Matter
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                I'm a full-stack developer and digital creator specializing in building 
                high-converting websites, mobile apps, and Telegram bots that drive real 
                business results.
              </p>
              <p>
                With over 5 years of experience and 150+ successful projects, I've helped 
                startups launch, established businesses scale, and entrepreneurs automate 
                their operations.
              </p>
              <p>
                My approach is simple: focus on what brings value. No unnecessary features, 
                no bloated code. Just clean, efficient solutions that solve real problems 
                and generate measurable ROI.
              </p>
              <p>
                Whether you need a complete product built from scratch or a ready-made 
                solution customized to your needs, I deliver premium quality at startup speed.
              </p>
            </div>
            <div className="mt-8">
              <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
                  Let's Work Together
                </Button>
              </a>
            </div>
          </div>

          {/* Stats Card */}
          <Card className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border-white/10">
            <CardContent className="p-12">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-5xl font-bold text-white mb-2">150+</div>
                  <div className="text-gray-400">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white mb-2">80+</div>
                  <div className="text-gray-400">Happy Clients</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white mb-2">5+</div>
                  <div className="text-gray-400">Years Experience</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white mb-2">98%</div>
                  <div className="text-gray-400">Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            What I Stand For
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-300"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            Technical Expertise
          </h2>
          <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto">
            Modern tech stack for building scalable, performant applications
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-3 rounded-xl text-gray-300 font-medium hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-white transition-all duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help you achieve your goals
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-black hover:bg-gray-100 px-10 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
                Contact on Telegram
              </Button>
            </a>
            <a href="mailto:ponikarchukdaria@email.com">
              <Button
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl font-semibold transition-all duration-300"
              >
                Send Email
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

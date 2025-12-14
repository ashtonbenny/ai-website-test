import { Clock, DollarSign, Users, LineChart, Shield, Sparkles } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: 'Save 40+ Hours Weekly',
      description: 'Automate repetitive tasks and focus on what matters most - growing your business.'
    },
    {
      icon: DollarSign,
      title: 'Reduce Costs by 60%',
      description: 'Cut operational expenses while increasing efficiency with intelligent automation.'
    },
    {
      icon: Users,
      title: 'Generate Quality Leads',
      description: 'AI-powered targeting ensures you connect with prospects ready to convert.'
    },
    {
      icon: LineChart,
      title: 'Increase Conversions',
      description: 'Smart booking and follow-ups boost your conversion rates significantly.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance ensure your data stays protected.'
    },
    {
      icon: Sparkles,
      title: 'Continuous Improvement',
      description: 'AI learns and adapts, constantly optimizing for better performance.'
    }
  ];

  return (
    <section id="benefits" className="relative py-32 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-cyan-400 text-sm font-medium">WHY CHOOSE US</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Transform Your Business
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience measurable results with our AI-powered solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 border border-cyan-500/20 hover:border-cyan-500/50 rounded-2xl p-8 transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

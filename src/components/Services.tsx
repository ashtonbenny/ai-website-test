import { Bot, Calendar, TrendingUp, Zap, Target, BarChart } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Bot,
      title: 'AI Lead Generation',
      description: 'Leverage cutting-edge AI algorithms to identify and engage with high-quality prospects automatically.',
      features: ['Smart targeting', 'Automated outreach', 'Predictive scoring']
    },
    {
      icon: Calendar,
      title: 'Smart Booking System',
      description: 'Streamline your appointment scheduling with an intelligent AI-powered booking platform.',
      features: ['Auto-scheduling', 'Calendar sync', 'Reminder automation']
    },
    {
      icon: TrendingUp,
      title: 'Growth Automation',
      description: 'Scale your business operations with intelligent workflows and automated processes.',
      features: ['Pipeline automation', 'Follow-up sequences', 'Performance tracking']
    },
    {
      icon: Zap,
      title: 'Instant Response AI',
      description: 'Never miss a lead with 24/7 AI-powered responses that engage prospects instantly.',
      features: ['Real-time replies', 'Multi-channel support', 'Context awareness']
    },
    {
      icon: Target,
      title: 'Precision Targeting',
      description: 'Reach your ideal customers with data-driven targeting and segmentation.',
      features: ['Audience analysis', 'Behavior tracking', 'Custom segments']
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Make data-driven decisions with comprehensive analytics and actionable insights.',
      features: ['Real-time dashboards', 'Conversion tracking', 'ROI analysis']
    }
  ];

  return (
    <section id="services" className="relative py-32 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-cyan-400 text-sm font-medium">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              AI-Powered Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive AI services designed to accelerate your business growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 border border-cyan-500/20 hover:border-cyan-500/50 rounded-2xl p-8 transition-all hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

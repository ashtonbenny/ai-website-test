import { MessageSquare, Settings, Rocket, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Discovery Call',
      description: 'We analyze your business needs and identify growth opportunities through AI automation.',
      step: '01'
    },
    {
      icon: Settings,
      title: 'Custom Setup',
      description: 'Our team configures and deploys AI systems tailored specifically to your business goals.',
      step: '02'
    },
    {
      icon: Rocket,
      title: 'Launch & Optimize',
      description: 'Your AI systems go live, automatically generating leads and booking appointments.',
      step: '03'
    },
    {
      icon: CheckCircle,
      title: 'Scale & Grow',
      description: 'Continuously optimize performance and scale your operations with data-driven insights.',
      step: '04'
    }
  ];

  return (
    <section id="process" className="relative py-32 bg-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-cyan-400 text-sm font-medium">HOW IT WORKS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Simple Process, Powerful Results
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started with AI automation in four easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent -translate-x-1/2 z-0"></div>
              )}

              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all">
                <div className="absolute -top-4 -right-4 text-6xl font-bold text-cyan-500/10">
                  {step.step}
                </div>

                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 relative z-10">
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

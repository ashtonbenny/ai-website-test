import { Calendar, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-transparent"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-cyan-500/30 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Ready to Scale Your Business?
          </span>
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Join hundreds of businesses already leveraging AI to generate leads and automate their growth.
          Schedule a free consultation today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/50">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">Book Your Free Call</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          No credit card required • Free 30-minute consultation • Custom AI strategy
        </p>
      </div>
    </section>
  );
}

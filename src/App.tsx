import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1a1c] text-[#e8e6e3]">
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <section
          className={`mb-32 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight text-[#f5f4f1]">
            ClearTech
          </h1>
          <p className="text-xl md:text-2xl font-light text-[#b8b6b0] mb-8 leading-relaxed">
            Clear, simple help with everyday tech
          </p>
          <a
            href="mailto:cleartech@vecturaone.com"
            className="inline-flex items-center gap-2 text-lg text-[#7ba5c9] hover:text-[#9ac0dc] transition-colors animated-underline"
          >
            <Mail size={20} />
            Get in touch: cleartech@vecturaone.com
          </a>
        </section>

        <section className="mb-24 fade-in">
          <div className="border-t border-[#2a2a2c] pt-12">
            <h2 className="text-3xl md:text-4xl font-light mb-6 text-[#f5f4f1]">
              About ClearTech
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-[#c8c6c0]">
              <p>
                I help people understand and use technology without the stress or confusion.
              </p>
              <p>
                Whether you're stuck with a new phone, trying to set up an app, or just want to know what something does, I'm here to explain it clearly and calmly.
              </p>
              <p>
                I believe tech should work for you, not the other way around. My approach is patient, jargon-free, and focused on what actually matters to you.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-24 fade-in">
          <div className="border-t border-[#2a2a2c] pt-12">
            <h2 className="text-3xl md:text-4xl font-light mb-8 text-[#f5f4f1]">
              What I help with
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-normal mb-3 text-[#e8e6e3]">
                  Phones & tablets
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  Getting started, settings, features, and fixing common problems
                </p>
              </div>
              <div>
                <h3 className="text-xl font-normal mb-3 text-[#e8e6e3]">
                  Apps & accounts
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  Setup, login issues, understanding how apps work
                </p>
              </div>
              <div>
                <h3 className="text-xl font-normal mb-3 text-[#e8e6e3]">
                  Setup & troubleshooting
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  Installing devices, fixing errors, sorting out connections
                </p>
              </div>
              <div>
                <h3 className="text-xl font-normal mb-3 text-[#e8e6e3]">
                  Tech advice & recommendations
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  Choosing the right device, app, or service for your needs
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24 fade-in">
          <div className="border-t border-[#2a2a2c] pt-12">
            <h2 className="text-3xl md:text-4xl font-light mb-8 text-[#f5f4f1]">
              How it works
            </h2>
            <div className="space-y-6">
              <div>
                <div className="text-sm text-[#7ba5c9] mb-2 font-medium">01</div>
                <h3 className="text-xl font-normal mb-2 text-[#e8e6e3]">
                  You email me
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  Tell me what you need help with. Don't worry about explaining it perfectly – I'll ask questions if I need more detail.
                </p>
              </div>
              <div>
                <div className="text-sm text-[#7ba5c9] mb-2 font-medium">02</div>
                <h3 className="text-xl font-normal mb-2 text-[#e8e6e3]">
                  I respond clearly
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  I'll explain things step by step, in plain language. If something's complicated, I'll break it down until it makes sense.
                </p>
              </div>
              <div>
                <div className="text-sm text-[#7ba5c9] mb-2 font-medium">03</div>
                <h3 className="text-xl font-normal mb-2 text-[#e8e6e3]">
                  Follow-up if needed
                </h3>
                <p className="text-[#b8b6b0] leading-relaxed">
                  If you're still stuck or have more questions, just reply. I'm here to help until it's sorted.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24 fade-in">
          <div className="border-t border-[#2a2a2c] pt-12">
            <h2 className="text-3xl md:text-4xl font-light mb-8 text-[#f5f4f1]">
              Pricing
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-[#c8c6c0]">
              <p>
                Simple, straightforward pricing based on complexity:
              </p>
              <ul className="space-y-3 ml-6">
                <li className="flex items-baseline gap-4">
                  <span className="text-[#7ba5c9] font-medium">£5</span>
                  <span>Quick questions and simple guidance</span>
                </li>
                <li className="flex items-baseline gap-4">
                  <span className="text-[#7ba5c9] font-medium">£10</span>
                  <span>Setup help or solving a specific problem</span>
                </li>
                <li className="flex items-baseline gap-4">
                  <span className="text-[#7ba5c9] font-medium">£15</span>
                  <span>Detailed advice or more involved troubleshooting</span>
                </li>
              </ul>
              <p className="text-base text-[#b8b6b0] mt-6">
                I'll let you know the cost upfront based on what you need.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-24 fade-in">
          <div className="border-t border-[#2a2a2c] pt-12">
            <h2 className="text-3xl md:text-4xl font-light mb-6 text-[#f5f4f1]">
              Contact
            </h2>
            <p className="text-lg text-[#c8c6c0] mb-4 leading-relaxed">
              Ready to get help? Send me an email:
            </p>
            <a
              href="mailto:cleartech@vecturaone.com"
              className="inline-flex items-center gap-2 text-xl text-[#7ba5c9] hover:text-[#9ac0dc] transition-colors animated-underline"
            >
              <Mail size={22} />
              cleartech@vecturaone.com
            </a>
          </div>
        </section>

        <footer className="border-t border-[#2a2a2c] pt-12 pb-8 fade-in">
          <div className="space-y-3 text-sm text-[#6a6865] leading-relaxed">
            <p>
              ClearTech is operated under the governance framework of{' '}
              <a
                href="https://vecturaone.com"
                className="text-[#7ba5c9] hover:text-[#9ac0dc] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vectura One
              </a>.
            </p>
            <p>
              This platform is parentally overseen.
            </p>
            <p className="pt-4">
              © 2026 Vectura One. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

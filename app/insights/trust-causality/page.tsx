'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const TrustCausalityPage = () => {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 bg-black flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 opacity-40">
            <Image 
              src="/bg.png" 
              alt="Background" 
              fill
              className="object-cover"
              style={{ filter: 'blur(0.5px)' }}
              priority
            />
          </div>
          
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* Title - Left Aligned */}
              <h1 
                className="text-[40px] font-bold text-white mb-8 opacity-0 animate-fade-in-up text-left border-b border-dotted border-white pb-4"
                style={{ fontFamily: 'var(--font-ibm-plex-mono)', animationDelay: '0.2s' }}
              >
                INSIGHTS
              </h1>

              {/* Article Title */}
              <div className="text-center text-white w-full mb-10 sm:mb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <h2 className="text-lg sm:text-3xl font-bold mb-4 sm:mb-8" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>
                  Analyzing Trust with Causality
                </h2>
                <p className="text-sm" style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}>14 Sep 2023</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative py-12 bg-black">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Section 1: Not to trust a system, but a proposition */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <p 
                  className="text-white text-xl mb-4 sm:mb-5 font-semibold"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Not to trust a system, but a proposition.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  While &quot;trust X system&quot; is a more common expression, it always means trusting the most important property of X. Trusting Bitcoin makes no sense, instead we mostly care about whether we can trust Bitcoin to work reliably as a concurrency. &quot;Bitcoin is concurrency&quot; is, although informal, a proposition. When we analyze whether the total amount of required trust is reduced (i.e. we are one step closer to trust minimization) when we are working with a certain system, we analyze only the propositions that we care about, in other word, only the properties of the system that we care about. For example if we only care whether a concurrency can sustain value, Bitcoin may be easier to trust than some kind of cash; but if we further care whether the currency still works when humans are losing electricity power, cash could be more trustable.
                </p>
              </div>

              {/* Section 2: Minimal trust not by minimal knowledge */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <p 
                  className="text-white text-xl mb-4 sm:mb-5 font-semibold"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Minimal trust not by minimal knowledge.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  A common understanding of the advantage of Bitcoin compared to governed concurrencies is that the trust to Bitcoin relies on &quot;less knowledge&quot;, or at least &quot;less hidden knowledge&quot;. Everyone, even the alienwares on their day 1 on earth, only need to read through Bitcoin&apos;s whitepaper in order to (hopefully) trust it, while it&apos;s hard to say how much portion of human history is involved to trust a governed concurrency. This common understanding, while partially applied to early trust minimization projects, does not reveal the essential source of minimized trust and could have negative effects on designing new systems. It tends to &quot;simple&quot; systems, that all the rules and involved technical details must fit into one whitepaper, and fit into one brain. More importantly, knowledge is not interactable. The cost of reducing trust is the immutability of the built system. If trust actually comes from the common knowledge among participants, then there shall be no way to enhance a system. Any attemption of enhancement must introduce new knowledge, resulting in a system that may be better in other ways but must be harder to trust. If we want to prove our system will always be easier to be trusted even if it involves more and more knowledge over the time, we need to find another constant value.
                </p>
              </div>

              {/* Section 3: Minimal trust by minimal "moving parts" */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
                <p 
                  className="text-white text-xl mb-4 sm:mb-5 font-semibold"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Minimal trust by minimal &quot;moving parts&quot;.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed mb-4 sm:mb-5"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  The amount of trust we put into a concurrency system is not correspondence to how much we have to learn about it, but how much we cannot learn about it. The &quot;moving parts&quot; is a common way to describe these hidden components, but the uncertainty may not be temporal. The moving parts are still there even if we only statically analyze the system. It&apos;s the &quot;black box&quot; that prevents us from going any further to reason about the system. But why? Why could it stop us, and why do we want to reason about them in the first place? Design the disconnection of causality.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Notice that in this article, causality refers to both the &quot;happen-before relationship&quot; (e.g. I buy a cake only because today is my birthday) and &quot;sufficient condition&quot; of the proposition we are studying (e.g. Natural numbers are infinite only because every natural number has its successor), and we implicitly assume they can be unified. Trust only happens on the boundary of causality. We don&apos;t need to trust any specific coin (that is believed to be even) to produce fair results. We only need to trust the physical laws, and the belief of the physical laws will apply to the coin. This is the exact same reason why we don&apos;t need to trust any specific Bitcoin miner, because when we are backward reasoning about the causality, they are never in our way. The Bitcoin protocol (almost) decouples the sufficient conditions of the concurrency properties with participants&apos; behaviors, so there&apos;s not a single step where we need to think about &quot;I need this specific participant to act correctly in order to keep my Bitcoin safe, but how can I ensure that?&quot;. On the contrary, if in a system there is some causality that is missing (&quot;He will return the money I borrowed to him because?&quot;), then trust must take in place to &quot;act as&quot; the causality.
                </p>
              </div>

              {/* Section 4: Causality across participants */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                <p 
                  className="text-white text-xl mb-4 sm:mb-5 font-semibold"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Causality across participants.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  A naive analysis may end up with the conclusion that participants are the dead ends of causality, since (at least some of the) participants have free wills and may behave arbitrarily. To push the analysis further, we came up with a model called &quot;ration&quot;, which could give us some approximated causality under certain circumstances. In some sense, the more transparent the causality is, the more &quot;rational&quot; a participant is, and the less trust is required. One example of today is the AI participants whose weight networks are open accessible, which effectively makes them completely transparent in respect to causality. Some may even not consider them as participants at all, while the others have a different definition of causality and need to gain some trust on them when necessary. This is an irrelevant open problem.
                </p>
              </div>

              {/* Section 5: Participants in a minimal-trust system */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                <p 
                  className="text-white text-xl mb-4 sm:mb-5 font-semibold"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  Participants in a minimal-trust system.
                </p>
                <p 
                  className="text-white text-xl leading-relaxed"
                  style={{ fontFamily: 'var(--font-ibm-plex-mono)' }}
                >
                  While bypassing participants in the sense of causality is the proven way to achieve trust minimization, we must loosen this restriction to build evolvable systems. Trust minimization is not assuming everyone (with free wills) is faulty and trying to &quot;tolerate&quot; them or &quot;regulate&quot; them. Trust minimization is about balancing between creativity and ration, and the ultimate trust minimization systems must be the ones who maximize the flexibility while still keeping the essential causality clear.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TrustCausalityPage;

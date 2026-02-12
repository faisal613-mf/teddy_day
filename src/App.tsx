import { useState, useEffect, useCallback } from "react";

// Floating background elements
function FloatingElements() {
  const items = [
    { emoji: "🧸", size: "text-4xl", top: "5%", left: "5%", delay: "0s", duration: "6s" },
    { emoji: "💕", size: "text-3xl", top: "10%", left: "85%", delay: "1s", duration: "5s" },
    { emoji: "🧸", size: "text-5xl", top: "25%", left: "90%", delay: "2s", duration: "7s" },
    { emoji: "💗", size: "text-2xl", top: "40%", left: "3%", delay: "0.5s", duration: "6s" },
    { emoji: "🧸", size: "text-3xl", top: "60%", left: "92%", delay: "1.5s", duration: "5.5s" },
    { emoji: "💖", size: "text-3xl", top: "75%", left: "8%", delay: "3s", duration: "6.5s" },
    { emoji: "✨", size: "text-2xl", top: "15%", left: "45%", delay: "0.8s", duration: "4s" },
    { emoji: "💝", size: "text-2xl", top: "85%", left: "80%", delay: "2.5s", duration: "5s" },
    { emoji: "🧸", size: "text-3xl", top: "50%", left: "95%", delay: "1.8s", duration: "7s" },
    { emoji: "💞", size: "text-2xl", top: "30%", left: "2%", delay: "3.5s", duration: "6s" },
    { emoji: "✨", size: "text-xl", top: "70%", left: "50%", delay: "2.2s", duration: "4.5s" },
    { emoji: "🤎", size: "text-2xl", top: "90%", left: "40%", delay: "1.2s", duration: "5.5s" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item, i) => (
        <span
          key={i}
          className={`absolute ${item.size} opacity-20`}
          style={{
            top: item.top,
            left: item.left,
            animation: `float ${item.duration} ease-in-out infinite`,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}

// Heart rain effect
function HeartRain({ active }: { active: boolean }) {
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; size: string; duration: string; delay: string }>>([]);

  useEffect(() => {
    if (active) {
      const newHearts = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 20 + 14}px`,
        duration: `${Math.random() * 3 + 2}s`,
        delay: `${Math.random() * 2}s`,
      }));
      setHearts(newHearts);
      const timer = setTimeout(() => setHearts([]), 5000);
      return () => clearTimeout(timer);
    }
    return;
  }, [active]);

  if (!active && hearts.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute animate-rainHeart"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            top: "-5%",
          }}
        >
          {["❤️", "💕", "💖", "💗", "🧸", "💝"][heart.id % 6]}
        </span>
      ))}
    </div>
  );
}

// Section wrapper with scroll animation
function Section({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );

    const el = document.getElementById(id || "");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      id={id}
      className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </section>
  );
}

export function App() {
  const [hugCount, setHugCount] = useState(0);
  const [showHearts, setShowHearts] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noMoved, setNoMoved] = useState(false);

  const handleHug = useCallback(() => {
    setHugCount((c) => c + 1);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 100);
  }, []);

  const handleAccept = () => {
    setAccepted(true);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 100);
  };

  const moveNoButton = () => {
    setNoMoved(true);
    setNoButtonPos({
      x: (Math.random() - 0.5) * 250,
      y: (Math.random() - 0.5) * 150,
    });
  };

  const messages = [
    "You know what makes teddy bears special? 🧸",
    "They're always there, warm, soft, and full of love... 💕",
    "Just like how I want to be for you... always! 🤗",
    "But this Teddy Day, I messed up... 😔",
    "I got caught up with college projects & academics 📚",
    "And I forgot to wish my favorite person... 💔",
    "I'm really sorry, baby... 🥺",
    "So here's my late (but extra special) Teddy Day wish! 🧸💝",
  ];

  const hugMessages = [
    "That's 1 virtual hug! 🤗",
    "2 hugs! You're getting warmer! 💕",
    "3 hugs! Can you feel the love? 🥰",
    "4 hugs! I'm squeezing tight! 🧸",
    "5 hugs! You're the best! 💖",
    "So many hugs! I love you! 💗💗💗",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-amber-50 relative">
      <FloatingElements />
      <HeartRain active={showHearts} />

      {/* Hero Section */}
      <div className="min-h-screen flex flex-col items-center justify-center relative px-4 py-12">
        <div className="text-center space-y-6 relative z-10">
          {/* Animated Teddy */}
          <div className="relative inline-block">
            <span className="text-8xl md:text-9xl inline-block animate-float cursor-pointer hover:scale-110 transition-transform">
              🧸
            </span>
            <span className="absolute -top-2 -right-2 text-3xl animate-sparkle" style={{ animationDelay: "0.5s" }}>✨</span>
            <span className="absolute -bottom-1 -left-3 text-2xl animate-sparkle" style={{ animationDelay: "1.5s" }}>💕</span>
            <span className="absolute top-0 -left-6 text-2xl animate-sparkle" style={{ animationDelay: "1s" }}>✨</span>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <h1 className="text-5xl md:text-7xl font-bold gradient-text animate-fadeInUp" style={{ animationDelay: "0.3s", opacity: 0 }}>
              Happy Teddy Day!
            </h1>
            <p className="text-2xl md:text-3xl text-pink-400 animate-fadeInUp font-medium" style={{ animationDelay: "0.6s", opacity: 0 }}>
              🧸 A little late, but with all my heart 💝
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-lg text-rose-400/80 animate-fadeInUp max-w-md mx-auto" style={{ animationDelay: "0.9s", opacity: 0 }}>
            For the most amazing girl in the world ✨
          </p>

          {/* Scroll indicator */}
          <div className="animate-fadeIn pt-8" style={{ animationDelay: "2s", opacity: 0 }}>
            <a href="#story" className="inline-flex flex-col items-center text-pink-400 hover:text-pink-500 transition-colors">
              <span className="text-sm mb-2">Scroll down for your surprise</span>
              <span className="text-2xl animate-bounce">↓</span>
            </a>
          </div>
        </div>

        {/* Decorative hearts */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
          {["💗", "💖", "💕", "💝", "💗"].map((h, i) => (
            <span
              key={i}
              className="text-2xl opacity-40"
              style={{ animation: `float 3s ease-in-out infinite ${i * 0.3}s` }}
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Story Section - Message Cards */}
      <Section id="story" className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center gradient-text mb-12">
            Let me tell you something... 💭
          </h2>

          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`
                    max-w-sm p-5 rounded-2xl shadow-lg card-glow
                    ${i % 2 === 0
                      ? "bg-white/80 backdrop-blur-sm rounded-bl-none"
                      : "bg-gradient-to-br from-pink-100 to-rose-100 rounded-br-none"
                    }
                    transform transition-all duration-500
                  `}
                  style={{
                    animation: `${i % 2 === 0 ? "slideInLeft" : "slideInRight"} 0.8s ease-out forwards`,
                    animationDelay: `${i * 0.15}s`,
                    opacity: 0,
                  }}
                >
                  <p className="text-gray-700 text-lg leading-relaxed">{msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Apology Section */}
      <Section id="apology" className="py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl card-glow relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-4 right-4 text-4xl opacity-10">📚</div>
            <div className="absolute bottom-4 left-4 text-4xl opacity-10">💻</div>

            <span className="text-6xl inline-block mb-6 animate-wiggle">😔</span>

            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              My Apology
            </h2>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                I know I should have been the first one to wish you on Teddy Day...
                but I got so caught up with{" "}
                <span className="font-semibold text-amber-600">college projects</span> and{" "}
                <span className="font-semibold text-blue-600">academic stuff</span>{" "}
                that I completely lost track 😞
              </p>
              <p>
                But no amount of assignments or deadlines is more important than making you feel special.
                You deserve the world, and I'm sorry I couldn't even give you a simple wish on time. 💔
              </p>
              <p className="text-pink-500 font-medium text-xl pt-2">
                So here I am, making it up to you... with this! 🧸💕
              </p>
            </div>

            {/* Decorative line */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300"></div>
              <span className="text-pink-400">💝</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300"></div>
            </div>
          </div>
        </div>
      </Section>

      {/* Interactive Teddy Hug Section */}
      <Section id="hug" className="py-20 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-gradient-to-br from-amber-50 to-pink-50 rounded-3xl p-8 md:p-12 shadow-xl card-glow">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Virtual Teddy Hugs 🤗
            </h2>
            <p className="text-gray-500 mb-8">Tap the teddy to send me a hug!</p>

            <button
              onClick={handleHug}
              className={`text-8xl md:text-9xl inline-block cursor-pointer transition-all duration-300 hover:scale-110 active:scale-125 ${
                hugCount > 0 ? "animate-pulse-soft" : ""
              }`}
              style={hugCount > 0 ? { animation: "hugAnimation 0.6s ease-in-out" } : {}}
              aria-label="Send a hug"
            >
              🧸
            </button>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-center gap-2">
                <span className="text-4xl font-bold text-pink-500">{hugCount}</span>
                <span className="text-gray-500 text-lg">hugs sent!</span>
              </div>

              {hugCount > 0 && (
                <p className="text-pink-400 text-lg animate-bounceIn font-medium">
                  {hugMessages[Math.min(hugCount - 1, hugMessages.length - 1)]}
                </p>
              )}

              {/* Hug counter bar */}
              <div className="w-full bg-pink-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-400 to-rose-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(hugCount * 10, 100)}%` }}
                ></div>
              </div>
              {hugCount >= 10 && (
                <p className="text-rose-500 font-bold text-xl animate-bounceIn">
                  🎉 Maximum love reached! You're amazing! 🎉
                </p>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* Slideshow love notes */}
      <Section id="notes" className="py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-10">
            Love Notes For You 💌
          </h2>

          <div className="relative">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-xl card-glow min-h-[200px] flex items-center justify-center">
              <div className="space-y-4" key={currentPage}>
                {currentPage === 0 && (
                  <div className="animate-fadeIn space-y-3">
                    <span className="text-5xl">🌹</span>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      You are the most beautiful thing that has ever happened to me.
                      Every moment with you feels like a dream I never want to wake up from.
                    </p>
                  </div>
                )}
                {currentPage === 1 && (
                  <div className="animate-fadeIn space-y-3">
                    <span className="text-5xl">🌙</span>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Even when I'm buried under assignments and deadlines,
                      you're always on my mind. You make everything worth it. 💕
                    </p>
                  </div>
                )}
                {currentPage === 2 && (
                  <div className="animate-fadeIn space-y-3">
                    <span className="text-5xl">🧸</span>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      I wish I could be your teddy bear — always by your side,
                      always ready for a hug, and always making you smile. 🤗
                    </p>
                  </div>
                )}
                {currentPage === 3 && (
                  <div className="animate-fadeIn space-y-3">
                    <span className="text-5xl">💖</span>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      I promise to never let academics come between us and our special moments again.
                      You'll always be my priority, my love! 🥰
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                onClick={() => setCurrentPage((p) => (p > 0 ? p - 1 : 3))}
                className="text-pink-400 hover:text-pink-600 text-2xl transition-colors"
                aria-label="Previous"
              >
                ←
              </button>
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentPage === i
                      ? "bg-pink-500 w-8"
                      : "bg-pink-200 hover:bg-pink-300"
                  }`}
                  aria-label={`Page ${i + 1}`}
                />
              ))}
              <button
                onClick={() => setCurrentPage((p) => (p < 3 ? p + 1 : 0))}
                className="text-pink-400 hover:text-pink-600 text-2xl transition-colors"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Forgiveness Question */}
      <Section id="forgive" className="py-20 px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-gradient-to-br from-pink-100/80 to-rose-100/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl card-glow">
            {!accepted ? (
              <>
                <span className="text-7xl inline-block animate-pulse-soft mb-6">🥺</span>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  Will you forgive me?
                </h2>
                <p className="text-gray-600 text-lg mb-8">
                  I promise I'll make it up to you with real teddy bear hugs! 🧸
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
                  <button
                    onClick={handleAccept}
                    className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300 hover:from-pink-600 hover:to-rose-600"
                  >
                    Yes, of course! 💕
                  </button>
                  <button
                    onMouseEnter={moveNoButton}
                    onClick={moveNoButton}
                    className="px-10 py-4 bg-gray-200 text-gray-500 text-xl font-bold rounded-full transition-all duration-300"
                    style={{
                      transform: noMoved ? `translate(${noButtonPos.x}px, ${noButtonPos.y}px)` : "none",
                      position: noMoved ? "relative" : "relative",
                    }}
                  >
                    No 😤
                  </button>
                </div>
                {noMoved && (
                  <p className="text-pink-400 text-sm mt-4 animate-fadeIn">
                    Hehe, that button is too shy to be clicked! 😜
                  </p>
                )}
              </>
            ) : (
              <div className="animate-bounceIn space-y-6">
                <span className="text-8xl inline-block">🥰</span>
                <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                  Yaaay! Thank you! 🎉
                </h2>
                <p className="text-xl text-gray-600">
                  You're the best girlfriend ever! I love you so much! 💗
                </p>
                <div className="flex justify-center gap-2 text-4xl">
                  {["🧸", "💕", "🤗", "💖", "🧸"].map((e, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{ animation: `bounceIn 0.5s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Teddy Promise Section */}
      <Section id="promise" className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-10">
            My Teddy Day Promises 🤞
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { emoji: "📱", text: "I'll never miss wishing you on special days again!" },
              { emoji: "💕", text: "I'll always make time for you, no matter how busy I am!" },
              { emoji: "🌟", text: "I'll be your personal teddy bear forever & always!" },
            ].map((promise, i) => (
              <div
                key={i}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg card-glow hover:scale-105 transform transition-all duration-300 hover:shadow-xl"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${i * 0.15}s forwards`,
                  opacity: 0,
                }}
              >
                <span className="text-4xl mb-3 inline-block">{promise.emoji}</span>
                <p className="text-gray-700 text-lg">{promise.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-xl mx-auto text-center space-y-8">
          <div className="relative inline-block">
            <span className="text-9xl inline-block animate-float">🧸</span>
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl animate-pulse-soft">❤️</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold gradient-text text-shadow-glow">
            I Love You! 💝
          </h2>

          <p className="text-xl text-gray-600 leading-relaxed max-w-md mx-auto">
            You mean the world to me. Happy (belated) Teddy Day, baby!
            Here's a lifetime of virtual teddy hugs until I can give you real ones! 🤗🧸
          </p>

          <div className="flex justify-center gap-3 text-3xl pt-4">
            {["💕", "🧸", "💖", "🧸", "💕"].map((e, i) => (
              <span
                key={i}
                className="inline-block animate-float"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                {e}
              </span>
            ))}
          </div>

          <div className="pt-8">
            <p className="text-pink-400 text-lg italic">
              ~ From your sorry (but loving, paglu) boyfriend 🥺💕
            </p>
          </div>
        </div>

        {/* Bottom hearts decoration */}
        <div className="flex justify-center gap-2 mt-16">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="text-xl opacity-30"
              style={{ animation: `float 3s ease-in-out infinite ${i * 0.2}s` }}
            >
              {i % 2 === 0 ? "💗" : "🧸"}
            </span>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-gradient-to-t from-pink-100/50 to-transparent">
        <p className="text-pink-400/60 text-sm">
          Made with 💕 just for you | Happy Teddy Day 2025 🧸
        </p>
      </footer>
    </div>
  );
}

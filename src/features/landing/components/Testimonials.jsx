import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import api from '@shared/api/axios';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const testimonialRef = useRef(null);
  const testimonialCardsRef = useRef([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/learner/landing/testimonials');
        if (res.data?.data) setTestimonials(res.data.data);
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = testimonialCardsRef.current.filter(Boolean);
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: testimonialRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, testimonialRef);
    return () => ctx.revert();
  }, [testimonials]);

  return (
    <section id="testimonials" ref={testimonialRef} className="py-20 sm:py-28 px-5 sm:px-8 lg:px-16 bg-white">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mb-4 font-raleway">
          Loved by educators, students, and families
        </h2>
        <p className="text-lg text-slate-500 max-w-xl mx-auto font-cantarell">
          Real stories from real schools using EduFlow every day.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, idx) => (
          <div
            key={t._id || idx}
            ref={(el) => (testimonialCardsRef.current[idx] = el)}
            className="testimonial-card gsap-stagger"
          >
            <p className="text-sm text-slate-600 leading-relaxed mb-6 relative z-10 font-cantarell">
              &ldquo;{t.message || t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3 relative z-10">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white font-cantarell"
                style={{ backgroundColor: t.color || '#4F92FF' }}
              >
                {t.avatar || (t.name ? t.name.charAt(0) : '?')}
              </div>
              <div>
                <p className="font-bold text-navy text-sm font-raleway">{t.name}</p>
                <p className="text-xs text-slate-400 font-cantarell">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

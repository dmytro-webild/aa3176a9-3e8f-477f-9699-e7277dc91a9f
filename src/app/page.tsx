"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, CheckCircle, HelpCircle, Instagram, Mail, Sparkles, Target, TrendingUp, Users, Youtube, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="medium"
      background="floatingGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="EliteEcomMentor"
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Results", id: "results" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Build, Scale, and Dominate Your Online Business."
          description="Join successful entrepreneurs who are launching and scaling profitable online stores with EliteEcomMentor. Get proven systems, expert guidance, and the support you need to succeed in ecommerce."
          tag="Proven Results"
          tagIcon={Sparkles}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Start Your Journey", href: "#contact" },
            { text: "Book a Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-vector/user-panel-dashboard-template_23-2148371011.jpg"
          imageAlt="luxury ecommerce dashboard modern professional"
          showDimOverlay={true}
          showBlur={true}
          ariaLabel="Hero section - EliteEcomMentor"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Elite Ecommerce Mentorship for Ambitious Entrepreneurs"
          description="We're dedicated to helping entrepreneurs succeed in the ecommerce space. With years of experience and proven methodologies, we guide beginners and established sellers through every stage of building a profitable online business."
          tag="Our Mission"
          tagIcon={Target}
          tagAnimation="blur-reveal"
          bulletPoints={[
            {
              title: "Expert Guidance",              description: "Professional mentors with proven track records help you avoid costly mistakes and accelerate your success.",              icon: CheckCircle
            },
            {
              title: "Proven Systems",              description: "Leverage battle-tested strategies and frameworks that have helped hundreds of entrepreneurs build six-figure businesses.",              icon: Zap
            },
            {
              title: "Step-by-Step Support",              description: "From store setup to scaling, we provide honest, personalized guidance every step of your journey.",              icon: Users
            },
            {
              title: "Results-Driven Approach",              description: "Our focus is on measurable results and sustainable growth for your online business.",              icon: TrendingUp
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/colleagues-working-together-project_23-2149286114.jpg"
          imageAlt="professional team mentoring ecommerce coaching"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Learn More", href: "#services" }
          ]}
          buttonAnimation="blur-reveal"
          ariaLabel="About EliteEcomMentor"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNine
          title="Our Premium Services"
          description="Comprehensive ecommerce solutions designed to accelerate your business growth from launch to scaling."
          tag="Services"
          tagIcon={Zap}
          tagAnimation="blur-reveal"
          features={[
            {
              id: 1,
              title: "Store Setup & Launch",              description: "Complete ecommerce store creation from design to launch. We handle everything so you can focus on growing your business.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-vector/fashion-sale-landing-page_23-2148577612.jpg?_wi=1", imageAlt: "ecommerce store setup shopify design" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-vector/fashion-sale-landing-page_23-2148577612.jpg?_wi=2", imageAlt: "ecommerce store setup shopify design" }
            },
            {
              id: 2,
              title: "Mentorship & Coaching",              description: "Step-by-step guidance with experienced mentors. One-on-one support to help beginners build successful stores with confidence.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/pregnant-recruiter-reviewing-cv-resume_482257-120975.jpg?_wi=1", imageAlt: "business mentor coaching entrepreneur success" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/pregnant-recruiter-reviewing-cv-resume_482257-120975.jpg?_wi=2", imageAlt: "business mentor coaching entrepreneur success" }
            },
            {
              id: 3,
              title: "Winning Product Research",              description: "Data-driven strategies to find profitable products. We teach you the frameworks successful entrepreneurs use to identify winners.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/data-information-analytics-perfomance-concept_53876-167154.jpg?_wi=1", imageAlt: "market research data analysis business intelligence" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/data-information-analytics-perfomance-concept_53876-167154.jpg?_wi=2", imageAlt: "market research data analysis business intelligence" }
            },
            {
              id: 4,
              title: "Marketing & Scaling",              description: "Advanced marketing techniques to grow revenue and automate sales. Learn proven tactics used by top-performing stores.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/woman-secretary-office-pushes-trolley-filled-with-paperwork_482257-130645.jpg?_wi=1", imageAlt: "digital marketing strategy social media growth" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/woman-secretary-office-pushes-trolley-filled-with-paperwork_482257-130645.jpg?_wi=2", imageAlt: "digital marketing strategy social media growth" }
            }
          ]}
          showStepNumbers={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "Explore Services", href: "#contact" }
          ]}
          buttonAnimation="blur-reveal"
          ariaLabel="EliteEcomMentor services"
        />
      </div>

      <div id="results" data-section="results">
        <MetricCardSeven
          title="Results Our Clients Achieve"
          description="Real outcomes from entrepreneurs who trusted us with their ecommerce journey."
          tag="Success Stories"
          tagIcon={Award}
          tagAnimation="blur-reveal"
          metrics={[
            {
              id: "1",              value: "500+",              title: "Successful Entrepreneurs",              items: [
                "Launched profitable stores",                "Scaled to six-figures",                "Built sustainable businesses"
              ]
            },
            {
              id: "2",              value: "30 Days",              title: "Average Store Launch",              items: [
                "From concept to live",                "Streamlined onboarding",                "Full support provided"
              ]
            },
            {
              id: "3",              value: "2-3x",              title: "Revenue Growth",              items: [
                "Within first 90 days",                "Using proven strategies",                "With expert guidance"
              ]
            },
            {
              id: "4",              value: "24/7",              title: "Client Support",              items: [
                "Always available",                "Expert mentors",                "Rapid response"
              ]
            }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Join Our Success Stories", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="EliteEcomMentor results and metrics"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Great work, would recommend for anyone who is trying to get their clothing store up and running or any other type of store. The team at EliteEcomMentor made the entire process smooth and straightforward."
          rating={5}
          author="Sarah Johnson"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/woman-man-working-together_23-2148826494.jpg", alt: "Sarah Johnson" },
            { src: "http://img.b2bpic.net/free-photo/young-businessman-reading-text-message-cell-phone-while-feeling-angry-about-losing-his-job-office_637285-6357.jpg", alt: "Michael Chen" },
            { src: "http://img.b2bpic.net/free-photo/she-is-focused-success-fashion-world_329181-14316.jpg", alt: "Emily Rodriguez" },
            { src: "http://img.b2bpic.net/free-photo/crazy-hippie-man-happy-expression_1194-3972.jpg", alt: "David Kim" }
          ]}
          ratingAnimation="blur-reveal"
          avatarsAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="Client testimonial - Sarah Johnson"
        />
      </div>

      <div id="testimonials-2" data-section="testimonials-2">
        <TestimonialCardFifteen
          testimonial="Amazing work, love the outcome of the work. EliteEcomMentor delivered exactly what they promised and helped me launch my store faster than I expected. Highly professional!"
          rating={5}
          author="Michael Chen"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/mature-man-sitting-his-desk_23-2148465266.jpg", alt: "Client 5" },
            { src: "http://img.b2bpic.net/free-photo/crazy-businessman-worried-expression_1194-3826.jpg", alt: "Client 6" },
            { src: "http://img.b2bpic.net/free-photo/young-businessman-reading-text-message-cell-phone-while-feeling-angry-about-losing-his-job-office_637285-6357.jpg", alt: "Client 2" },
            { src: "http://img.b2bpic.net/free-photo/she-is-focused-success-fashion-world_329181-14316.jpg", alt: "Client 3" }
          ]}
          ratingAnimation="blur-reveal"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Client testimonial - Michael Chen"
        />
      </div>

      <div id="testimonials-3" data-section="testimonials-3">
        <TestimonialCardFifteen
          testimonial="It was one of my best experiences in terms of working with this team. We had great conversations and a very polite service. Very creatively done, and I'm very happy. Moreover, it was honest support for me as a beginner. Great work, thank you."
          rating={5}
          author="Emily Rodriguez"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/crazy-hippie-man-happy-expression_1194-3972.jpg", alt: "Client 4" },
            { src: "http://img.b2bpic.net/free-photo/woman-man-working-together_23-2148826494.jpg", alt: "Client 1" },
            { src: "http://img.b2bpic.net/free-photo/mature-man-sitting-his-desk_23-2148465266.jpg", alt: "Client 5" },
            { src: "http://img.b2bpic.net/free-photo/crazy-businessman-worried-expression_1194-3826.jpg", alt: "Client 6" }
          ]}
          ratingAnimation="blur-reveal"
          avatarsAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="Client testimonial - Emily Rodriguez"
        />
      </div>

      <div id="cta" data-section="cta">
        <ContactCTA
          tag="Limited Spots Available"
          tagIcon={Zap}
          tagAnimation="blur-reveal"
          title="Ready to Start Your Online Business?"
          description="Join entrepreneurs who are building profitable stores with our proven systems and expert guidance. Limited consultation spots available each month."
          buttons={[
            { text: "Get Started Today", href: "mailto:contact@eliteecommentor.com" },
            { text: "Book Consultation", href: "mailto:contact@eliteecommentor.com" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          ariaLabel="Call to action - Book consultation"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Get answers to common questions about EliteEcomMentor services and how we help entrepreneurs succeed."
          tag="FAQ"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          faqs={[
            {
              id: "1",              title: "Do I need experience to start?",              content: "No, beginners are welcome. We guide you through every step of the process, explaining everything from store setup to marketing strategies. Many of our most successful clients started with zero ecommerce experience. Our mentors break down complex concepts into easy-to-follow systems."
            },
            {
              id: "2",              title: "How long does it take to launch a store?",              content: "Most clients can launch within 2-4 weeks depending on the service chosen. Our streamlined process handles the technical setup, design, and optimization so you can go live quickly. The exact timeline depends on your specific needs and how quickly you provide necessary information."
            },
            {
              id: "3",              title: "Do you provide ongoing support?",              content: "Yes, absolutely. We guide you through every stage of the process - from initial strategy through launch and scaling. Our mentors remain available for consultation as you grow your business. This ongoing support ensures long-term success and helps you adapt to market changes."
            },
            {
              id: "4",              title: "Is this suitable for beginners?",              content: "Yes, many of our clients start with zero experience. We've designed our systems specifically for beginners while also serving experienced sellers looking to scale. Our mentors meet you where you are and provide personalized guidance based on your skill level and business goals."
            },
            {
              id: "5",              title: "What makes your approach different?",              content: "We combine hands-on mentorship with proven systems and real-world experience. Our focus is on honest support, practical strategies, and sustainable growth rather than quick fixes. We invest in your success because your wins are our wins."
            },
            {
              id: "6",              title: "How much does it cost?",              content: "Pricing varies based on the services you choose. We offer packages for every budget, from basic store setup to comprehensive mentorship programs. Contact us for a consultation to discuss options that fit your needs and business goals."
            }
          ]}
          faqsAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Schedule Consultation", href: "mailto:contact@eliteecommentor.com" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Frequently asked questions"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="EliteEcomMentor"
          copyrightText="© 2025 EliteEcomMentor. All rights reserved."
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Youtube, href: "https://youtube.com", ariaLabel: "YouTube" },
            { icon: Mail, href: "mailto:contact@eliteecommentor.com", ariaLabel: "Email" }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}
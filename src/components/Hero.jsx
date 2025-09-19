import React, { useState, useEffect } from 'react';
import Button from './Button';
import './Hero.css';

const Hero = () => {
  const [backgroundMedia, setBackgroundMedia] = useState({
    type: 'gradient', // 'video', 'image', or 'gradient'
    src: null,
    loaded: false
  });

  useEffect(() => {
    // Check for video first
    const checkVideo = async () => {
      try {
        const videoResponse = await fetch('/videos/v1.mp4');
        if (videoResponse.ok) {
          setBackgroundMedia({
            type: 'video',
            src: '/videos/v1.mp4',
            loaded: true
          });
          return;
        }
      } catch (error) {
        console.log('Video not found, checking for image...');
      }

      // If video not found, check for image
      try {
        const imageResponse = await fetch('/images/hero-background.jpg');
        if (imageResponse.ok) {
          setBackgroundMedia({
            type: 'image',
            src: '/images/hero-background.jpg',
            loaded: true
          });
          return;
        }
      } catch (error) {
        console.log('Image not found, using gradient fallback');
      }

      // Fallback to gradient
      setBackgroundMedia({
        type: 'gradient',
        src: null,
        loaded: true
      });
    };

    checkVideo();
  }, []);

  const renderBackgroundMedia = () => {
    if (!backgroundMedia.loaded) return null;

    switch (backgroundMedia.type) {
      case 'video':
        return (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="hero-background-video"
            onError={() => {
              console.log('Video failed to load, falling back to gradient');
              setBackgroundMedia({ type: 'gradient', src: null, loaded: true });
            }}
          >
            <source src={backgroundMedia.src} type="video/mp4" />
            <source src="/videos/v1.webm" type="video/webm" />
          </video>
        );
      case 'image':
        return (
          <div 
            className="hero-background-image"
            style={{ backgroundImage: `url(${backgroundMedia.src})` }}
            onError={() => {
              console.log('Image failed to load, falling back to gradient');
              setBackgroundMedia({ type: 'gradient', src: null, loaded: true });
            }}
          />
        );
      case 'gradient':
      default:
        return <div className="hero-background-gradient" />;
    }
  };

  return (
    <section className="hero">
      {renderBackgroundMedia()}
      <div className="container">
        <div className="hero-content">
          {/* Left side - Text Content */}
          <div className="hero-text">
            <h1 className="hero-title">
              Transform Your Business
              <br />
              <span className="highlight">with AI-Powered Solutions</span>
            </h1>
            
            <p className="hero-description">
              Unlock the potential of artificial intelligence with our easy-to-use, 
              scalable AI-powered platform designed for businesses of all sizes.
            </p>
            
            <div className="hero-buttons">
              <Button 
                variant="primary"
                rightIcon={
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3L11 3M11 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                }
              >
                Get Started
              </Button>
              
              <Button 
                variant="glass"
                rightIcon={
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3L11 3M11 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                }
              >
                Learn More
              </Button>
            </div>
          </div>
          
          {/* Right side - AI Figure */}
          <div className="hero-visual">
            <div className="ai-figure">
              {/* Main AI Avatar - Profile View */}
              <div className="ai-avatar">
                <div className="avatar-base">
                  <svg width="400" height="500" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Flowing Hair - Back */}
                    <path d="M120 80 Q80 60 60 100 Q70 140 90 180 Q110 220 130 260 Q140 280 150 300 Q160 320 180 340 Q200 360 220 380 Q240 400 260 420" 
                          stroke="url(#hairGradient)" strokeWidth="3" fill="none" opacity="0.6"/>
                    <path d="M140 70 Q100 50 80 90 Q90 130 110 170 Q130 210 150 250 Q160 270 170 290 Q180 310 200 330 Q220 350 240 370" 
                          stroke="url(#hairGradient)" strokeWidth="2" fill="none" opacity="0.5"/>
                    <path d="M160 60 Q120 40 100 80 Q110 120 130 160 Q150 200 170 240 Q180 260 190 280 Q200 300 220 320 Q240 340 260 360" 
                          stroke="url(#hairGradient)" strokeWidth="2" fill="none" opacity="0.4"/>
                    
                    {/* Head Profile */}
                    <path d="M180 90 Q220 85 240 110 Q250 130 245 150 Q240 170 230 185 Q220 200 200 210 Q180 215 170 200 Q165 185 170 170 Q175 150 180 130 Q182 110 180 90Z" 
                          fill="url(#faceGradient)" opacity="0.8"/>
                    
                    {/* Neck */}
                    <path d="M200 210 Q205 230 210 250 Q215 270 220 290" 
                          stroke="url(#neckGradient)" strokeWidth="15" opacity="0.7"/>
                    
                    {/* Flowing Hair - Front */}
                    <path d="M180 90 Q160 70 140 90 Q130 110 140 130 Q150 150 170 170 Q180 180 185 190" 
                          stroke="url(#hairGradient)" strokeWidth="4" fill="none" opacity="0.7"/>
                    <path d="M185 85 Q165 65 145 85 Q135 105 145 125 Q155 145 175 165" 
                          stroke="url(#hairGradient)" strokeWidth="3" fill="none" opacity="0.6"/>
                    
                    {/* More Flowing Hair Strands */}
                    <path d="M200 80 Q180 60 160 80 Q150 100 160 120 Q170 140 190 160 Q210 180 230 200 Q250 220 270 240 Q290 260 310 280 Q330 300 350 320" 
                          stroke="url(#hairGradient)" strokeWidth="2" fill="none" opacity="0.5"/>
                    <path d="M220 75 Q200 55 180 75 Q170 95 180 115 Q190 135 210 155 Q230 175 250 195 Q270 215 290 235 Q310 255 330 275" 
                          stroke="url(#hairGradient)" strokeWidth="2" fill="none" opacity="0.4"/>
                    
                    {/* Shoulder/Body */}
                    <ellipse cx="200" cy="320" rx="60" ry="80" fill="url(#bodyGradient)" opacity="0.6"/>
                    
                    {/* Neural Network Overlay */}
                    <g className="neural-network" opacity="0.4">
                      <circle cx="160" cy="120" r="2" fill="white"/>
                      <circle cx="200" cy="140" r="2" fill="white"/>
                      <circle cx="240" cy="160" r="2" fill="white"/>
                      <circle cx="180" cy="180" r="2" fill="white"/>
                      <circle cx="220" cy="200" r="2" fill="white"/>
                      <line x1="160" y1="120" x2="200" y2="140" stroke="white" strokeWidth="1" opacity="0.3"/>
                      <line x1="200" y1="140" x2="240" y2="160" stroke="white" strokeWidth="1" opacity="0.3"/>
                      <line x1="180" y1="180" x2="220" y2="200" stroke="white" strokeWidth="1" opacity="0.3"/>
                    </g>
                    
                    {/* Gradients */}
                    <defs>
                      <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.4)"/>
                        <stop offset="100%" stopColor="rgba(255,255,255,0.1)"/>
                      </linearGradient>
                      <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.3)"/>
                        <stop offset="100%" stopColor="rgba(255,255,255,0.05)"/>
                      </linearGradient>
                      <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.8)"/>
                        <stop offset="50%" stopColor="rgba(255,255,255,0.4)"/>
                        <stop offset="100%" stopColor="rgba(255,255,255,0.1)"/>
                      </linearGradient>
                      <linearGradient id="neckGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.3)"/>
                        <stop offset="100%" stopColor="rgba(255,255,255,0.1)"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating UI Elements - Moved outside to appear above everything */}
        <div className="floating-elements">
          <div className="floating-card floating card-1">
            <div className="card-icon">
              <div className="icon-circle">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 13L6 9L10 11L14 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 7V10M14 7H11" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="2" cy="13" r="1" fill="currentColor"/>
                  <circle cx="6" cy="9" r="1" fill="currentColor"/>
                  <circle cx="10" cy="11" r="1" fill="currentColor"/>
                  <circle cx="14" cy="7" r="1" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <span>Enhance Productivity</span>
          </div>
          
          <div className="floating-card floating card-2">
            <div className="card-icon-circle">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <circle cx="8" cy="8" r="2" fill="currentColor"/>
              </svg>
            </div>
            <span>Data Driven Insight</span>
            <div className="search-icon-circle">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="m9 9 3 3" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
    </section>
  );
};

export default Hero;

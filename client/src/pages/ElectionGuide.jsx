import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle2, Info, UserPlus, Fingerprint, Box, FileCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const steps = [
  {
    title: "Registration",
    icon: <UserPlus size={32} />,
    description: "Ensure you are registered in the electoral roll. You can check your status on the official election commission portal.",
    details: ["Valid ID proof required", "Address verification", "Age 18+ requirement"]
  },
  {
    title: "Verification",
    icon: <FileCheck size={32} />,
    description: "On election day, carry your Voter ID (EPIC card) or any other government-approved ID to the polling station.",
    details: ["Aadhaar Card", "PAN Card", "Driving License"]
  },
  {
    title: "Authentication",
    icon: <Fingerprint size={32} />,
    description: "The polling officer will verify your identity, apply indelible ink on your finger, and take your signature.",
    details: ["Identity matching", "Indelible ink application", "Signature in register"]
  },
  {
    title: "Casting Vote",
    icon: <Box size={32} />,
    description: "Enter the voting compartment, press the button next to your candidate on the EVM. Wait for the beep.",
    details: ["EVM selection", "VVPAT verification", "Wait for final beep"]
  }
];

const ElectionGuide = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useTranslation();

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 className="gradient-text" style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>
        Step-by-Step Election Process
      </h2>

      {/* Progress Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4rem', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.1)', transform: 'translateY(-50%)', zIndex: 0 }} />
        <motion.div 
          style={{ position: 'absolute', top: '50%', left: 0, height: '2px', background: 'var(--secondary)', transform: 'translateY(-50%)', zIndex: 1 }}
          animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
        />
        {steps.map((step, index) => (
          <div 
            key={index} 
            onClick={() => setActiveStep(index)}
            style={{ 
              zIndex: 2, 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: index <= activeStep ? 'var(--secondary)' : 'var(--bg-dark)',
              border: `2px solid ${index <= activeStep ? 'var(--secondary)' : 'rgba(255,255,255,0.2)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            {index < activeStep ? <CheckCircle2 size={24} color="var(--bg-dark)" /> : <span style={{ fontWeight: 'bold' }}>{index + 1}</span>}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card"
          style={{ padding: '3rem' }}
        >
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <div style={{ padding: '1.5rem', borderRadius: '20px', background: 'rgba(212, 175, 55, 0.1)', color: 'var(--secondary)' }}>
              {steps[activeStep].icon}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{steps[activeStep].title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                {steps[activeStep].description}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {steps[activeStep].details.map((detail, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)' }}>
                    <Info size={16} color="var(--secondary)" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button 
          className="premium-btn" 
          disabled={activeStep === 0}
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          style={{ opacity: activeStep === 0 ? 0.5 : 1 }}
        >
          <ChevronLeft size={20} /> Previous
        </button>
        <button 
          className="premium-btn secondary"
          disabled={activeStep === steps.length - 1}
          onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
          style={{ opacity: activeStep === steps.length - 1 ? 0.5 : 1 }}
        >
          Next <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ElectionGuide;

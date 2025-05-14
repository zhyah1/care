
'use client';

import { useState, type ReactNode } from 'react';
import ChatWindow from '@/components/ChatWindow';
import { MessageSquare, Thermometer, HeartPulse, Wind, Gauge, Percent, Smile, Droplet } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface VitalStepProps {
  onNext: (value: string) => void;
  onSkip?: () => void;
}

interface VitalInfo {
  id: string;
  label: string;
  icon: React.ElementType;
  component: React.FC<VitalStepProps>;
  unit?: string;
  placeholder?: string;
  options?: { label: string; value: string }[];
  description?: string;
}

const BodyTemperatureStep: React.FC<VitalStepProps> = ({ onNext, onSkip }) => {
  const options = [
    { label: "Normal (97-99°F / 36.1-37.2°C)", value: "Normal (97-99°F / 36.1-37.2°C)" },
    { label: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)", value: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)" },
    { label: "Fever (100.4-102.9°F / 38-39.4°C)", value: "Fever (100.4-102.9°F / 38-39.4°C)" },
    { label: "High Fever (>103°F / >39.4°C)", value: "High Fever (>103°F / >39.4°C)" },
    { label: "Low (<97°F / <36.1°C)", value: "Low (<97°F / <36.1°C)" },
  ];
  return (
    <div className="space-y-4">
      {options.map(option => (
        <Button key={option.value} onClick={() => onNext(option.value)} variant="outline" className="w-full justify-start text-left h-auto py-3">
          {option.label}
        </Button>
      ))}
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>}
    </div>
  );
};

const TextVitalStep: React.FC<VitalStepProps & { placeholder?: string, unit?: string }> = ({ onNext, onSkip, placeholder, unit }) => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input 
          type="text" 
          value={value} 
          onChange={(e) => setValue(e.target.value)} 
          placeholder={placeholder || "Enter value"} 
          className="flex-1"
        />
        {unit && <span className="text-muted-foreground">{unit}</span>}
      </div>
      <div className="flex gap-2 mt-4">
        <Button onClick={() => onNext(value.trim() ? `${value.trim()} ${unit || ''}`.trim() : 'Not provided')} className="flex-1" disabled={!value.trim()}>Next</Button>
        {onSkip && <Button onClick={onSkip} variant="outline" className="flex-1">Skip</Button>}
      </div>
    </div>
  );
};


const PainLevelStep: React.FC<VitalStepProps> = ({ onNext, onSkip }) => {
  const options = [
    { label: "1 - No pain", value: "1 (No pain)" },
    { label: "2 - Mild pain", value: "2 (Mild pain)" },
    { label: "3 - Moderate pain", value: "3 (Moderate pain)" },
    { label: "4 - Severe pain", value: "4 (Severe pain)" },
    { label: "5 - Very severe pain", value: "5 (Very severe pain)" },
  ];
  return (
    <div className="space-y-4">
      {options.map(option => (
        <Button key={option.value} onClick={() => onNext(option.value)} variant="outline" className="w-full justify-start text-left h-auto py-3">
          {option.label}
        </Button>
      ))}
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>}
    </div>
  );
};

const VITAL_STEPS: VitalInfo[] = [
  { id: 'temperature', label: 'Body Temperature', icon: Thermometer, component: BodyTemperatureStep, description: "Please select your current body temperature range." },
  { id: 'heartRate', label: 'Heart Rate (Pulse)', icon: HeartPulse, component: TextVitalStep, unit: 'bpm', placeholder: 'e.g., 70', description: "Enter your current heart rate in beats per minute." },
  { id: 'respiratoryRate', label: 'Respiratory Rate', icon: Wind, component: TextVitalStep, unit: 'breaths/min', placeholder: 'e.g., 16', description: "Enter your current respiratory rate in breaths per minute." },
  { id: 'bloodPressure', label: 'Blood Pressure', icon: Gauge, component: TextVitalStep, unit: 'mmHg', placeholder: 'e.g., 120/80', description: "Enter your current blood pressure (Systolic/Diastolic)." },
  { id: 'oxygenSaturation', label: 'Oxygen Saturation', icon: Percent, component: TextVitalStep, unit: '%', placeholder: 'e.g., 98', description: "Enter your current oxygen saturation level (SpO2)." },
  { id: 'painLevel', label: 'Pain Level (1-5)', icon: Smile, component: PainLevelStep, description: "Please rate your current pain level on a scale of 1 to 5." },
  { id: 'bloodGlucose', label: 'Blood Glucose', icon: Droplet, component: TextVitalStep, unit: 'mg/dL', placeholder: 'e.g., 90 (or specify mmol/L)', description: "Enter your current blood glucose level. Specify units if not mg/dL." },
];

export default function ChatPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [vitalsData, setVitalsData] = useState<Record<string, string>>({});

  const handleVitalSubmit = (vitalId: string, value: string) => {
    setVitalsData(prev => ({ ...prev, [vitalId]: value }));
    setCurrentStep(prev => prev + 1);
  };
  
  const handleSkip = () => {
    const vitalId = VITAL_STEPS[currentStep].id;
    setVitalsData(prev => ({ ...prev, [vitalId]: 'Skipped' }));
    setCurrentStep(prev => prev + 1);
  };

  const formatVitalsContext = (): string => {
    let context = "Patient Vitals:\n";
    VITAL_STEPS.forEach(step => {
      if (vitalsData[step.id]) {
        context += `- ${step.label}: ${vitalsData[step.id]}\n`;
      }
    });
    return context.trim();
  };

  const ActiveStepComponent = VITAL_STEPS[currentStep]?.component;
  const activeStepInfo = VITAL_STEPS[currentStep];

  return (
    <div className={cn("flex flex-col", currentStep >= VITAL_STEPS.length ? "h-[calc(100vh-theme(spacing.14)-theme(spacing.12)-theme(spacing.2))]" : "min-h-[calc(100vh-theme(spacing.14)-theme(spacing.12)-theme(spacing.2))]")}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-primary" />
          AI Doctor Chat
        </h1>
      </div>

      {currentStep < VITAL_STEPS.length && activeStepInfo && ActiveStepComponent ? (
        <Card className="w-full max-w-lg mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <activeStepInfo.icon className="h-6 w-6 text-primary" />
              {activeStepInfo.label}
            </CardTitle>
            {activeStepInfo.description && <CardDescription>{activeStepInfo.description}</CardDescription>}
          </CardHeader>
          <CardContent>
            <ActiveStepComponent 
              onNext={(value) => handleVitalSubmit(activeStepInfo.id, value)} 
              onSkip={handleSkip}
              // Pass placeholder and unit for TextVitalStep
              {...(activeStepInfo.component === TextVitalStep && { 
                  placeholder: activeStepInfo.placeholder, 
                  unit: activeStepInfo.unit 
              })}
            />
          </CardContent>
           <CardFooter className="text-xs text-muted-foreground">
            Step {currentStep + 1} of {VITAL_STEPS.length}
          </CardFooter>
        </Card>
      ) : (
        <div className="flex-1 min-h-0"> {/* This div ensures ChatWindow can take up remaining space */}
          <ChatWindow initialPatientContext={formatVitalsContext()} />
        </div>
      )}
    </div>
  );
}

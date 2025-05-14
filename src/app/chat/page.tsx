
'use client';

import { useState, type ReactNode } from 'react';
import ChatWindow from '@/components/ChatWindow';
import { MessageSquare, Thermometer, HeartPulse, Wind, Gauge, Percent, Smile, Droplet, LocateFixed, UserCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface VitalStepProps {
  onNext: (value: string) => void;
  onSkip?: () => void;
  currentValue?: string | number;
}

interface PainStepProps extends VitalStepProps {
  setPainLevel: (level: string) => void;
}

interface GeneralPainLocationStepProps extends VitalStepProps {
  setGeneralPainLocation: (location: string, label: string) => void;
}

interface SpecificPainLocationStepProps extends VitalStepProps {
  generalLocationId: string;
  setSpecificPainLocation: (location: string, label: string) => void;
}


interface VitalInfo {
  id: string;
  label: string;
  icon: React.ElementType;
  component: React.FC<any>; // Using any for component props due to varying needs
  unit?: string;
  placeholder?: string;
  options?: { label: string; value: string }[];
  description?: string;
}

const GENERAL_PAIN_AREAS = [
  { id: 'head_face', label: 'Head / Face' },
  { id: 'neck', label: 'Neck' },
  { id: 'chest', label: 'Chest' },
  { id: 'abdomen', label: 'Abdomen' },
  { id: 'back', label: 'Back' },
  { id: 'left_arm', label: 'Left Arm' },
  { id: 'right_arm', label: 'Right Arm' },
  { id: 'left_leg', label: 'Left Leg' },
  { id: 'right_leg', label: 'Right Leg' },
  { id: 'pelvis_groin', label: 'Pelvis / Groin Area' },
  { id: 'general_body_ache', label: 'General Body Ache / Other' },
];

const SPECIFIC_PAIN_SUB_AREAS: Record<string, { id: string; label: string }[]> = {
  head_face: [
    { id: 'forehead', label: 'Forehead' },
    { id: 'left_eye_area', label: 'Left Eye Area' },
    { id: 'right_eye_area', label: 'Right Eye Area' },
    { id: 'nose_area', label: 'Nose Area' },
    { id: 'mouth_jaw_chin', label: 'Mouth / Jaw / Chin' },
    { id: 'left_cheek', label: 'Left Cheek' },
    { id: 'right_cheek', label: 'Right Cheek' },
    { id: 'left_ear_area', label: 'Left Ear Area' },
    { id: 'right_ear_area', label: 'Right Ear Area' },
    { id: 'scalp_top_head', label: 'Scalp / Top of Head' },
    { id: 'back_head', label: 'Back of Head' },
  ],
  neck: [
    { id: 'front_neck', label: 'Front of Neck / Throat' },
    { id: 'back_neck', label: 'Back of Neck' },
    { id: 'left_side_neck', label: 'Left Side of Neck' },
    { id: 'right_side_neck', label: 'Right Side of Neck' },
  ],
  chest: [
    { id: 'upper_chest', label: 'Upper Chest' },
    { id: 'lower_chest', label: 'Lower Chest' },
    { id: 'left_chest_ribs', label: 'Left Chest / Ribs' },
    { id: 'right_chest_ribs', label: 'Right Chest / Ribs' },
    { id: 'center_chest_sternum', label: 'Center Chest / Sternum' },
  ],
  abdomen: [
    { id: 'upper_abdomen', label: 'Upper Abdomen' },
    { id: 'lower_abdomen', label: 'Lower Abdomen' },
    { id: 'left_side_abdomen', label: 'Left Side Abdomen' },
    { id: 'right_side_abdomen', label: 'Right Side Abdomen' },
    { id: 'belly_button_area', label: 'Belly Button Area' },
  ],
  back: [
    { id: 'upper_back_shoulders', label: 'Upper Back / Shoulders' },
    { id: 'mid_back', label: 'Mid Back' },
    { id: 'lower_back', label: 'Lower Back' },
    { id: 'left_flank_back', label: 'Left Flank (Back)' },
    { id: 'right_flank_back', label: 'Right Flank (Back)' },
  ],
  left_arm: [
    { id: 'left_shoulder', label: 'Left Shoulder' },
    { id: 'left_upper_arm', label: 'Left Upper Arm' },
    { id: 'left_elbow', label: 'Left Elbow' },
    { id: 'left_forearm', label: 'Left Forearm' },
    { id: 'left_wrist', label: 'Left Wrist' },
    { id: 'left_hand_fingers', label: 'Left Hand / Fingers' },
  ],
  right_arm: [
    { id: 'right_shoulder', label: 'Right Shoulder' },
    { id: 'right_upper_arm', label: 'Right Upper Arm' },
    { id: 'right_elbow', label: 'Right Elbow' },
    { id: 'right_forearm', label: 'Right Forearm' },
    { id: 'right_wrist', label: 'Right Wrist' },
    { id: 'right_hand_fingers', label: 'Right Hand / Fingers' },
  ],
  left_leg: [
    { id: 'left_hip', label: 'Left Hip' },
    { id: 'left_thigh', label: 'Left Thigh' },
    { id: 'left_knee', label: 'Left Knee' },
    { id: 'left_shin_calf', label: 'Left Shin / Calf' },
    { id: 'left_ankle', label: 'Left Ankle' },
    { id: 'left_foot_toes', label: 'Left Foot / Toes' },
  ],
  right_leg: [
    { id: 'right_hip', label: 'Right Hip' },
    { id: 'right_thigh', label: 'Right Thigh' },
    { id: 'right_knee', label: 'Right Knee' },
    { id: 'right_shin_calf', label: 'Right Shin / Calf' },
    { id: 'right_ankle', label: 'Right Ankle' },
    { id: 'right_foot_toes', label: 'Right Foot / Toes' },
  ],
  pelvis_groin: [
    { id: 'pelvic_area_front', label: 'Pelvic Area (Front)' },
    { id: 'groin_inner_thigh', label: 'Groin / Inner Thigh' },
    { id: 'buttocks_coccyx', label: 'Buttocks / Coccyx' },
  ],
  general_body_ache: [], // No specific sub-locations for general ache
};


const BodyTemperatureStep: React.FC<VitalStepProps> = ({ onNext, onSkip }) => {
  const options = [
    { label: "Normal (97-99°F / 36.1-37.2°C)", value: "Normal (97-99°F / 36.1-37.2°C)" },
    { label: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)", value: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)" },
    { label: "Fever (100.4-102.9°F / 38-39.4°C)", value: "Fever (100.4-102.9°F / 38-39.4°C)" },
    { label: "High Fever (>103°F / >39.4°C)", value: "High Fever (>103°F / >39.4°C)" },
    { label: "Low (<97°F / <36.1°C)", value: "Low (<97°F / <36.1°C)" },
  ];
  return (
    <div className="space-y-3">
      {options.map(option => (
        <Button key={option.value} onClick={() => onNext(option.value)} variant="outline" className="w-full justify-start text-left h-auto py-3 text-sm md:text-base">
          {option.label}
        </Button>
      ))}
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>}
    </div>
  );
};

const TextVitalStep: React.FC<VitalStepProps & { placeholder?: string, unit?: string, inputType?: string }> = ({ onNext, onSkip, placeholder, unit, inputType = "text" }) => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input 
          type={inputType}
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


const PainLevelStepComponent: React.FC<PainStepProps> = ({ onNext, onSkip, setPainLevel }) => {
  const options = [
    { label: "1 - No pain", value: "1" },
    { label: "2 - Mild pain", value: "2" },
    { label: "3 - Moderate pain", value: "3" },
    { label: "4 - Severe pain", value: "4" },
    { label: "5 - Very severe pain", value: "5" },
  ];
  return (
    <div className="space-y-3">
      {options.map(option => (
        <Button 
          key={option.value} 
          onClick={() => {
            setPainLevel(option.label); // Store the full label "X - Description"
            onNext(option.value); // Pass only the numeric value for logic
          }} 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-3 text-sm md:text-base"
        >
          {option.label}
        </Button>
      ))}
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>}
    </div>
  );
};

const GeneralPainLocationStepComponent: React.FC<GeneralPainLocationStepProps> = ({ onNext, onSkip, setGeneralPainLocation }) => {
  return (
    <div className="space-y-4">
      <div className="my-4 flex justify-center">
         <Image src="https://placehold.co/200x400.png" alt="Human body diagram" width={200} height={400} data-ai-hint="human body diagram" className="rounded-md shadow-md" />
      </div>
      <p className="text-sm text-center text-muted-foreground mb-4">Select the general area of your pain. You can specify more details next.</p>
      <div className="grid grid-cols-2 gap-3">
        {GENERAL_PAIN_AREAS.map(area => (
          <Button 
            key={area.id} 
            onClick={() => setGeneralPainLocation(area.id, area.label)} 
            variant="outline"
            className="w-full justify-center text-center h-auto py-3 text-sm md:text-base"
          >
            {area.label}
          </Button>
        ))}
      </div>
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-4">Skip General Location</Button>}
    </div>
  );
};

const SpecificPainLocationStepComponent: React.FC<SpecificPainLocationStepProps> = ({ onNext, onSkip, generalLocationId, setSpecificPainLocation }) => {
  const subAreas = SPECIFIC_PAIN_SUB_AREAS[generalLocationId] || [];
  if (!subAreas.length) { // Should not happen if logic is correct, but as a fallback
    onNext('Not applicable');
    return null;
  }

  return (
    <div className="space-y-3">
       <p className="text-sm text-center text-muted-foreground mb-4">Select the specific area of your pain within {GENERAL_PAIN_AREAS.find(a => a.id === generalLocationId)?.label || 'the selected area'}.</p>
      <div className="grid grid-cols-2 gap-3">
        {subAreas.map(area => (
          <Button 
            key={area.id} 
            onClick={() => setSpecificPainLocation(area.id, area.label)} 
            variant="outline"
            className="w-full justify-center text-center h-auto py-3 text-sm md:text-base"
          >
            {area.label}
          </Button>
        ))}
      </div>
      {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-4">Skip Specific Location</Button>}
    </div>
  );
};


const VITAL_STEPS_CONFIG: VitalInfo[] = [
  { id: 'temperature', label: 'Body Temperature', icon: Thermometer, component: BodyTemperatureStep, description: "Please select your current body temperature range." },
  { id: 'heartRate', label: 'Heart Rate (Pulse)', icon: HeartPulse, component: TextVitalStep, unit: 'bpm', placeholder: 'e.g., 70', description: "Enter your current heart rate in beats per minute.", inputType: 'number' },
  { id: 'respiratoryRate', label: 'Respiratory Rate', icon: Wind, component: TextVitalStep, unit: 'breaths/min', placeholder: 'e.g., 16', description: "Enter your current respiratory rate in breaths per minute.", inputType: 'number' },
  { id: 'bloodPressure', label: 'Blood Pressure', icon: Gauge, component: TextVitalStep, unit: 'mmHg', placeholder: 'e.g., 120/80', description: "Enter your current blood pressure (Systolic/Diastolic)." },
  { id: 'oxygenSaturation', label: 'Oxygen Saturation', icon: Percent, component: TextVitalStep, unit: '%', placeholder: 'e.g., 98', description: "Enter your current oxygen saturation level (SpO2).", inputType: 'number' },
  { id: 'painLevel', label: 'Pain Level (1-5)', icon: Smile, component: PainLevelStepComponent, description: "Please rate your current pain level on a scale of 1 to 5." },
  { id: 'bloodGlucose', label: 'Blood Glucose', icon: Droplet, component: TextVitalStep, unit: 'mg/dL', placeholder: 'e.g., 90 (or specify mmol/L)', description: "Enter your current blood glucose level. Specify units if not mg/dL." },
];

export default function ChatPage() {
  const [currentVitalIndex, setCurrentVitalIndex] = useState(0);
  const [vitalsData, setVitalsData] = useState<Record<string, string>>({});
  const [painSubStep, setPainSubStep] = useState<'level' | 'generalLocation' | 'specificLocation' | null>('level'); // Start with 'level' for pain
  const [currentPainGeneralLocationId, setCurrentPainGeneralLocationId] = useState<string>('');


  const isPainStep = VITAL_STEPS_CONFIG[currentVitalIndex]?.id === 'painLevel';

  const proceedToNextVitalOrChat = () => {
    setPainSubStep('level'); // Reset pain substep for next time
    setCurrentPainGeneralLocationId('');
    if (currentVitalIndex < VITAL_STEPS_CONFIG.length - 1) {
      setCurrentVitalIndex(prev => prev + 1);
    } else {
      // All vitals collected, effectively ends the vital collection phase
      setCurrentVitalIndex(VITAL_STEPS_CONFIG.length); 
    }
  };
  
  const handlePainLevelSubmit = (painNumericValue: string) => {
    // vitalsData.painLevel is already set by PainLevelStepComponent's setPainLevel callback
    if (parseInt(painNumericValue, 10) > 1) {
      setPainSubStep('generalLocation');
    } else { // No pain or skipped pain level
      setVitalsData(prev => ({ ...prev, painLevel: prev.painLevel || '1 - No pain', painGeneralLocation: 'N/A', painSpecificLocation: 'N/A' }));
      proceedToNextVitalOrChat();
    }
  };

  const handleGeneralPainLocationSubmit = (locationId: string, locationLabel: string) => {
    setVitalsData(prev => ({ ...prev, painGeneralLocation: locationLabel }));
    setCurrentPainGeneralLocationId(locationId);
    if (SPECIFIC_PAIN_SUB_AREAS[locationId] && SPECIFIC_PAIN_SUB_AREAS[locationId].length > 0) {
      setPainSubStep('specificLocation');
    } else { // No specific sub-areas (e.g., general ache) or skipped
      setVitalsData(prev => ({ ...prev, painSpecificLocation: 'N/A' }));
      proceedToNextVitalOrChat();
    }
  };
  
  const handleSpecificPainLocationSubmit = (locationId: string, locationLabel: string) => {
    setVitalsData(prev => ({ ...prev, painSpecificLocation: locationLabel }));
    proceedToNextVitalOrChat();
  };


  const handleVitalSubmit = (vitalId: string, value: string) => {
    // Pain level is set via its own callback, this handles other vitals
    if (vitalId !== 'painLevel') {
       setVitalsData(prev => ({ ...prev, [vitalId]: value }));
    }
    proceedToNextVitalOrChat();
  };
  
  const handleSkip = (vitalId: string) => {
    if (vitalId === 'painLevel') {
      setVitalsData(prev => ({ ...prev, painLevel: 'Skipped', painGeneralLocation: 'Skipped', painSpecificLocation: 'Skipped' }));
    } else {
      setVitalsData(prev => ({ ...prev, [vitalId]: 'Skipped' }));
    }
    proceedToNextVitalOrChat();
  };

  const formatVitalsContext = (): string => {
    let context = "Patient Vitals:\n";
    VITAL_STEPS_CONFIG.forEach(step => {
      if (vitalsData[step.id]) {
        context += `- ${step.label}: ${vitalsData[step.id]}\n`;
        if (step.id === 'painLevel' && vitalsData.painGeneralLocation && vitalsData.painGeneralLocation !== 'N/A' && vitalsData.painGeneralLocation !== 'Skipped') {
          context += `  - General Location: ${vitalsData.painGeneralLocation}\n`;
          if (vitalsData.painSpecificLocation && vitalsData.painSpecificLocation !== 'N/A' && vitalsData.painSpecificLocation !== 'Skipped') {
            context += `    - Specific Location: ${vitalsData.painSpecificLocation}\n`;
          }
        }
      }
    });
    return context.trim();
  };

  const currentVitalInfo = VITAL_STEPS_CONFIG[currentVitalIndex];
  let ActiveStepComponent: React.FC<any> | null = null;
  let cardTitle = '';
  let cardDescription = '';
  let cardIcon: React.ElementType = UserCheck;
  let componentProps: any = {};

  const allVitalsCollected = currentVitalIndex >= VITAL_STEPS_CONFIG.length;

  if (!allVitalsCollected && currentVitalInfo) {
    if (isPainStep) {
      if (painSubStep === 'level') {
        ActiveStepComponent = PainLevelStepComponent;
        cardTitle = currentVitalInfo.label;
        cardDescription = currentVitalInfo.description || '';
        cardIcon = currentVitalInfo.icon;
        componentProps = {
          onNext: handlePainLevelSubmit,
          onSkip: () => handleSkip(currentVitalInfo.id),
          setPainLevel: (level: string) => setVitalsData(prev => ({...prev, painLevel: level })),
        };
      } else if (painSubStep === 'generalLocation') {
        ActiveStepComponent = GeneralPainLocationStepComponent;
        cardTitle = 'General Pain Location';
        cardDescription = 'Where is the pain generally located?';
        cardIcon = LocateFixed;
        componentProps = {
          setGeneralPainLocation: handleGeneralPainLocationSubmit,
          onSkip: () => {
            setVitalsData(prev => ({ ...prev, painGeneralLocation: 'Skipped', painSpecificLocation: 'Skipped' }));
            proceedToNextVitalOrChat();
          }
        };
      } else if (painSubStep === 'specificLocation') {
        ActiveStepComponent = SpecificPainLocationStepComponent;
        cardTitle = 'Specific Pain Location';
        cardDescription = `Specify pain in ${vitalsData.painGeneralLocation || 'selected area'}.`;
        cardIcon = LocateFixed;
        componentProps = {
          generalLocationId: currentPainGeneralLocationId,
          setSpecificPainLocation: handleSpecificPainLocationSubmit,
          onSkip: () => {
            setVitalsData(prev => ({ ...prev, painSpecificLocation: 'Skipped' }));
            proceedToNextVitalOrChat();
          }
        };
      }
    } else {
      ActiveStepComponent = currentVitalInfo.component;
      cardTitle = currentVitalInfo.label;
      cardDescription = currentVitalInfo.description || '';
      cardIcon = currentVitalInfo.icon;
      componentProps = {
        onNext: (value: string) => handleVitalSubmit(currentVitalInfo.id, value),
        onSkip: () => handleSkip(currentVitalInfo.id),
        placeholder: currentVitalInfo.placeholder,
        unit: currentVitalInfo.unit,
        inputType: (currentVitalInfo as any).inputType, // For TextVitalStep
      };
    }
  }
  
  const CardIconComponent = cardIcon || UserCheck;


  return (
    <div className="flex flex-col min-h-[calc(100vh-theme(spacing.14)-theme(spacing.12)-theme(spacing.2))]">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-primary" />
          AI Doctor Chat
        </h1>
      </div>

      {!allVitalsCollected && ActiveStepComponent ? (
        <Card className="w-full max-w-lg mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CardIconComponent className="h-6 w-6 text-primary" />
              {cardTitle}
            </CardTitle>
            {cardDescription && <CardDescription>{cardDescription}</CardDescription>}
          </CardHeader>
          <CardContent>
            <ActiveStepComponent {...componentProps} />
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground">
             Step {isPainStep ? `${currentVitalIndex + 1} (Pain - ${painSubStep})` : currentVitalIndex + 1} of {VITAL_STEPS_CONFIG.length + (vitalsData.painLevel && parseInt(vitalsData.painLevel.charAt(0)) > 1 ? (SPECIFIC_PAIN_SUB_AREAS[currentPainGeneralLocationId]?.length > 0 ? 2 : 1) : 0) /* Approximate total steps */}
          </CardFooter>
        </Card>
      ) : (
        <div className="flex-1 min-h-0">
          <ChatWindow initialPatientContext={formatVitalsContext()} />
        </div>
      )}
    </div>
  );
}

    
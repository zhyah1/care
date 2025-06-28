
'use client';

import { useState, type ReactNode, useMemo, useEffect } from 'react';
import ChatWindow from '@/components/ChatWindow';
import { Stethoscope, Thermometer, HeartPulse, Wind, Gauge, Percent, Smile, Droplet, LocateFixed, UserCheck, Search, Sparkles, BriefcaseMedical, CircleHelp, Brain, ArrowLeft, UserRound } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

// General Consultation Vitals (unchanged from previous version)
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
  component: React.FC<any>;
  unit?: string;
  placeholder?: string;
  options?: { label: string; value: string }[];
  description?: string;
  inputType?: string;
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
  head_face: [ { id: 'forehead', label: 'Forehead' }, { id: 'left_eye_area', label: 'Left Eye Area' }, { id: 'right_eye_area', label: 'Right Eye Area' }, { id: 'nose_area', label: 'Nose Area' }, { id: 'mouth_jaw_chin', label: 'Mouth / Jaw / Chin' }, { id: 'left_cheek', label: 'Left Cheek' }, { id: 'right_cheek', label: 'Right Cheek' }, { id: 'left_ear_area', label: 'Left Ear Area' }, { id: 'right_ear_area', label: 'Right Ear Area' }, { id: 'scalp_top_head', label: 'Scalp / Top of Head' }, { id: 'back_head', label: 'Back of Head' }, ], neck: [ { id: 'front_neck', label: 'Front of Neck / Throat' }, { id: 'back_neck', label: 'Back of Neck' }, { id: 'left_side_neck', label: 'Left Side of Neck' }, { id: 'right_side_neck', label: 'Right Side of Neck' }, ], chest: [ { id: 'upper_chest', label: 'Upper Chest' }, { id: 'lower_chest', label: 'Lower Chest' }, { id: 'left_chest_ribs', label: 'Left Chest / Ribs' }, { id: 'right_chest_ribs', label: 'Right Chest / Ribs' }, { id: 'center_chest_sternum', label: 'Center Chest / Sternum' }, ], abdomen: [ { id: 'upper_abdomen', label: 'Upper Abdomen' }, { id: 'lower_abdomen', label: 'Lower Abdomen' }, { id: 'left_side_abdomen', label: 'Left Side Abdomen' }, { id: 'right_side_abdomen', label: 'Right Side Abdomen' }, { id: 'belly_button_area', label: 'Belly Button Area' }, ], back: [ { id: 'upper_back_shoulders', label: 'Upper Back / Shoulders' }, { id: 'mid_back', label: 'Mid Back' }, { id: 'lower_back', label: 'Lower Back' }, { id: 'left_flank_back', label: 'Left Flank (Back)' }, { id: 'right_flank_back', label: 'Right Flank (Back)' }, ], left_arm: [ { id: 'left_shoulder', label: 'Left Shoulder' }, { id: 'left_upper_arm', label: 'Left Upper Arm' }, { id: 'left_elbow', label: 'Left Elbow' }, { id: 'left_forearm', label: 'Left Forearm' }, { id: 'left_wrist', label: 'Left Wrist' }, { id: 'left_hand_fingers', label: 'Left Hand / Fingers' }, ], right_arm: [ { id: 'right_shoulder', label: 'Right Shoulder' }, { id: 'right_upper_arm', label: 'Right Upper Arm' }, { id: 'right_elbow', label: 'Right Elbow' }, { id: 'right_forearm', label: 'Right Forearm' }, { id: 'right_wrist', label: 'Right Wrist' }, { id: 'right_hand_fingers', label: 'Right Hand / Fingers' }, ], left_leg: [ { id: 'left_hip', label: 'Left Hip' }, { id: 'left_thigh', label: 'Left Thigh' }, { id: 'left_knee', label: 'Left Knee' }, { id: 'left_shin_calf', label: 'Left Shin / Calf' }, { id: 'left_ankle', label: 'Left Ankle' }, { id: 'left_foot_toes', label: 'Left Foot / Toes' }, ], right_leg: [ { id: 'right_hip', label: 'Right Hip' }, { id: 'right_thigh', label: 'Right Thigh' }, { id: 'right_knee', label: 'Right Knee' }, { id: 'right_shin_calf', label: 'Right Shin / Calf' }, { id: 'right_ankle', label: 'Right Ankle' }, { id: 'right_foot_toes', label: 'Right Foot / Toes' }, ], pelvis_groin: [ { id: 'pelvic_area_front', label: 'Pelvic Area (Front)' }, { id: 'groin_inner_thigh', label: 'Groin / Inner Thigh' }, { id: 'buttocks_coccyx', label: 'Buttocks / Coccyx' }, ], general_body_ache: [],
};

const BodyTemperatureStepComponent: React.FC<VitalStepProps> = ({ onNext, onSkip }) => {
  const options = [ { label: "Normal (97-99°F / 36.1-37.2°C)", value: "Normal (97-99°F / 36.1-37.2°C)" }, { label: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)", value: "Slightly Elevated (99.1-100.3°F / 37.3-37.9°C)" }, { label: "Fever (100.4-102.9°F / 38-39.4°C)", value: "Fever (100.4-102.9°F / 38-39.4°C)" }, { label: "High Fever (>103°F / >39.4°C)", value: "High Fever (>103°F / >39.4°C)" }, { label: "Low (<97°F / <36.1°C)", value: "Low (<97°F / <36.1°C)" }, ];
  return ( <div className="space-y-3"> {options.map(option => ( <Button key={option.value} onClick={() => onNext(option.value)} variant="outline" className="w-full justify-start text-left h-auto py-3 text-sm md:text-base"> {option.label} </Button> ))} {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>} </div> );
};

const TextVitalStepComponent: React.FC<VitalStepProps & { placeholder?: string, unit?: string, inputType?: string }> = ({ onNext, onSkip, placeholder, unit, inputType = "text" }) => {
  const [value, setValue] = useState('');
  return ( <div className="space-y-4"> <div className="flex items-center gap-2"> <Input type={inputType} value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder || "Enter value"} className="flex-1" /> {unit && <span className="text-muted-foreground">{unit}</span>} </div> <div className="flex gap-2 mt-4"> <Button onClick={() => onNext(value.trim() ? `${value.trim()} ${unit || ''}`.trim() : 'Not provided')} className="flex-1" disabled={!value.trim()}>Next</Button> {onSkip && <Button onClick={onSkip} variant="outline" className="flex-1">Skip</Button>} </div> </div> );
};

const PainLevelStepComponent: React.FC<PainStepProps> = ({ onNext, onSkip, setPainLevel }) => {
  const options = [ { label: "1 - No pain", value: "1" }, { label: "2 - Mild pain", value: "2" }, { label: "3 - Moderate pain", value: "3" }, { label: "4 - Severe pain", value: "4" }, { label: "5 - Very severe pain", value: "5" }, ];
  return ( <div className="space-y-3"> {options.map(option => ( <Button key={option.value} onClick={() => { setPainLevel(option.label); onNext(option.value); }} variant="outline" className="w-full justify-start text-left h-auto py-3 text-sm md:text-base" > {option.label} </Button> ))} {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-2">Skip</Button>} </div> );
};

const GeneralPainLocationStepComponent: React.FC<GeneralPainLocationStepProps> = ({ onNext, onSkip, setGeneralPainLocation }) => {
  return ( <div className="space-y-4"> <div className="my-4 flex justify-center"> <Image src="https://placehold.co/200x400.png" alt="Human body diagram" width={200} height={400} data-ai-hint="human body diagram" className="rounded-md shadow-md" /> </div> <p className="text-sm text-center text-muted-foreground mb-4">Select the general area of your pain. You can specify more details next.</p> <div className="grid grid-cols-2 gap-3"> {GENERAL_PAIN_AREAS.map(area => ( <Button key={area.id} onClick={() => setGeneralPainLocation(area.id, area.label)} variant="outline" className="w-full justify-center text-center h-auto py-3 text-sm md:text-base whitespace-normal" > {area.label} </Button> ))} </div> {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-4">Skip General Location</Button>} </div> );
};

const SpecificPainLocationStepComponent: React.FC<SpecificPainLocationStepProps> = ({ onNext, onSkip, generalLocationId, setSpecificPainLocation }) => {
  const subAreas = SPECIFIC_PAIN_SUB_AREAS[generalLocationId] || [];
  if (!subAreas.length && generalLocationId !== 'general_body_ache') { // If no sub-areas AND not general body ache, proceed
    onNext('N/A for specific location'); 
    return null;
  }
  if (generalLocationId === 'general_body_ache') { // If general body ache, directly proceed
     onNext('General body ache, no specific sub-location');
     return null;
  }
  return ( <div className="space-y-3"> <p className="text-sm text-center text-muted-foreground mb-4">Select the specific area of your pain within {GENERAL_PAIN_AREAS.find(a => a.id === generalLocationId)?.label || 'the selected area'}.</p> <div className="grid grid-cols-2 gap-3"> {subAreas.map(area => ( <Button key={area.id} onClick={() => setSpecificPainLocation(area.id, area.label)} variant="outline" className="w-full justify-center text-center h-auto py-3 text-sm md:text-base whitespace-normal" > {area.label} </Button> ))} </div> {onSkip && <Button onClick={onSkip} variant="ghost" className="w-full mt-4">Skip Specific Location</Button>} </div> );
};

const VITAL_STEPS_CONFIG: VitalInfo[] = [ { id: 'temperature', label: 'Body Temperature', icon: Thermometer, component: BodyTemperatureStepComponent, description: "Please select your current body temperature range." }, { id: 'heartRate', label: 'Heart Rate (Pulse)', icon: HeartPulse, component: TextVitalStepComponent, unit: 'bpm', placeholder: 'e.g., 70', description: "Enter your current heart rate in beats per minute.", inputType: 'number' }, { id: 'respiratoryRate', label: 'Respiratory Rate', icon: Wind, component: TextVitalStepComponent, unit: 'breaths/min', placeholder: 'e.g., 16', description: "Enter your current respiratory rate in breaths per minute.", inputType: 'number' }, { id: 'bloodPressure', label: 'Blood Pressure', icon: Gauge, component: TextVitalStepComponent, unit: 'mmHg', placeholder: 'e.g., 120/80', description: "Enter your current blood pressure (Systolic/Diastolic)." }, { id: 'oxygenSaturation', label: 'Oxygen Saturation', icon: Percent, component: TextVitalStepComponent, unit: '%', placeholder: 'e.g., 98', description: "Enter your current oxygen saturation level (SpO2).", inputType: 'number' }, { id: 'painLevel', label: 'Pain Level (1-5)', icon: Smile, component: PainLevelStepComponent, description: "Please rate your current pain level on a scale of 1 to 5." }, { id: 'bloodGlucose', label: 'Blood Glucose', icon: Droplet, component: TextVitalStepComponent, unit: 'mg/dL', placeholder: 'e.g., 90 (or specify mmol/L)', description: "Enter your current blood glucose level. Specify units if not mg/dL." }, ];

// Skin Consultation Specifics
const SKIN_CONSULT_CATEGORIES = [
  { id: 'skin', label: 'Skin', icon: Brain }, 
  { id: 'accessories', label: 'Accessories of Skin', icon: Sparkles }, 
];

const SKIN_CONSULT_SUB_CATEGORIES: Record<string, { id: string; label: string; icon?: React.ElementType }[]> = {
  skin: [
    { id: 'face', label: 'Face' },
    { id: 'scalp', label: 'Scalp' },
    { id: 'private_area', label: 'Private Area Skin' },
  ],
  accessories: [
    { id: 'hair', label: 'Hair' },
    { id: 'nails', label: 'Nails' },
    { id: 'hands_feet', label: 'Skin on Hands/Feet (Palms & Soles)' },
  ],
};

const ALL_SKIN_SYMPTOMS = [ "abnormal skin", "acne-like rash in one area", "air under the skin", "area of red skin", "beau's lines", "black colored skin", "black open sore(s)", "bleeding open sore(s)", "bleeding skin sore(s)", "blotchy skin", "blotchy skin on arm or leg", "blue skin comes and goes", "bluish-red flat skin patch(es) in one area", "brittle hair", "bronze colored skin", "brown flat skin patch(es) all over", "brown line on nail", "brown or black flat skin patch(es) in one area", "brown or black, tough or thick skin all over", "brown or black, tough or thick skin in one area", "brown skin discoloration", "bruise", "bruise easily", "bump(s) in ring shape in one area", "bump(s) limited to scalp", "bump(s) merging together in one area", "bump(s) with clear borders all over", "bump(s) with clear borders in one area", "bump(s) with indented center in one area", "burn on skin", "burning pain in wound", "burning sensation on skin", "calcium deposits under skin", "changes in color of skin", "circular dry flat skin patch(es) in one area", "clearly outlined tough or thick skin all over", "coarse hair", "complete loss of skin color all over", "cracking or popping under skin", "cracks in skin", "creeping, spreading bump(s) in one area", "creeping, spreading rash in one area", "crusty bump(s) in one area", "crusty bump(s) limited to scalp", "crusty pus-filled bump(s) in one area", "cyst-like acne in one area", "darier's sign", "darkened skin", "darkened skin all over", "darkened skin in folds", "darkened skin in one area", "darkened skin limited to lining of mouth", "deep pus-filled bump(s) in hair follicle(s)", "different colored streak on nail", "dry cracked skin between fingers", "dry scalp", "dry scaly skin sore(s)", "dry scaly thick skin", "dry skin", "dry skin in one area", "dry skin limited to scalp", "early grey hair", "eunuchoidism", "extra stretchy skin", "flaking of skin all over", "flaking of skin in one area", "flaky bump(s) all over", "flaky bump(s) in one area", "flaky bump(s) limited to elbows or knees", "flaky flat skin patch(es) in one area", "flaky on edges, raised skin patch(es) all over", "flaky on edges, raised skin patch(es) in one area", "flaky raised skin patch(es) all over", "flaky raised skin patch(es) in one area", "flaky raised skin patch(es) limited to elbows or knees", "flaky raised skin patch(es) limited to scalp", "flaky skin sore(s)", "flat skin patch(es) with clear borders all over", "flat skin patch(es) with clear borders in one area", "flat, light brown pigmented birthmarks", "fragile or thin skin", "fragile or thin skin all over", "fragile or thin skin in one area", "fragile skin", "generalized hyperkeratosis", "generalized plaques, poikiloderma", "generalized scaling of skin, sparing face and flexures", "generalized shiny wickham's striae papules", "generalized skin depigmentation, follicular", "grooves running across nail", "grooves running lengthwise down nail", "hair abnormality", "hair dryness", "hair finding", "hair sparse", "hard lumpy red rash doesn't go away", "hard skin sore(s)", "hive-like rash all over", "hive-like rash in one area", "hives", "increased amount of sweating", "irritated skin", "itching", "itching after bath", "itchy blister(s) all over", "itchy bump(s) all over", "itchy bump(s) in one area", "itchy scalp", "jaundice", "jaundice keeps coming back", "knoblike skin growth", "koebner's phenomenon", "koebnerization", "large bleeding blister(s) in one area", "large blister(s) all over", "large blister(s) in one area", "large blister(s) limited to skin creases", "large crusting blister(s) all over", "large crusting blister(s) in one area", "large darkened flat skin patch(es) all over", "large darkened flat skin patch(es) in one area", "large darker flaking of skin all over", "large darker flaking of skin in one area", "large deep pea-sized lump(s) in one area", "large elevated skin patch(es) all over", "large elevated skin patch(es) in one area", "large flaky blister(s) all over", "large flaky blister(s) in one area", "large flat skin patch(es) all over", "large flat skin patch(es) in one area", "large itchy blister(s) all over", "large itchy blister(s) in one area", "large raised flaking rash all over with clear borders", "large raised pea-sized lump(s) all over", "large raised pea-sized lump(s) in one area", "large red blister(s) in one area", "large red thick raised skin patch(es) under hair", "lengthwise skin sore(s)", "lichenification", "lightened skin", "localized hyperkeratosis", "localized papules, scaling, auspitz phenomenon", "localized plaques, auspitz phenomenon", "localized plaques, christmas tree distribution", "localized scaling of skin, sparing face / flexures", "localized shiny wickham's striae papules", "localized skin depigmentation, follicular", "loose hanging skin", "losing hair", "loss of hair color", "loss of skin color", "loss of skin color all over", "loss of skin color in one area", "lump on nailbed", "moist skin", "mottled skin", "muehrcke's nails", "multiple bruises of different ages", "multiple target-like or bullseye skin sore(s)", "nail color changing", "nail destruction", "nail doesn't look right", "nail getting thick", "nail is splitting lengthwise", "nail looks deformed", "nail looks dull", "nail looks milky", "nail loss", "nail not growing the way it should", "nail pulling away from cuticle", "nail ridge increase", "nail with jagged edge", "nail, blue lunulae", "nail, hutchinson's sign", "nails fragile or easily breakable", "nails look cloudy and yellow", "nails not growing very well", "nails turn black", "nails turning yellow", "no fingernail on pinky or baby toe", "oily skin", "oozing skin sore(s)", "open sore pea-sized lump(s) in one area", "open sore(s)", "open sore(s) in one area", "open sore(s) limited to area over heels or lower back", "open sore(s) limited to tail bone", "open sore(s) on skin", "open sore(s) with irregular borders", "open sores in hair follicle(s)", "orange skin discoloration", "pale skin", "partial loss of skin color all over", "pea-sized lump under skin on arm or leg", "pea-sized lump(s) with raised borders in one area", "peeling skin", "pinkish-red flat skin patch(es) in one area", "problem at roots of hair", "purple skin discoloration", "purplish bump(s) all over", "pus-filled bump(s) all over", "pus-filled bump(s) in hair follicle(s)", "pus-filled bump(s) in one area", "pus-filled infected lump or sore", "raised skin patch(es) with clear borders all over", "raised skin patch(es) with clear borders in one area", "rash after sun exposure in one area", "rash all over", "rash in one area", "rash limited to elbow or knees", "rash limited to legs or arms", "rash looks like bullseye that gets larger over time", "rash oozing fluid or pus in one area", "rash spreads from arms or legs to abdomen", "rash with open sores in one area", "red bump(s) in one area", "red bumps around hair follicles", "red clearly outlined flaking of skin all over", "red clearly outlined flaking of skin in one area", "red flaky bump(s) limited to scalp", "red flaky rash all over", "red flaky rash in one area", "red flat skin patch(es) all over", "red inflamed pus-filled bump(s) all over", "red or brown streak on nail", "red or purple flat spot(s) in one area", "red or purple flat spots all over", "red or purplish rash running across nose and cheeks", "red raised skin patch(es) all over", "red raised skin patch(es) in one area", "red rash all over", "red rash in one area", "red skin", "red sores on face caused by strep or staph bacteria", "reddish inflamed skin all over", "reddish-brown bump(s) all over", "reddish-brown bump(s) in one area", "reddish-brown flat spots all over", "reddish-brown flat spots in one area", "ring or arc shaped redness of skin in one area", "rough skin", "scaling, peeling, and flaking of skin", "scratch mark", "scratch marks all over", "scratch marks in one area", "see through skin", "shallow open sore(s)", "shiny skin", "short lasting rash", "shrinking or thinning of nail", "single blister", "single cyst", "single flaky raised skin patch on elbows or knees", "single flat discolored spot with clear borders", "single flat discolored spot with irregular borders", "single flat skin patch with clear borders", "single giant flat skin patch present at birth", "single glossy flat skin patch with spider veins", "single hairy flat skin patch present at birth", "single itchy flat skin patch", "single midline port-wine skin patch", "single multi-colored flat discolored spot", "single multi-colored pea-sized lump", "single pea-sized lump", "single pea-sized lump with irregular borders", "single port-wine skin patch", "single purple raised skin patch on arm or leg", "single raised pus-filled bump", "single red flat discolored spot", "single red raised skin patch", "single scar tissue skin growth", "single spider-like veins port-wine skin patch", "skin deposit", "skin destruction", "skin discoloration", "skin feels cold in one area", "skin feels too cold", "skin feels warm", "skin hurts", "skin infection", "skin infiltration", "skin lesion margin undulation", "skin lesion, fragility", "skin lesion, polygonal", "skin lesion, special", "skin scarring", "skin sore(s) developed at same time", "skin sore(s) developing at different times", "skin sore(s) oozing fluid or pus", "skin sore(s) varying in color", "skin tumor", "skin turgor decrease", "skin ulceration calcified nodule", "skin ulceration, demarcated", "skin ulceration, necrotic", "skin with smooth, soft appearance", "skin wound tender to touch", "small blistery rash all over", "small blistery rash in one area", "small flat discolored spot(s) all over", "small flat discolored spot(s) in one area", "small flat red or purple spots all over", "small glossy pea-sized lump(s) with spider veins in one area", "small grouped together blister(s) in one area", "small herpes-like blister(s) all over", "small herpes-like blister(s) in one area", "small itchy blister(s) in one area", "small pits on nail surface", "small raised bumpy rash all over", "small raised bumpy rash in one area", "small red bump(s) all over", "small red bump(s) that blend together all over", "small red bump(s) that blend together in one area", "small red colored spot under nail", "small red flaky bump(s) all over", "small red flat discolored spot(s) all over", "small red flat discolored spot(s) in one area", "small red inflamed pus-filled bump(s) all over", "smooth skin", "soft downy hair", "soft skin", "sore on skin hurts", "sore skin", "sore(s) with skin breaking down", "spider bite", "spider vein(s) around nails", "spider vein(s) in one area", "spider vein(s) limited to face", "spider vein(s) limited to inside eye", "spider vein(s) limited to inside mouth", "spider vein(s) limited to roof of mouth", "spider veins all over", "spotted darkened skin all over", "spotted darkened skin in one area", "star-shaped skin sore(s)", "stiff joints", "subcutaneous tophus", "sudden yellow pea-sized lump(s) all over", "sudden yellow pea-sized lump(s) in one area", "superficial skin movable", "sweating more on one side of body", "swollen raised skin patch(es)", "target-like or bullseye skin sore", "thick scar tissue", "thick yellow nail", "thin nails", "tick bite", "tightening of skin", "tingling and prickling around wound", "tiny red or purple spots in one area", "tiny red or purple spots limited to lining of mouth", "tough or thick skin all over", "tough or thick skin in one area", "tough or thick skin limited to between shoulder blades", "tough or thick skin limited to body folds", "tough or thick skin limited to hair follicle(s)", "tough or thick skin limited to head and face", "tough or thick skin limited to palms or soles of foot", "tough or thick skin sore", "tough or thick skin sores", "tuberous xanthoma", "turning blue", "vein-like darkened skin all over", "vein-like darkened skin in one area", "very sensitive to pain", "very thin hair", "wart-like skin sore(s)", "white flat skin patch(es) limited to inside mouth", "white lines go across nail", "white or lighter patch(es) of skin", "white-centered bump(s) all over", "whitehead(s) and blackhead(s) in one area", "whitish-flesh colored bump(s) all over", "whitish-flesh colored bump(s) in one area", "whole nail turned white", "widespread flaky flat skin patch(es)", "wound pain", "wrinkled skin", "yellow pea-sized lump(s) all over", "yellow pea-sized lump(s) all over on elbows or knees", "yellow pea-sized lump(s) in one area", "yellow pea-sized lump(s) limited to elbows or knees", "yellow raised skin rash", "yellow skin discoloration", "yellow-ringed, flat skin patch(es) in one area"
];

const MOCK_PATIENT_NAME_FALLBACK = "Jane Doe";


export default function PreconsultationPage() {
  // Main consultation type state
  const [consultationType, setConsultationType] = useState<'general' | 'skin' | null>(null);
  const [patientName, setPatientName] = useState(MOCK_PATIENT_NAME_FALLBACK);


  // General Consultation State
  const [currentVitalIndex, setCurrentVitalIndex] = useState(0);
  const [vitalsData, setVitalsData] = useState<Record<string, string>>({});
  const [painSubStep, setPainSubStep] = useState<'level' | 'generalLocation' | 'specificLocation' | null>('level');
  const [currentPainGeneralLocationId, setCurrentPainGeneralLocationId] = useState<string>('');

  // Skin Consultation State
  const [skinConsultStep, setSkinConsultStep] = useState<'category' | 'subCategory' | 'symptomSelection' | 'chat' | null>(null);
  const [selectedSkinMainCategory, setSelectedSkinMainCategory] = useState<{id: string; label: string} | null>(null);
  const [selectedSkinArea, setSelectedSkinArea] = useState<{id: string; label: string} | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [symptomSearchTerm, setSymptomSearchTerm] = useState('');

  const supabase = createClient();

  useEffect(() => {
    const fetchUserProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('full_name')
          .eq('id', session.user.id)
          .single();

        if (profile?.full_name) {
          setPatientName(profile.full_name);
        }
      }
    };
    fetchUserProfile();
  }, [supabase]);

  const filteredSkinSymptoms = useMemo(() => {
    if (!symptomSearchTerm) return ALL_SKIN_SYMPTOMS;
    return ALL_SKIN_SYMPTOMS.filter(symptom =>
      symptom.toLowerCase().includes(symptomSearchTerm.toLowerCase())
    );
  }, [symptomSearchTerm]);

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };
  
  const resetGeneralConsultation = () => {
    setCurrentVitalIndex(0);
    setVitalsData({});
    setPainSubStep('level');
    setCurrentPainGeneralLocationId('');
  };

  const resetSkinConsultation = () => {
    setSkinConsultStep(null);
    setSelectedSkinMainCategory(null);
    setSelectedSkinArea(null);
    setSelectedSymptoms([]);
    setSymptomSearchTerm('');
  };

  const handleSelectConsultationType = (type: 'general' | 'skin') => {
    resetGeneralConsultation();
    resetSkinConsultation();
    setConsultationType(type);
    if (type === 'general') {
      // Start general consultation flow (vitals collection)
    } else if (type === 'skin') {
      setSkinConsultStep('category');
    }
  };
  
  // --- General Consultation Logic (Vitals) ---
  const isPainStep = VITAL_STEPS_CONFIG[currentVitalIndex]?.id === 'painLevel';
  const allVitalsCollected = currentVitalIndex >= VITAL_STEPS_CONFIG.length;

  const proceedToNextVitalOrChat = () => {
    setPainSubStep('level'); 
    setCurrentPainGeneralLocationId('');
    if (currentVitalIndex < VITAL_STEPS_CONFIG.length - 1) {
      setCurrentVitalIndex(prev => prev + 1);
    } else {
      setCurrentVitalIndex(VITAL_STEPS_CONFIG.length); 
    }
  };
  
  const handlePainLevelSubmit = (painNumericValue: string) => {
    if (parseInt(painNumericValue, 10) > 1) {
      setPainSubStep('generalLocation');
    } else { 
      setVitalsData(prev => ({ ...prev, painLevel: prev.painLevel || '1 - No pain', painGeneralLocation: 'N/A', painSpecificLocation: 'N/A' }));
      proceedToNextVitalOrChat();
    }
  };

  const handleGeneralPainLocationSubmit = (locationId: string, locationLabel: string) => {
    setVitalsData(prev => ({ ...prev, painGeneralLocation: locationLabel }));
    setCurrentPainGeneralLocationId(locationId);
    if (SPECIFIC_PAIN_SUB_AREAS[locationId] && SPECIFIC_PAIN_SUB_AREAS[locationId].length > 0 && locationId !== 'general_body_ache') {
      setPainSubStep('specificLocation');
    } else { 
      setVitalsData(prev => ({ ...prev, painSpecificLocation: 'N/A (or general body ache)' }));
      proceedToNextVitalOrChat();
    }
  };
  
  const handleSpecificPainLocationSubmit = (locationId: string, locationLabel: string) => {
    setVitalsData(prev => ({ ...prev, painSpecificLocation: locationLabel }));
    proceedToNextVitalOrChat();
  };

  const handleVitalSubmit = (vitalId: string, value: string) => {
    if (vitalId !== 'painLevel') { 
       setVitalsData(prev => ({ ...prev, [vitalId]: value }));
    }
    if (vitalId !== 'painLevel') {
        proceedToNextVitalOrChat();
    }
  };
  
  const handleSkipVital = (vitalId: string) => {
    if (vitalId === 'painLevel') {
      setVitalsData(prev => ({ ...prev, painLevel: 'Skipped', painGeneralLocation: 'Skipped', painSpecificLocation: 'Skipped' }));
    } else {
      setVitalsData(prev => ({ ...prev, [vitalId]: 'Skipped' }));
    }
    proceedToNextVitalOrChat();
  };

  const formatVitalsContext = (): string => {
    let context = `Patient Name: ${patientName}\nPatient Vitals for General Preconsultation:\n`;
    VITAL_STEPS_CONFIG.forEach(step => {
      if (vitalsData[step.id]) {
        context += `- ${step.label}: ${vitalsData[step.id]}\n`;
        if (step.id === 'painLevel' && vitalsData.painGeneralLocation && vitalsData.painGeneralLocation !== 'N/A' && vitalsData.painGeneralLocation !== 'Skipped') {
          context += `  - General Pain Location: ${vitalsData.painGeneralLocation}\n`;
          if (vitalsData.painSpecificLocation && vitalsData.painSpecificLocation !== 'N/A' && vitalsData.painSpecificLocation !== 'Skipped' && vitalsData.painSpecificLocation !== 'N/A (or general body ache)') {
            context += `    - Specific Pain Location: ${vitalsData.painSpecificLocation}\n`;
          }
        }
      }
    });
    if (Object.keys(vitalsData).length === 0) {
      context += "No vital signs were provided by the user for general consultation.\n";
    }
    context += "\nPlease assist the user with their general preconsultation needs based on this information and their questions. Engage in a multi-turn dialogue (8-10 questions) for differential diagnosis.";
    return context.trim();
  };
  
  const currentVitalInfo = VITAL_STEPS_CONFIG[currentVitalIndex];
  let ActiveVitalStepComponent: React.FC<any> | null = null;
  let vitalCardTitle = '';
  let vitalCardDescription = '';
  let vitalCardIcon: React.ElementType = UserCheck;
  let vitalComponentProps: any = {};

  if (consultationType === 'general' && !allVitalsCollected && currentVitalInfo) {
    if (isPainStep) {
      if (painSubStep === 'level') {
        ActiveVitalStepComponent = PainLevelStepComponent;
        vitalCardTitle = currentVitalInfo.label;
        vitalCardDescription = currentVitalInfo.description || '';
        vitalCardIcon = currentVitalInfo.icon;
        vitalComponentProps = { onNext: handlePainLevelSubmit, onSkip: () => handleSkipVital(currentVitalInfo.id), setPainLevel: (levelLabel: string) => setVitalsData(prev => ({...prev, painLevel: levelLabel })), };
      } else if (painSubStep === 'generalLocation') {
        ActiveVitalStepComponent = GeneralPainLocationStepComponent;
        vitalCardTitle = 'General Pain Location';
        vitalCardDescription = 'Where is the pain generally located?';
        vitalCardIcon = LocateFixed;
        vitalComponentProps = { setGeneralPainLocation: handleGeneralPainLocationSubmit, onSkip: () => { setVitalsData(prev => ({ ...prev, painGeneralLocation: 'Skipped', painSpecificLocation: 'Skipped' })); proceedToNextVitalOrChat(); } };
      } else if (painSubStep === 'specificLocation' && currentPainGeneralLocationId) {
        ActiveVitalStepComponent = SpecificPainLocationStepComponent;
        vitalCardTitle = 'Specific Pain Location';
        vitalCardDescription = `Specify pain in ${vitalsData.painGeneralLocation || 'selected area'}.`;
        vitalCardIcon = LocateFixed;
        vitalComponentProps = { generalLocationId: currentPainGeneralLocationId, setSpecificPainLocation: handleSpecificPainLocationSubmit, onSkip: () => { setVitalsData(prev => ({ ...prev, painSpecificLocation: 'Skipped' })); proceedToNextVitalOrChat(); } };
      }
    } else {
      ActiveVitalStepComponent = currentVitalInfo.component;
      vitalCardTitle = currentVitalInfo.label;
      vitalCardDescription = currentVitalInfo.description || '';
      vitalCardIcon = currentVitalInfo.icon;
      vitalComponentProps = { onNext: (value: string) => handleVitalSubmit(currentVitalInfo.id, value), onSkip: () => handleSkipVital(currentVitalInfo.id), placeholder: currentVitalInfo.placeholder, unit: currentVitalInfo.unit, inputType: currentVitalInfo.inputType, };
    }
  }
  const VitalCardIconComponent = vitalCardIcon || UserCheck;

  // --- Skin Consultation Logic ---
  const handleSelectSkinMainCategory = (category: {id: string; label: string}) => {
    setSelectedSkinMainCategory(category);
    setSkinConsultStep('subCategory');
  };

  const handleSelectSkinArea = (area: {id: string; label: string}) => {
    setSelectedSkinArea(area);
    setSkinConsultStep('symptomSelection');
  };

  const handleProceedToSkinChat = () => {
    if (selectedSymptoms.length === 0) {
      // Optionally show a message to select at least one symptom
    }
    setSkinConsultStep('chat');
  };
  
  const formatSkinContext = (): string => {
    let context = `Patient Name: ${patientName}\nPatient is seeking consultation for a skin-related issue.\n`;
    if (selectedSkinMainCategory) {
      context += `- Main Category: ${selectedSkinMainCategory.label}\n`;
    }
    if (selectedSkinArea) {
      context += `- Specific Area: ${selectedSkinArea.label}\n`;
    }
    if (selectedSymptoms.length > 0) {
      context += `- Reported Symptoms: ${selectedSymptoms.join(', ')}\n`;
    } else {
      context += "- No specific symptoms were selected by the user.\n";
    }
    context += "\nPlease assist the user with their skin-related query based on this information. Engage in a multi-turn dialogue (8-10 questions) for differential diagnosis.";
    return context.trim();
  };

  const renderInitialChoiceCard = () => (
    <Card className="w-full max-w-lg mx-auto shadow-xl rounded-lg">
      <CardHeader className="text-center pt-8">
        <UserRound className="h-12 w-12 text-primary mx-auto mb-4" />
        <CardTitle className="text-2xl md:text-3xl font-semibold">
          Welcome, {patientName}!
        </CardTitle>
        <CardDescription className="text-base md:text-lg text-muted-foreground mt-2 px-4">
          To best prepare for your consultation, please choose how you'd like to begin.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 p-6 md:p-8">
        <Button
          onClick={() => handleSelectConsultationType('general')}
          className="w-full h-auto py-4 flex flex-col items-center text-center rounded-md shadow-sm hover:shadow-md transition-shadow"
          variant="default"
        >
          <div className="flex items-center mb-1">
            <BriefcaseMedical className="mr-3 h-6 w-6" />
            <span className="text-lg font-semibold">General Consultation</span>
          </div>
          <p className="text-sm text-primary-foreground/90 mb-1">
            Let's start with your vitals first.
          </p>
          <p className="text-xs font-normal normal-case text-primary-foreground/80 mt-1 px-2 max-w-xs">
            For general health questions & vital signs.
          </p>
        </Button>
        <Button
          onClick={() => handleSelectConsultationType('skin')}
          className="w-full h-auto py-4 flex flex-col items-center text-center rounded-md shadow-sm hover:shadow-md transition-shadow"
          variant="outline"
        >
           <div className="flex items-center mb-1">
            <Sparkles className="mr-3 h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">Skin Condition Consultation</span>
           </div>
           <p className="text-sm text-muted-foreground mb-1">
            I have a skin, hair, or nail concern.
           </p>
           <p className="text-xs font-normal normal-case text-muted-foreground/80 mt-1 px-2 max-w-xs">
             Dedicated flow for dermatological issues.
           </p>
        </Button>
      </CardContent>
    </Card>
  );

  const renderSkinCategorySelection = () => (
    <Card className="w-full max-w-lg mx-auto shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" /> Skin Consultation: Category
        </CardTitle>
        <CardDescription>Which area are you concerned about?</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKIN_CONSULT_CATEGORIES.map(cat => (
          <Button key={cat.id} onClick={() => handleSelectSkinMainCategory(cat)} variant="outline" className="h-auto py-4 flex flex-col items-center gap-2 text-base text-center whitespace-normal">
            {cat.icon && <cat.icon className="h-8 w-8 text-primary" />}
            {cat.label}
          </Button>
        ))}
      </CardContent>
      <CardFooter>
        <Button variant="ghost" onClick={() => setConsultationType(null)}>Back to Options</Button>
      </CardFooter>
    </Card>
  );

  const renderSkinSubCategorySelection = () => {
    if (!selectedSkinMainCategory) return null;
    const subCategories = SKIN_CONSULT_SUB_CATEGORIES[selectedSkinMainCategory.id] || [];
    return (
      <Card className="w-full max-w-lg mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            {selectedSkinMainCategory.icon ? <selectedSkinMainCategory.icon className="h-6 w-6 text-primary" /> : <Sparkles className="h-6 w-6 text-primary" />}
            {selectedSkinMainCategory.label}: Specific Area
          </CardTitle>
          <CardDescription>Please select the specific area of concern.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {subCategories.map(subCat => (
            <Button 
              key={subCat.id} 
              onClick={() => handleSelectSkinArea(subCat)} 
              variant="outline" 
              className="h-auto py-3 text-sm text-center whitespace-normal"
            >
              {subCat.label}
            </Button>
          ))}
        </CardContent>
        <CardFooter className="flex justify-between">
            <Button variant="ghost" onClick={() => { setSelectedSkinMainCategory(null); setSkinConsultStep('category');}}>Back</Button>
        </CardFooter>
      </Card>
    );
  };

  const renderSymptomSelection = () => {
    if (!selectedSkinArea) return null;
    return (
      <Card className="w-full max-w-xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-6 w-6 text-primary" /> Describe Your Symptoms for {selectedSkinArea.label}
          </CardTitle>
          <CardDescription>Select all symptoms that apply. You can search for symptoms below.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              type="text"
              placeholder="Search symptoms..."
              value={symptomSearchTerm}
              onChange={(e) => setSymptomSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <ScrollArea className="h-72 w-full rounded-md border p-4">
            <div className="space-y-2">
              {filteredSkinSymptoms.length > 0 ? filteredSkinSymptoms.map(symptom => (
                <div key={symptom} className="flex items-center space-x-2">
                  <Checkbox
                    id={`symptom-${symptom.replace(/\s+/g, '-')}`}
                    checked={selectedSymptoms.includes(symptom)}
                    onCheckedChange={() => handleSymptomToggle(symptom)}
                  />
                  <Label htmlFor={`symptom-${symptom.replace(/\s+/g, '-')}`} className="text-sm font-normal cursor-pointer">
                    {symptom}
                  </Label>
                </div>
              )) : <p className="text-muted-foreground text-center">No symptoms match your search.</p>}
            </div>
          </ScrollArea>
          <p className="text-xs text-muted-foreground mt-2">{selectedSymptoms.length} symptom(s) selected.</p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" onClick={() => {setSelectedSkinArea(null); setSkinConsultStep('subCategory'); setSelectedSymptoms([]); setSymptomSearchTerm('');}}>Back</Button>
          <Button onClick={handleProceedToSkinChat} className="bg-accent text-accent-foreground hover:bg-accent/80">
            Proceed to AI Chat
          </Button>
        </CardFooter>
      </Card>
    );
  };
  
  return (
    <div className="flex flex-col min-h-[calc(100vh-theme(spacing.14)-theme(spacing.12)-theme(spacing.2))] p-4 md:p-6 items-center">
      {/* Header Section */}
      <div className="w-full max-w-5xl mb-8 px-2">
        <div className="flex items-center justify-between w-full">
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2 mx-4 text-center flex-1 justify-center">
            <Stethoscope className="h-7 w-7 md:h-8 md:w-8 text-primary" />
            AI Preconsultation
          </h1>
          {consultationType ? (
            <Button 
              variant="outline" 
              onClick={() => { 
                setConsultationType(null); 
                resetGeneralConsultation(); 
                resetSkinConsultation(); 
              }}
              className="min-w-[150px] text-center"
            >
              Change Type
            </Button>
          ) : (
            <div className="min-w-[150px]" /> 
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full flex-1 flex flex-col items-center">
        {!consultationType && renderInitialChoiceCard()}

        {consultationType === 'general' && (
          <>
            {!allVitalsCollected && ActiveVitalStepComponent && currentVitalInfo ? (
              <Card className="w-full max-w-lg mx-auto shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <VitalCardIconComponent className="h-6 w-6 text-primary" />
                    {vitalCardTitle}
                  </CardTitle>
                  {vitalCardDescription && <CardDescription>{vitalCardDescription}</CardDescription>}
                </CardHeader>
                <CardContent>
                  <ActiveVitalStepComponent {...vitalComponentProps} />
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground">
                   Step {isPainStep ? `${VITAL_STEPS_CONFIG.findIndex(s => s.id === 'painLevel') + 1} (Pain - ${painSubStep})` : currentVitalIndex + 1} of {VITAL_STEPS_CONFIG.length}
                </CardFooter>
              </Card>
            ) : (
              <div className="w-full max-w-3xl flex-1 min-h-0">
                <ChatWindow initialPatientContext={formatVitalsContext()} patientName={patientName} />
              </div>
            )}
          </>
        )}

        {consultationType === 'skin' && (
          <>
            {skinConsultStep === 'category' && renderSkinCategorySelection()}
            {skinConsultStep === 'subCategory' && renderSkinSubCategorySelection()}
            {skinConsultStep === 'symptomSelection' && renderSymptomSelection()}
            {skinConsultStep === 'chat' && (
              <div className="w-full max-w-3xl flex-1 min-h-0">
                <ChatWindow initialPatientContext={formatSkinContext()} patientName={patientName} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

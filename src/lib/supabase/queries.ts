
'use server';

import { createClient } from './server'; // Changed import to server client
import type { Allergy, Condition, Medication, Vaccination, MedicalReport, Appointment, Prescription, PatientProfile } from '../types';

const supabase = createClient();

// --- General User Data ---
export async function getProfile(userId: string) {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle(); // Use maybeSingle to prevent error if profile doesn't exist yet

    if (error) {
        console.error('Error fetching profile:', error.message);
        return null;
    }
    return data;
}

// --- Allergy Queries ---
export async function getAllergies(userId: string): Promise<Allergy[]> {
    const { data, error } = await supabase
        .from('allergies')
        .select('*')
        .eq('user_id', userId);
    
    if (error) {
        console.error('Error fetching allergies:', error.message);
        return [];
    }
    return data || [];
}

// --- Condition Queries ---
export async function getConditions(userId: string): Promise<Condition[]> {
    const { data, error } = await supabase
        .from('conditions')
        .select('*')
        .eq('user_id', userId);
    
    if (error) {
        console.error('Error fetching conditions:', error.message);
        return [];
    }
    return data || [];
}

// --- Medication Queries ---
export async function getMedications(userId: string): Promise<Medication[]> {
    const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('user_id', userId);
    
    if (error) {
        console.error('Error fetching medications:', error.message);
        return [];
    }
    return data || [];
}

// --- Vaccination Queries ---
export async function getVaccinations(userId: string): Promise<Vaccination[]> {
    const { data, error } = await supabase
        .from('vaccinations')
        .select('*')
        .eq('user_id', userId);
    
    if (error) {
        console.error('Error fetching vaccinations:', error.message);
        return [];
    }
    return data || [];
}

// --- Medical Report Queries ---
export async function getMedicalReports(userId: string): Promise<MedicalReport[]> {
    const { data, error } = await supabase
        .from('medical_reports')
        .select('*')
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching medical reports:', error.message);
        return [];
    }
    return data || [];
}

// --- Appointment Queries (for doctors) ---
export async function getAppointmentsForDoctor(doctorId: string): Promise<Appointment[]> {
    const { data, error } = await supabase
        .from('appointments')
        .select(`
            *,
            profiles ( full_name )
        `)
        .eq('doctor_id', doctorId)
        .order('appointment_datetime', { ascending: true });

    if (error) {
        console.error('Error fetching appointments for doctor:', error.message);
        return [];
    }

    // Manually map patient name to the top level for easier access in the UI
    return (data || []).map(appt => ({
        ...appt,
        patientName: (appt.profiles as any)?.full_name || 'Unknown Patient'
    }));
}


// --- Prescription Queries (for doctors) ---
export async function getPrescriptionsForDoctor(doctorId: string): Promise<Prescription[]> {
    const { data, error } = await supabase
        .from('prescriptions')
        .select(`
            *,
            patient:profiles!prescriptions_patient_id_fkey ( full_name )
        `)
        .eq('doctor_id', doctorId)
        .order('date_issued', { ascending: false });

    if (error) {
        console.error('Error fetching prescriptions for doctor:', error.message);
        return [];
    }
    
    return (data || []).map(rx => ({
        ...rx,
        profiles: rx.patient 
    }));
}


// --- Patient Management Queries (for doctors) ---
export async function getPatientsForDoctor(doctorId: string): Promise<PatientProfile[]> {
    const { data, error } = await supabase
        .from('doctor_patient_assignments')
        .select(`
            profiles:patient_id ( id, full_name, role )
        `)
        .eq('doctor_id', doctorId);

    if (error) {
        console.error('Error fetching patients for doctor:', error.message);
        return [];
    }
    return (data?.map(item => (item.profiles as unknown as PatientProfile)) || []).filter(Boolean);
}

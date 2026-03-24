import { createClient } from '@supabase/supabase-js';

// Initialize Supabase
const supabaseUrl = 'https://hqqwsxidoadoakttutwu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxcXdzeGlkb2Fkb2FrdHR1dHd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNzkzNTgsImV4cCI6MjA4OTg1NTM1OH0.Noyk5bY_EzsDD1ncKNAvokKTdM2AutuMbi27-5dXQiA';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req, res) {
// ... rest of your code stays the same
    // Handle CORS for Vercel
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Insert data into Supabase
    const { error } = await supabase
        .from('contacts')
        .insert([{ name, email, message }]);

    if (error) {
        console.error("Supabase Error:", error);
        return res.status(500).json({ error: 'Failed to save message' });
    }

    return res.status(200).json({ success: true, message: 'Message saved successfully' });
}

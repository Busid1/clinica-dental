/*
  # Create appointments table

  1. New Tables
    - `appointments`
      - `id` (uuid, primary key) - Unique identifier for each appointment
      - `patient_name` (text) - Full name of the patient
      - `patient_email` (text) - Email address of the patient
      - `patient_phone` (text) - Phone number of the patient
      - `appointment_date` (date) - Date of the appointment
      - `appointment_time` (text) - Time slot for the appointment
      - `service` (text) - Type of dental service requested
      - `message` (text, optional) - Additional notes or comments from patient
      - `status` (text) - Status of the appointment (pending, confirmed, cancelled, completed)
      - `created_at` (timestamptz) - Timestamp when appointment was created
      - `updated_at` (timestamptz) - Timestamp when appointment was last updated

  2. Security
    - Enable RLS on `appointments` table
    - Add policy for public to create appointments (insert only)
    - Add policy for authenticated users to read all appointments (for admin purposes)
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  patient_email text NOT NULL,
  patient_phone text NOT NULL,
  appointment_date date NOT NULL,
  appointment_time text NOT NULL,
  service text NOT NULL,
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create appointments"
  ON appointments
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update appointments"
  ON appointments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
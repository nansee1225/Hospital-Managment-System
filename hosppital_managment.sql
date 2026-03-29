CREATE TABLE Department (
    dept_id    INT AUTO_INCREMENT PRIMARY KEY,
    dept_name  VARCHAR(100) NOT NULL UNIQUE,
    dept_head  VARCHAR(100),
    location   VARCHAR(100),
    contact_no VARCHAR(15)
);

CREATE TABLE Doctor (
    doctor_id      INT AUTO_INCREMENT PRIMARY KEY,
    first_name     VARCHAR(50)  NOT NULL,
    last_name      VARCHAR(50)  NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    dept_id        INT,
    phone          VARCHAR(15)  NOT NULL UNIQUE,
    email          VARCHAR(100) UNIQUE,
    salary         DECIMAL(10,2),
    join_date      DATE,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);

CREATE TABLE Patient (
    patient_id        INT AUTO_INCREMENT PRIMARY KEY,
    first_name        VARCHAR(50) NOT NULL,
    last_name         VARCHAR(50) NOT NULL,
    dob               DATE NOT NULL,
    gender            ENUM('Male','Female','Other') NOT NULL,
    blood_group       ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-'),
    phone             VARCHAR(15) NOT NULL,
    email             VARCHAR(100),
    address           TEXT,
    emergency_contact VARCHAR(15)
);

CREATE TABLE Room (
    room_id         INT AUTO_INCREMENT PRIMARY KEY,
    room_number     VARCHAR(10) NOT NULL UNIQUE,
    room_type       ENUM('General','ICU','Private','Semi-Private','Emergency') NOT NULL,
    dept_id         INT,
    capacity        INT DEFAULT 1,
    charges_per_day DECIMAL(8,2) NOT NULL,
    status          ENUM('Available','Occupied','Under Maintenance') DEFAULT 'Available',
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);

CREATE TABLE Appointment (
    appointment_id   INT AUTO_INCREMENT PRIMARY KEY,
    patient_id       INT NOT NULL,
    doctor_id        INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status           ENUM('Scheduled','Completed','Cancelled','No-Show') DEFAULT 'Scheduled',
    reason           TEXT,
    FOREIGN KEY (patient_id) REFERENCES Patient(patient_id),
    FOREIGN KEY (doctor_id)  REFERENCES Doctor(doctor_id)
);

CREATE TABLE Admission (
    admission_id   INT AUTO_INCREMENT PRIMARY KEY,
    patient_id     INT NOT NULL,
    doctor_id      INT NOT NULL,
    room_id        INT NOT NULL,
    admission_date DATE NOT NULL,
    discharge_date DATE,
    diagnosis      TEXT,
    status         ENUM('Admitted','Discharged') DEFAULT 'Admitted',
    FOREIGN KEY (patient_id) REFERENCES Patient(patient_id),
    FOREIGN KEY (doctor_id)  REFERENCES Doctor(doctor_id),
    FOREIGN KEY (room_id)    REFERENCES Room(room_id)
);

CREATE TABLE Medicine (
    medicine_id   INT AUTO_INCREMENT PRIMARY KEY,
    medicine_name VARCHAR(100) NOT NULL,
    category      VARCHAR(50),
    manufacturer  VARCHAR(100),
    unit_price    DECIMAL(8,2) NOT NULL,
    stock_qty     INT DEFAULT 0,
    expiry_date   DATE
);

CREATE TABLE Billing (
    bill_id          INT AUTO_INCREMENT PRIMARY KEY,
    patient_id       INT NOT NULL,
    admission_id     INT,
    bill_date        DATE,
    room_charges     DECIMAL(10,2) DEFAULT 0,
    doctor_charges   DECIMAL(10,2) DEFAULT 0,
    medicine_charges DECIMAL(10,2) DEFAULT 0,
    lab_charges      DECIMAL(10,2) DEFAULT 0,
    other_charges    DECIMAL(10,2) DEFAULT 0,
    paid_amount      DECIMAL(10,2) DEFAULT 0,
    payment_status   ENUM('Pending','Partial','Paid') DEFAULT 'Pending',
    payment_mode     ENUM('Cash','Card','UPI','Insurance'),
    FOREIGN KEY (patient_id)   REFERENCES Patient(patient_id),
    FOREIGN KEY (admission_id) REFERENCES Admission(admission_id)
);
INSERT INTO Department (dept_name, dept_head, location, contact_no) VALUES
('Cardiology',  'Dr. Rajesh Sharma', 'Block A', '0121-4456001'),
('Neurology',   'Dr. Priya Mehta',   'Block B', '0121-4456002'),
('Orthopedics', 'Dr. Anil Kumar',    'Block A', '0121-4456003'),
('Pediatrics',  'Dr. Sunita Rao',    'Block C', '0121-4456004'),
('Emergency',   'Dr. Vikram Singh',  'Block E', '0121-4456005');

INSERT INTO Doctor (first_name, last_name, specialization, dept_id, phone, email, salary, join_date) VALUES
('Rajesh','Sharma','Cardiologist',      1,'9876543210','rajesh@hospital.com',180000,'2018-06-15'),
('Priya', 'Mehta', 'Neurologist',       2,'9876543211','priya@hospital.com', 160000,'2019-03-20'),
('Anil',  'Kumar', 'Orthopedic Surgeon',3,'9876543212','anil@hospital.com',  170000,'2017-11-10'),
('Sunita','Rao',   'Pediatrician',      4,'9876543213','sunita@hospital.com',140000,'2020-01-05'),
('Vikram','Singh', 'Emergency Medicine',5,'9876543214','vikram@hospital.com',150000,'2016-08-22');

INSERT INTO Patient (first_name, last_name, dob, gender, blood_group, phone, address, emergency_contact) VALUES
('Rahul', 'Gupta',  '1990-05-14','Male',  'B+', '9811001001','Sector 12, Meerut','9811001010'),
('Anita', 'Sharma', '1985-09-22','Female','A+', '9811001002','Civil Lines, Meerut','9811001011'),
('Mohit', 'Agarwal','2005-03-30','Male',  'O+', '9811001003','Garh Road, Meerut','9811001012'),
('Pooja', 'Singh',  '1978-12-01','Female','AB-','9811001004','Shastri Nagar, Meerut','9811001013'),
('Deepak','Yadav',  '2000-07-19','Male',  'A-', '9811001005','Hapur Road, Meerut','9811001014');

INSERT INTO Room (room_number, room_type, dept_id, capacity, charges_per_day, status) VALUES
('101','General',      1,4,500.00, 'Available'),
('201','Private',      2,1,2000.00,'Available'),
('301','ICU',          5,1,5000.00,'Available'),
('401','General',      3,4,500.00, 'Available'),
('501','Semi-Private', 4,2,1200.00,'Available');

INSERT INTO Appointment (patient_id, doctor_id, appointment_date, appointment_time, status, reason) VALUES
(1,1,'2026-03-10','10:00:00','Completed','Chest pain'),
(2,2,'2026-03-11','11:30:00','Completed','Severe headache'),
(3,4,'2026-03-12','09:00:00','Completed','Fever and cough'),
(4,3,'2026-03-13','14:00:00','Completed','Knee pain'),
(5,1,'2026-03-25','10:30:00','Scheduled','Follow-up checkup');

INSERT INTO Admission (patient_id, doctor_id, room_id, admission_date, diagnosis, status) VALUES
(1,1,1,'2026-03-10','Acute Myocardial Infarction','Admitted'),
(2,2,2,'2026-03-11','Migraine with Aura','Admitted');

INSERT INTO Medicine (medicine_name, category, manufacturer, unit_price, stock_qty, expiry_date) VALUES
('Aspirin 75mg',     'Antiplatelet','Sun Pharma',5.00, 500,'2027-06-30'),
('Paracetamol 500mg','Analgesic',   'GSK',       2.00, 1000,'2028-01-31'),
('Amoxicillin 500mg','Antibiotic',  'Ranbaxy',   8.00, 400,'2026-12-31'),
('Ibuprofen 400mg',  'NSAID',       'Lupin',     6.00, 600,'2027-09-30'),
('Metformin 500mg',  'Antidiabetic','Mankind',   4.50, 450,'2027-05-31');

INSERT INTO Billing (patient_id, admission_id, bill_date, room_charges, doctor_charges, medicine_charges, lab_charges, other_charges, paid_amount, payment_status, payment_mode) VALUES
(1,1,'2026-03-15',4500.00,3000.00,850.00,550.00,200.00,9100.00,'Paid','Card'),
(2,2,'2026-03-16',6000.00,2500.00,200.00,350.00,150.00,6000.00,'Partial','Cash');
SHOW TABLES;
SELECT * FROM Department;
SELECT * FROM Doctor;
SELECT * FROM Patient;
SELECT * FROM Room;
SELECT * FROM Appointment;
SELECT * FROM Admission;
SELECT * FROM Medicine;
SELECT * FROM Billing;
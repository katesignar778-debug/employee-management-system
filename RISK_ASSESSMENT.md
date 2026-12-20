
# EMPLOYEE MANAGEMENT SYSTEM
# QUALITATIVE RISK ASSESSMENT PLAN

## 1. Project Overview

The Employee Management System (EMS) is a web-based application designed to manage employee information efficiently. It allows authorized users to log in, view employee records, add new employees, update information, and delete records.

The system uses React, TypeScript, and Supabase for authentication and database management.

## 2. Context and Assets

The following assets are important to the system:

| Asset | Description | Importance |
|---|---|---|
| ems-employees | Stores employee information such as names, email addresses, and phone numbers. | High |
| ems-users | Stores user profiles and admin roles. | High |
| Email Address | Used as employee contact information and login identification where applicable. | High |
| Phone Number | Contains employee contact information and is encrypted before database storage. | High |
| Login and Authentication | Controls access to the system. | Critical |
| Supabase REST API | Handles communication between the website and database. | High |
| Source Code | Contains the system's application logic and functionality. | High |

## 3. Threat and Vulnerability Analysis

| Threat | Vulnerability | Possible Impact |
|---|---|---|
| Unauthorized Access | Weak passwords or compromised login credentials. | Unauthorized users may access employee records. |
| Data Exposure | Improper database permissions or security policies. | Employee information may be exposed. |
| SQL/API Abuse | Improper access control or unauthorized API requests. | Records may be viewed or modified without permission. |
| Data Loss | Accidental deletion or lack of backup. | Important employee information may be lost. |
| Invalid Input | Users may enter incorrect or incomplete information. | Incorrect employee records may be stored. |
| Encryption Key Exposure | Unauthorized access to the phone encryption secret. | Encrypted phone numbers may be exposed. |

## 4. Risk Assessment Matrix

Risk Score = Likelihood × Impact

### Likelihood Scale

| Score | Description |
|---|---|
| 1 | Rare |
| 2 | Unlikely |
| 3 | Possible |
| 4 | Likely |
| 5 | Almost Certain |

### Impact Scale

| Score | Description |
|---|---|
| 1 | Insignificant |
| 2 | Minor |
| 3 | Moderate |
| 4 | Major |
| 5 | Severe |

### Risk Rating

| Risk Score | Level |
|---|---|
| 1–4 | Low |
| 5–9 | Medium |
| 10–15 | High |
| 16–25 | Critical |

## 5. Risk Assessment Results

| Identified Risk | Likelihood | Impact | Score | Risk Level |
|---|---:|---:|---:|---|
| Unauthorized Access | 3 | 5 | 15 | High |
| Data Exposure | 3 | 5 | 15 | High |
| SQL/API Abuse | 2 | 4 | 8 | Medium |
| Data Loss | 2 | 4 | 8 | Medium |
| Invalid Input | 3 | 3 | 9 | Medium |
| Encryption Key Exposure | 2 | 5 | 10 | High |

## 6. Risk Justification and Security Controls

### 1. Unauthorized Access

Likelihood: 3 – Possible  
Impact: 5 – Severe  
Risk Score: 15 – High

Justification:
Unauthorized access may happen if login credentials are compromised or shared with other people. This can allow unauthorized individuals to access employee information.

Security Controls:
- Implement login authentication.
- Use protected routes.
- Apply role-based access control.
- Restrict the Users page to administrators.

### 2. Data Exposure

Likelihood: 3 – Possible  
Impact: 5 – Severe  
Risk Score: 15 – High

Justification:
Employee information contains personal details such as email addresses and phone numbers. Improper database permissions may expose this information.

Security Controls:
- Enable Row Level Security (RLS) in Supabase.
- Apply appropriate database policies.
- Encrypt phone numbers before storing them.
- Keep sensitive encryption keys in Supabase Edge Function Secrets.

### 3. SQL/API Abuse

Likelihood: 2 – Unlikely  
Impact: 4 – Major  
Risk Score: 8 – Medium

Justification:
Unauthorized API requests may happen if database permissions and access controls are not properly configured.

Security Controls:
- Require authentication for protected database operations.
- Configure Supabase RLS policies.
- Validate user permissions.
- Avoid exposing secret keys in frontend code.

### 4. Data Loss

Likelihood: 2 – Unlikely  
Impact: 4 – Major  
Risk Score: 8 – Medium

Justification:
Employee records may be accidentally deleted or lost because of incorrect user actions or database problems.

Security Controls:
- Limit access to important operations.
- Confirm deletion actions before removing records.
- Maintain database backups.
- Regularly check database records.

### 5. Invalid Input

Likelihood: 3 – Possible  
Impact: 3 – Moderate  
Risk Score: 9 – Medium

Justification:
Users may enter incomplete or incorrect employee information, which can affect the accuracy of the database.

Security Controls:
- Require important fields.
- Validate email formats.
- Validate phone number inputs.
- Display error messages for invalid information.

### 6. Encryption Key Exposure

Likelihood: 2 – Unlikely  
Impact: 5 – Severe  
Risk Score: 10 – High

Justification:
If the encryption key becomes accessible to unauthorized individuals, encrypted phone numbers may be decrypted and exposed.

Security Controls:
- Store encryption keys in Supabase Edge Function Secrets.
- Never place encryption keys in frontend code.
- Restrict access to project secrets.
- Use secure encryption methods.

## 7. Conclusion

The risk assessment identifies possible threats that may affect the confidentiality, integrity, and availability of the Employee Management System.

The system applies authentication, role-based access control, input validation, database security policies, and phone number encryption to reduce these risks.

Regular monitoring, proper database configuration, and responsible user access are important to maintain the security and reliability of the system.

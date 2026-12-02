# SentinelGate – AI-Powered Digital Border Management System

## Overview

SentinelGate is an intelligent digital border management system designed to enhance international border security through automated passport verification, traveler risk assessment, and real-time threat monitoring.

Inspired by modern digital identity verification systems such as DigiYatra, SentinelGate aims to modernize traditional border control processes by combining passport scanning, facial verification, risk analysis, and geospatial visualization into a centralized monitoring platform.

The system helps identify potentially high-risk travelers, detect suspicious passport activity, and provide border security personnel with an interactive overview of international traveler movements.

## Project Objectives

The primary objectives of SentinelGate are:

- Automate traveler identity verification through passport scanning and facial verification.
- Assess traveler risk using multiple security parameters.
- Identify suspicious travelers through automated risk classification.
- Visualize international traveler movements through an interactive world map.
- Detect duplicate passports and watchlisted individuals.
- Provide real-time threat alerts to support border security operations.

## Key Features

### 1. Digital Passport Verification
- Passport scanning and traveler information extraction.
- Facial verification support.
- Automated passport information processing.
- Passport format validation.

### 2. Intelligent Risk Assessment

SentinelGate incorporates a multi-factor risk assessment mechanism to evaluate travelers.

The risk assessment considers the following parameters:

- **Country Risk:** Evaluates the risk associated with the traveler's country.
- **Passport Format Risk:** Identifies irregularities in passport formats.
- **OCR Confidence Risk:** Considers the confidence level of passport text extraction.
- **Behavior Risk:** Evaluates suspicious behavioral indicators.
- **Duplicate Passport Risk:** Identifies potential duplicate passport records.

### 3. Risk Classification

Travelers are categorized based on their calculated risk scores:

- **Clear:** Traveler passes the configured risk assessment threshold.
- **Moderate Risk:** Traveler requires additional verification.
- **High Risk:** Traveler is flagged for further security inspection.

### 4. Interactive Global Monitoring

- Interactive world map using Leaflet.js.
- Visualization of international traveler locations.
- Country-based geographical markers.
- Flight route visualization towards India.
- Identification of high-risk traveler movements.
- Blinking red indicators for high-risk alerts.

### 5. Threat Monitoring Dashboard

- Real-time threat alerts.
- High-risk traveler identification.
- Watchlist detection.
- Risk distribution charts.
- Centralized traveler monitoring.

## Technology Stack

### Frontend
- Next.js (App Router)
- React.js
- Tailwind CSS

### Backend and Database
- Supabase

### Mapping and Geospatial Visualization
- Leaflet.js
- OpenStreetMap

### Core System Components
- Passport Information Processing
- Facial Verification
- Multi-Factor Risk Assessment
- Traveler Monitoring
- Watchlist Detection

## Risk Assessment Model

SentinelGate uses a weighted multi-factor risk assessment approach.

The overall risk score considers:

```text
Risk Score =
    Country Risk +
    Passport Format Risk +
    OCR Confidence Risk +
    Behavior Risk +
    Duplicate Passport Risk
```

The calculated score is used to classify travelers into different risk categories.

The system uses this classification to highlight travelers requiring additional verification and security inspection.

## System Architecture

SentinelGate follows a modern web application architecture consisting of the following components:

1. **User Interface:** Next.js and React.js provide the interactive dashboard.
2. **Styling:** Tailwind CSS provides the application's interface and responsive layouts.
3. **Database:** Supabase manages traveler-related information and application data.
4. **Passport Verification:** Processes passport information and supports facial verification.
5. **Risk Assessment Engine:** Evaluates travelers using multiple risk parameters.
6. **Geospatial Visualization:** Leaflet.js and OpenStreetMap provide interactive global mapping.
7. **Threat Monitoring:** Displays high-risk travelers, watchlist alerts, and risk analytics.

## Getting Started

### Prerequisites

Ensure that the following tools are installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd SentinelGate
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the project root directory and configure the required Supabase credentials.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Use the exact environment variable names configured in your application.

**5. Start the development server**

```bash
npm run dev
```

Open the following address in your browser:

```text
http://localhost:3000
```

## Future Enhancements

- Integration with official immigration and border control databases.
- Advanced AI-powered facial recognition.
- Improved passport fraud detection.
- Integration with international security watchlists.
- Enhanced anomaly detection in traveler movements.
- Advanced predictive risk analytics.
- Integration with airport and immigration management systems.

## Project Information

| Attribute | Details |
|---|---|
| Project Name | SentinelGate |
| Project Type | Digital Border Management System |
| Domain | Artificial Intelligence and Border Security |
| Batch Year | 2028 |
| Department | Computer Science and Business Systems |
| Institution | BMS College of Engineering |

## Contributors

Developed as an initiative to explore the application of Artificial Intelligence, automated identity verification, and geospatial technologies in modern border security management.

## License

This project is developed for academic and educational purposes.

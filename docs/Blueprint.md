<p align="center">
  <a href="https://www.inteli.edu.br/">
    <img src="../assets/readme/logo-inteli.png" alt="Inteli" width="200px">
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.equiem.com/">
    <img src="../assets/readme/equiem-logo.jpg" alt="Equiem" width="200px">
  </a>
</p>

# Compass

---

# Table of Contents

1. [Service Blueprint](#1-service-blueprint)
2. [Service Blueprint Objective](#2-service-blueprint-objective)  
3. [The Five Swim Lanes](#3-the-swim-lanes)  
4. [Mapping the Lines](#4-mapping-the-lines)  
5. [Technical Analysis & Fail Points](#5-technical-analysis--fail-points)  
6. [Conclusion](#6-conclusion)

---

# 1. Service Blueprint

<div align="center">
<sub>FIGURE XX – Service Blueprint</sub><br>
  <img src="../assets/diagrams/serviceBlueprint.jpg" width="100%" alt="Risk Matrix"><br>
  <sup>Source: Material produced by the authors, 2026.</sup>
</div>

# 2. Service Blueprint Objective

The objective of this artifact is to map the **end-to-end onboarding lifecycle** for new Equiem Clients using the *Compass middleware*.

This blueprint identifies the critical dependencies between:

- Partner actions  
- Front-end interface responses  
- Complex back-end logic  
- Data transformation  
- Third-party API integration  

**Persona:** New Equiem Client  
**Primary Process:** Digital onboarding and technical documentation submission  

---

# 3. The Swim Lanes

## 3.1 Evidence

The elementes which the user interacts with:

1. **Email**
   As the user receives an access email, they have to interact with the platform and enter the link.

2. **Compass (Web Platform)**
   Compass, the project which is being built, is a web application in which the user will be able to conclude their actions described in their journey.

---

## 3.2 Customer Actions (The User Journey)

The chronological steps taken by the user to achieve the onboarding goal:

1. **Receive Access Email**  
   The user initiates the process by checking the invitation sent by the system.

2. **Enter Platform & Login**  
   The user interacts with the login portal to verify identity.

3. **Access Documentation**  
   The user navigates to the required documentation sections.

4. **Fill and Upload Template**  
   The user inputs data and uploads the completed documentation.

5. **Review and Send**  
   The user performs a final check for errors and submits the data.

---

## 3.3 Frontstage (Visible Software)

What the user sees the Compass system doing:

- **Interface Rendering:** Displaying the Login Screen and Documentation Forms  
- **Progress Tracking:** Showing a progress bar during document uploads  
- **Error Communication:** Displaying specific error messages for validation or API failures  

---

## 3.4 Backstage (Internal Processes)

Hidden actions triggered by user interaction:

- **User Validation:** Checking client credentials against the internal database  
- **Data Transformation:** Mapping client inputs into the required Equiem Schema  
- **Staging Storage:** Encrypting and saving data locally before external transmission  

---

## 3.5 Support Processes

The foundational services supporting the middleware:

- **Authentication System:** Core security layer for user access  
- **Postgres Database:** Internal storage for staging and retry logic  
- **Equiem API:** The external destination for the computed onboarding data  

---

# 4. Mapping the Lines

### Line of Interaction

Marked between **User Journey** and **Frontstage**, representing the moment a Client interacts with the software (e.g., clicking **"Send Documents"**).

### Line of Visibility

Positioned below the **Frontstage**.  
Processes like:

- Access validation  
- Sending the platform access email  

These are invisible to the user.

### Line of Internal Interaction

Positioned below the **Backstage**.  
Processes such as:

- Postgres Database writes  
- Equiem API calls  

These are non-visible server-side operations.

---

# 5. Technical Analysis & Fail Points

## 5.1 Bottlenecks & Fail Points

| Fail Point | Impact on Frontstage | Mitigation / Contingency |
|------------|---------------------|--------------------------|
| Database Connection Error | Prevent form submission; shows "Connection Timeout" | Automatic retry logic within the Backstage before failing |
| Equiem API Offline | Status stuck in "Under Review"; shows API Error Message | Data is persisted in Postgres staging for async re-transmission |
| Client-side Validation Error | Red error flags and field-specific tooltips appear | Real-time Regex validation to prevent broken data from hitting the server |

---

# 6. Conclusion

The construction of the Service Blueprint was essential to bridge the gap between user-centric design and technical implementation by providing architectural clarity for the hidden "Backstage" operations. By explicitly mapping the ecosystem, critical fail points and dependencies were identified - such as API timeouts and database persistence - allowing for the design of proactive mitigation strategies like retry logic and staged data storage. This mapping ensures a constant synchronicity between the user’s journey and the system's response, providing a single source of truth that aligns technical infrastructure with the client's needs. Ultimately, this artifact transforms the Compass middleware from a series of abstract functions into a cohesive, resilient, and transparent onboarding experience for every new Equiem client.


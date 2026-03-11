import { TemplateSchema } from "./template-schema";

export const BuildingSetupTemplate: TemplateSchema = {
    id: "building_setup",
    sheets: [
        {
            sheetName: "Commercial",
            columns: [
                { rawColumnName: "List all buildings on the Site", canonicalKey: "buildingName" },
                { rawColumnName: "How many levels are there in each building?", canonicalKey: "levelsCount" },
                { rawColumnName: "Occupants in the building", canonicalKey: "occupants" },
                { rawColumnName: "Building area in square metres/square feet", canonicalKey: "area" },
                { rawColumnName: "Create a new \"Area\"?", canonicalKey: "sectionName", isSectionHook: true }
            ]
        },
        {
            sheetName: "companyListings",
            columns: [
                { rawColumnName: "Company name", canonicalKey: "companyName" },
                { rawColumnName: "Company email domain(s)", canonicalKey: "companyEmail" },
                { rawColumnName: "Industry", canonicalKey: "industry" },
                { rawColumnName: "Company Attribute", canonicalKey: "companyAttribute" },
                { rawColumnName: "Building they are located in", canonicalKey: "buildingLocation" },
                { rawColumnName: "Level(s) they are located  on", canonicalKey: "levelsLocation" },
                { rawColumnName: "Approximate Number of Employees", canonicalKey: "employeesNumber" }
            ]
        },
        {
            sheetName: "residentialListing",
            columns: [
                { rawColumnName: "Apartment Name/No.", canonicalKey: "apartmentName" },
                { rawColumnName: "Building", canonicalKey: "building" },
                { rawColumnName: "Level", canonicalKey: "level" }
            ]
        }
    ]
};


export const BookableSpaces: TemplateSchema = {
    id: "bookable_spaces",
    sheets: [
        {
            sheetName: "bookable_list",
            columns: [
                { rawColumnName: "Amenity Title", canonicalKey: "amenityTitle" },
                { rawColumnName: "Amenity Type", canonicalKey: "amenityType" },
                { rawColumnName: "Capacity", canonicalKey: "capacity" },
                { rawColumnName: "Description", canonicalKey: "description" },
                { rawColumnName: "Images", canonicalKey: "images" },
                { rawColumnName: "Videos", canonicalKey: "videos" },
                { rawColumnName: "Hourly Rate", canonicalKey: "hourlyRate" },
                { rawColumnName: "Half Day Rate", canonicalKey: "halfDayRate" },
                { rawColumnName: "Full Day Rate", canonicalKey: "fullDayRate" },
                { rawColumnName: "Out of Hours Hourly Rate", canonicalKey: "outOfHoursHourlyRate" },
                { rawColumnName: "Weekend Hourly Rate", canonicalKey: "weekendHourlyRate" },
                { rawColumnName: "Start of Business Hours", canonicalKey: "startOfBusinessHours" },
                { rawColumnName: "End of Business Hours", canonicalKey: "endOfBusinessHours" },
                { rawColumnName: "Half Day Duration (Hours)", canonicalKey: "halfDayDurationHours" },
                { rawColumnName: "Payment Methods", canonicalKey: "paymentMethods" },
                { rawColumnName: "Room Configuration", canonicalKey: "roomConfiguration" },
                { rawColumnName: "Features", canonicalKey: "features" },
                { rawColumnName: "Shared Facilities", canonicalKey: "sharedFacilities" },
                { rawColumnName: "Start Date/End Date (e.g. if temporarily available)", canonicalKey: "availabilityDates" },
                { rawColumnName: "Prep Time Before\nThis is designed to give the property team to set up the resource if required. This time is not charged to bookers.", canonicalKey: "prepTimeBefore"},
                { rawColumnName: "Prep Time After\nThis is designed to give the property team time to clear the resource if required. This time is not charged to bookers.", canonicalKey: "prepTimeAfter"},
                { rawColumnName: "Minimum Notice Before Booking", canonicalKey: "minNoticeBeforeBooking" },
                { rawColumnName: "Maximum Time Before Booking", canonicalKey: "maxTimeBeforeBooking" },
                { rawColumnName: "Slots or Flexible:\nSlots have a defined start and end time.\nFlexible booking allows users to choose the start & end time for their booking", canonicalKey: "bookingType"},
                { rawColumnName: "Days Available", canonicalKey: "daysAvailable" },
                { rawColumnName: "Available From (Time)", canonicalKey: "availableFromTime" },
                { rawColumnName: "Available To (Time)", canonicalKey: "availableToTime" },
                { rawColumnName: "Minimum Booking Length", canonicalKey: "minBookingLength" },
                { rawColumnName: "Maximum Booking Length", canonicalKey: "maxBookingLength" },
                { rawColumnName: "Add Ons", canonicalKey: "addOns" },
                { rawColumnName: "Required Information", canonicalKey: "requiredInformation" },
                { rawColumnName: "Approval Required for Bookings", canonicalKey: "approvalRequired" },
                { rawColumnName: "Invite visitors to bookings", canonicalKey: "inviteVisitors" },
                { rawColumnName: "Who can book this resource?", canonicalKey: "whoCanBook" },
                { rawColumnName: "Is there a different rate for one or more audience?", canonicalKey: "differentRateForAudience" },
                { rawColumnName: "Are recurring bookings allowed?\nThis is only available if automatic approval is enabled", canonicalKey: "recurringBookingsAllowed"},
                { rawColumnName: "Is this resource dependent on other resources?", canonicalKey: "dependentOnOtherResources" },
                { rawColumnName: "Does this resource have it's own calendar?\nProvide Calendar Email address and ICS link", canonicalKey: "hasOwnCalendar"},
                { rawColumnName: "Provide any bookings terms & conditions", canonicalKey: "termsAndConditions" },
                { rawColumnName: "Notice Required for Cancellation", canonicalKey: "cancellationNoticeRequired" },
                { rawColumnName: "Cancellation Policy & Chargeable Fees", canonicalKey: "cancellationPolicy" }
            ]
        }
    ]
};

export const PermitsAndSettingsTemplate: TemplateSchema = {
    id: "configuration_questions",
    sheets: [
        {
            sheetName: "Permits Configuration Settings",
            columns: [
                {
                    rawColumnName: "Will you use the Equiem question templates or provide your own? Templates can be found on the following tabs.",
                    canonicalKey: "useEquiemTemplates"
                },
                {
                    rawColumnName: "Please indicate which question set(s) apply to which permit type: Access or Works",
                    canonicalKey: "questionSetsApplication"
                },
                {
                    rawColumnName: "Would you like question sets to be ticked or unticked by default? E.g. if ticked, a contractor will have to make a choice on which templates they don't require.",
                    canonicalKey: "defaultQuestionSetStatus"
                },
                {
                    rawColumnName: "Are comments mandatory?",
                    canonicalKey: "isCommentMandatory"
                },
                {
                    rawColumnName: "Would you like to capture the car registration?",
                    canonicalKey: "captureCarRegistration"
                },
                {
                    rawColumnName: "Will you be signing off permits digitally (ie. via iPad)?\nIf yes, please confirm you have the device in place and who should be able to sign permits digitally. Name(s) and Email Address(es)",
                    canonicalKey: "digitalSignOffDetails"
                },
                {
                    rawColumnName: "Do you want to stop contractors submitting permits without uploading documentation?",
                    canonicalKey: "blockSubmissionWithoutDocs"
                },
                {
                    rawColumnName: "What is the minimum notice period for a permit to be submitted?",
                    canonicalKey: "minNoticePeriod"
                },
                {
                    rawColumnName: "What is the maximum duration of a permit?",
                    canonicalKey: "maxPermitDuration"
                },
                {
                    rawColumnName: "Is contractor phone number mandatory?",
                    canonicalKey: "isContractorPhoneMandatory"
                },
                {
                    rawColumnName: "Do you have an essential documents / required reading? E.g. House Rules & Regs. If yes, please provide as an attachment upon return of this template.",
                    canonicalKey: "essentialDocumentsInfo"
                },
                {
                    rawColumnName: "Please list users who need to be notified of new permit submissions. Please provide name(s) and email address(es)",
                    canonicalKey: "usersToNotify"
                },
                {
                    rawColumnName: "Please list the Property Management team member(s) who need to be included in the training for this module, and what level of permit approval they require (1,2,3). Please provide name(s) and email address(es)",
                    canonicalKey: "trainingTeamMembers"
                }
            ]
        },
        {
            sheetName: "Confined Spaces",
            columns: [
                {
                    rawColumnName: "Incoming services (gas; electric; water; steam) have been isolated",
                    canonicalKey: "incomingServicesIsolated"
                },
                {
                    rawColumnName: "Gas monitoring equipment requirements have been identified and equipment made available before commencement of work. Personnel are trained in the use of this equipment",
                    canonicalKey: "gasMonitoringEquipmentReady"
                },
                {
                    rawColumnName: "Respiratory Protection Equipment requirements have been identified and equipment made available before commencement of work. Personnel are trained in the use of RPE equipment",
                    canonicalKey: "respiratoryProtectionReady"
                },
                {
                    rawColumnName: "Additional fire protection requirements have been identified and equipment made available before commencement of work. Personnel are trained in the use of this equipment",
                    canonicalKey: "fireProtectionReady"
                },
                {
                    rawColumnName: "Powered equipment/valves are isolated/shut off",
                    canonicalKey: "poweredEquipmentIsolated"
                },
                {
                    rawColumnName: "Certified safety belt and life line requirements have been identified and equipment made available before commencement of work. Personnel are trained in the use of this equipment",
                    canonicalKey: "safetyBeltLifeLineReady"
                },
                {
                    rawColumnName: "Supervision is provided for duration of works. Provide name and emergency contact number",
                    canonicalKey: "supervisionProvided"
                },
                {
                    rawColumnName: "Emergency and rescue procedures are in place and operatives trained",
                    canonicalKey: "emergencyProceduresInPlace"
                },
                {
                    rawColumnName: "Lighting equipment requirements have been identified and equipment made available before commencement of work",
                    canonicalKey: "lightingEquipmentReady"
                }
            ]
        },
        {
            sheetName: "Electrical Works",
            columns: [
                { rawColumnName: "Contractor Must Provide Rubber Matting to BS 921 unless already in place", canonicalKey: "rubberMattingBS921" },
                { rawColumnName: "Contractor Must Provide Rubber Matting to BE EN 61111:2009", canonicalKey: "rubberMattingBEEN61111" },
                { rawColumnName: "Regulation 14 Electricity at Work Regulations 1989. No Live working unless truly essential. Apparatus must be proven dead", canonicalKey: "regulation14NoLiveWorking" },
                { rawColumnName: "Switching Schedule is attached", canonicalKey: "switchingScheduleAttached" },
                { rawColumnName: "Prove apparatus dead with the use of suitable test instrument", canonicalKey: "proveApparatusDead" },
                { rawColumnName: "The system/equipment is efficiently connected to earth at the following identified points", canonicalKey: "systemConnectedToEarth" },
                { rawColumnName: "Specific Warning Notices on points of isolation/work to be provided", canonicalKey: "warningNoticesProvided" },
                { rawColumnName: "Reference No's of padlocks used, kept in a Safety Key Box", canonicalKey: "padlocksReferenceNos" }
            ]
        },
        {
            sheetName: "Fire Alarm Isolation",
            columns: [
                { rawColumnName: "Has a Fire Risk Assessment been conducted for the isolation/works and associated controls put in place", canonicalKey: "fireRiskAssessmentConducted" },
                { rawColumnName: "If Hot Works are being performed ensure the HOT WORKS PERMIT section is completed", canonicalKey: "hotWorksPermitCompleted" },
                { rawColumnName: "Confirm smoke detectors are being capped during isolation and caps removed on completion of works", canonicalKey: "smokeDetectorsCapped" },
                { rawColumnName: "How long the area will be isolated for is indicated on the permit or attached documents", canonicalKey: "isolationDurationIndicated" },
                { rawColumnName: "Confirm manual call points in the vicinity of the work area still active prior to works", canonicalKey: "manualCallPointsActive" },
                { rawColumnName: "The type of area being isolated has been indicated on the permit or attached documents (including stating whether High Risk or Low Risk)", canonicalKey: "isolationAreaTypeIndicated" },
                { rawColumnName: "Are the isolated detectors covering an emergency exit path? If so ensure Emergency Evacuation plans are in place/updated and all affected persons aware", canonicalKey: "emergencyExitPathCovered" },
                { rawColumnName: "The date and approximate time when the system is to be re-instated has been indicated on the permit or attached documents", canonicalKey: "reinstatementDateTimeIndicated" },
                { rawColumnName: "Ensure that the de-isolation procedures are carried out as per the Fire Safety Manual", canonicalKey: "deisolationProceduresFollowed" },
                { rawColumnName: "The number of devices being isolated has been indicated on the permit or attached documents", canonicalKey: "isolatedDevicesCountIndicated" },
                { rawColumnName: "Does the Work area have sufficient Sprinkler coverage", canonicalKey: "sufficientSprinklerCoverage" },
                { rawColumnName: "Is a manual Fire Watch in place? - state the frequency and who conducting in the comments", canonicalKey: "manualFireWatchInPlace" },
                { rawColumnName: "Means to raise the alarm in the event of a fire have been provided? Please state what means will be available and what actions should be taken in the com", canonicalKey: "meansToRaiseAlarmProvided" }
            ]
        },
        {
            sheetName: "Hot Works",
            columns: [
                { rawColumnName: "Site has been checked and all combustibles and flammable substances in the vicinity of the hot work will be removed or protected prior to commencement of works", canonicalKey: "siteCheckedCombustiblesRemoved" },
                { rawColumnName: "Fire detection system isolation has been agreed with Building Management", canonicalKey: "fireDetectionIsolationAgreed" },
                { rawColumnName: "Sprinkler system isolation agreed with Building Management and insurers notified where applicable", canonicalKey: "sprinklerIsolationAgreed" },
                { rawColumnName: "Additional fire protection requirements have been identified and equipment made available prior to commencement of works. Personnel are familiar with the use of the Fire Equipment", canonicalKey: "additionalFireProtectionReady" },
                { rawColumnName: "Fire watch to be posted and shall continue for a minimum of 30 minutes after the conclusion of the work; State by Whom and the Frequency", canonicalKey: "fireWatchPosted" },
                { rawColumnName: "Area to be inspected for combustion on completion of work and a Fire Watch conducted for a minimum of 30 minutes and shall continue for 30, 60 and 90 minutes after conclusion of the work. State who is", canonicalKey: "areaInspectedPostWork" },
                { rawColumnName: "Area to be inspected for combustion on completion of work and 30,60 and 90 minutes after", canonicalKey: "areaInspected30_60_90MinsAfter" },
                { rawColumnName: "Hot work conducted in areas with vertical or horizontal fire exposures that are not observable by a single individual shall have additional personnel assigned to fire watches to ensure that exposed areas are", canonicalKey: "additionalPersonnelForFireWatches" },
                { rawColumnName: "Fire alarm isolation has been agreed with Building Management", canonicalKey: "fireAlarmIsolationAgreed" },
                { rawColumnName: "All openings and gaps in walls, floors and risers, through which sparks could pass, are covered with sheets or non-combustible material. Beware of any risk of falls being created", canonicalKey: "openingsCovered" }
            ]
        },
        {
            sheetName: "Lone Working",
            columns: [
                { rawColumnName: "A specific Lone Working Risk Assessment and Safe System of Work is in place", canonicalKey: "riskAssessmentInPlace" },
                { rawColumnName: "Lone Worker has been inducted on the site procedures and the area being worked in", canonicalKey: "workerInducted" },
                { rawColumnName: "Site specific Lone Working procedures have been explained", canonicalKey: "proceduresExplained" },
                { rawColumnName: "Security have been notified and a procedure is in place to ensure a communication log is kept to the prescribed frequency (no longer than every 30 minutes", canonicalKey: "securityNotifiedCommunicationLog" },
                { rawColumnName: "A fully operational two way radio or other suitable means of communication has been tested and issued", canonicalKey: "twoWayRadioIssued" },
                { rawColumnName: "Any medical conditions that may affect the Operative conducting the works have been considered, and control measures implemented", canonicalKey: "medicalConditionsConsidered" },
                { rawColumnName: "Emergency procedures and rescue plans are in place and operatives aware and trained in the procedures", canonicalKey: "emergencyProceduresInPlace" }
            ]
        },
        {
            sheetName: "Working at Height",
            columns: [
                { rawColumnName: "Are statutory inspections up to date and all safety equipment verified as safe to use", canonicalKey: "statutoryInspectionsUpToDate" },
                { rawColumnName: "Certified safety belt/harnesses and life line requirements have been identified and equipment made available before accessing work area", canonicalKey: "safetyBeltHarnessReady" },
                { rawColumnName: "Means to prevent falling equipment and materials are in place", canonicalKey: "preventFallingEquipmentInPlace" },
                { rawColumnName: "Emergency and rescue procedures are in place and operatives trained", canonicalKey: "emergencyProceduresInPlace" },
                { rawColumnName: "Fragile or non load bearing surfaces have been identified and contol measures are in place for safe working", canonicalKey: "fragileSurfacesIdentified" },
                { rawColumnName: "Suitable communications are in place", canonicalKey: "suitableCommunicationsInPlace" },
                { rawColumnName: "Personnel are trained in the use of all equipment associated with these works", canonicalKey: "personnelTrainedInEquipment" },
                { rawColumnName: "Weather conditions have been checked and considered suitable for works to proceed", canonicalKey: "weatherConditionsSuitable" },
                { rawColumnName: "Work area will be cordoned off with suitable barriers and signage to prevent injury to others", canonicalKey: "workAreaCordonedOff" }
            ]
        }
    ]
};

export const TemplatesCatalog: Record<string, TemplateSchema> = {
    "building_setup": BuildingSetupTemplate,
    "bookable_spaces": BookableSpaces,
    "configuration_questions": PermitsAndSettingsTemplate
};
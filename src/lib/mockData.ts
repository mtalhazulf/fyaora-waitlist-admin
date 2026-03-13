import type { ServiceProvider, SortState } from "@/types/waitlist";

const companyNames = [
  "Jones Cleaning", "Gler Services", "Watson Home Care", "Gler Solutions", "Jones Pro Clean",
  "Gler Group", "Jones & Sons", "Gler Premium", "Jones Elite", "Gler Corp",
  "Sarah's Valet", "CleanPro Solutions", "Wilson Cleaning Co", "Sparkle Services Ltd", "Emma's Home Care",
  "Premium Clean Ltd", "Brown Auto Care", "FreshStart Services", "Taylor Window Co", "TopShine Cleaners",
  "White Housekeeping", "BrightClean Pro", "Green Valet Services", "Elite Maids Co", "Harris Window Care",
  "Spotless Agency", "Moore Home Services", "CleanKing Services", "Jackson Valet Co", "PureClean Group",
  "Evans Window Co", "ProClean Solutions", "Roberts Home Care", "Diamond Cleaners", "Walker Valet Pro",
  "RoyalClean Ltd", "Thompson Windows", "NeatFreaks Pro", "Hall Housekeeping", "SwiftClean Agency",
  "Lewis Auto Valet", "GreenClean Eco", "King Window Services", "CrystalClear Co", "Wright Home Care",
  "MasterMop Cleaners", "Scott Valet Services", "AlphaShine Pro", "Baker Window Co", "TidyHome Solutions",
];

const contactEmails = [
  "adam.jones@gmail.com", "lisa.anderson@email.com", "albert.watson@gmail.com", "contact@gler.com", "adam.jones@gmail.com",
  "support@gler.com", "adam.jones@gmail.com", "info@gler.com", "adam.jones@gmail.com", "sales@gler.com",
  "sarah.johnson@gmail.com", "lisa.anderson@email.com", "mike.wilson@outlook.com", "hello@sparkle.com", "emma.clark@yahoo.com",
  "info@premiumclean.co.uk", "david.brown@gmail.com", "contact@freshstart.com", "lisa.taylor@hotmail.com", "admin@topshine.co.uk",
  "james.white@gmail.com", "info@brightclean.com", "rachel.green@outlook.com", "contact@elitemaids.co.uk", "tom.harris@gmail.com",
  "hello@spotless.com", "anna.moore@yahoo.com", "admin@cleanking.com", "peter.jackson@gmail.com", "info@pureclean.co.uk",
  "sophie.evans@hotmail.com", "contact@proclean.com", "chris.roberts@gmail.com", "admin@diamond.co.uk", "kate.walker@outlook.com",
  "info@royalclean.com", "mark.thompson@gmail.com", "admin@neatfreaks.co.uk", "olivia.hall@yahoo.com", "hello@swiftclean.com",
  "ryan.lewis@gmail.com", "info@greenclean.co.uk", "natalie.king@outlook.com", "contact@crystalclear.com", "ben.wright@hotmail.com",
  "admin@mastermop.com", "claire.scott@gmail.com", "info@alphashine.co.uk", "george.baker@yahoo.com", "contact@tidyhome.com",
];

const countries = [
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "Scotland", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
  "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom", "United Kingdom",
];

const servicesMap: string[][] = [
  ["housekeeping"], ["window cleaning"], ["housekeeping"], ["window cleaning"], ["housekeeping"],
  ["window cleaning"], ["housekeeping"], ["window cleaning"], ["housekeeping"], ["window cleaning"],
  ["car valet", "housekeeping"], ["housekeeping", "window cleaning"], ["window cleaning"], ["car valet"], ["housekeeping", "car valet"],
  ["window cleaning", "housekeeping"], ["car valet"], ["housekeeping"], ["window cleaning", "car valet"], ["car valet", "housekeeping"],
  ["housekeeping"], ["window cleaning"], ["car valet"], ["housekeeping", "window cleaning"], ["window cleaning"],
  ["car valet", "window cleaning"], ["housekeeping"], ["window cleaning"], ["car valet", "housekeeping"], ["housekeeping"],
  ["window cleaning"], ["car valet"], ["housekeeping"], ["window cleaning", "car valet"], ["car valet"],
  ["housekeeping", "window cleaning"], ["window cleaning"], ["car valet"], ["housekeeping"], ["window cleaning", "housekeeping"],
  ["car valet"], ["housekeeping"], ["window cleaning"], ["car valet", "housekeeping"], ["housekeeping"],
  ["window cleaning"], ["car valet"], ["housekeeping", "car valet"], ["window cleaning"], ["car valet", "window cleaning"],
];

const customerTypes: ("Customer" | "Vendor")[] = [
  "Vendor", "Vendor", "Vendor", "Vendor", "Vendor",
  "Vendor", "Vendor", "Vendor", "Vendor", "Vendor",
  "Vendor", "Customer", "Vendor", "Customer", "Vendor",
  "Customer", "Vendor", "Customer", "Vendor", "Customer",
  "Vendor", "Customer", "Vendor", "Customer", "Vendor",
  "Customer", "Vendor", "Customer", "Vendor", "Customer",
  "Vendor", "Customer", "Vendor", "Customer", "Vendor",
  "Customer", "Vendor", "Customer", "Vendor", "Customer",
  "Vendor", "Customer", "Vendor", "Customer", "Vendor",
  "Customer", "Vendor", "Customer", "Vendor", "Customer",
];

const inviteStatuses: ("invited" | "active" | "pending")[] = [
  "pending", "active", "invited", "active", "active",
  "active", "active", "active", "active", "active",
  "active", "invited", "active", "pending", "active",
  "invited", "active", "active", "pending", "invited",
  "active", "active", "invited", "active", "pending",
  "active", "active", "invited", "active", "active",
  "pending", "active", "invited", "active", "active",
  "pending", "active", "invited", "active", "active",
  "pending", "active", "invited", "active", "active",
  "pending", "invited", "active", "active", "active",
];

const baseProviders = [
  { id: "1", email: "jonesadam@gmail.com", phoneNumber: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "-" as const },
  { id: "2", email: "Gler@app.com", phoneNumber: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" as const },
  { id: "3", email: "Albertwatson@gmail.com", phoneNumber: "+44 20 7946 0958", postcode: "OX1 2JD", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "11/10/2023", status: "Rejected" as const },
  { id: "4", email: "Gler@app.com", phoneNumber: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" as const },
  { id: "5", email: "jonesadam@gmail.com", phoneNumber: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" as const },
  { id: "6", email: "Gler@app.com", phoneNumber: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" as const },
  { id: "7", email: "jonesadam@gmail.com", phoneNumber: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" as const },
  { id: "8", email: "Gler@app.com", phoneNumber: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" as const },
  { id: "9", email: "jonesadam@gmail.com", phoneNumber: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" as const },
  { id: "10", email: "Gler@app.com", phoneNumber: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" as const },
  { id: "11", email: "sarah.johnson@gmail.com", phoneNumber: "+44 20 7946 1234", postcode: "EC1A 1BB", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "15/01/2024", status: "Onboarded" as const },
  { id: "12", email: "cleanpro@company.co.uk", phoneNumber: "+44 20 7946 5678", postcode: "W1A 0AX", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "08/02/2024", status: "Rejected" as const },
  { id: "13", email: "mike.wilson@outlook.com", phoneNumber: "+44 20 7946 9012", postcode: "B1 1BB", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "22/04/2024", status: "Onboarded" as const },
  { id: "14", email: "sparkleservices@biz.com", phoneNumber: "+44 20 7946 3456", postcode: "LS1 1UR", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "03/06/2024", status: "-" as const },
  { id: "15", email: "emma.clark@yahoo.com", phoneNumber: "+44 20 7946 7890", postcode: "NE1 4ST", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "17/07/2024", status: "Onboarded" as const },
  { id: "16", email: "premiumclean@ltd.co.uk", phoneNumber: "+44 20 7946 2345", postcode: "CF10 1EP", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "29/08/2024", status: "Rejected" as const },
  { id: "17", email: "david.brown@gmail.com", phoneNumber: "+44 20 7946 6789", postcode: "EH1 1YZ", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "05/09/2024", status: "Onboarded" as const },
  { id: "18", email: "freshstart@services.com", phoneNumber: "+44 20 7946 0123", postcode: "G1 1AA", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "12/10/2024", status: "Onboarded" as const },
  { id: "19", email: "lisa.taylor@hotmail.com", phoneNumber: "+44 20 7946 4567", postcode: "BS1 1HT", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "24/11/2024", status: "-" as const },
  { id: "20", email: "topshine@cleaners.co.uk", phoneNumber: "+44 20 7946 8901", postcode: "NG1 5FW", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "01/12/2024", status: "Rejected" as const },
  { id: "21", email: "james.white@gmail.com", phoneNumber: "+44 20 7946 1111", postcode: "PL1 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "10/01/2025", status: "Onboarded" as const },
  { id: "22", email: "brightclean@pro.com", phoneNumber: "+44 20 7946 2222", postcode: "SO14 7DU", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "18/01/2025", status: "Onboarded" as const },
  { id: "23", email: "rachel.green@outlook.com", phoneNumber: "+44 20 7946 3333", postcode: "L1 1JD", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "25/01/2025", status: "Rejected" as const },
  { id: "24", email: "elitemaids@service.co.uk", phoneNumber: "+44 20 7946 4444", postcode: "S1 2BJ", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "02/02/2025", status: "Onboarded" as const },
  { id: "25", email: "tom.harris@gmail.com", phoneNumber: "+44 20 7946 5555", postcode: "BA1 1SU", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "09/02/2025", status: "-" as const },
  { id: "26", email: "spotless@agency.com", phoneNumber: "+44 20 7946 6666", postcode: "CV1 1FY", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "16/02/2025", status: "Onboarded" as const },
  { id: "27", email: "anna.moore@yahoo.com", phoneNumber: "+44 20 7946 7777", postcode: "YO1 7HH", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "23/02/2025", status: "Onboarded" as const },
  { id: "28", email: "cleanking@services.com", phoneNumber: "+44 20 7946 8888", postcode: "PE1 1XA", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "02/03/2025", status: "Rejected" as const },
  { id: "29", email: "peter.jackson@gmail.com", phoneNumber: "+44 20 7946 9999", postcode: "IP1 1AD", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "09/03/2025", status: "Onboarded" as const },
  { id: "30", email: "pureclean@group.co.uk", phoneNumber: "+44 20 7946 1010", postcode: "EX1 1HS", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "14/03/2025", status: "Onboarded" as const },
  { id: "31", email: "sophie.evans@hotmail.com", phoneNumber: "+44 20 7946 1212", postcode: "NR1 3DD", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "20/03/2025", status: "-" as const },
  { id: "32", email: "proclean@solutions.com", phoneNumber: "+44 20 7946 1313", postcode: "DE1 1QQ", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "25/03/2025", status: "Onboarded" as const },
  { id: "33", email: "chris.roberts@gmail.com", phoneNumber: "+44 20 7946 1414", postcode: "MK9 3XS", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "01/04/2025", status: "Rejected" as const },
  { id: "34", email: "diamond@cleaners.co.uk", phoneNumber: "+44 20 7946 1515", postcode: "RG1 1AH", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "07/04/2025", status: "Onboarded" as const },
  { id: "35", email: "kate.walker@outlook.com", phoneNumber: "+44 20 7946 1616", postcode: "OX2 6GG", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "13/04/2025", status: "Onboarded" as const },
  { id: "36", email: "royalclean@ltd.com", phoneNumber: "+44 20 7946 1717", postcode: "CB2 1TN", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "19/04/2025", status: "-" as const },
  { id: "37", email: "mark.thompson@gmail.com", phoneNumber: "+44 20 7946 1818", postcode: "BN1 1AE", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "25/04/2025", status: "Onboarded" as const },
  { id: "38", email: "neatfreaks@pro.co.uk", phoneNumber: "+44 20 7946 1919", postcode: "GU1 1AA", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "01/05/2025", status: "Rejected" as const },
  { id: "39", email: "olivia.hall@yahoo.com", phoneNumber: "+44 20 7946 2020", postcode: "SN1 1BD", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "07/05/2025", status: "Onboarded" as const },
  { id: "40", email: "swiftclean@agency.com", phoneNumber: "+44 20 7946 2121", postcode: "CT1 1BA", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "13/05/2025", status: "Onboarded" as const },
  { id: "41", email: "ryan.lewis@gmail.com", phoneNumber: "+44 20 7946 2323", postcode: "TQ1 1AA", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "19/05/2025", status: "-" as const },
  { id: "42", email: "greenclean@eco.co.uk", phoneNumber: "+44 20 7946 2424", postcode: "HR1 2PJ", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "25/05/2025", status: "Onboarded" as const },
  { id: "43", email: "natalie.king@outlook.com", phoneNumber: "+44 20 7946 2525", postcode: "WR1 1DT", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "31/05/2025", status: "Rejected" as const },
  { id: "44", email: "crystalclear@services.com", phoneNumber: "+44 20 7946 2626", postcode: "GL1 1SS", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "06/06/2025", status: "Onboarded" as const },
  { id: "45", email: "ben.wright@hotmail.com", phoneNumber: "+44 20 7946 2727", postcode: "LN1 1AA", vendorType: "Independent" as const, serviceOffering: "Housekeeping", signupDate: "12/06/2025", status: "Onboarded" as const },
  { id: "46", email: "mastermop@cleaners.com", phoneNumber: "+44 20 7946 2828", postcode: "DT1 1JJ", vendorType: "Company" as const, serviceOffering: "Window Cleaning", signupDate: "18/06/2025", status: "-" as const },
  { id: "47", email: "claire.scott@gmail.com", phoneNumber: "+44 20 7946 2929", postcode: "SP1 1EJ", vendorType: "Independent" as const, serviceOffering: "Car Valet", signupDate: "24/06/2025", status: "Rejected" as const },
  { id: "48", email: "alphashine@pro.co.uk", phoneNumber: "+44 20 7946 3030", postcode: "TA1 1XB", vendorType: "Company" as const, serviceOffering: "Housekeeping", signupDate: "30/06/2025", status: "Onboarded" as const },
  { id: "49", email: "george.baker@yahoo.com", phoneNumber: "+44 20 7946 3131", postcode: "BH1 1AA", vendorType: "Independent" as const, serviceOffering: "Window Cleaning", signupDate: "06/07/2025", status: "Onboarded" as const },
  { id: "50", email: "tidyhome@solutions.com", phoneNumber: "+44 20 7946 3232", postcode: "PO1 1AA", vendorType: "Company" as const, serviceOffering: "Car Valet", signupDate: "12/07/2025", status: "Onboarded" as const },
];

export const mockServiceProviders: ServiceProvider[] = baseProviders.map((p, i) => ({
  ...p,
  companyName: companyNames[i],
  contactEmail: contactEmails[i],
  country: countries[i],
  customerType: customerTypes[i],
  inviteStatus: inviteStatuses[i],
  services: servicesMap[i],
  internalNotes: "",
}));

export function filterProviders(
  providers: ServiceProvider[],
  filters: {
    postcode?: string;
    registrationStatus?: string[];
    vendorType?: string[];
    serviceOffering?: string[];
    search?: string;
    dateStart?: string;
    dateEnd?: string;
  }
): ServiceProvider[] {
  return providers.filter((p) => {
    if (filters.postcode) {
      const cleaned = filters.postcode.replace(/\s/g, "").toUpperCase();
      const providerCleaned = p.postcode.replace(/\s/g, "").toUpperCase();
      if (!providerCleaned.includes(cleaned)) return false;
    }

    if (filters.registrationStatus?.length && !filters.registrationStatus.includes(p.status)) {
      return false;
    }

    if (filters.vendorType?.length && !filters.vendorType.includes(p.vendorType)) {
      return false;
    }

    if (filters.serviceOffering?.length && !filters.serviceOffering.includes(p.serviceOffering)) {
      return false;
    }

    if (filters.dateStart || filters.dateEnd) {
      const parts = p.signupDate.split("/");
      if (parts.length === 3) {
        const signupDate = new Date(+parts[2], +parts[1] - 1, +parts[0]);
        if (filters.dateStart) {
          const startDate = new Date(filters.dateStart);
          if (signupDate < startDate) return false;
        }
        if (filters.dateEnd) {
          const endDate = new Date(filters.dateEnd);
          if (signupDate > endDate) return false;
        }
      }
    }

    if (filters.search) {
      const q = filters.search.toLowerCase().trim();
      if (q.length < 2) return true;
      return (
        p.email.toLowerCase().includes(q) ||
        p.phoneNumber.includes(q) ||
        p.postcode.toLowerCase().includes(q) ||
        p.vendorType.toLowerCase().includes(q) ||
        p.serviceOffering.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q) ||
        p.companyName.toLowerCase().includes(q)
      );
    }

    return true;
  });
}

function parseDate(dateStr: string): number {
  const parts = dateStr.split("/");
  if (parts.length !== 3) return 0;
  return new Date(+parts[2], +parts[1] - 1, +parts[0]).getTime();
}

export function sortProviders(
  providers: ServiceProvider[],
  sort: SortState
): ServiceProvider[] {
  if (!sort.column) return providers;

  const sorted = [...providers];
  const dir = sort.direction === "asc" ? 1 : -1;

  sorted.sort((a, b) => {
    if (sort.column === "signupDate") {
      return (parseDate(a.signupDate) - parseDate(b.signupDate)) * dir;
    }

    const valA = a[sort.column!].toLowerCase();
    const valB = b[sort.column!].toLowerCase();
    return valA.localeCompare(valB) * dir;
  });

  return sorted;
}

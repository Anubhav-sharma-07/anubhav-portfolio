export interface ShapFeature {
  name: string;
  value: number;
  category: "permissions" | "api_calls" | "urls";
  explanation: string;
}

export interface LimeFeature {
  name: string;
  value: number; // positive = malware (red), negative = benign (green)
  category: string;
}

export const shapMalwareData: ShapFeature[] = [
  {
    name: "android.permission.SEND_SMS",
    value: 0.18,
    category: "permissions",
    explanation: "Allows the application to send SMS messages. Malware often uses this to subscribe users to premium services without their consent."
  },
  {
    name: "api_call::sendTextMessage",
    value: 0.16,
    category: "api_calls",
    explanation: "Triggers the system SMS manager to send messages, indicating background monetization or command-and-control communication."
  },
  {
    name: "api_call::execShellCmd",
    value: 0.15,
    category: "api_calls",
    explanation: "Executes native shell commands on the device. This is a severe threat indicator, pointing to privilege escalation or custom binary runs."
  },
  {
    name: "url::http_external",
    value: 0.13,
    category: "urls",
    explanation: "Connects to external unsecured HTTP domains. Often linked with command-and-control servers or malicious payload downloads."
  },
  {
    name: "android.permission.RECEIVE_BOOT_COMPLETED",
    value: 0.12,
    category: "permissions",
    explanation: "Launches the application automatically upon system boot, allowing persistent background monitoring or execution."
  },
  {
    name: "api_call::getDeviceId",
    value: 0.11,
    category: "api_calls",
    explanation: "Fetches unique hardware identifiers (IMEI/MEID) for device tracking, commonly used in user profiling and credential theft."
  },
  {
    name: "android.permission.READ_CONTACTS",
    value: 0.10,
    category: "permissions",
    explanation: "Grants access to the user's contact list, enabling phishing vectors or malware propagation to contacts."
  },
  {
    name: "api_call::getSubscriberId",
    value: 0.08,
    category: "api_calls",
    explanation: "Collects the IMSI identifier linked to the SIM card, posing high privacy risk and subscription fraud possibilities."
  },
  {
    name: "android.permission.WRITE_EXTERNAL_STORAGE",
    value: 0.07,
    category: "permissions",
    explanation: "Enables creating and editing files in shared storage. Malicious payloads often write temporary configurations here."
  },
  {
    name: "android.permission.INTERNET",
    value: 0.06,
    category: "permissions",
    explanation: "Gives general access to network sockets, allowing telemetry leaks or command retrieval."
  },
  {
    name: "api_call::loadUrl",
    value: 0.05,
    category: "api_calls",
    explanation: "Loads specific web links dynamically inside WebViews, a practice commonly used for dynamic click fraud or loading phishing forms."
  },
  {
    name: "android.permission.ACCESS_FINE_LOCATION",
    value: 0.04,
    category: "permissions",
    explanation: "Pinpoints high-precision GPS coordinates, indicating unauthorized location tracking or geo-fenced payloads."
  },
  {
    name: "android.permission.CAMERA",
    value: 0.03,
    category: "permissions",
    explanation: "Accesses front/rear cameras, associated with spying, blackmail, or remote screenshot captures."
  },
  {
    name: "api_call::getNetworkInfo",
    value: 0.02,
    category: "api_calls",
    explanation: "Queries active Wi-Fi or cellular states, used to delay payloads until a high-speed unmetered connection is available."
  },
  {
    name: "api_call::startActivity",
    value: 0.01,
    category: "api_calls",
    explanation: "Launches dynamic app pages, occasionally used to overlay transparent login traps on top of legitimate apps."
  }
];

export const shapBenignData: ShapFeature[] = [
  {
    name: "android.permission.INTERNET",
    value: 0.17,
    category: "permissions",
    explanation: "Commonly used to fetch data APIs, synchronizing app resources over standard network channels."
  },
  {
    name: "api_call::getNetworkInfo",
    value: 0.14,
    category: "api_calls",
    explanation: "Checks connection quality or type (WiFi/Cellular) to optimize query payload sizes for standard UX."
  },
  {
    name: "api_call::startActivity",
    value: 0.12,
    category: "api_calls",
    explanation: "Navigates between multiple UI pages when user triggers native navigation buttons."
  },
  {
    name: "android.permission.WRITE_EXTERNAL_STORAGE",
    value: 0.10,
    category: "permissions",
    explanation: "Required to cache local documents, download user media, or store lightweight user profiles."
  },
  {
    name: "api_call::loadUrl",
    value: 0.09,
    category: "api_calls",
    explanation: "Loads informational links (e.g. Terms of Service, Help Pages) inside standard system web layouts."
  },
  {
    name: "android.permission.ACCESS_FINE_LOCATION",
    value: 0.05,
    category: "permissions",
    explanation: "Gathers positioning details for valid geolocational features like showing local weather or mapping stores."
  },
  {
    name: "android.permission.CAMERA",
    value: 0.04,
    category: "permissions",
    explanation: "Used to snap profile pictures or scan verification codes under explicit user command."
  },
  {
    name: "android.permission.READ_CONTACTS",
    value: 0.03,
    category: "permissions",
    explanation: "Optionally reads user contacts to quickly populate sharing features or send invites, in standard social features."
  },
  {
    name: "android.permission.SEND_SMS",
    value: 0.02,
    category: "permissions",
    explanation: "Allows optional message notifications, rarely key to standard benign setups, leading to minor importance values."
  },
  {
    name: "api_call::sendTextMessage",
    value: 0.02,
    category: "api_calls",
    explanation: "Normal system call triggering to submit text notes under clear, direct user interactions."
  },
  {
    name: "api_call::execShellCmd",
    value: 0.01,
    category: "api_calls",
    explanation: "Standard command triggers, highly uncommon in standard user apps, showing negligible benign significance."
  },
  {
    name: "url::http_external",
    value: 0.01,
    category: "urls",
    explanation: "Minor external links pointing to standard assets or documentation sources, exhibiting low threat metrics."
  },
  {
    name: "android.permission.RECEIVE_BOOT_COMPLETED",
    value: 0.01,
    category: "permissions",
    explanation: "Infrequently sets boot triggers for widgets or background notifications, keeping malware risk profiles low."
  },
  {
    name: "api_call::getDeviceId",
    value: 0.01,
    category: "api_calls",
    explanation: "Seldom queries identity numbers in normal setups, leading to negligible impact ratings."
  },
  {
    name: "api_call::getSubscriberId",
    value: 0.01,
    category: "api_calls",
    explanation: "Virtually unused in standard benign logic, yielding negligible relevance weightings."
  }
];

export const limeData: LimeFeature[] = [
  { name: "android.permission.SEND_SMS", value: 0.45, category: "Malware Pushing" },
  { name: "api_call::execShellCmd", value: 0.38, category: "Malware Pushing" },
  { name: "url::http_external", value: 0.28, category: "Malware Pushing" },
  { name: "android.permission.RECEIVE_BOOT_COMPLETED", value: 0.15, category: "Malware Pushing" },
  { name: "api_call::getDeviceId", value: 0.12, category: "Malware Pushing" },
  { name: "android.permission.INTERNET", value: -0.10, category: "Benign Pushing" },
  { name: "api_call::startActivity", value: -0.18, category: "Benign Pushing" },
  { name: "android.permission.CAMERA", value: -0.22, category: "Benign Pushing" }
];

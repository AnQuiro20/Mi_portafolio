import type { CertificationData } from "@/types/content";

/** Los títulos traducidos están en el diccionario, por id. */
export const CERTIFICATIONS: CertificationData[] = [
  { id: "azureAiEssentials", issuers: ["Microsoft", "LinkedIn"], year: 2026, image: "Certificaciones/AzureAIEssentials.jpg", featured: true },
  { id: "aws", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/AWS.jpg", featured: true },
  { id: "azureMl", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/Azure.jpg", featured: true },
  {
    id: "medicalImaging",
    issuers: ["K-LAB"],
    year: 2025,
    image: "Certificaciones/Procesamiento de Imágenes Médicas con Deep Learning.jpg",
    featured: true,
  },
  { id: "pythonData", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/PythonData.jpg", featured: true },
  { id: "dataAnalysis", issuers: ["Microsoft", "LinkedIn"], year: 2026, image: "Certificaciones/AnalisisDatos.jpg", featured: true },
  { id: "genAi", issuers: ["Microsoft"], year: 2025, image: "Certificaciones/CredMicrosoft.jpg", featured: false },
  { id: "cybersecurity", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/Ciberseguridad.jpg", featured: false },
  { id: "webServices", issuers: ["K-LAB"], year: 2025, image: "Certificaciones/Fundamentos de Servicios WEB.jpg", featured: false },
  { id: "iotProduct", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/IoT.jpg", featured: false },
  { id: "iotSecuring", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/SecuringIoT.jpg", featured: false },
  { id: "wordpressRest", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/WordPressREST.jpg", featured: false },
  { id: "pythonAdvanced", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/PythonAvanzado.jpg", featured: false },
  { id: "pythonAdvanced2", issuers: ["LinkedIn Learning"], year: 2026, image: "Certificaciones/PythonAvanzado2.jpg", featured: false },
  { id: "github", issuers: ["Cursa"], year: 2025, image: "Certificaciones/Git.png", featured: false },
  { id: "compdes", issuers: ["COMPDES"], year: 2025, image: "Certificaciones/COMPDES.jpg", featured: false },
  { id: "fisu", issuers: ["FISU"], year: 2024, image: "Certificaciones/FISU.jpg", featured: false },
  { id: "softSkills", issuers: ["Maxwell Leadership"], year: 2023, image: "Certificaciones/HB.jpg", featured: false },
];

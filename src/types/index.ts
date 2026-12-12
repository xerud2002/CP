// Shared document requirements type for courier verification/profile
export interface DocumentRequirement {
  id: string;
  title: string;
  description: string;
  required: boolean;
  icon: 'id' | 'license' | 'company' | 'transport' | 'pet' | 'cold' | 'vehicle' | 'insurance';
  category: 'identity' | 'company' | 'transport' | 'special' | 'cold' | 'insurance';
  forServices?: string[];
}
export type UserRole = 'client' | 'curier' | 'admin';

export interface User {
  uid: string;
  email: string;
  role: UserRole;
  displayName?: string;
  nume?: string;
  prenume?: string;
  telefon?: string;
  firma?: string;
  createdAt?: Date;
  lastSeen?: Date;
  verified?: boolean;
}

export interface Order {
  id?: string;
  orderNumber?: number;
  uid_client?: string;
  courierId?: string;
  courierName?: string;
  nume?: string;
  email?: string;
  telefon?: string;
  serviciu?: string;
  tara_ridicare?: string;
  judet_ridicare?: string;
  oras_ridicare?: string;
  adresa_ridicare?: string;
  tara_livrare?: string;
  judet_livrare?: string;
  oras_livrare?: string;
  adresa_livrare?: string;
  greutate?: string;
  lungime?: string;
  latime?: string;
  inaltime?: string;
  cantitate?: string;
  tip_vehicul?: string;
  tip_animal?: string;
  descriere?: string;
  tip_programare?: 'data_specifica' | 'range' | 'flexibil';
  data_ridicare?: string;
  data_ridicare_end?: string;
  optiuni?: string[];
  tip_ofertanti?: string[];
  offerCourierIds?: string[]; // couriers who already sent an offer (used for the max_oferte limit)
  status?: 'noua' | 'acceptata' | 'in_tranzit' | 'livrata' | 'anulata' | 'in_lucru';
  observatii?: string;
  // Archive fields
  archived?: boolean;
  archivedAt?: Date | { toDate: () => Date };
  // Tractări Auto specific fields
  numar_inmatriculare?: string;
  motiv_tractare?: string;
  roti_functionale?: string;
  // Mobilă specific fields
  echipa_necesara?: string; // 'da' | 'nu'
  timestamp?: number;
  createdAt?: Date | { toDate: () => Date };
  nrOferte?: number;
  nrMesajeNoi?: number;
  // Curier-specific fields (legacy naming)
  tipColet?: string;
  expeditorTara?: string;
  expeditorJudet?: string;
  destinatarTara?: string;
  destinatarJudet?: string;
  dataColectare?: string;
  ora?: string;
  clientName?: string;
  clientPhone?: string;
}

export interface CourierProfile {
  uid: string;
  nume: string;
  telefon: string;
  denumire_firma?: string;
  adresa_sediu?: string;
  tara_sediu?: string;
  nr_inmatriculare?: string;
  cui?: string;
  iban?: string;
  services: string[];
  status: 'active' | 'pending' | 'suspended';
  verificationStatus?: 'verified' | 'pending' | 'none';
  insuranceStatus?: 'verified' | 'pending' | 'none';
  tipBusiness?: 'pf' | 'firma';
}

// Courier dashboard: latest message per sender (client chats + admin messages)
export interface CourierRecentMessage {
  id: string;
  orderId: string;
  orderNumber?: number;
  clientId?: string;
  senderName: string;
  senderRole: 'client' | 'curier' | 'admin';
  message: string;
  createdAt: Date;
  read?: boolean;
  senderId?: string;
  unreadCount?: number;
}

export interface CourierVerificationData {
  isVerified: boolean;
  approvedDocuments: string[];
  pendingDocuments: string[];
}

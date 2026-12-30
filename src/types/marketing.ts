export interface MarketingMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  referralCode: string;
  passwordHash: string;
  status: "ACTIVE" | "DISABLED";
  createdAt: string;
  updatedAt: string;
}

export type PublicMarketingMember = Omit<MarketingMember, "passwordHash">;

export type VisitFollowUpStatus =
  | "NEW"
  | "FOLLOW_UP"
  | "DEMO_SENT"
  | "CONVERTED";

export interface MarketingVisit {
  id: string;
  marketingMemberId: string;
  marketingMemberName: string;
  marketingMemberPhone: string;
  marketingMemberEmail: string;
  visitDate: string; // YYYY-MM-DD
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shopName: string;
  shopAddress: string;
  shopPhotoUrl?: string;
  notes: string;
  followUpStatus: VisitFollowUpStatus;
  convertedSubdomain?: string;
  convertedStoreName?: string;
  createdAt: string;
}

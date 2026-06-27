/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Industry {
  Manufacturing = 'Manufacturing',
  Commercial = 'Commercial',
  DataCenter = 'DataCenter',
  Hospital = 'Hospital',
  School = 'School',
  ChargingStation = 'ChargingStation',
  Other = 'Other'
}

export enum SalesStage {
  Untouched = 'Untouched',
  Reached = 'Reached',
  Diagnosed = 'Diagnosed',
  Proposal = 'Proposal',
  Contracting = 'Contracting',
  Filing = 'Filing',
  Active = 'Active',
  Renewal = 'Renewal',
  Lost = 'Lost'
}

export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export interface Customer {
  id: string;
  name: string;
  industry: Industry;
  annualConsumption: number; // 万度
  voltageLevel: string; // 10kV, 35kV, etc.
  region: string;
  lat?: number;
  lng?: number;
  isMarketActive: boolean; // 是否已入市
  contactName: string;
  contactRole: string;
  phone: string;
  source: string;
  stage: SalesStage;
  score: number; // 0-100
  grade: 'A' | 'B' | 'C' | 'D';
  estimatedSaving: number; // 预计年节省万元
  owner: string;
  lastContact: string;
  nextFollowUp?: string;
  tags: string[];
  painPoints: string[];
  talkingPoints?: string[];
  hasSolar?: boolean;
  hasStorage?: boolean;
}

export interface Opportunity {
  id: string;
  customerId: string;
  name: string;
  stage: SalesStage;
  amount: number; // 预计年化收益
  probability: number;
  riskLevel: RiskLevel;
  nextStep: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'PPT' | 'PDF' | 'Script' | 'Case' | 'Video' | 'Excel';
  industry: Industry[];
  stage: SalesStage[];
  url: string;
  usageCount: number;
  conversionRate: number;
}

export interface Diagnosis {
  id: string;
  customerId: string;
  scores: {
    cost: number;
    structure: number;
    market: number;
    potential: number;
  };
  totalScore: number;
  leakages: {
    title: string;
    description: string;
    estimatedLoss: number;
  }[];
  recommendations: string[];
  createdAt: string;
}

export interface AIRecommendation {
  id: string;
  agentType: string;
  targetId: string;
  content: string;
  confidence: number;
  accepted?: boolean;
}

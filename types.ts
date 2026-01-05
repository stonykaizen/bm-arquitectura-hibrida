
import React from 'react';

export interface BenchmarkData {
  name: string;
  words: number;
  baselineTime: number;
  patentTime: number;
  baselineKV: number;
  patentKV: number;
  baselineEnergy: number;
  patentEnergy: number;
  baselineWps: number;
  patentWps: number;
  topic: string;
  description: string;
}

export interface KPICardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
}

export interface ComparisonCardProps {
  title: string;
  baselineResult: string;
  patentResult: string;
  detailLabel: string;
  detailValue: string;
}

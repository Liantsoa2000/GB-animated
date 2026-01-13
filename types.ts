import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  role?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
'use client';
import { useCaseContext } from '@/app/context/CaseContext';

export const useCases = () => {
  return useCaseContext();
};
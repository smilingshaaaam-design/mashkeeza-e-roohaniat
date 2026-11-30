import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { prepareApprovedHD } from './scripts/prepare-approved-hd.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default async function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD) {
    try {
      await prepareApprovedHD();
    } catch (error) {
      // Preserve the approved, checked-in fallback assets if Sharp is unavailable.
      console.warn('[approved HD] Using existing approved assets:', error.message);
    }
  }
  return nextConfig;
}

'use client';

import dynamic from 'next/dynamic';

const Obsidian = dynamic(() => import('./Obsidian'), {
  ssr: false,
});

export default function ObsidianLoader() {
  return <Obsidian />;
}

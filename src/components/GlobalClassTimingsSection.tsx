import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe,
  Video,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { PagePath } from '../types';

interface GlobalClassTimingsSectionProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

type FocusZone = 'all' | 'est' | 'gmt' | 'cet' | 'aest';

interface GlobalTimingRow {
  id: string;
  program: string;
  audienceWindow: string;
  cadence: string;
  ist: string;
  est: string;
  gmt: string;
  cet: string;
  aest: string;
  actionPath: PagePath;
  preselectId?: string;
  actionLabel: string;
}

const ZONE_FILTERS: { id: FocusZone; label: string; city: string }[] = [
  { id: 'all', label: 'All Time Zones', city: 'Global View' },
  { id: 'est', label: 'EST (New York)', city: 'USA / Canada' },
  { id: 'gmt', label: 'GMT (London)', city: 'United Kingdom' },
  { id: 'cet', label: 'CET (Europe)', city: 'Berlin / Paris' },
  { id: 'aest', label: 'AEST (Sydney)', city: 'Australia' },
];

const GLOBAL_TIMING_ROWS: GlobalTimingRow[] = [
  {
    id: 'ttc-us-eu',
    program: 'Online Yoga Teacher Training from India (200–500hr)',
    audienceWindow: 'Americas Morning · UK & Europe Afternoon',
    cadence: 'Mon–Fri Live Zoom + HD Replay',
    ist: '7:30 PM IST',
    est: '9:00 AM EST',
    gmt: '2:00 PM GMT',
    cet: '3:00 PM CET',
    aest: '12:00 AM (+1)',
    actionPath: 'course-registration',
    preselectId: 'yoga-ttc:200hr',
    actionLabel: 'Enroll ($559)',
  },
  {
    id: 'pranayama-eu-au',
    program: 'Live Online Pranayama Classes & Hatha Alignment',
    audienceWindow: 'UK & Europe Morning · Australia Evening',
    cadence: 'Weekday Cohorts + Full Replays',
    ist: '12:30 PM IST',
    est: '2:00 AM (Replay)',
    gmt: '7:00 AM GMT',
    cet: '8:00 AM CET',
    aest: '5:00 PM AEST',
    actionPath: 'pranayama',
    actionLabel: 'View Track ($399+)',
  },
  {
    id: 'kundalini-us-au',
    program: 'Online Kundalini Awakening Course (KAP) & Yoga Nidra',
    audienceWindow: 'USA Evening · Australia Morning',
    cadence: 'Guided Practice + Live Q&A',
    ist: '5:30 AM IST',
    est: '7:00 PM (Prev Eve)',
    gmt: '12:00 AM (Replay)',
    cet: '1:00 AM (Replay)',
    aest: '10:00 AM AEST',
    actionPath: 'kundalini-activation',
    actionLabel: 'View Track ($599+)',
  },
  {
    id: 'sunday-meditation',
    program: 'Sunday Community Meditation (Energy Exchange Required)',
    audienceWindow: 'Weekly Global Sangha Gathering',
    cadence: 'Every Sunday · Live Interactive Zoom',
    ist: '6:30 PM IST',
    est: '8:00 AM EST',
    gmt: '1:00 PM GMT',
    cet: '2:00 PM CET',
    aest: '11:00 PM AEST',
    actionPath: 'program-registration',
    preselectId: 'sunday-seva',
    actionLabel: 'Join ($11 Sugg.)',
  },
  {
    id: 'healing-1on1',
    program: 'Spiritual Energy Healing & Lal-Kitab Astrology (1-on-1)',
    audienceWindow: 'USA, UK, Europe & Australia Private Slots',
    cadence: 'Mutually Coordinated (6 AM–10:30 PM IST)',
    ist: '6:00 AM–10:30 PM',
    est: '7:30 PM–12:00 PM',
    gmt: '6:00 AM–5:00 PM',
    cet: '7:00 AM–6:00 PM',
    aest: '10:30 AM–9:00 PM',
    actionPath: 'session-booking',
    preselectId: 'personal-reiki',
    actionLabel: 'Book ($32+ USD)',
  },
];

const QUICK_ZONES = [['India','Asia/Kolkata'],['New York','America/New_York'],['Los Angeles','America/Los_Angeles'],['London','Europe/London'],['Berlin','Europe/Berlin'],['Dubai','Asia/Dubai'],['Singapore','Asia/Singapore'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney']] as const;
const START_TIMES = ['19:30','12:30','05:30','18:30','06:00'];
function localTime(date:string,time:string,zone:string) {
  const instant = new Date(date+'T'+time+':00+05:30');
  return new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true,timeZoneName:'short'}).format(instant);
}
export const GlobalClassTimingsSection: React.FC<GlobalClassTimingsSectionProps> = ({onNavigate}) => {
  const [zone,setZone]=useState('Asia/Kolkata');
  const [date,setDate]=useState('2026-12-12');
  React.useEffect(()=>{setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata');setDate(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()));},[]);
  const intl=Intl as typeof Intl & {supportedValuesOf?:(key:string)=>string[]};
  const zones=Array.from(new Set([zone,...QUICK_ZONES.map(x=>x[1]),...(intl.supportedValuesOf?.('timeZone') || [])])).sort();
  const validDate=/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'2026-12-12';
  const sunday=new Date(validDate+'T12:00:00Z');sunday.setUTCDate(sunday.getUTCDate()+(7-sunday.getUTCDay())%7);
  return <section id="global-class-timings" className="max-w-7xl mx-auto w-full px-5 lg:px-12 py-16"><div className="rounded-3xl overflow-hidden border border-primary/30 shadow-xl bg-surface-container">
    <div className="p-7 sm:p-10 bg-gradient-to-br from-primary/15 via-surface-container to-secondary/15"><div className="flex items-center gap-3 text-primary"><Globe className="w-8 h-8"/><span className="text-xs font-bold tracking-widest uppercase">One global community · Live from India</span></div><h2 className="font-serif text-4xl mt-4">Live Global Class Timings</h2><p className="text-on-surface-variant mt-3">Your practice, your time zone. Select a city to instantly convert the India-based schedule.</p>
    <div className="flex flex-wrap gap-2 mt-6"><button type="button" onClick={()=>setZone(Intl.DateTimeFormat().resolvedOptions().timeZone)} className="rounded-full bg-primary-container text-on-primary px-4 py-2 text-sm">My local time</button>{QUICK_ZONES.map(([label,value])=><button type="button" key={value} aria-pressed={zone===value} onClick={()=>setZone(value)} className={'rounded-full border px-4 py-2 text-sm '+(zone===value?'bg-primary-container text-on-primary border-primary':'border-outline-variant/40')}>{label}</button>)}</div>
    <div className="grid sm:grid-cols-2 gap-4 mt-5"><label className="text-sm font-semibold">All time zones<select value={zone} onChange={e=>setZone(e.target.value)} className="block w-full mt-2 rounded-xl bg-surface-container-low border border-outline-variant/30 p-3">{zones.map(z=><option key={z} value={z}>{z.replace(/_/g,' ')}</option>)}</select></label><label className="text-sm font-semibold">Reference date (India)<input type="date" value={validDate} onChange={e=>setDate(e.target.value)} className="block w-full mt-2 rounded-xl bg-surface-container-low border border-outline-variant/30 p-3"/></label></div></div>
    <div className="p-5 sm:p-8 grid md:grid-cols-2 gap-4" aria-live="polite">{GLOBAL_TIMING_ROWS.map((row,i)=>{const d=i===3?sunday.toISOString().slice(0,10):validDate;return <article key={row.id} className="rounded-2xl border border-outline-variant/25 bg-surface-container-low p-5 flex flex-col gap-3"><span className="text-xs uppercase tracking-wide text-secondary font-semibold">{row.cadence}</span><h3 className="font-serif text-xl font-semibold">{row.program}</h3><div className="rounded-xl bg-primary/10 p-4"><div className="flex gap-2 items-center text-primary"><Clock className="w-5 h-5"/><span className="font-semibold text-lg">{localTime(d,START_TIMES[i],zone)}{i===4?' – '+localTime(d,'22:30',zone):''}</span></div><p className="text-xs mt-2 text-on-surface-variant">India: {row.ist} · {zone.replace(/_/g,' ')}</p></div><button type="button" onClick={()=>onNavigate(row.actionPath,row.preselectId)} className="self-start mt-auto rounded-full bg-primary-container text-on-primary px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2">{i===4?'Book session':i===3?'Join Sunday session':'Explore & enroll'}<ArrowRight className="w-4 h-4"/></button></article>})}</div>
    <div className="px-7 pb-7 text-sm text-on-surface-variant"><p>Times use the selected date and automatically account for daylight saving and date changes. Sunday meditation uses the next Sunday on or after the reference date. Other rows show indicative time windows; confirm actual cohort dates at enrollment.</p><a href={OFFICIAL_LINKS.liveZoomClassroomUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-semibold mt-4"><Video className="w-4 h-4"/>Join Live Zoom Classroom</a></div>
  </div></section>;
};

import React, { useState } from 'react';
import { ArrowRight, Clock, Globe, Video } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { PagePath } from '../types';

interface GlobalClassTimingsSectionProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}
const QUICK_ZONES = [['India','Asia/Kolkata'],['New York','America/New_York'],['Los Angeles','America/Los_Angeles'],['London','Europe/London'],['Berlin','Europe/Berlin'],['Dubai','Asia/Dubai'],['Singapore','Asia/Singapore'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney']] as const;

export const GlobalClassTimingsSection: React.FC<GlobalClassTimingsSectionProps> = ({onNavigate}) => {
  const [zone,setZone]=useState('Asia/Kolkata');
  const [date,setDate]=useState('');
  const [time,setTime]=useState('');
  React.useEffect(()=>{
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata');
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const part=(type:string)=>parts.find(p=>p.type===type)?.value || '';
    setDate(part('year')+'-'+part('month')+'-'+part('day'));
  },[]);
  const intl=Intl as typeof Intl & {supportedValuesOf?:(key:string)=>string[]};
  const zones=Array.from(new Set([zone,...QUICK_ZONES.map(x=>x[1]),...(intl.supportedValuesOf?.('timeZone') || [])])).sort();
  const instant=new Date(date+'T'+time+':00+05:30');
  const result=Number.isFinite(instant.getTime())?new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,timeZoneName:'short'}).format(instant):'';
  return <section id="global-class-timings" className="max-w-7xl mx-auto w-full px-5 lg:px-12 py-16"><div className="rounded-3xl overflow-hidden border border-primary/30 shadow-xl bg-surface-container">
    <div className="p-7 sm:p-10 bg-gradient-to-br from-primary/15 via-surface-container to-secondary/15"><div className="flex items-center gap-3 text-primary"><Globe className="w-8 h-8"/><span className="text-xs font-bold tracking-widest uppercase">One global community · Flexible scheduling</span></div><h2 className="font-serif text-4xl mt-4">Live Global Class Timings</h2><p className="text-on-surface-variant mt-3">Our courses do not have fixed class timings. Live classes and personal sessions are mutually coordinated according to students’ availability and time zones. Timings may be adjusted by mutual agreement.</p>
    <div className="mt-6 rounded-2xl border border-outline-variant/25 bg-surface-container-low p-5 sm:p-6"><h3 className="font-serif text-2xl">Plan your preferred time</h3><p className="text-sm text-on-surface-variant mt-2">Choose any proposed India time and see the equivalent in your selected time zone. This is a planning tool, not a confirmed class schedule.</p>
    <div className="flex flex-wrap gap-2 mt-5"><button type="button" onClick={()=>setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata')} className="rounded-full bg-primary-container text-on-primary px-4 py-2 text-sm">My local time</button>{QUICK_ZONES.map(([label,value])=><button type="button" key={value} aria-pressed={zone===value} onClick={()=>setZone(value)} className={'rounded-full border px-4 py-2 text-sm '+(zone===value?'bg-primary-container text-on-primary border-primary':'border-outline-variant/40')}>{label}</button>)}</div>
    <div className="grid sm:grid-cols-3 gap-4 mt-5"><label className="text-sm font-semibold">Time zone<select value={zone} onChange={e=>setZone(e.target.value)} className="block w-full mt-2 rounded-xl bg-surface-container border border-outline-variant/30 p-3">{zones.map(z=><option key={z} value={z}>{z.replace(/_/g,' ')}</option>)}</select></label><label className="text-sm font-semibold">Proposed date (India)<input type="date" value={date} onChange={e=>setDate(e.target.value)} className="block w-full mt-2 rounded-xl bg-surface-container border border-outline-variant/30 p-3"/></label><label className="text-sm font-semibold">Proposed time (IST)<input type="time" value={time} onChange={e=>setTime(e.target.value)} className="block w-full mt-2 rounded-xl bg-surface-container border border-outline-variant/30 p-3"/></label></div>
    <div aria-live="polite" className="mt-5 rounded-xl bg-primary/10 p-4 flex items-center gap-3"><Clock className="w-6 h-6 text-primary shrink-0"/><div><p className="text-xs text-on-surface-variant">{zone.replace(/_/g,' ')}</p><p className="text-lg font-semibold text-primary">{result || 'Choose your preferred time to convert'}</p></div></div><p className="text-xs mt-3 text-on-surface-variant">Automatically accounts for daylight saving and date changes. Final class timings are confirmed separately.</p></div>
    <div className="flex flex-wrap gap-3 mt-6"><button type="button" onClick={()=>onNavigate('course-registration')} className="rounded-full bg-primary-container text-on-primary px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">Enroll & discuss timings <ArrowRight className="w-4 h-4"/></button><button type="button" onClick={()=>onNavigate('contact-us')} className="rounded-full border border-primary/40 px-5 py-3 text-sm font-semibold">Discuss your availability</button><a href={OFFICIAL_LINKS.liveZoomClassroomUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-3 text-primary text-sm font-semibold"><Video className="w-4 h-4"/>Live Zoom Classroom</a></div>
    </div></div></section>;
};

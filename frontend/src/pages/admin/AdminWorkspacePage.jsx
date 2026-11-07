import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, GraduationCap, ShieldCheck, Users, ExternalLink } from 'lucide-react';
import api from '../../lib/api';

export default function AdminWorkspacePage(){
 const {data={},isLoading}=useQuery({queryKey:['admin-overview'],queryFn:()=>api.get('/admin/overview').then(r=>r.data)});
 const stats=[[Briefcase,data.jobs,'Active opportunities'],[FileText,data.applications,'Applications'],[GraduationCap,data.students,'Students'],[Users,data.alumni,'Alumni']];
 return <div className="space-y-8">
  <section className="flex flex-wrap items-end justify-between gap-5"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-orange-700">Administration</p><h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Admin workspace</h1><p className="mt-2 text-sm text-slate-500">Manage opportunities and get a quick view of the Alumii community.</p></div><a href={`${import.meta.env.VITE_API_URL?.replace('/api/v1','')||'http://127.0.0.1:8000'}/admin/`} target="_blank" rel="noreferrer" className="btn-secondary">Open Django admin <ExternalLink size={15}/></a></section>
  <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([Icon,value,label])=><div key={label} className="glass-card pointer-glow p-5"><span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-700"><Icon size={19}/></span><div className="text-3xl font-extrabold text-slate-900">{isLoading?'—':value??0}</div><p className="mt-1 text-sm text-slate-500">{label}</p></div>)}</section>
  <section><h2 className="mb-4 text-lg font-extrabold text-slate-900">Quick actions</h2><div className="grid gap-4 md:grid-cols-3"><Link to="/admin/jobs" className="glass-card pointer-glow p-6 transition hover:-translate-y-1"><Briefcase className="mb-4 text-orange-700"/><h3 className="font-bold text-slate-900">Manage opportunities</h3><p className="mt-1 text-sm text-slate-500">Review the job board and publish a new opportunity.</p></Link><Link to="/directory" className="glass-card pointer-glow p-6 transition hover:-translate-y-1"><Users className="mb-4 text-blue-700"/><h3 className="font-bold text-slate-900">Explore alumni</h3><p className="mt-1 text-sm text-slate-500">View alumni profiles, skills, and career paths.</p></Link><Link to="/stories" className="glass-card pointer-glow p-6 transition hover:-translate-y-1"><FileText className="mb-4 text-violet-700"/><h3 className="font-bold text-slate-900">Stories and news</h3><p className="mt-1 text-sm text-slate-500">Review community updates and achievements.</p></Link></div></section>
  <p className="flex items-center gap-2 text-xs text-slate-400"><ShieldCheck size={14}/> Admin metrics update from the live portal database.</p>
 </div>;
}

import { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, BookOpen, LogOut, Menu, X, Search, ChevronRight, ShieldCheck } from 'lucide-react';
import useAuthStore from '../store/authStore';

const navItems = [
  { to:'/jobs', icon:Briefcase, label:'Jobs & internships', studentFirst:true },
  { to:'/dashboard', icon:LayoutDashboard, label:'Dashboard' },
  { to:'/directory', icon:Users, label:'Alumni directory' },
  { to:'/stories', icon:BookOpen, label:'Stories & news' },
];
function titleFor(path) {
  if (path.startsWith('/admin/jobs')) return 'Job management';
  if (path.startsWith('/admin')) return 'Admin workspace';
  if (path.startsWith('/jobs/')) return 'Opportunity details';
  if (path.startsWith('/jobs')) return 'Jobs & internships';
  if (path.startsWith('/directory')) return 'Alumni directory';
  if (path.startsWith('/stories')) return 'Stories & news';
  if (path.startsWith('/profile')) return 'Your profile';
  return 'Dashboard';
}
export default function DashboardLayout() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [searchText,setSearchText] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const {user,logout,isAdmin} = useAuthStore();
  const signOut=async()=>{await logout();navigate('/login');};
  const items = user?.role === 'student' ? navItems : [...navItems.filter(item=>!item.studentFirst),navItems[0]];
  useEffect(()=>{
    const params=new URLSearchParams(location.search);
    setSearchText(location.pathname.startsWith('/jobs') ? params.get('search') || '' : '');
  },[location.pathname,location.search]);
  const trackTileGlow=(event)=>{
    if(event.pointerType==='touch') return;
    const tile=event.target.closest('.pointer-glow');
    if(!tile||!event.currentTarget.contains(tile)) return;
    const rect=tile.getBoundingClientRect();
    tile.style.setProperty('--pointer-x',`${event.clientX-rect.left}px`);
    tile.style.setProperty('--pointer-y',`${event.clientY-rect.top}px`);
  };
  const submitSearch=(event)=>{
    event.preventDefault();
    const value=searchText.trim();
    navigate(value ? `/jobs?search=${encodeURIComponent(value)}` : '/jobs');
    setMenuOpen(false);
  };
  return <div className="portal-light min-h-screen flex">
    {menuOpen&&<button aria-label="Close menu" onClick={()=>setMenuOpen(false)} className="fixed inset-0 bg-slate-900/30 z-30 lg:hidden"/>}
    <aside className={`${menuOpen?'translate-x-0':'-translate-x-full'} fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200 bg-white/90 transition-transform lg:static lg:translate-x-0`}>
      <Link to="/dashboard" className="flex h-[78px] shrink-0 items-center gap-3 border-b border-slate-100 px-6">
        <img src="/lpu-logo.jpg" alt="LPU" className="h-10 w-10 rounded-xl object-contain" />
        <div><strong className="block text-[15px] font-bold tracking-tight text-slate-900">Alumii</strong><span className="text-[11px] text-slate-500">Career community</span></div>
        <button type="button" onClick={(event)=>{event.preventDefault();setMenuOpen(false);}} className="ml-auto rounded-lg p-1 text-slate-400 lg:hidden"><X size={18}/></button>
      </Link>
      <div className="px-5 pt-7 pb-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</div>
      <nav className="space-y-1 px-3">{items.map(({to,icon:Icon,label})=>{const active=location.pathname===to||location.pathname.startsWith(`${to}/`);return <Link key={to} to={to} onClick={()=>setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition-colors ${active?'bg-orange-50 text-orange-700':'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}><Icon size={18} strokeWidth={active?2.3:1.9}/>{label}{active&&<ChevronRight className="ml-auto" size={15}/>}</Link>})}
        {isAdmin()&&<Link to="/admin" onClick={()=>setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold ${location.pathname.startsWith('/admin')?'bg-orange-50 text-orange-700':'text-slate-600 hover:bg-slate-50'}`}><ShieldCheck size={18}/>Admin workspace</Link>}
      </nav>
      <div className="mt-auto border-t border-slate-100 p-4"><div className="flex items-center gap-3 rounded-2xl bg-white/70 p-2.5"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 font-bold text-orange-700">{user?.name?.[0]?.toUpperCase()}</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-800">{user?.name}</div><div className="truncate text-xs capitalize text-slate-500">{user?.role}</div></div><button onClick={signOut} title="Sign out" className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-slate-700"><LogOut size={16}/></button></div><div className="px-2 pt-3 text-[10px] text-slate-400">Lovely Professional University</div></div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="portal-topbar sticky top-0 z-20 grid h-[78px] grid-cols-[minmax(0,1fr)_minmax(220px,460px)_auto] items-center gap-5 border-b border-slate-200/70 bg-white/75 px-4 backdrop-blur-2xl sm:px-7 lg:px-9">
        <div className="flex min-w-0 items-center gap-3"><button onClick={()=>setMenuOpen(true)} className="rounded-xl border border-slate-200 bg-white/70 p-2 text-slate-600 lg:hidden"><Menu size={19}/></button><div className="min-w-0"><div className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-400">Alumii portal</div><div className="truncate text-sm font-bold text-slate-800">{titleFor(location.pathname)}</div></div></div>
        <form onSubmit={submitSearch} className="portal-global-search relative hidden md:block"><Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/><input aria-label="Search jobs and internships" className="w-full rounded-xl border border-slate-200/80 bg-white/65 py-2.5 pl-10 pr-16 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100/70" placeholder="Search jobs, companies, skills" value={searchText} onChange={event=>setSearchText(event.target.value)}/><kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] text-slate-400">Enter</kbd></form>
        <Link to="/profile" aria-label="Open your profile" className="flex items-center gap-2.5 rounded-full border border-slate-200/70 bg-white/60 py-1.5 pl-1.5 pr-3 transition hover:bg-white"><span className="grid h-8 w-8 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">{user?.name?.[0]?.toUpperCase()}</span><span className="hidden max-w-28 truncate text-xs font-semibold text-slate-700 lg:block">{user?.name}</span></Link>
      </header>
      <main onPointerMove={trackTileGlow} className="min-h-[calc(100vh-78px)] overflow-y-auto px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9"><div className="mx-auto max-w-[1440px]"><Outlet/></div></main>
    </div>
  </div>;
}

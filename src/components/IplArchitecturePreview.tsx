import { useState } from 'react';
import { Database, Layers, Route } from 'lucide-react';

interface RouteNode {
  path: string;
  title: string;
  component: string;
  table: string;
  description: string;
  fields: string[];
}

const ROUTES: RouteNode[] = [
  {
    path: '/',
    title: 'League Home',
    component: 'HomePage.tsx',
    table: 'seasons · announcements',
    description:
      'Entry route rendered inside the React Router shell, loading overview summaries and quick links to team and match pages.',
    fields: ['season_year', 'headline', 'featured_match_id'],
  },
  {
    path: '/teams',
    title: 'Franchise Directory',
    component: 'TeamsPage.tsx',
    table: 'teams',
    description:
      'Dedicated route listing franchises, home venues, and squad metadata queried directly from the Supabase backend.',
    fields: ['id', 'team_name', 'short_code', 'home_ground'],
  },
  {
    path: '/matches',
    title: 'Match Schedule & Results',
    component: 'MatchesPage.tsx',
    table: 'matches',
    description:
      'Multi-page fixture and outcome view persisted in Supabase for structured tournament browsing.',
    fields: ['match_id', 'team_a_id', 'team_b_id', 'winner_id', 'venue'],
  },
  {
    path: '/standings',
    title: 'Points Table',
    component: 'StandingsPage.tsx',
    table: 'standings',
    description:
      'Ordered team standings route backed by relational Supabase records and client-side sorting.',
    fields: ['team_id', 'played', 'won', 'lost', 'points', 'net_run_rate'],
  },
];

export default function IplArchitecturePreview() {
  const [activePath, setActivePath] = useState<string>('/');
  const activeRoute = ROUTES.find((r) => r.path === activePath) ?? ROUTES[0];

  return (
    <div className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
        <div>
          <p className="text-xs font-medium text-[#64748B]">
            Application Architecture · React Router + Supabase
          </p>
          <h3 className="font-display text-base font-semibold text-[#0F172A]">
            Multi-Page Route &amp; Data Explorer
          </h3>
        </div>
        <span className="font-mono text-xs text-[#475569]">4 client routes</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl bg-[#F1F5F9] p-1">
        {ROUTES.map((route) => {
          const isActive = route.path === activePath;
          return (
            <button
              key={route.path}
              type="button"
              onClick={() => setActivePath(route.path)}
              className={`min-h-[38px] flex-1 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isActive
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {route.path}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
            <Route className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>React Router View</span>
          </div>
          <p className="mt-2 font-display text-base font-semibold text-[#0F172A]">
            {activeRoute.title}
          </p>
          <p className="mt-1 font-mono text-xs text-[#2563EB]">{activeRoute.component}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#475569]">
            {activeRoute.description}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
            <Database className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>Supabase Table Mapping</span>
          </div>
          <p className="mt-2 font-mono text-sm font-medium text-[#0F172A]">
            public.{activeRoute.table}
          </p>
          <div className="mt-3 border-t border-[#E2E8F0] pt-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
              <Layers className="h-3 w-3" />
              <span>Schema Fields</span>
            </div>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#334155]">
              {activeRoute.fields.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

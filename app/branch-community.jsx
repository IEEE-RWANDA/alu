"use client";

import { useState } from "react";

// To update the team: edit the lists below. Photos live in public/assets/people/ (square, ~400px).
// Anyone without a photo shows their initials instead.
const groups = [
  { id: "students", label: "Executive committee", roles: [
    { name: "Tsungirirai Machingura", role: "Chairperson", initials: "TM", photo: "/assets/people/tsungirirai-machingura.jpg" },
    { name: "Obichukwu Nwosu", role: "Vice Chair", initials: "ON", photo: "/assets/people/obichukwu-nwosu.jpg" },
    { name: "Benson Maina", role: "Secretary", initials: "BM", photo: "/assets/people/benson-maina.jpg" },
    { name: "Paul Masamvu", role: "Treasurer", initials: "PM", photo: "/assets/people/paul-masamvu.jpg" },
    { name: "Gold Adaobi Cole-Okafor", role: "Web Master", initials: "GC", photo: "/assets/people/gold-adaobi-cole-okafor.jpg" },
    { name: "David Parsley", role: "Programs Manager", initials: "DP", photo: "/assets/people/david-parsley.jpg" },
    { name: "Mike Banda", role: "Graphic Designer", initials: "MB", photo: "/assets/people/mike-banda.jpg" },
  ] },
  { id: "faculty", label: "Faculty & support", roles: [
    { name: "Binusha Balachandran", role: "Institution department head", initials: "BB", photo: "/assets/people/binusha-balachandran.jpg" },
    { name: "Martin Wairimu", role: "Student branch counselor", initials: "MW", photo: "/assets/people/martin-wairimu.jpg" },
    { name: "Hubert Apana", role: "Branch counselor", initials: "HA", photo: "/assets/people/hubert-apana.jpg" },
    { name: "Simeon Nsabiyumva", role: "Branch counselor", initials: "SN", photo: "/assets/people/simeon-nsabiyumva.jpg" },
  ] },
];

function AvatarPlaceholder({ initials, photo, name }) {
  if (photo) {
    return <img src={photo} alt={name} width="400" height="400" loading="lazy" className="mx-auto size-28 rounded-full object-cover sm:size-32" />;
  }
  return (
    <div className="mx-auto flex size-28 items-center justify-center rounded-full bg-[#e8f0f4] text-[#8da9b9] sm:size-32" aria-hidden="true">
      {initials ? <span className="text-3xl font-semibold tracking-tight text-[var(--blue)]">{initials}</span> : <svg viewBox="0 0 100 100" className="size-24" fill="currentColor">
        <circle cx="50" cy="35" r="15" />
        <path d="M19 82c0-18 13-29 31-29s31 11 31 29z" />
      </svg>}
    </div>
  );
}

export default function BranchCommunity({ section }) {
  const [active, setActive] = useState(0);
  function switchTab(event, index) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") next = 1 - index;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus();
  }
  return (
    <>
      {section === "people" && <section className="section border-b border-[var(--line)]" id="team" aria-labelledby="people-title">
        <div className="eyebrow">LEADERSHIP</div>
        <h1 className="page-title" id="people-title">Branch leadership.</h1>
        <p className="mt-5 max-w-xl text-sm">Meet the 2026/2027 executive committee and the faculty who support the IEEE ALU Student Branch.</p>
        <div role="tablist" aria-label="Branch team" className="mt-9 flex gap-7 border-b border-[var(--line)]">
          {groups.map((group, index) => (
            <button key={group.id} id={`tab-${group.id}`} role="tab" aria-selected={active === index} aria-controls={`panel-${group.id}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => switchTab(event, index)} className={`border-b-2 bg-transparent pb-3 text-[13px] font-semibold ${active === index ? "border-[var(--blue)] text-[var(--blue)]" : "border-transparent text-[var(--muted)]"}`}>
              {group.label}
            </button>
          ))}
        </div>
        {groups.map((group, index) => (
          <div key={group.id} id={`panel-${group.id}`} role="tabpanel" aria-labelledby={`tab-${group.id}`} hidden={active !== index} tabIndex={0}>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-4">
              {group.roles.map((person, roleIndex) => (
                <article key={`${group.id}-${roleIndex}`} className="text-center">
                  <AvatarPlaceholder initials={person.initials} photo={person.photo} name={person.name} />
                  <h3 className="mt-5 !text-[18px]">{person.name || person.role}</h3>
                  <p className="mt-2 text-xs">{person.name ? person.role : "To be announced"}</p>
                </article>
              ))}
            </div>
            <p className="text-[11px]">{group.id === "faculty" ? "All four endorsed the student branch petition, which IEEE has approved." : "Leadership team 2026/2027."}</p>
          </div>
        ))}
      </section>}
      {section === "chapters" && <section className="section bg-[#f6f9fa]" id="chapters" aria-labelledby="chapters-title">
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div>
            <div className="eyebrow">STUDENT BRANCH CHAPTERS · SBCs</div>
            <h1 className="page-title" id="chapters-title">Explore your field.<br />Find your community.</h1>
            <p className="mt-6 max-w-md text-sm">Three planned student branch chapters at ALU. Find a technical interest to explore alongside other students.</p>
          </div>
          <div className="space-y-0 border-t border-[var(--line)]">
            {[
              { acronym: "ComSoc", name: "Communications Society", description: "Networks, connectivity, and communications technology." },
              { acronym: "IES", name: "Industrial Electronics Society", description: "Electronics, automation, and intelligent systems." },
              { acronym: "IAS", name: "Industry Applications Society", description: "Applying electrical engineering to industry." },
            ].map((chapter) => (
              <article key={chapter.acronym} className="border-b border-[var(--line)] py-6">
                <div className="flex items-baseline justify-between gap-5">
                  <span className="text-sm font-semibold text-[var(--blue)]">{chapter.acronym}</span>
                  <span className="text-[11px] text-[var(--muted)]">Planned</span>
                </div>
                <h3 className="mt-3 !text-[22px]">{chapter.name}</h3>
                <p className="mt-2 text-xs">{chapter.description}</p>
              </article>
            ))}
            <p className="pt-5 text-[11px]">These chapters are planned and have not yet been established. Leadership, membership details, and activities will follow once confirmed.</p>
          </div>
        </div>
      </section>}
    </>
  );
}

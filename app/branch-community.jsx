"use client";

import { useState } from "react";

// To update the team: edit the lists below.
// - photo: a square photo (about 400x400) in public/assets/people/. Leave it out to show initials.
// - linkedin: the full profile link, e.g. "https://www.linkedin.com/in/username".
// - email: just the address, e.g. "name@alustudent.com".
// Empty linkedin/email values show a faded "coming soon" button.
const groups = [
  { id: "students", label: "Executive committee", roles: [
    { name: "Tsungirirai Machingura", role: "Chairperson", initials: "TM", photo: "/assets/people/tsungirirai-machingura.jpg", linkedin: "https://www.linkedin.com/in/tsungi/", email: "t.machingur@alustudent.com" },
    { name: "Obichukwu Nwosu", role: "Vice Chair", initials: "ON", photo: "/assets/people/obichukwu-nwosu.jpg", linkedin: "https://www.linkedin.com/in/obichukwunwosu/", email: "o.nwosu@alustudent.com" },
    { name: "Benson Maina", role: "Secretary", initials: "BM", photo: "/assets/people/benson-maina.jpg", linkedin: "https://www.linkedin.com/in/benson-maina-66b19b224/", email: "b.maina1@alustudent.com" },
    { name: "Paul Masamvu", role: "Treasurer", initials: "PM", photo: "/assets/people/paul-masamvu.jpg", linkedin: "https://www.linkedin.com/in/paul-masamvu/", email: "p.masamvu@alustudent.com" },
    { name: "Gold Adaobi Cole-Okafor", role: "Web Master", initials: "GC", photo: "/assets/people/gold-adaobi-cole-okafor.jpg", linkedin: "https://www.linkedin.com/in/gold-adaobi-cole-439827407/", email: "g.coleokafo@alustudent.com" },
    { name: "David Parsley", role: "Programs Manager", initials: "DP", photo: "/assets/people/david-parsley.jpg", linkedin: "https://www.linkedin.com/in/parsleydavid/", email: "d.kakhayang@alustudent.com" },
    { name: "Mike Banda", role: "Graphic Designer", initials: "MB", photo: "/assets/people/mike-banda.jpg", linkedin: "https://www.linkedin.com/in/mike-banda-4a7224445/", email: "m.banda1@alustudent.com" },
  ] },
  { id: "faculty", label: "Faculty & support", roles: [
    { name: "Binusha Balachandran", role: "Institution department head", initials: "BB", photo: "/assets/people/binusha-balachandran.jpg", linkedin: "https://www.linkedin.com/in/binusha-b-22081274/", email: "bbalachandran@alueducation.com" },
    { name: "Martin Wairimu", role: "Student branch counselor", initials: "MW", photo: "/assets/people/martin-wairimu.jpg", linkedin: "https://www.linkedin.com/in/martin-wairimu-he-him-his-a65b88185/", email: "mwairimu@alueducation.com" },
    { name: "Hubert Apana", role: "Branch counselor", initials: "HA", photo: "/assets/people/hubert-apana.jpg", linkedin: "https://www.linkedin.com/in/hubert-apana/", email: "hapana@alueducation.com" },
    { name: "Simeon Nsabiyumva", role: "Branch counselor", initials: "SN", photo: "/assets/people/simeon-nsabiyumva.jpg", linkedin: "https://www.linkedin.com/in/simeon-nsabiyumva-1b9bbb75/", email: "snsabiyumva@alueducation.com" },
  ] },
];

// The round picture at the top of each card: the photo, or initials if there isn't one.
function CardPhoto({ initials, photo, name }) {
  return (
    <div className="team-card-photo">
      {photo
        ? <img src={photo} alt={name} width="400" height="400" loading="lazy" />
        : <span aria-hidden="true">{initials}</span>}
    </div>
  );
}

// A LinkedIn or Email button. Without a link yet, it shows as a faded placeholder.
function ContactButton({ href, label, name, external }) {
  if (!href) {
    return <span className="team-pill is-pending" title={`${label} coming soon`}>{label}</span>;
  }
  return (
    <a
      className={`team-pill ${label === "LinkedIn" ? "is-primary" : ""}`}
      href={href}
      aria-label={`${name} on ${label}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
    </a>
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
            <div className="team-grid">
              {group.roles.map((person, roleIndex) => (
                <article key={`${group.id}-${roleIndex}`} className="team-card">
                  <CardPhoto initials={person.initials} photo={person.photo} name={person.name} />
                  <div className="team-card-body">
                    {/* \u2011 is a hyphen that never breaks, so "Cole-Okafor" stays on one line. */}
                    <h3>{person.name.replace(/-/g, "\u2011")}</h3>
                    <p className="team-card-role">{person.role}</p>
                    <div className="team-card-links">
                      <ContactButton href={person.linkedin} label="LinkedIn" name={person.name} external />
                      <ContactButton href={person.email && `mailto:${person.email}`} label="Email" name={person.name} />
                    </div>
                  </div>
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

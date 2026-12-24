// src/components/Writing.jsx
import React from 'react';

// Renders **text** as bold and *text* as italics inside plain strings.
const renderInline = (text) =>
  text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i} className="text-accent-ink">{part.slice(1, -1)}</em>;
    }
    return part;
  });

const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

const SectionHeading = ({ children }) => (
  <h3 className="font-serif text-2xl md:text-3xl text-accent-ink mb-6 flex items-center gap-4">
    <span>{children}</span>
    <span className="flex-grow h-px bg-gradient-to-r from-accent-ink/60 to-transparent" />
  </h3>
);

const Tag = ({ children }) => (
  <span className="px-3 py-1 rounded-full border border-accent-ink/40 text-accent-ink/90 text-sm bg-accent-ink/5">
    {children}
  </span>
);

const STATUS_STYLES = {
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Ongoing: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Upcoming: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
};

const Cover = ({ novel }) =>
  novel.cover ? (
    <a href={novel.cover} target="_blank" rel="noopener noreferrer" className="block flex-shrink-0 group" title="View full cover">
      <img
        src={novel.cover}
        alt={`Cover of ${novel.title}${novel.subtitle ? `: ${novel.subtitle}` : ''}`}
        className="w-56 md:w-64 lg:w-72 max-w-none aspect-[2/3] object-cover rounded-md shadow-[0_20px_50px_-10px_rgba(224,181,98,0.25)] border border-gray-700 transition-transform duration-300 group-hover:scale-[1.03]"
        loading="lazy"
      />
    </a>
  ) : (
    // Typographic fallback cover when no image is provided
    <div className="w-56 md:w-64 lg:w-72 max-w-none aspect-[2/3] rounded-md shadow-2xl border border-accent-ink/30 flex-shrink-0 bg-gradient-to-br from-stone-900 via-neutral-950 to-black flex flex-col justify-between p-4">
      <span className="text-[10px] tracking-[0.3em] uppercase text-accent-ink/70">{novel.genre}</span>
      <span className="font-serif text-xl leading-snug text-white">{novel.title}</span>
      <span className="h-px w-10 bg-accent-ink/70" />
    </div>
  );

const NovelCard = ({ novel }) => {
  const links = (novel.links || []).filter((l) => l.url);
  return (
    <article className="bg-component-bg/90 border border-gray-800 hover:border-accent-ink/50 transition-colors duration-300 rounded-xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 md:gap-8">
      <div className="flex justify-center sm:block flex-shrink-0">
        <Cover novel={novel} />
      </div>
      <div className="flex flex-col flex-grow min-w-0">
        <div className="flex flex-wrap items-center gap-3 mb-1">
          <h4 className="font-serif text-3xl md:text-4xl text-white">
            {novel.title}
            {novel.subtitle && <span className="sr-only">: {novel.subtitle}</span>}
          </h4>
          {novel.status && (
            <span className={`text-xs px-2 py-0.5 rounded border ${STATUS_STYLES[novel.status] || STATUS_STYLES.Ongoing}`}>
              {novel.status}
            </span>
          )}
        </div>
        {novel.subtitle && (
          <p aria-hidden="true" className="font-serif italic text-xl md:text-2xl text-accent-ink/90 mb-3">{novel.subtitle}</p>
        )}
        <p className="text-sm text-gray-400 mb-4">
          {[novel.genre, novel.published, novel.length, novel.language].filter(Boolean).join('  ·  ')}
        </p>
        {novel.logline && (
          <p className="font-serif italic text-lg text-accent-ink/90 mb-3">{novel.logline}</p>
        )}
        {has(novel.synopsis) && (
          <div className="text-gray-300 leading-relaxed mb-5 space-y-3">
            {[].concat(novel.synopsis).map((para, i) => (
              <p key={i}>{renderInline(para)}</p>
            ))}
          </div>
        )}
        {has(novel.tags) && (
          <div className="flex flex-wrap gap-2 mb-5">
            {novel.tags.map((t, i) => <Tag key={i}>{t}</Tag>)}
          </div>
        )}
        {!has(links) && novel.comingSoonText && (
          <div className="mt-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-dashed border-accent-ink/50 text-accent-ink/80 cursor-default select-none">
              <span className="w-2 h-2 rounded-full bg-accent-ink/70 animate-pulse" />
              {novel.comingSoonText}
            </span>
          </div>
        )}
        {has(links) && (
          <div className="flex flex-wrap gap-3 mt-auto">
            {links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md bg-accent-ink text-black font-semibold hover:bg-amber-300 transition-colors duration-200"
              >
                {link.label} <span className="ml-1 text-sm">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Writing = ({ data }) => {
  const w = data.writing;
  const authorName = w.penName || data.name;
  const profiles = (w.profiles || []).filter((p) => p.url);
  const style = w.style || {};
  const tagGroups = [
    ['Genres', style.genres],
    ['Recurring Themes', style.themes],
    ['Influences', style.influences],
  ].filter(([, items]) => has(items));

  return (
    <div className="text-white space-y-20">
      {/* Header */}
      <header className="text-center max-w-4xl mx-auto bg-component-bg/90 rounded-xl border border-gray-800 p-8 md:p-12">
        <p className="text-lg md:text-2xl font-semibold tracking-[0.35em] uppercase text-accent-ink mb-6">Writing &amp; Literature</p>
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-4">{authorName}</h2>
        {w.penName && (
          <p className="text-gray-400 mb-4">the pen name of {data.name}</p>
        )}
        {w.tagline && (
          <p className="font-serif italic text-xl md:text-2xl text-accent-ink/90">{w.tagline}</p>
        )}
        <div className="mt-8 flex justify-center items-center gap-3 text-accent-ink/60">
          <span className="h-px w-16 bg-current" />
          <span className="font-serif text-lg">❦</span>
          <span className="h-px w-16 bg-current" />
        </div>
      </header>

      {/* Bio */}
      {has(w.bio) && (
        <section className="bg-component-bg/90 rounded-xl p-8 md:p-10 border border-gray-800 max-w-4xl mx-auto">
          <SectionHeading>The Writer</SectionHeading>
          <div className="space-y-5 font-serif text-lg md:text-xl leading-relaxed text-gray-200">
            {w.bio.map((para, i) => (
              <p key={i} className={i === 0 ? 'first-letter:text-5xl first-letter:font-bold first-letter:text-accent-ink first-letter:float-left first-letter:mr-2 first-letter:leading-none' : ''}>
                {renderInline(para)}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Philosophy */}
      {w.philosophy && (has(w.philosophy.quote) || has(w.philosophy.principles)) && (
        <section className="max-w-5xl mx-auto">
          <SectionHeading>Philosophy</SectionHeading>
          {w.philosophy.quote && (
            <blockquote className="relative bg-component-bg/90 border-l-4 border-accent-ink rounded-r-xl p-8 md:p-10 mb-8">
              <span className="absolute -top-4 left-6 font-serif text-7xl text-accent-ink/40 leading-none select-none">“</span>
              <p className="font-serif italic text-2xl md:text-3xl leading-snug text-white">{w.philosophy.quote}</p>
            </blockquote>
          )}
          {has(w.philosophy.principles) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {w.philosophy.principles.map((p, i) => (
                <div key={i} className="bg-component-bg/90 border border-gray-800 rounded-xl p-6">
                  <p className="font-serif text-accent-ink/70 text-sm mb-2">{['I', 'II', 'III', 'IV', 'V', 'VI'][i] || i + 1}.</p>
                  <h4 className="font-serif text-xl text-white mb-2">{p.title}</h4>
                  <p className="text-gray-300 leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Style */}
      {(style.description || has(tagGroups)) && (
        <section className="bg-component-bg/90 rounded-xl p-8 md:p-10 border border-gray-800 max-w-5xl mx-auto">
          <SectionHeading>Style &amp; Themes</SectionHeading>
          {style.description && (
            <p className="font-serif text-lg md:text-xl leading-relaxed text-gray-200 mb-8">{style.description}</p>
          )}
          <div className={`grid grid-cols-1 gap-6 ${tagGroups.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {tagGroups.map(([label, items]) => (
              <div key={label}>
                <p className="text-xs tracking-[0.25em] uppercase text-gray-400 mb-3">{label}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((t, i) => <Tag key={i}>{t}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Novels */}
      {has(w.novels) && (
        <section className="max-w-5xl mx-auto">
          <SectionHeading>Published Novels</SectionHeading>
          <div className="space-y-8">
            {w.novels.map((novel, i) => <NovelCard key={i} novel={novel} />)}
          </div>
        </section>
      )}

      {/* Currently writing */}
      {w.currentlyWriting && w.currentlyWriting.title && (
        <section className="max-w-3xl mx-auto text-center border border-dashed border-accent-ink/40 rounded-xl p-8 bg-component-bg/80">
          <p className="text-xs tracking-[0.3em] uppercase text-accent-ink/80 mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-accent-ink mr-2 animate-pulse" />
            Currently writing
          </p>
          <h4 className="font-serif text-3xl md:text-4xl text-white mb-1">
            {w.currentlyWriting.title}
            {w.currentlyWriting.subtitle && <span className="sr-only">: {w.currentlyWriting.subtitle}</span>}
          </h4>
          {w.currentlyWriting.subtitle && (
            <p aria-hidden="true" className="font-serif italic text-xl md:text-2xl text-accent-ink/90 mb-3">{w.currentlyWriting.subtitle}</p>
          )}
          {w.currentlyWriting.genre && (
            <p className="text-sm text-gray-400 mb-3">{w.currentlyWriting.genre}</p>
          )}
          {w.currentlyWriting.note && <p className="font-serif text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl mx-auto whitespace-pre-line">{w.currentlyWriting.note}</p>}
        </section>
      )}

      {/* Profiles */}
      {has(profiles) && (
        <section className="max-w-3xl mx-auto text-center">
          <SectionHeading>Find My Stories</SectionHeading>
          <div className="flex flex-wrap justify-center gap-4">
            {profiles.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full border border-accent-ink/60 text-accent-ink hover:bg-accent-ink hover:text-black transition-colors duration-200"
              >
                {p.label} ↗
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Writing;

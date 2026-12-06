import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';

const SECTIONS = [
  {
    title: <Translate id="home.card.core.title">Core Concepts & Battles</Translate>,
    desc: (
      <Translate id="home.card.core.desc">
        Measuring, dice, fighter scrolls, actions, melee & ranged combat, weapon traits, templates, and spells.
      </Translate>
    ),
    to: '/docs/core-concepts',
  },
  {
    title: <Translate id="home.card.scenarios.title">Scenarios</Translate>,
    desc: (
      <Translate id="home.card.scenarios.desc">
        Deployment, battle groups, reserves, treasure, and all 9 scenarios with their Twist tables.
      </Translate>
    ),
    to: '/docs/scenarios',
  },
  {
    title: <Translate id="home.card.warbands.title">Warbands & Factions</Translate>,
    desc: (
      <Translate id="home.card.warbands.desc">
        Guild Mercenaries, Verminkin, Death Covens, The Blighted Cloister, and Nachtwraiths — armouries, lores, skills, and scrolls.
      </Translate>
    ),
    to: '/docs/warbands',
  },
  {
    title: <Translate id="home.card.campaigns.title">Campaigns & Relics</Translate>,
    desc: (
      <Translate id="home.card.campaigns.desc">
        Underdog bonuses, strongholds & holdings, aftermath sequence, injuries, curiosities, and relics.
      </Translate>
    ),
    to: '/docs/campaigns',
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title={translate({id: 'home.meta.title', message: 'Black Death City Rules Wiki'})}
      description={translate({
        id: 'home.meta.desc',
        message: 'Searchable digital rules reference for Black Death City (Playtest v1.20) by Sam Pearson.',
      })}>
      <header className="bdc-hero">
        <img src="/img/crest.png" alt="Black Death City Crest" className="bdc-hero__crest" />
        <h1 className="hero__title" style={{fontSize: '3.2rem', marginBottom: '0.5rem'}}>
          Black Death City
        </h1>
        <p style={{fontSize: '1.15rem', maxWidth: '640px', margin: '0 auto 1.5rem', opacity: 0.9}}>
          <Translate id="home.hero.subtitle">
            Searchable rules reference for Black Death City by Sam Pearson — Playtest v1.20.
          </Translate>
        </p>
        <div style={{display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap'}}>
          <Link className="button button--primary button--lg" to="/docs/introduction">
            <Translate id="home.hero.cta">View the Rules</Translate>
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/warbands">
            <Translate id="home.hero.warbands">Browse Warbands</Translate>
          </Link>
        </div>
      </header>
      <main>
        <section className="bdc-grid">
          {SECTIONS.map((s, idx) => (
            <Link key={idx} to={s.to} className="bdc-card">
              <h3>{s.title}</h3>
              <p style={{margin: 0, opacity: 0.85}}>{s.desc}</p>
            </Link>
          ))}
        </section>
      </main>
    </Layout>
  );
}

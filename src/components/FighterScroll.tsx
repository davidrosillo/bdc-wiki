import React from 'react';

export interface FighterScrollProps {
  name: string;
  keywords: string;
  cost: string;
  move: string;
  blade: string;
  bow: string;
  armour: string;
  initiative: string;
  willpower: string;
  life: string;
  quote?: string;
  children?: React.ReactNode;
}

export default function FighterScroll({
  name,
  keywords,
  cost,
  move,
  blade,
  bow,
  armour,
  initiative,
  willpower,
  life,
  quote,
  children,
}: FighterScrollProps): React.ReactElement {
  return (
    <div className="bdc-scroll">
      <div className="bdc-scroll__header">
        <h3 className="bdc-scroll__name">{name}</h3>
        <span className="bdc-scroll__cost">{cost}</span>
      </div>
      <div className="bdc-scroll__keywords">{keywords}</div>
      <div tabIndex={0} role="region" aria-label={`${name} statline`} style={{overflowX: 'auto'}}>
        <table className="bdc-scroll__stats">
          <thead>
            <tr>
              <th>Move</th>
              <th>Blade</th>
              <th>Bow</th>
              <th>Armour</th>
              <th>Initiative</th>
              <th>Willpower</th>
              <th>Life</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{move}</td>
              <td>{blade}</td>
              <td>{bow}</td>
              <td>{armour}</td>
              <td>{initiative}</td>
              <td>{willpower}</td>
              <td>{life}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bdc-scroll__body">{children}</div>
      {quote && <div className="bdc-scroll__quote">{quote}</div>}
    </div>
  );
}

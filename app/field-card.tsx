import Image from "next/image";
import { fullName, profile } from "../lib/profile";

export function FieldCard() {
  return (
    <header className="field-card">
      <Image src="/andrew.jpg" alt="" width={80} height={80} preload unoptimized />
      <div>
        <h1>{fullName(profile)}</h1>
        <p>{profile.role}</p>
      </div>
      <svg aria-hidden="true" className="panorama" viewBox="0 0 580 170">
        <use href="/iowa-fields.svg#Sky" />
        <use href="/iowa-fields.svg#Dawn" />
        <use href="/iowa-fields.svg#WestRows" />
        <use href="/iowa-fields.svg#EastRows" />
        <use href="/iowa-fields.svg#NearRows" />
        <use href="/iowa-fields.svg#Furrows" />
        <g id="Birds">
          <use href="/iowa-fields.svg#Swallow1" />
          <use href="/iowa-fields.svg#Swallow2" />
          <use href="/iowa-fields.svg#Swallow3" />
        </g>
      </svg>
    </header>
  );
}

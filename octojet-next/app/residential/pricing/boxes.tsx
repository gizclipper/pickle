// Small boxes shown with the price tables: add-ons, appliances, the $79 minimum, how curtain
// pieces are counted, and the sofa size guide.

import type { Addon } from "../../data";
import { Icon } from "../../sections";
import { money } from "../format";
import { minimum } from "../policies";

export function AddOnsBox({ addons, title = "Add-ons" }: { addons?: Addon[]; title?: string }) {
  if (!addons?.length) return null;
  return (
    <div className="r-box">
      <h3 className="r-box__title">{title}</h3>
      <ul className="r-box__list">
        {addons.map((a) => (
          <li key={a.name}>
            <span>{a.name}</span>
            <strong>{money(a.price)}{a.unit ? ` ${a.unit}` : ""}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AppliancesBox() {
  return (
    <div className="r-box">
      <h3 className="r-box__title">Kitchen appliances included</h3>
      <dl className="r-box__dl">
        <dt>Inside and out</dt>
        <dd>Fridge, stove, hob, cooker hood</dd>
        <dt>Outside only</dt>
        <dd>Oven, microwave, washing machine</dd>
      </dl>
    </div>
  );
}

export function MinimumNote() {
  return (
    <p className="r-note">
      <Icon name="tag" size={16} />
      <span>
        {minimum.note} No minimum when added to a <a href="/services/spring-cleaning">spring</a>,{" "}
        <a href="/services/move-in-out-cleaning">move in / out</a> or <a href="/services/post-renovation-cleaning">post renovation</a> clean.
      </span>
    </p>
  );
}

export function PieceCountBox() {
  return (
    <div className="r-box">
      <h3 className="r-box__title">How pieces are counted</h3>
      <ul className="r-box__list">
        <li><span>One panel up to 1.6 m wide</span><strong>1 piece</strong></li>
        <li><span>Two hanging panels</span><strong>2 pieces</strong></li>
        <li><span>One panel wider than 1.6 m</span><strong>2 pieces</strong></li>
      </ul>
      <p className="r-box__foot">Curtains and blinds are counted the same way. Not sure? Send us a photo of your windows on WhatsApp.</p>
    </div>
  );
}

export function SizeGuide({ text }: { text: string }) {
  return (
    <p className="r-note">
      <Icon name="check" size={16} />
      <span>{text}</span>
    </p>
  );
}

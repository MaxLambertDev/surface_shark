'use client';
import {useState} from 'react';

export default function QuoteForm(){
  const [started,setStarted]=useState(false);
  const [preview,setPreview]=useState(false);
  const development=process.env.NODE_ENV==='development';
  return <form className="form card" onChange={()=>setStarted(true)} onSubmit={e=>{e.preventDefault();setPreview(true)}}>
    <p role="status">{development?'Development preview only: nothing is sent or saved. Do not enter real personal information.':'Online estimate requests are not yet available. No information will be sent.'}</p>
    <label>Name<input name="name" required autoComplete="name" disabled={!development}/></label>
    <label>Phone<input name="phone" type="tel" required autoComplete="tel" disabled={!development}/></label>
    <label>Email<input name="email" type="email" required autoComplete="email" disabled={!development}/></label>
    <label>Property ZIP code<input name="zip" required pattern="[0-9]{5}" autoComplete="postal-code" disabled={!development}/></label>
    <label>Property type<select name="property" disabled={!development}><option>Residential</option><option>Commercial</option></select></label>
    <fieldset disabled={!development}><legend>Requested services</legend><label><input type="checkbox" name="service" value="pressure-washing"/> Pressure washing</label><label><input type="checkbox" name="service" value="window-cleaning"/> Window cleaning</label></fieldset>
    <label>Property details<textarea name="details" rows="3" disabled={!development}/></label>
    <details><summary>Optional details</summary><label>Preferred date<input type="date" name="date" disabled={!development}/></label><label>Additional information<textarea name="additional" rows="3" disabled={!development}/></label></details>
    {development&&<button className="button" type="submit">Preview validation</button>}
    {started&&!preview&&development&&<p className="note">Preview in progress; entries stay in this browser.</p>}
    {preview&&<p role="status">Validation passed. This is a preview; no request was sent.</p>}
  </form>
}

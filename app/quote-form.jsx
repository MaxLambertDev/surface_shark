export default function QuoteForm(){
  return <div className="form card">
    <p>Online estimate requests are not yet available. Entries will not be sent or saved. Please do not enter personal information.</p>
    <label>Name<input name="name" required autoComplete="name"/></label>
    <label>Phone<input name="phone" type="tel" required autoComplete="tel"/></label>
    <label>Email<input name="email" type="email" required autoComplete="email"/></label>
    <label>Property ZIP code<input name="zip" required pattern="[0-9]{5}" inputMode="numeric" autoComplete="postal-code"/></label>
    <label>Property type<select name="property"><option>Residential</option><option>Commercial</option></select></label>
    <fieldset><legend>Requested services</legend><label><input type="checkbox" name="service" value="pressure-washing"/> Pressure washing</label><label><input type="checkbox" name="service" value="window-cleaning"/> Window cleaning</label></fieldset>
    <label>Property details<textarea name="details" rows="3"/></label>
    <details><summary>Optional details</summary><label>Preferred date<input type="date" name="date"/></label><label>Additional information<textarea name="additional" rows="3"/></label></details>
  </div>
}

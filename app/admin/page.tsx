import { isDatabaseReady } from '@/lib/db';

const distanceTemplate = `{"Main Quad": 9, "Engineering": 12, "Library": 8}`;
const infraTemplate = `[{"label":"Laundry"},{"label":"A/C"}]`;
const fitsTemplate = `[{"item":"Mini fridge","score":96}]`;
const floorTemplate = `[{"floor":"Floor 1","plans2D":["Double layout"],"plans3D":["Double walkthrough"]}]`;
const breakdownTemplate = `{"location":4.5,"quietness":4.0,"social":3.8,"storage":4.1,"cleanliness":4.2}`;

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const databaseReady = isDatabaseReady();

  return (
    <div className="container page-stack">
      <section className="section-stack narrow">
        <div>
          <p className="section-label">Admin</p>
          <h1 className="page-title">Add schools and residence halls</h1>
          <p className="section-copy">This is the simple admin side. It is protected by one admin secret for now. Later you can replace it with real logins.</p>
        </div>
      </section>

      {!databaseReady && (
        <section className="notice-card">
          <strong>Supabase is not connected yet.</strong>
          <p>These forms will not save anything until you add the Supabase environment variables in Vercel and run the SQL schema in Supabase.</p>
        </section>
      )}

      <section className="grid-split admin-grid">
        <section className="panel">
          <div className="section-header"><h2>Add school</h2></div>
          <form action="/api/admin/schools" method="post" className="form-stack">
            <label><span>Admin secret</span><input name="adminSecret" type="password" required /></label>
            <label><span>School ID</span><input name="id" required placeholder="uchicago" /></label>
            <label><span>School name</span><input name="name" required placeholder="University of Chicago" /></label>
            <label><span>City</span><input name="city" required placeholder="Chicago, IL" /></label>
            <label><span>Hero label</span><input name="heroLabel" required placeholder="Campus photo / map" /></label>
            <label className="checkbox-row"><input name="isFeatured" type="checkbox" value="true" /> <span>Feature this school on the homepage</span></label>
            <button className="button primary" type="submit">Save school</button>
          </form>
        </section>

        <section className="panel">
          <div className="section-header"><h2>Add residence hall</h2></div>
          <form action="/api/admin/halls" method="post" className="form-stack">
            <label><span>Admin secret</span><input name="adminSecret" type="password" required /></label>
            <label><span>School ID</span><input name="schoolId" required placeholder="uchicago" /></label>
            <label><span>Hall ID</span><input name="id" required placeholder="woodlawn" /></label>
            <label><span>Hall name</span><input name="name" required placeholder="Woodlawn Residential Commons" /></label>
            <label>
              <span>Category</span>
              <select name="category" defaultValue="On-campus">
                <option>On-campus</option>
                <option>Near campus</option>
              </select>
            </label>
            <label><span>Price band</span><select name="priceBand" defaultValue="$$"><option>$$</option><option>$$$</option></select></label>
            <label><span>Room types (comma separated)</span><input name="roomTypes" required placeholder="Single, Double" /></label>
            <label><span>Best for</span><input name="bestFor" required placeholder="Quiet / comfort" /></label>
            <label><span>Summary</span><textarea name="summary" rows={4} required /></label>
            <label><span>Image label</span><input name="imageLabel" required placeholder="Residence hall exterior" /></label>
            <label><span>Distance JSON</span><textarea name="distance" rows={4} defaultValue={distanceTemplate} required /></label>
            <label><span>Infrastructure JSON</span><textarea name="infrastructure" rows={4} defaultValue={infraTemplate} required /></label>
            <label><span>Fits JSON</span><textarea name="fits" rows={4} defaultValue={fitsTemplate} required /></label>
            <label><span>Floor plans JSON</span><textarea name="floorPlans" rows={4} defaultValue={floorTemplate} required /></label>
            <label><span>Review breakdown JSON</span><textarea name="reviewBreakdown" rows={4} defaultValue={breakdownTemplate} required /></label>
            <button className="button primary" type="submit">Save hall</button>
          </form>
        </section>
      </section>
    </div>
  );
}

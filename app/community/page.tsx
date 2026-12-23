import type { Metadata } from "next";
import PageLeadForms from "@/components/PageLeadForms";
import { buildMetadata } from "@/lib/seo";


/* =====================================================================
   PAGE: community
   Ported from LBSOY_Site_Build/community.html during the GitHub migration.
   TODO (next session): replace dangerouslySetInnerHTML with real JSX and
   rewrite copy for Long Beach local SEO + MYN CTA routing.
   ===================================================================== */

const PAGE_CSS = String.raw`* { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: var(--font-body); color: var(--text-primary); background: var(--white); line-height: 1.7; font-size: 16px; }

    /* === NAVIGATION === */

    /* === HERO === */
    .hero { padding: 160px 24px 100px; background: linear-gradient(165deg, var(--warm-cream) 0%, var(--white) 60%, rgba(0,111,168,0.06) 100%); position: relative; overflow: hidden; }
    .hero::before { content: ''; position: absolute; top: -200px; right: -200px; width: 600px; height: 600px; background: radial-gradient(circle, rgba(0,111,168,0.08) 0%, transparent 70%); }
    .hero-inner { max-width: 1200px; margin: 0 auto; }
    .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(0,111,168,0.1); color: var(--sage-dark); padding: 8px 16px; border-radius: 100px; font-size: 13px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 24px; }
    .hero-badge::before { content: ''; width: 6px; height: 6px; background: var(--sage); border-radius: 50%; }
    .hero h1 { font-family: var(--font-heading); font-size: 56px; line-height: 1.1; font-weight: 600; color: var(--charcoal); margin-bottom: 24px; letter-spacing: -1px; }
    .hero h1 em { font-style: italic; color: var(--sage); }
    .hero-sub { font-size: 18px; line-height: 1.7; color: var(--text-secondary); margin-bottom: 40px; max-width: 520px; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; background: var(--sage); color: var(--white); padding: 16px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: all 0.2s; border: none; cursor: pointer; }
    .btn-primary:hover { background: var(--sage-dark); transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,111,168,0.25); }
    .btn-secondary { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--charcoal); padding: 16px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; border: 1.5px solid rgba(0,0,0,0.15); transition: all 0.2s; }
    .btn-secondary:hover { border-color: var(--sage); color: var(--sage); }

    /* === SECTIONS === */
    .section { padding: 100px 24px; }
    .section-alt { background: var(--warm-cream); }
    .section-inner { max-width: 1200px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 64px; }
    .section-label { display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--sage); margin-bottom: 16px; }
    .section-header h2 { font-family: var(--font-heading); font-size: 44px; font-weight: 600; color: var(--charcoal); line-height: 1.15; letter-spacing: -0.5px; margin-bottom: 16px; }
    .section-header p { font-size: 17px; color: var(--text-secondary); max-width: 600px; margin: 0 auto; }



    /* === NETWORK SECTION === */
    .network-content { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
    .network-image { width: 100%; aspect-ratio: 1; border-radius: 16px; background: linear-gradient(135deg, rgba(0,111,168,0.12) 0%, var(--warm-cream-dark) 100%); display: flex; align-items: center; justify-content: center; font-family: var(--font-heading); font-size: 20px; color: var(--sage); font-style: italic; text-align: center; padding: 40px; }
    .network-text h2 { font-family: var(--font-heading); font-size: 40px; font-weight: 600; color: var(--charcoal); line-height: 1.15; margin-bottom: 20px; }
    .network-text p { font-size: 16px; color: var(--text-secondary); margin-bottom: 20px; line-height: 1.7; }


    /* === CTA SECTION === */
    .cta-section { background: var(--charcoal); color: var(--white); padding: 80px 24px; }
    .cta-inner { max-width: 700px; margin: 0 auto; text-align: center; }
    .cta-section h2 { font-family: var(--font-heading); font-size: 40px; font-weight: 600; color: var(--white); line-height: 1.15; margin-bottom: 20px; }
    .cta-section p { font-size: 16px; color: rgba(255,255,255,0.7); margin-bottom: 32px; line-height: 1.7; }

    /* === FORM STYLES === */
    .signup-form { display: grid; gap: 16px; margin-bottom: 20px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-input { padding: 12px 16px; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; font-family: var(--font-body); font-size: 14px; background: rgba(255,255,255,0.05); color: var(--white); }
    .form-input::placeholder { color: rgba(255,255,255,0.5); }
    .form-input:focus { outline: none; border-color: var(--sage-light); }
    .checkboxes { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
    .checkbox-group { display: flex; align-items: center; gap: 8px; }
    .checkbox-group input { accent-color: var(--sage); }
    .checkbox-group label { font-size: 14px; color: rgba(255,255,255,0.8); cursor: pointer; }
    .btn-white { background: var(--white); color: var(--sage-dark); padding: 16px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; transition: all 0.2s; border: none; cursor: pointer; }
    .btn-white:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }

    /* === FOOTER === */

    /* === RESPONSIVE === */
    @media (max-width: 968px) {
      .hero h1 { font-size: 40px; }
      .network-content { grid-template-columns: 1fr; gap: 48px; }
      .form-row { grid-template-columns: 1fr; }
      .checkboxes { grid-template-columns: 1fr; }
    }`;

const PAGE_HTML = String.raw`<!-- Navigation -->
  <!-- Hero -->
  <section class="hero">
    <div class="hero-inner">
      <div>
        <span class="hero-badge">Our Community</span>
        <h1><em>Our</em> Growing Wellness Community</h1>
        <p class="hero-sub">More than 100 people have completed teacher training with Long Beach School of Yoga. Stay in touch, find a class or share where you teach now.</p>
      </div>
    </div>
  </section>

  <!-- Network Section -->
  <section class="section">
    <div class="section-inner">
      <div class="section-header">
        <span class="section-label">The LBSOY Network</span>
        <h2>Where Our Graduates Work</h2>
      </div>
      <div class="network-content">
        <div class="network-image has-photo"><img src="/images/lbsoy-community-group.jpg" alt="Long Beach School of Yoga graduates and community members together outdoors" width="1000" height="1000" loading="lazy" decoding="async"></div>
        <div class="network-text">
          <p>Some of our graduates have their own studios. Others teach in YMCAs, gyms, public schools, hospitals, retreats and online. If you trained with us, we would love to hear where you teach now.</p>
          <p><a href="/teachers">Browse the teacher directory</a> or <a href="/teachers#graduates">tell us about your work</a>.</p>
          <p><strong>My Yoga Network Partnership:</strong> Through our partnership with My Yoga Network, our graduates have access to job listings, peer mentoring, and placement support to help advance their careers and reach new markets.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Upcoming Events -->
  <section class="section section-alt">
    <div class="section-inner">
      <div class="section-header">
        <span class="section-label">Community Connection</span>
        <h2>Community Classes and Events</h2>
        <p>Dates for community classes, workshops and gatherings are posted on our events calendar once they are confirmed.</p>
      </div>
      <p style="text-align: center;"><a href="/events" class="btn-primary">See classes and events</a></p>
    </div>
  </section>

  <!-- Join Community CTA -->
  <section class="cta-section">
    <div class="cta-inner">
      <h2>Join Our Community</h2>
      <p>Get updates on community events, job opportunities through our network, exclusive member content, and invitations to workshops and retreats. Sign up to stay connected.</p>
      <form class="signup-form" data-lead="community">
        <div class="form-row">
          <input type="text" class="form-input" name="first_name" autocomplete="given-name" aria-label="First name" placeholder="First Name" required>
          <input type="text" class="form-input" name="last_name" autocomplete="family-name" aria-label="Last name" placeholder="Last Name" required>
        </div>
        <input type="email" class="form-input" name="email" autocomplete="email" aria-label="Email address" placeholder="Email Address" required>
        <div>
          <p style="font-size: 14px; margin-bottom: 12px; color: rgba(255,255,255,0.8);">I'm interested in:</p>
          <div class="checkboxes">
            <div class="checkbox-group">
              <input type="checkbox" id="therapy" name="interests" value="yoga-therapy">
              <label for="therapy">Yoga Therapy</label>
            </div>
            <div class="checkbox-group">
              <input type="checkbox" id="corporate" name="interests" value="corporate-wellness">
              <label for="corporate">Corporate Wellness</label>
            </div>
            <div class="checkbox-group">
              <input type="checkbox" id="courses" name="interests" value="online-courses">
              <label for="courses">Online Courses</label>
            </div>
            <div class="checkbox-group">
              <input type="checkbox" id="events" name="interests" value="community-events">
              <label for="events">Community Events</label>
            </div>
          </div>
        </div>
        <button type="submit" class="btn-white">Sign Me Up</button>
      </form>
    </div>
  </section>

  <!-- Footer -->`;



export const metadata: Metadata = buildMetadata({
  title: 'Long Beach Yoga Community | Graduates & Practitioners',
  description: "Join Long Beach School of Yoga's community of more than 100 teacher training graduates. Find a class, share where you teach or reconnect.",
  path: "/community",
  keywords: ["yoga community", "yoga graduates", "long beach wellness", "yoga network", "certified yoga teachers"],
});

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: PAGE_HTML }} />
      <PageLeadForms />
      
    </>
  );
}

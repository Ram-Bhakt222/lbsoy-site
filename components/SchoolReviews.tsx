import Link from "next/link";

const profile = "https://share.google/W6V8PBU4tmJY1CNZI";
const embed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106121.492716594!2d-118.25805125664061!3d33.778836899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dd314648a3431d%3A0xef10c01b8f992c1!2sMy%20Yoga%20Network!5e0!3m2!1sen!2sus!4v1797114313510!5m2!1sen!2sus";

export default function SchoolReviews() {
  return (
    <section id="reviews" aria-labelledby="review-title" className="section school-reviews">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-label">Google reviews · My Yoga Network</span>
          <h2 id="review-title">In our students’ words</h2>
          <p>These excerpts come from students who reviewed Long Beach School of Yoga on the My Yoga Network Google profile.</p>
        </div>
        <div className="review-columns">
          <div>
            <figure>
              <blockquote>“His teacher training for Long Beach School of Yoga was superb!”</blockquote>
              <figcaption>Jennifer · Google Maps</figcaption>
            </figure>
            <figure>
              <blockquote>“My time spent at LBSOY brought a zen to my life outside of classes…”</blockquote>
              <figcaption>Ashlee Blosser · Google Maps</figcaption>
            </figure>
            <a className="btn-primary" href={profile} target="_blank" rel="noopener noreferrer">See reviews on Google ↗</a>
          </div>
          <div>
            <p className="review-note">The address on Google is our former training location. Check the <Link href="/events">event listing</Link> for where to meet today.</p>
            <iframe title="My Yoga Network on Google Maps — former training location" src={embed} width="600" height="300" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          </div>
        </div>
      </div>
    </section>
  );
}

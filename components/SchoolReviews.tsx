import GoogleReviewsEmbed from "@/components/GoogleReviewsEmbed";
import { siteConfig } from "@/lib/site";

export default function SchoolReviews() {
  return (
    <section id="reviews" aria-labelledby="review-title" className="section school-reviews">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-label">Google reviews</span>
          <h2 id="review-title">In our students’ words</h2>
          <p>Reviews from people who trained and practiced with Ram, posted on the school’s Google listing.</p>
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
            <a className="btn-primary" href={siteConfig.google.reviewsUrl} target="_blank" rel="noopener noreferrer">Read all reviews on Google ↗</a>
          </div>
          <GoogleReviewsEmbed />
        </div>
      </div>
    </section>
  );
}

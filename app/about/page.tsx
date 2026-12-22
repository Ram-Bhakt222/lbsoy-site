import SocialLinks from "@/components/SocialLinks";
import SchoolReviews from "@/components/SchoolReviews";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our History & Ram Bhakt",
  description: "How Ram Bhakt started Long Beach School of Yoga in 2012, taught early groups at Cal State Long Beach and built a community of local yoga teachers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach, California · Est. 2012</div>
            <h1>Our school began with <em>teacher training</em></h1>
            <p className="hero-sub">Ram Bhakt founded Long Beach School of Yoga in 2012. The classroom brought together people who wanted to deepen their own practice and learn how to teach others.</p>
            <div className="hero-actions">
              <Link className="btn-primary" href="/teachers/ram">Meet Ram</Link>
              <Link className="btn-secondary" href="/teachers#graduates">Reconnect with us</Link>
            </div>
          </div>
          <aside className="local-guide">
            <small>From the school archive</small>
            <h2>What did we study?</h2>
            <p>Alongside postures and breathing, students explored yoga philosophy, meditation and the practical questions that come up when leading a class.</p>
            <Link href="/blog/faq-yoga-for-beginners">Questions beginners ask →</Link>
            <Link href="/blog/ayurveda-101">Ayurveda 101 →</Link>
            <Link href="/online-courses">Explore online courses →</Link>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="local-answers">
          <div className="section-header"><h2>From the classroom to the community</h2></div>
          <article><h3>Our early years at Cal State Long Beach</h3>
            <p>Early teacher training groups met on the campus of California State University, Long Beach. Students practiced together, studied anatomy and learned how to adapt a class for different people. The campus is part of our history. Today each host confirms where a class meets.</p></article>
          <article><h3>The people who carried the practice forward</h3>
            <p>Graduates took what they learned into their own classes. Our <Link href="/teachers">teacher directory</Link> brings graduates and fellow Long Beach instructors together so you can explore their specialties and find someone whose style suits you.</p></article>
          <article><h3>How we teach today</h3>
            <p>Our community includes <Link href="/senior-wellness">senior yoga</Link>, local workshops and online learning. Through <a href="https://myyoganetwork.com">My Yoga Network</a>, we also connect teachers with schools, workplaces and hotels.</p></article>
          <article><h3>Were you part of a training group?</h3>
            <p>We would love to hear where you teach now. <Link href="/teachers#graduates">Tell us about your work</Link>, share a class or suggest a graduate gathering.</p></article>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="archive-photos">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">From the training archive</span>
            <h2 id="archive-photos">Teacher training in Long Beach</h2>
          </div>
          <div className="photo-strip">
            <img src="/images/lbsoy-teacher-training-graduates.jpg" alt="Long Beach School of Yoga RYT-200 graduates holding their certificates with founder Ram Bhakt" width={960} height={1200} loading="lazy" decoding="async" />
            <img src="/images/classroom-yoga-session.jpg" alt="Ram Bhakt guiding a trainee into triangle pose during a teacher training session" width={579} height={724} loading="lazy" decoding="async" />
            <img src="/images/lbsoy-teacher-training-outdoor-practice.jpg" alt="Teacher trainees practicing outdoors with Ram Bhakt" width={960} height={1200} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="retreat-photos">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Shared by our students</span>
            <h2 id="retreat-photos">The Fall 2016 training retreat</h2>
            <p>These photos come from the album the Fall 2016 students shared in November that year.</p>
          </div>
          <div className="photo-strip photo-strip-lead">
            <img src="/images/lbsoy-retreat-2016-group-overlook.jpg" alt="Ram Bhakt and six teacher trainees sitting on a stone overlook during the Fall 2016 retreat" width={1000} height={752} loading="lazy" decoding="async" />
            <img src="/images/lbsoy-retreat-2016-evening-circle.jpg" alt="Trainees wrapped in blankets sitting in a circle with Ram Bhakt and a harmonium at the evening session" width={607} height={759} loading="lazy" decoding="async" />
            <img src="/images/lbsoy-retreat-2016-tree-pose.jpg" alt="Four trainees holding tree pose together at night in front of a giant tree trunk" width={607} height={758} loading="lazy" decoding="async" />
            <img src="/images/lbsoy-retreat-2016-journaling.jpg" alt="A trainee with a sketchbook and pastels on a stone bench while another rests in the shade" width={607} height={758} loading="lazy" decoding="async" />
            <img src="/images/lbsoy-retreat-2016-students-outdoors.jpg" alt="Two trainees smiling between sessions on the retreat grounds" width={607} height={759} loading="lazy" decoding="async" />
          </div>
          <SocialLinks label="Graduate stories and community" />
        </div>
      </section>
      <SchoolReviews />
      <section className="cta-banner">
        <h2>Join us in Long Beach</h2>
        <p>Find a community class or ask us about future teacher training.</p>
        <Link className="btn-white" href="/events">Classes &amp; events</Link>
      </section>
    </>
  );
}

import { LegalPage } from "@/components/ui/legal-page";
import { MailLink } from "@/components/ui/mail-link";
import { pageMeta } from "@/lib/page-meta";
export const metadata = pageMeta(
  "/privacy",
  "Privacy policy",
  "What Hasire Usiru collects through its forms, why, how long it is kept, how children are protected and how to ask for deletion.",
);

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="28 December 2026">
      <p className="lead">
        We collect only what you type into a form, we use it only to reply to you and involve you in the Green Gang, and
        we delete it when you ask.
      </p>
      <h2>Who is responsible</h2>
      <p>
        Hasire Usiru, an initiative by Curly Gurly, decides how your details are used. Under India&apos;s Digital
        Personal Data Protection Act, 2023, that makes us the data fiduciary. Contact: <MailLink />.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Registration:</strong> name, age, city, school (optional), parent or guardian name for anyone under
          18, an adult&apos;s email address, and your three written answers.
        </li>
        <li>
          <strong>Enquiry:</strong> name, email address, organisation (optional), topic and message.
        </li>
        <li>
          <strong>Technical:</strong> our hosting provider handles your IP address to deliver pages and stop attacks. To
          limit repeated form posts, we keep a scrambled version of it for one hour, and a scrambled version of the
          email address on a registration for one day.
        </li>
      </ul>
      <p>We do not ask for a date of birth, phone number, home address, identity documents or payment details.</p>
      <h2>Why we use it</h2>
      <p>
        We use it to answer you, to organise Green Gang activities, and to keep children safe by dealing with an adult.
        We rely on the consent you give by ticking the box. We do not sell your details, advertise to you or build
        profiles.
      </p>
      <h2>Children under 18</h2>
      <p>
        A parent or guardian must complete the form with the child and give their own email address. We write to that
        address and wait for the adult to confirm by reply before we contact or involve the child. We do not track
        children, study their behaviour or show them targeted advertising.
      </p>
      <h2>Where it goes</h2>
      <p>
        This website does not store form answers. It sends them by email to our team. The site and its email service run
        on Amazon Web Services in Mumbai (Amazon Lightsail and Amazon SES). The team&apos;s email provider also holds
        the messages. Nobody else receives them unless the law requires it.
      </p>
      <h2>How long we keep it</h2>
      <p>
        We keep enquiries for up to 12 months after the last reply. We keep registrations while you are part of The
        Green Gang, and delete them within 90 days after you leave. If a guardian never confirms, we delete the
        registration after 30 days.
      </p>
      <h2 id="rights">Your rights</h2>
      <p>
        You can ask to see your details, correct them, delete them, withdraw your consent, or name someone to act for
        you. Email <MailLink /> with the subject &ldquo;Data request&rdquo;. Withdrawing is as easy as joining: one
        email is enough. We aim to reply within 30 days.
      </p>
      <h2>Complaints</h2>
      <p>
        If something has gone wrong, write to our grievance contact at <MailLink /> first. If you are not satisfied, you
        can complain to the Data Protection Board of India.
      </p>
      <h2>Security</h2>
      <p>
        The site uses encrypted connections, limits repeated form posts and does not log what you type. If a breach
        affects your details, we will tell you and the Board.
      </p>
      <h2>Changes</h2>
      <p>
        If we change this policy, we will update the date at the top. If the change affects how we use details you have
        already given, we will email you.
      </p>
    </LegalPage>
  );
}

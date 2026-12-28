import { LegalPage } from "@/components/ui/legal-page";
import { MailLink } from "@/components/ui/mail-link";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/terms",
  "Terms of use",
  "The terms for using the Hasire Usiru website, including concept images, safety, and the fact that nothing is sold here.",
);

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="28 December 2026">
      <h2>About this website</h2>
      <p>
        This website explains Hasire Usiru and The Green Gang, an initiative by Curly Gurly, and lets people get in
        touch. By using it you accept these terms.
      </p>
      <h2>Proposals, not promises</h2>
      <p>
        The pilot at Vidyaniketan School, the mentorship and the targets for 2030, 2035 and 2047 are proposals and aims.
        They depend on approvals, funding, site studies and safety checks. Mentioning a school or a person here does not
        mean they have endorsed the project.
      </p>
      <h2>Pictures and films</h2>
      <p>
        The pictures and films are AI-generated concepts. They do not show real students, a real event or an actual
        campus.
      </p>
      <h2>Joining</h2>
      <p>
        Registering is free. It is an expression of interest and does not create a job, a contract or guaranteed
        membership. Anyone under 18 must register with a parent or guardian. Please give accurate details.
      </p>
      <h2>No sales, donations or refunds</h2>
      <p>
        We do not sell anything or take payments through this website, so there is no refund, shipping or cancellation
        policy. If anyone asks you for money in our name, do not pay. Tell us at <MailLink />.
      </p>
      <h2>Practical advice</h2>
      <p>
        The growing, composting and energy information is general. Biogas, electrical, structural and water-treatment
        work must be designed and run by qualified people who follow local rules.
      </p>
      <h2>Using our content</h2>
      <p>
        Schools and families may share these pages and films for education, with credit to Hasire Usiru. Please ask
        before using them commercially. The Curly Gurly, Hasire Usiru and Green Gang names and logos belong to their
        owners.
      </p>
      <h2>Fair use of the site</h2>
      <p>Do not send false registrations or spam, or try to disrupt or break into the site.</p>
      <h2>Responsibility and law</h2>
      <p>
        We take care to keep the site accurate and available but cannot guarantee it. Nothing here limits rights you
        have under Indian law. These terms are governed by the laws of India, and the courts in Bengaluru have
        jurisdiction.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <MailLink />.
      </p>
    </LegalPage>
  );
}

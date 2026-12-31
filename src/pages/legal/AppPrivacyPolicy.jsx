import { Link } from "react-router-dom";
import LegalLayout, { LegalSection } from "../../components/legal/LegalLayout.jsx";
import { APP_LEGAL_META as META } from "../../data/legalMeta.js";

const SECTIONS = [
  { id: "who-we-are", heading: "1. Who we are, and what this policy covers" },
  { id: "accounts", heading: "2. Accounts and signing in" },
  { id: "information-we-collect", heading: "3. Information we collect" },
  { id: "children", heading: "4. About children's information" },
  { id: "how-we-use-information", heading: "5. How we use your information" },
  { id: "ai-copilot", heading: "6. The Ask feature (AI)" },
  { id: "community", heading: "7. Community features" },
  { id: "notifications", heading: "8. Reminders and notifications" },
  { id: "legal-basis", heading: "9. Our legal basis for processing" },
  { id: "sharing", heading: "10. Who we share information with" },
  { id: "retention", heading: "11. How long we keep information" },
  { id: "security", heading: "12. How we protect your information" },
  { id: "your-rights", heading: "13. Your rights and choices" },
  { id: "international", heading: "14. Where your information is processed" },
  { id: "changes", heading: "15. Changes to this policy" },
  { id: "contact", heading: "16. Contact us" },
];

/**
 * The mobile app's own Privacy Policy — a separate document from the
 * website's (see website PrivacyPolicy.jsx Section 1, which now links
 * here), because the app collects a materially different, larger set of
 * information: a running day-to-day record about a specific parent and
 * child, not just a waitlist entry.
 */
export default function AppPrivacyPolicy() {
  return (
    <LegalLayout
      title="App Privacy Policy"
      description="What The Neighbourhood mobile app collects about you and your child, why, who we share it with, and the choices you have — written for the app itself, separately from our website's Privacy Policy."
      metaDescription="What The Neighbourhood mobile app collects about you and your child, why, who we share it with, and the choices you have."
      path="/app-privacy-policy"
      sections={SECTIONS}
      meta={META}
    >
      <LegalSection id="who-we-are" heading="1. Who we are, and what this policy covers">
        <p>
          {META.entityName} ("<strong>we</strong>", "<strong>us</strong>", or
          "<strong>our</strong>") operates The Neighbourhood app, on the web and on phones (the
          "<strong>App</strong>") — a daily companion for parents raising
          children aged 0–7, covering activities and milestones, postpartum
          recovery for mothers and fathers, vaccination tracking, and a
          parent community. We are based in {META.location}.
        </p>
        <p>
          This policy covers the App specifically. It is a separate document
          from our website's{" "}
          <Link to="/privacy-policy">Privacy Policy</Link>, which covers only
          the waitlist and the browser-based "Today"/"One Day" previews at
          theneighbourhood.co.in. If you have only joined the waitlist and
          never installed the App, that policy — not this one — applies to
          you.
        </p>
        <p>
          By using the App, you agree to the collection and use of
          information as described here. If you do not agree, please do not
          use the App.
        </p>
      </LegalSection>

      <LegalSection id="accounts" heading="2. Accounts and signing in">
        <p>
          You can start using the App without giving us an email address or
          phone number. We create an account for you with a random
          identifier, and it can only be opened from the phone or browser
          you started on until you attach a sign-in to it.
        </p>
        <p>You can sign in, or save an existing family, with:</p>
        <ul>
          <li>
            <strong>Google</strong>: Google shares your name, email address
            and profile picture address with us; or
          </li>
          <li>
            <strong>Apple</strong>, where the App offers it: Apple shares an
            Apple identifier and either your email address or a private
            relay address that forwards to it, depending on your choice.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="information-we-collect" heading="3. Information we collect">
        <p>
          <strong>About you, the parent or caregiver:</strong>
        </p>
        <ul>
          <li>your name, your role (mother, father, or rather not say), your partner's name if you add it, and the sign-in details described in Section 2;</li>
          <li>your device's time zone, so your daily plan rolls over at your own local midnight, not a fixed server time;</li>
          <li>
            health and wellbeing details you choose to share: how your baby
            was born, how you feed your baby, whether you had high blood
            pressure in pregnancy, your diet and allergies, and any mood or
            energy check-ins, used to tailor recovery content and meal
            suggestions to you; and
          </li>
          <li>what you write in Community and in Ask (Sections 6 and 7).</li>
        </ul>
        <p>
          <strong>About your child, as entered by you:</strong>
        </p>
        <ul>
          <li>name, date of birth, and optionally gender;</li>
          <li>
            if relevant: gestational age at birth (so a baby born preterm is
            assessed against their corrected age, not marked behind on
            everything), whether they spent time in the NICU, and known
            allergies;
          </li>
          <li>vaccination doses you mark as given, against the standard schedule we show you;</li>
          <li>
            the daily activities and milestones you log, with any notes you
            write. This is the core record the App's daily plan and progress
            views are built from.
          </li>
        </ul>
        <p>
          <strong>If you apply to be a verified expert:</strong> your full
          name, professional registration number, medical council, and a
          clinic phone number or work email, along with the email address
          you sign in with. We use these to check your registration.
        </p>
        <p>
          <strong>Usage analytics:</strong> the App does not use analytics
          or advertising trackers. If we add analytics, it will stay off
          unless you choose to turn it on, and we will update this policy
          first.
        </p>
        <p>
          We do not ask for or knowingly collect payment card details,
          government identification numbers, or any health information
          beyond what is listed above and what you choose to enter.
        </p>
      </LegalSection>

      <LegalSection id="children" heading="4. About children's information">
        <p>
          The App is designed for use by adult parents and caregivers, not
          by children. Any information about a child described in Section 3
          is entered by the parent or guardian who holds the account, for
          the purpose of personalizing that account's own content — it is
          never collected directly from a child, and children are not
          expected or able to create their own account.
        </p>
        <p>
          If you believe a child has used the App to provide us with
          personal information without a parent's or guardian's
          involvement, please contact us (Section 16) and we will delete it.
        </p>
      </LegalSection>

      <LegalSection id="how-we-use-information" heading="5. How we use your information">
        <p>We use the information described in Section 3 to:</p>
        <ul>
          <li>generate your child's daily activity plan, matched to their (corrected, where relevant) age;</li>
          <li>track milestones and vaccination schedules, and remind you of upcoming doses;</li>
          <li>build your own and your co-parent's recovery plans, tailored to what you've told us;</li>
          <li>let you see your own history — past activities, logged moods, completed milestones;</li>
          <li>operate the community and Ask features described in Sections 6 and 7; and</li>
          <li>maintain and secure your account.</li>
        </ul>
        <p>We do not sell your personal information, and we do not use it to show you advertising.</p>
      </LegalSection>

      <LegalSection id="ai-copilot" heading="6. The Ask feature (AI)">
        <p>
          Ask answers are written by artificial intelligence, not by a
          person, and are not medical advice. When you send a message, we
          pass the following to Groq, a company that runs AI models:
        </p>
        <ul>
          <li>your message and the recent messages in that conversation;</li>
          <li>your child's age, but not their name or date of birth; and</li>
          <li>
            where you open Ask about your own recovery, relevant details
            including your role, weeks since the birth, how your baby was
            born, how you feed your baby, your diet and your allergies.
          </li>
        </ul>
        <p>
          We do not send your email address or account identifier. Before a
          message leaves us, we automatically take out the family names
          saved in the App, email addresses and phone numbers. This cannot
          catch everything, such as another person's name, so please leave
          out details you would rather not share. Conversations are stored in our database so you
          can return to them.
        </p>
      </LegalSection>

      <LegalSection id="community" heading="7. Community features">
        <p>
          Community is shared. Questions and replies you post can be read by
          other people using the App, shown with your initial and your
          child's age in months, not your name. Verified experts are shown
          with their full name and profession.
        </p>
        <p>
          You can delete your own questions and replies. Deleting a question
          also deletes the replies to it. You can report a post and block
          another parent. When you report something, we store the report
          with your account identifier so we can review it. We do not tell
          the author who reported them, and we may hide a post after a
          review.
        </p>
      </LegalSection>

      <LegalSection id="notifications" heading="8. Reminders and notifications">
        <p>
          In the phone app, if you allow notifications, reminders (for
          example, an upcoming vaccination) are scheduled
          <strong> locally on your device</strong>, using your device's own
          notification system. We do not operate a remote push-notification
          server for this. The web version does not send reminders.
        </p>
      </LegalSection>

      <LegalSection id="legal-basis" heading="9. Our legal basis for processing">
        <p>
          We process your personal data on the basis of the consent you give
          when you use the App and enter information into it.
          You may withdraw that consent at any time by deleting your account
          — see Section 13.
        </p>
        <p>
          Where applicable law, including India's Digital Personal Data
          Protection Act, 2023, requires a specific legal basis for a
          particular use, we rely on your consent, or on our legitimate
          interest in operating and improving the App for a service you have
          asked to use.
        </p>
      </LegalSection>

      <LegalSection id="sharing" heading="10. Who we share information with">
        <p>
          We do not sell or rent your personal information. We share it only
          with the following:
        </p>
        <ul>
          <li><strong>Supabase</strong>, which provides our database and sign-in system;</li>
          <li><strong>Vercel</strong>, which hosts the web version of the App;</li>
          <li><strong>Google or Apple</strong>, if you use them to sign in (Section 2);</li>
          <li><strong>Groq</strong>, which generates Ask answers (Section 6); and</li>
          <li><strong>Other parents using the App</strong> — only for content you choose to post in the community (Section 7).</li>
        </ul>
        <p>
          We may also disclose information if required to do so by law, or
          to protect the rights, property, or safety of {META.entityName},
          our users, or others.
        </p>
      </LegalSection>

      <LegalSection id="retention" heading="11. How long we keep information">
        <p>
          We keep your information for as long as your account exists. If
          you delete your account from your profile in the App, we delete
          your profile, your children's records, your Ask conversations and
          your Community posts from our live database straight away. Copies
          in our providers' routine backups are removed as those backups
          expire. We may keep information for longer only where the law
          requires it.
        </p>
        <p>
          If you never attached a sign-in and lose access to your phone or
          browser data, we may not be able to identify which account is
          yours. Please contact us and we will do what we can.
        </p>
      </LegalSection>

      <LegalSection id="security" heading="12. How we protect your information">
        <p>
          We rely on our infrastructure providers' security controls
          (including encryption in transit and access-controlled databases)
          and restrict access to your data to what each feature needs to
          function. No method of transmission or storage is completely
          secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" heading="13. Your rights and choices">
        <p>You can, at any time, from within the App or by contacting us:</p>
        <ul>
          <li>see and edit the information you've entered about yourself and your child;</li>
          <li>remove a milestone or vaccination you marked, or delete a Community post, without deleting your account;</li>
          <li>delete your account entirely, which removes your profile, your children's profiles, and the records associated with them; and</li>
          <li>ask us what information we hold about you, and have it corrected.</li>
        </ul>
        <p>
          <strong>Grievance officer.</strong> In accordance with India's
          Information Technology Act, 2000 and rules made under it, you may
          direct any complaint or grievance about how we handle your
          personal information to our Grievance Officer at{" "}
          <a href={`mailto:${META.contactEmail}`}>{META.contactEmail}</a>,{" "}
          {META.location}.
        </p>
      </LegalSection>

      <LegalSection id="international" heading="14. Where your information is processed">
        <p>
          We are based in India. Our database is hosted in Japan, and our
          other providers may process information in the United States and
          other countries where they operate. Where this happens, we
          require our providers to protect your information to a standard
          consistent with this policy.
        </p>
      </LegalSection>

      <LegalSection id="changes" heading="15. Changes to this policy">
        <p>
          We may update this policy as the App evolves. We will update the
          "Last updated" date and version number at the top of this page
          whenever we do, and for material changes we will notify you
          in-app before they take effect.
        </p>
      </LegalSection>

      <LegalSection id="contact" heading="16. Contact us">
        <p>
          Questions about this policy, or about your information, can be
          sent to{" "}
          <a href={`mailto:${META.contactEmail}`}>{META.contactEmail}</a>. We're
          based in {META.location}.
        </p>
        <p>
          This policy should be read together with our{" "}
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link> and{" "}
          <Link to="/disclaimer">Disclaimer</Link>, which apply to the App as
          well as the website.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

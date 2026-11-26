import React from "react";
import { Link } from "react-router-dom";
import Section from "../../components/ui/Section";
import Card from "../../components/ui/Card";
import { ROUTES } from "../../routes/routes";

const H = ({ children }) => <h3 style={{ marginTop: 20 }}>{children}</h3>;

export default function PrivacyPolicy() {
  return (
    <Section
      title="Privacy Policy"
      subtitle="What the CensorX app collects, why, and the choices you have."
    >
      <Card className="soft">
        <p className="p">Effective date: November 27, 2026</p>

        <p className="p">
          This Privacy Policy explains how CensorX.ai ("CensorX", "we", "our", "us") handles
          information in the CensorX Android app (package <b>com.censorx.app</b>) and on
          censorx.in. CensorX is a parental-control and personal-safety app. It helps protect
          children and individuals from online harassment and unsafe content.
        </p>

        <H>1. Summary</H>
        <ul className="list">
          <li>Messages and screen content are analyzed <b>on your device</b>. Message text, notification text and screen images are <b>never uploaded</b> to our servers.</li>
          <li>A safety alert sent to a parent contains only the <b>type of concern, its severity, the time and the app it happened in</b>, never the message itself.</li>
          <li>We do not sell personal data, and we do not use it for advertising.</li>
          <li>You can delete your account and its data at any time. See <Link to={ROUTES.DELETE_ACCOUNT}>Delete your account</Link>.</li>
        </ul>

        <H>2. Who uses CensorX</H>
        <ul className="list">
          <li><b>Parent or guardian:</b> creates the account and links child devices.</li>
          <li><b>Child device:</b> a phone linked by the parent. It is set up by the parent, and protection is always shown by a visible notification.</li>
          <li><b>Individual:</b> an adult who uses CensorX to protect their own phone.</li>
        </ul>
        <p className="p">
          A parent or guardian may only install and link CensorX on a device they are legally
          responsible for, or with the device user's consent.
        </p>

        <H>3. Device permissions and how they are used</H>
        <ul className="list">
          <li>
            <b>Accessibility service:</b> reads text visible on the screen in chat apps to
            detect harassment, threats, sexual messages and similar harm. The text is checked
            by an AI model on the device and is not stored or uploaded. CensorX also uses
            Accessibility to show a protection notice when a parent has set a limit on
            short-video feeds (Reels/Shorts). It never taps, types or navigates for the user.
            CensorX is not a disability accessibility tool. This is turned on only after a
            disclosure screen and your consent.
          </li>
          <li>
            <b>Notification access (optional):</b> checks incoming chat-message notifications
            on the device, so harmful messages are detected even if the chat is never opened.
            Other notifications are ignored. Notification text is not saved or uploaded.
          </li>
          <li>
            <b>Screen capture:</b> after you accept Android's screen-capture prompt, screen
            images are analyzed on the device to detect and blur unsafe visual content. Images
            are not saved or uploaded.
          </li>
          <li>
            <b>Device admin (optional):</b> used only to stop CensorX from being uninstalled
            from a child's device without the parent knowing. It cannot lock the phone, erase
            data or change settings. You can turn it off in Android settings.
          </li>
          <li><b>QR code scanning:</b> linking a child device uses Google's code scanner. CensorX receives only the scanned code, never camera images.</li>
          <li><b>Notifications, run at startup, battery optimization exemption, foreground service:</b> keep protection running and show alerts and status.</li>
          <li><b>Biometrics:</b> optional unlock of parent controls. Fingerprint or face data stays in Android and is never shared with us.</li>
        </ul>

        <H>4. Information we collect</H>
        <p className="p"><b>Account information</b></p>
        <ul className="list">
          <li>Phone number and/or email address, used for sign-in codes (OTP).</li>
          <li>Full name, and optionally gender, date of birth and user category.</li>
          <li>Your role (parent, child device or individual) and, if applicable, the school or organization that gave you access.</li>
        </ul>
        <p className="p"><b>Parent–child linking and safety information</b> (for linked child devices)</p>
        <ul className="list">
          <li>Safety alerts: type of concern, severity, time and app name. No message text.</li>
          <li>Emergency (SOS) signals the child chooses to send.</li>
          <li>Protection status, for example whether protection or a permission is on or off, and whether Removal protection is enabled.</li>
          <li>Daily summaries: protected time, time spent in blocked short-video feeds, and the number of screens censored (counts only).</li>
          <li>Protection model version and update status, and failed parent-PIN attempt counts.</li>
        </ul>
        <p className="p"><b>Device and technical information</b></p>
        <ul className="list">
          <li>Device identifiers used to link devices and secure your account (for example, an app-generated device ID and Android ID).</li>
          <li>App-integrity checks through Firebase App Check and Google Play Integrity, to block fake or modified apps.</li>
          <li>App usage and diagnostic events through Firebase Analytics (for example, screens opened, app version, device model and Android version). Advertising ID collection is turned off.</li>
          <li>Push notification tokens (Firebase Cloud Messaging), used to deliver alerts.</li>
        </ul>
        <p className="p"><b>Purchases</b></p>
        <p className="p">
          Paid plans, where offered, are bought through Google Play. Google processes the
          payment. We receive only the purchase status needed to activate your plan and never
          see your card or bank details.
        </p>

        <H>5. How we use information</H>
        <ul className="list">
          <li>To create and secure your account, and to sign you in with one-time codes.</li>
          <li>To link parent and child devices and deliver safety alerts, emergency signals and reports to the linked parent.</li>
          <li>To detect harassment and unsafe content and apply protection on the device.</li>
          <li>To deliver verified protection-model updates.</li>
          <li>To prevent fraud, abuse and unauthorized access.</li>
          <li>To keep the app reliable and improve it.</li>
        </ul>
        <p className="p">
          We do not use your information for advertising. We do not sell it, and we do not use
          message or screen content to train models. Message and screen content never reaches us.
        </p>

        <H>6. Who we share information with</H>
        <ul className="list">
          <li><b>The linked parent or guardian:</b> alerts, emergency signals, protection status and daily summaries from a linked child device.</li>
          <li><b>Google Firebase / Google Cloud</b> (Authentication, Firestore, Cloud Functions, Cloud Messaging, Analytics, App Check), which hosts and operates the service.</li>
          <li><b>Resend</b>, our email provider, which sends sign-in codes, emergency emails and reports to the account email.</li>
          <li><b>Google Play</b>, which handles subscriptions and payments.</li>
          <li><b>Authorities</b>, only where required by law or to protect someone's safety.</li>
        </ul>
        <p className="p">These providers process data only to provide their service to us.</p>

        <H>7. Data security</H>
        <ul className="list">
          <li>All data is sent over encrypted connections (HTTPS/TLS) and is stored encrypted by Google Cloud.</li>
          <li>Access is protected by sign-in codes, server-side security rules, app-integrity checks and a parent PIN.</li>
          <li>Protection-model updates are digitally signed and checked before use.</li>
        </ul>

        <H>8. Data retention</H>
        <ul className="list">
          <li>Account data, linked devices and alerts are kept while your account is active.</li>
          <li>Daily summaries are deleted automatically after about 100 days.</li>
          <li>Device-transfer records are deleted after 7 days. Sign-in codes expire within minutes.</li>
          <li>When you delete your account, your data is deleted right away. Purchase records held by Google Play, and any record we must keep by law, are kept only as long as required.</li>
        </ul>

        <H>9. Children</H>
        <p className="p">
          A child does not create a CensorX account. A parent or guardian sets up and links the
          child's device and agrees to this policy on the child's behalf. From a child device
          we collect only the safety information listed in section 4, and no message or screen
          content. A parent can remove a child device, or delete all data, at any time.
        </p>

        <H>10. Your rights and choices</H>
        <ul className="list">
          <li>View and edit your profile in the app.</li>
          <li>Turn off any permission at any time in Android settings. Protection that needs it will stop.</li>
          <li>Remove a linked child device from the parent app.</li>
          <li>Delete your account and data. See <Link to={ROUTES.DELETE_ACCOUNT}>Delete your account</Link>.</li>
          <li>Ask us for a copy of your data, a correction or deletion, or raise a complaint, by emailing us. We reply within 30 days.</li>
        </ul>
        <p className="p">
          We handle personal data in line with applicable law, including India's Digital
          Personal Data Protection Act, 2023.
        </p>

        <H>11. Changes to this policy</H>
        <p className="p">
          If we change this policy, we will update the effective date above. If a change is
          important, we will also tell you in the app before it applies.
        </p>

        <H>12. Contact</H>
        <ul className="list">
          <li>Email (privacy, data requests and complaints): contact@censorx.in</li>
          <li>Website: https://censorx.in</li>
          <li>Developer: CensorX.ai</li>
        </ul>
      </Card>
    </Section>
  );
}

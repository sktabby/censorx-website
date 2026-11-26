import React from "react";
import Section from "../../components/ui/Section";
import Card from "../../components/ui/Card";

export default function Terms() {
  return (
    <Section
      title="Terms of Service"
      subtitle="Please read these terms carefully before using CensorX services."
    >
      <Card className="soft">

        <p className="p">
          Effective date: November 27, 2026
        </p>

        <p className="p">
          These Terms of Service ("Terms") govern your use of CensorX ("we",
          "our", or "us"). By installing, accessing, or using the app, you agree
          to these Terms.
        </p>

        <h3 style={{ marginTop: 16 }}>1. Use of the App</h3>

        <p className="p">
          CensorX is a safety and content moderation app intended for parents,
          individuals, and child-linked devices. You agree to use the app only for
          lawful and permitted purposes.
        </p>

        <h3 style={{ marginTop: 16 }}>2. Accounts and Authentication</h3>

        <p className="p">
          You are responsible for:
        </p>

        <ul className="list">
          <li>Providing accurate information.</li>
          <li>Keeping your phone number, email and account details up to date.</li>
          <li>Protecting your device and account access.</li>
          <li>Any activity performed through your account.</li>
        </ul>

        <p className="p">
          CensorX may use OTP verification, device linking, and account recovery flows
          to protect access.
        </p>

        <h3 style={{ marginTop: 16 }}>3. Parent and Child Features</h3>

        <p className="p">
          If you use parent-child features, you agree that:
        </p>

        <ul className="list">
          <li>You will only install and link CensorX on a device you are legally responsible for (such as your minor child's phone), or with the device user's consent.</li>
          <li>You will not use CensorX to secretly monitor another adult. Protection is always shown on the device by a visible notification.</li>
          <li>The parent account is responsible for managing linked child devices.</li>
          <li>The app may sync alerts, moderation events, and linked-device data.</li>
          <li>Device protection and recovery features may be required for access.</li>
          <li>
            Child accounts or linked devices may be controlled by the parent account as
            part of the app's safety design.
          </li>
        </ul>

        <h3 style={{ marginTop: 16 }}>4. Content Moderation</h3>

        <p className="p">
          CensorX may detect, flag, or blur content that appears unsafe, restricted,
          or otherwise sensitive. Detection may be based on on-device analysis, screen
          capture, notifications, or related signals depending on the feature and
          device version.
        </p>

        <p className="p">
          You understand that:
        </p>

        <ul className="list">
          <li>Moderation features are not perfect.</li>
          <li>False positives and false negatives can happen.</li>
          <li>You remain responsible for how you use the app and interpret its output.</li>
        </ul>

        <h3 style={{ marginTop: 16 }}>5. Acceptable Use</h3>

        <p className="p">
          You must not:
        </p>

        <ul className="list">
          <li>Use the app for illegal activity.</li>
          <li>Attempt to bypass security, account protection, or moderation controls.</li>
          <li>Reverse engineer, modify, or abuse the service.</li>
          <li>Use the app to harass, exploit, or harm others.</li>
          <li>Misuse parent-child linking or recovery features.</li>
        </ul>

        <h3 style={{ marginTop: 16 }}>6. Subscriptions and Payments</h3>

        <ul className="list">
          <li>Some features may need a paid plan. Paid plans are sold through Google Play and billed to your Google Play account.</li>
          <li>The price, billing period and any free trial are shown in the app before you buy.</li>
          <li>Subscriptions renew automatically until you cancel. You can cancel at any time in Google Play (Profile → Payments &amp; subscriptions → Subscriptions). Access continues until the end of the paid period.</li>
          <li>Refunds follow Google Play's refund policy. Deleting your CensorX account does not cancel a subscription.</li>
        </ul>

        <h3 style={{ marginTop: 16 }}>7. Data and Privacy</h3>

        <p className="p">
          Your use of the app is also governed by our Privacy Policy (censorx.in/privacy),
          which explains what data we collect and how we use it. Messages and screen content
          are analyzed on the device and are not uploaded. You can delete your account at any
          time (censorx.in/delete-account).
        </p>

        <h3 style={{ marginTop: 16 }}>8. Third-Party Services</h3>

        <p className="p">
          The app relies on third-party services such as Google Firebase and Google Play.
          These services have their own terms and policies.
        </p>

        <h3 style={{ marginTop: 16 }}>9. Service Changes</h3>

        <p className="p">
          We may update, suspend, or discontinue features at any time to improve the
          app, maintain security, or address technical issues.
        </p>

        <h3 style={{ marginTop: 16 }}>10. Termination</h3>

        <p className="p">
          We may suspend or terminate access if we believe you violated these Terms,
          misused the app, or created a security risk.
        </p>

        <h3 style={{ marginTop: 16 }}>11. Disclaimer</h3>

        <p className="p">
          The app is provided "as is" and "as available" without warranties of any
          kind, to the fullest extent permitted by law. We do not guarantee
          uninterrupted service, perfect content detection, or error-free operation.
        </p>

        <h3 style={{ marginTop: 16 }}>12. Limitation of Liability</h3>

        <p className="p">
          To the maximum extent permitted by law, we are not liable for indirect,
          incidental, special, or consequential damages arising from your use of the app.
        </p>

        <h3 style={{ marginTop: 16 }}>13. Contact Us</h3>

        <p className="p">
          If you have questions about these Terms, contact:
        </p>

        <ul className="list">
          <li>Email: contact@censorx.in</li>
          <li>Website: https://censorx.in</li>
          <li>Company: CensorX.ai</li>
        </ul>

      </Card>
    </Section>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import Section from "../../components/ui/Section";
import Card from "../../components/ui/Card";
import { ROUTES } from "../../routes/routes";

const H = ({ children }) => <h3 style={{ marginTop: 20 }}>{children}</h3>;

/** Account deletion page for the Google Play "Delete account URL" requirement. */
export default function DeleteAccount() {
  return (
    <Section
      title="Delete your CensorX account"
      subtitle="How to delete your CensorX account and data, and what is deleted."
    >
      <Card className="soft">
        <p className="p">
          This page applies to the <b>CensorX</b> app by <b>CensorX.ai</b> (Google Play package
          com.censorx.app).
        </p>

        <H>Option 1: Delete in the app (fastest)</H>
        <ol className="list">
          <li>Open CensorX on your phone and sign in.</li>
          <li>Tap the <b>Account</b> tab (the person icon, last in the bottom bar), scroll down and tap <b>Delete account</b>.</li>
          <li>Confirm it's you with the 6-digit code we email you, or by unlocking your phone.</li>
          <li>Type <b>DELETE</b> and confirm.</li>
        </ol>
        <p className="p">Your account and data are deleted right away.</p>

        <H>Option 2: Ask us by email</H>
        <p className="p">
          If you can't use the app, email <b>contact@censorx.in</b> from the email address on
          your account, with the subject "Delete my CensorX account". If you signed in with a
          phone number, include it too. We may ask you to confirm the request, then we delete
          the account within 7 days and email you when it's done.
        </p>

        <H>Child devices</H>
        <ul className="list">
          <li>A child device can only be removed by the linked parent: in the parent app, open the <b>Devices</b> tab (the devices icon in the bottom bar), find the child's phone and tap its delete (bin) button.</li>
          <li>Deleting the parent account also deletes the data of every child device linked to it.</li>
          <li>After that, CensorX can be uninstalled from the child's phone. If Removal protection is on, turn it off first: Android Settings → Security → Device admin apps → CensorX.</li>
        </ul>

        <H>What is deleted</H>
        <ul className="list">
          <li>Your profile: name, email, phone number, gender, date of birth and role.</li>
          <li>Your sign-in account.</li>
          <li>Linked child devices, and their alerts, emergency signals, protection status and daily summaries.</li>
          <li>Device links, sign-in and recovery codes, and security records tied to your account.</li>
        </ul>
        <p className="p">
          Messages and screen content are never uploaded to CensorX, so there is nothing of
          that kind for us to delete.
        </p>

        <H>What may be kept</H>
        <ul className="list">
          <li>Purchase and subscription records are kept by Google Play under Google's own policies.</li>
          <li>Records we are required by law to keep are held only for the period required, then deleted.</li>
          <li>App usage statistics in Firebase Analytics are not linked to your profile, and Google deletes them automatically after the retention period (up to 14 months).</li>
        </ul>

        <H>Subscriptions</H>
        <p className="p">
          Deleting your account does <b>not</b> cancel a Google Play subscription. Cancel it
          first in the Google Play Store: Profile → Payments &amp; subscriptions →
          Subscriptions → CensorX → Cancel.
        </p>

        <H>Delete some data without deleting your account</H>
        <ul className="list">
          <li>Remove a child device from the <b>Devices</b> tab in the parent app to delete that device's data.</li>
          <li>Email contact@censorx.in to ask for other data to be deleted. We reply within 30 days.</li>
        </ul>

        <p className="p" style={{ marginTop: 16 }}>
          See also our <Link to={ROUTES.PRIVACY_POLICY}>Privacy Policy</Link>.
        </p>
      </Card>
    </Section>
  );
}

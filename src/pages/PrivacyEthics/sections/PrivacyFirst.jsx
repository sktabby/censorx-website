
import React from "react";
import Section from "../../../components/ui/Section";
import Card from "../../../components/ui/Card";

export default function PrivacyFirst() {
  return (
    <Section
      title="Privacy-first design"
      subtitle="If safety breaks privacy, users won’t trust it. CensorX is built with trust as a feature."
    >
      <Card className="soft">
        <ul className="list">
          <li>Messages and screen content are analyzed on the device and never uploaded.</li>
          <li>No selling of personal data and no advertising.</li>
          <li>Only the data needed for accounts, device linking and safety alerts is stored. See our Privacy Policy.</li>
          <li>Transparent permissions, each explained before you agree.</li>
        </ul>
      </Card>
    </Section>
  );
}

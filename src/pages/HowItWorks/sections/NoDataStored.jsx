
import React from "react";
import Section from "../../../components/ui/Section";
import Card from "../../../components/ui/Card";

export default function NoDataStored() {
  return (
    <Section
      title="Your messages stay on your phone"
      subtitle="Messages and screen content are checked on the device and never uploaded."
    >
      <Card className="soft">
        <ul className="list">
          <li>Message text, notifications and screen images are analyzed on the device and never uploaded.</li>
          <li>A parent alert shows only the type of concern, the time and the app, never the message itself.</li>
          <li>Account and safety information is stored securely to run the service. It is never sold.</li>
          <li>Every permission is explained first and needs your consent.</li>
        </ul>
      </Card>
    </Section>
  );
}

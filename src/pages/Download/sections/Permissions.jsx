
import React from "react";
import Section from "../../../components/ui/Section";
import Card from "../../../components/ui/Card";

export default function Permissions() {
  return (
    <Section
      title="Permissions (explained)"
      subtitle="We explain permissions clearly, because trust matters. Each one is asked for only after an explanation."
    >
      <Card className="soft">
        <ul className="list">
          <li><b>Accessibility service:</b> reads text on screen in chat apps to detect harassment, on the device. Text is never uploaded. CensorX is not a disability accessibility tool.</li>
          <li><b>Notification access (optional):</b> checks incoming chat-message notifications on the device. Text is never saved or uploaded.</li>
          <li><b>Screen capture:</b> detects and blurs unsafe images and videos on the device. Images are never saved or uploaded.</li>
          <li><b>Device admin (optional, child devices):</b> only stops CensorX from being uninstalled without the parent. It cannot lock or erase the phone.</li>
          <li><b>Notifications:</b> shows safety alerts and a visible "protection is on" notice.</li>
          <li><b>Run at startup and battery exemption:</b> keeps protection running after a restart.</li>
          <li><b>Biometrics (optional):</b> unlocks parent controls. Biometric data stays in Android.</li>
          <li><b>Internet:</b> sign-in, parent alerts and verified protection updates.</li>
        </ul>
      </Card>
    </Section>
  );
}

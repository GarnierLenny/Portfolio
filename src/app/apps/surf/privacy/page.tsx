export const metadata = {
  title: "Surf – Privacy Policy",
  description: "Privacy policy for the Surf application",
};

const clauses: Array<{ title: string; content: string }> = [
  {
    title: "1. The short version",
    content:
      "Surf keeps everything on your phone. There is no account, no Surf server and no analytics, so we never see what you enter, which urges you ride or which apps you guard. There is nothing to leak from us, because we hold nothing.",
  },
  {
    title: "2. What stays on your phone",
    content:
      "Your waves and their ratings, the urges you picked, when they hit hardest, how you feel just before, your reasons, your note in a bottle, your first name if you give one, your reef, your sea and your settings. They live only in Surf's storage on your phone (and in your phone's own backup, if you use one). Deleting Surf deletes them.",
  },
  {
    title: "3. The Guard (Screen Time)",
    content:
      "If you choose apps for Surf to guard, iOS gives Surf an anonymous token for each one, not its name or how you use it. Surf uses Apple's Screen Time frameworks to show its shield when a guarded app opens and to lift it for 15 minutes when you choose to carry on. Surf never sees your browsing, your messages or how long you spend in any app. You can stop guarding an app, or turn off Surf's Screen Time access in Settings, at any time.",
  },
  {
    title: "4. Surf Deep (purchases)",
    content:
      "Surf's dives are free forever. Surf Deep, an optional subscription or one-time purchase, is sold and billed by Apple through the App Store. Surf only asks your phone whether Deep is active; we never receive your name, email or payment details. You manage or cancel a subscription in your Apple Account settings. Surf 1 used RevenueCat to check purchases; Surf 2 does not.",
  },
  {
    title: "5. Notifications",
    content:
      "Check-ins, the Guard's \"Your wave is here\" and the reminder before a free trial ends are scheduled on your phone. They never name an urge on your lock screen. They are optional and you can turn them off in the app or in your phone's settings.",
  },
  {
    title: "6. No tracking, no ads",
    content:
      "Surf contains no advertising, no third-party analytics, no tracking and no profiling. We don't sell or share data, because we never receive any.",
  },
  {
    title: "7. Children",
    content:
      "Surf is rated 12+ and is made for teens and adults working with their own urges and habits. It is not directed at children under 13 and collects no data from anyone.",
  },
  {
    title: "8. Changes to this policy",
    content:
      "If this policy changes, the new version will be posted on this page with a new date.",
  },
  {
    title: "9. Contact",
    content:
      "Questions about privacy? Write to lenny.garnier00@gmail.com.",
  },
];

export default function SurfPrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy – Surf</h1>

      <p className="mb-4">Last updated: December 2026</p>

      <section className="space-y-6">
        <p>
          Surf helps you ride an urge out instead of giving in to it.
          It is built on a simple privacy promise: what you go through is yours
          alone. This policy explains exactly what that means.
        </p>

        {clauses.map((clause, index) => (
          <div className="space-y-2" key={index}>
            <h2 className="text-xl font-semibold mt-6">{clause.title}</h2>
            <p>{clause.content}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

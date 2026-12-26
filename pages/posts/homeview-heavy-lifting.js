import Full from "@/components/posts/full";
import Layout from "@/components/layout";

export const post = {
  slug: "homeview-heavy-lifting",
  title: "Heavy Lifting Psychosis",
  publishedAt: "2026-12-26T20:50:59",
  content: `Every now and then, a marketing page or advert just rubs me the wrong way. Sometimes the feeling sticks for weeks. This happened again with the release of [Apple HomeView](https://www.apple.com/apple-homeview/). Buried in the product page is the following beauty:

> Apple HomeView does the heavy lifting when you’re busy around the house.

*Heavy lifting*. In my view, this stretches the meaning of _heavy lifting_ into the non-sensical. It's a "smart" device that just sits there and performs, let's be honest, trivial administrative, purely digital tasks. The audacity of the marketing department to call this _heavy lifting_ is peak apple marketing. The examples that follow underwhelm entirely.

> Check your calendar, set reminders, and stay on top of your to-do list. Pull up a quick crafting tutorial. Ask Siri AI to recommend a new coffee shop. Start and stop multiple timers for your chores, and keep an eye on them with Live Activities when you’re using other apps.

Taking into account that everybody using this already has an iPhone, these examples to me don't even demonstrate any time-saving. I'm still baffled ...
`
};

export default function Post() {
  return (
    <Layout>
      <Full post={post} />
    </Layout>
  );
}


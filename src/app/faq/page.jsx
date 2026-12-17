const faqs=[
["What is WarPrime?","WarPrime is a creative and learning platform for AI-assisted films, stories, storyboards, useful ideas and community collaboration."],
["What is QCreate Story Lab?","QCreate helps you develop an idea into a story structure, scenes, dialogue and storyboard direction. It is a creative starting point, not a promise that every idea is automatically a finished film."],
["Can I share my own story or app idea?","Yes. Use the Idea Workshop to submit a story, app concept, website opportunity or business discovery. Submissions may be reviewed before appearing publicly."],
["Why are community posts reviewed?","Review helps reduce spam, scams, harassment and accidental publication of private information. Only approved discussions are displayed publicly."],
["Do I need money or formal training to join?","No. You can read public stories and ideas for free. Some creation tools may have their own usage limits or costs, which should be shown before you use them."],
["Does WarPrime use AI?","Yes. AI tools can help with research, drafts, images, video and voice. Human review remains important, especially for historical claims, safety and publishing decisions."],
["Can I collaborate with WarPrime?","Use the Contact page to propose a project, offer a skill or explain how you would like to contribute. Do not include passwords, payment card details or sensitive personal data."],
["How does the daily question work?","A new discussion prompt rotates automatically each day across creative AI, Story Lab, business ideas, filmmaking, learning and community opportunities."],
["How can I join the community?","Open the Community page, enter your email to receive a secure sign-in link, then submit a discussion for review."],
["How do I receive WarPrime updates?","The free newsletter route is being connected. Until the publication signup is connected, follow the Latest page and official social accounts for updates."],
["Are AI-generated previews factual?","No. Generated scenes and story previews are creative material. Historical or real-world claims should be checked against reliable sources and clearly distinguished from fiction."],
["How do I report a problem?","Use the Contact page and include the page URL, browser/device and a short description. Never send passwords or private account credentials."]
];
export const metadata={title:"FAQ | WarPrime",description:"Answers about WarPrime, QCreate Story Lab, community submissions, AI previews and collaboration.",alternates:{canonical:"/faq"}};
export default function FAQ(){return <main className="faq-page"><p className="eyebrow">WARPRIME / HELP CENTRE</p><h1>Questions deserve<br/><em>clear answers.</em></h1><p className="faq-intro">A quick guide to how the platform works, what is free, and how to take part.</p><div className="faq-list">{faqs.map(([q,a],i)=><details key={q}><summary><span>{String(i+1).padStart(2,"0")}</span>{q}</summary><p>{a}</p></details>)}</div><div className="faq-contact"><h2>Still need help?</h2><p>Tell us what you tried and what happened. We will use that information to improve the experience.</p><a href="/contact">CONTACT WARPRIME ↗</a></div></main>}

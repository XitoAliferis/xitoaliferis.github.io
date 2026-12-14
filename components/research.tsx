const aims = [
  {
    title: "Which preference still applies?",
    description: "I plan to compare three ways of keeping track of requests. A model could reread the conversation, retrieve relevant messages or keep temporary requests with expiry dates. The test is whether it can switch back to a standing preference on time.",
  },
  {
    title: "Why does a reply break the rules in only one community?",
    description: "Two subreddits can share readers and have different rules. I want to test whether showing a model examples of those differences helps it identify the rule that applies and explain its decision.",
  },
  {
    title: "Do examples help on the next reply?",
    description: "In a two-session study, participants would try rules with and without examples, then judge new replies using the rules alone. I’m interested in how their accuracy, confidence and willingness to post change. Diaries and interviews could reveal when they want a different kind of explanation.",
  },
]

export function Research() {
  return (
    <section className="chapter thesis" id="research-proposal" aria-labelledby="thesis-title">
      <div className="fieldbook-shell thesis-layout">
        <div className="thesis-intro">
          <p className="caption">Current thesis proposal</p>
          <h2 className="chapter-title" id="thesis-title">
            AI for Safer Online Communities as User Needs Change Over Time
          </h2>
          <p>
            In my <a href="#preference-expiry">deadline study</a>, the model could see the original preference and the temporary request.
            What happens when a request is buried in months of conversation? Can the model find it,
            tell whether it still applies and explain a community’s rules the way the reader prefers?
          </p>
        </div>
        <div className="thesis-notes">
          <h3>Proposed studies</h3>
          {aims.map((aim) => (
            <div key={aim.title}>
              <h4>{aim.title}</h4>
              <p>{aim.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

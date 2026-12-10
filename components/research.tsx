const aims = [
  {
    title: "Explaining local rules",
    description: "I’d find subreddits that share participants but have different rules. On held-out comments, I’d compare a model’s judgments with human annotations as I add the local rules, then examples from both communities. Does the explanation cite and apply the right rule?",
  },
  {
    title: "Remembering a change of mind",
    description: "I’d test whether a model can follow a temporary request and return to a lasting preference when it expires. I’d compare reading the whole conversation, retrieving earlier messages, and storing dated requests separately. Each test would use only messages available by that date.",
  },
  {
    title: "Learning from examples",
    description: "In two sessions, participants would use rules alone or rules with examples, then judge new comments unaided by examples. I’d compare accuracy, confidence and willingness to participate. Diaries and interviews would help me decide which changes in preference to test.",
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
            The same reply can be welcome in one community and break a rule in another. I’m interested
            in whether a language model can explain that difference and remember how a particular
            reader wants it explained.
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

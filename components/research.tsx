const researchQuestions = [
  {
    code: "Community norms",
    title: "Which rule applies here?",
    description: "I’ll look for subreddits that share participants and have different rules. I’ll test the same language model on each held-out comment alone, with its subreddit’s rules, and with both the rules and examples showing how the communities differ.",
    evaluation: "I’ll compare decisions with human judgments and check whether each explanation identifies and applies the relevant rule.",
  },
  {
    code: "Preference changes",
    title: "When should a request expire?",
    description: "I plan to pair conversations in which someone asks for shorter explanations for a week or from now on. At each test date, the model will see only messages available by then. I’ll compare full conversations, retrieved messages, and a memory that gives temporary requests an expiry date.",
    evaluation: "Tests before, during, and after the week will show whether the model picks up a change, lets it expire, and retains a lasting preference.",
  },
  {
    code: "Human-computer interaction",
    title: "Do examples help people learn the rules?",
    description: "In a proposed two-session study, participants would try rules alone and rules with examples in different orders. Then they would judge fresh comments using only the rules. I’d compare accuracy, confidence, and willingness to participate.",
    evaluation: "Short diaries and interviews would help identify which preferences change as people browse and post, and when they expect a request to expire.",
  },
]

export function Research() {
  return (
    <section className="chapter thesis" id="research-proposal" aria-labelledby="thesis-title">
      <div className="fieldbook-shell">
        <p className="caption">Current thesis proposal</p>
        <h2 className="chapter-title" id="thesis-title">
          AI for Safer Online Communities as User Needs Change Over Time
        </h2>
        <div className="thesis-layout">
          <div className="thesis-intro">
            <p>
              I’m interested in what a language model should remember when a user changes their mind. A
              request for shorter replies might last a week or become a standing preference.
            </p>
            <p>
              With Professor Robin Cohen at Waterloo, I’m proposing three studies of how individual
              preferences and community rules shape the explanations people need.
            </p>
          </div>
          <div className="proposal-questions">
            {researchQuestions.map((question) => (
              <details className="proposal-detail" key={question.title}>
                <summary>{question.title}</summary>
                <p>{question.description}</p>
                <p>{question.evaluation}</p>
              </details>
            ))}
            <details className="proposal-detail">
              <summary>Earlier community modelling experiments</summary>
              <p>
                I added a baseline that combined BERT text embeddings with Node2Vec graph embeddings. I
                repeated the downstream evaluations across five random seeds while holding the pretrained
                graph model fixed.
              </p>
            </details>
            <details className="proposal-detail">
              <summary>Research training</summary>
              <p>
                I participate in the NSERC CREATE Responsible Artificial Intelligence seminar series through
                Toronto Metropolitan University. I completed the TCPS 2 research ethics course in October
                2026.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
